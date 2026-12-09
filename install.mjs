#!/usr/bin/env node
// Instalador de la skill "playbook". Sin dependencias: solo módulos de Node (>= 18).
//
//   node install.mjs                      modo interactivo
//   node install.mjs install [opciones]   instalar sin preguntas (con --yes)
//   node install.mjs status  [opciones]   ver dónde está instalada
//   node install.mjs uninstall [opciones] quitarla (solo lo que instaló este script)
//
// Opciones:
//   --scope global|project   global: en la carpeta del usuario; project: dentro de un proyecto
//   --project <ruta>         proyecto destino (por defecto, la carpeta actual)
//   --agents a,b             claude, agents (por defecto: ambos)
//   --mode link|copy         link: enlace al repositorio (mejora continua); copy: copia fija
//   --lang es|en             idioma de lo que redacta la skill (por defecto: el configurado, o es)
//   --replace-legacy        trasladar a respaldo la skill anterior "playbook-docs" (solo global)
//   --yes                    no preguntar; usar las opciones dadas
//   --dry-run                mostrar qué haría, sin tocar nada

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import readline from "node:readline/promises";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const SKILL_NAME = "playbook";
const LEGACY_SKILLS = ["playbook-docs"];
const MARKER = ".playbook-install.json";
const REPO_DIR = path.dirname(fileURLToPath(import.meta.url));
const SKILL_SRC = path.join(REPO_DIR, "skill");
const HOME = os.homedir();
const CONFIG_DIR = path.join(HOME, ".agents-playbook");
const BACKUP_ROOT = path.join(CONFIG_DIR, "backups");
// Preferencias de la skill para este usuario. La skill lee la clave "idioma" al redactar.
const CONFIG_PATH = path.join(CONFIG_DIR, "config.yml");
const LANGS = { es: "Español", en: "English" };

// Carpetas de skills (verificado en la documentación oficial, 2026-12):
// - Claude Code lee ~/.claude/skills y .claude/skills.
// - El estándar Agent Skills usa ~/.agents/skills y .agents/skills: lo leen Codex (su
//   ~/.codex/skills quedó obsoleta), Gemini CLI (con prioridad sobre .gemini/skills) y OpenCode.
// Si una herramienta cambia sus rutas, actualizar esta tabla.
const AGENTS = {
  claude: {
    label: "Claude Code",
    global: () => path.join(HOME, ".claude", "skills"),
    project: (p) => path.join(p, ".claude", "skills"),
  },
  agents: {
    label: "Estándar .agents (Codex, Gemini CLI, OpenCode y otros)",
    global: () => path.join(HOME, ".agents", "skills"),
    project: (p) => path.join(p, ".agents", "skills"),
  },
};

// ---------- utilidades ----------

function parseArgs(argv) {
  const opts = { command: null, flags: {} };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--")) {
      if (!opts.command) opts.command = a;
      continue;
    }
    const key = a.slice(2);
    if (["yes", "dry-run", "replace-legacy"].includes(key)) opts.flags[key] = true;
    else opts.flags[key] = argv[++i];
  }
  return opts;
}

function fail(msg) {
  console.error(`\n✖ ${msg}`);
  process.exit(1);
}

function lstatOrNull(p) {
  try {
    return fs.lstatSync(p);
  } catch {
    return null;
  }
}

function realOrNull(p) {
  try {
    return fs.realpathSync(p);
  } catch {
    return null;
  }
}

function samePath(a, b) {
  const norm = (x) => path.resolve(x).toLowerCase().replace(/[\\/]+$/, "");
  return a && b && norm(a) === norm(b);
}

function repoVersion() {
  try {
    const hash = execFileSync("git", ["-C", REPO_DIR, "rev-parse", "--short", "HEAD"], {
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
    return hash || "sin-commit";
  } catch {
    return "sin-commit";
  }
}

// El archivo admite solo pares "clave: valor" de un nivel; no requiere un analizador YAML.
function readConfig() {
  const config = {};
  try {
    for (const line of fs.readFileSync(CONFIG_PATH, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][\w-]*)\s*:\s*(.*?)\s*$/);
      if (m) config[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch {
    // Sin archivo: valores por defecto.
  }
  return config;
}

function writeConfig(config) {
  const lines = [
    "# Configuración de agents-playbook. La genera install.mjs; puede editarse a mano.",
    "# idioma: idioma de lo que redacta la skill en los proyectos (es | en).",
    ...Object.entries(config).map(([k, v]) => `${k}: ${v}`),
  ];
  fs.mkdirSync(CONFIG_DIR, { recursive: true });
  fs.writeFileSync(CONFIG_PATH, lines.join("\n") + "\n");
}

function currentLang() {
  const lang = readConfig().idioma;
  return LANGS[lang] ? lang : "es";
}

function timestamp() {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

// Qué hay en el destino: nada, nuestro enlace, nuestra copia u otra cosa.
function inspect(dest) {
  const st = lstatOrNull(dest);
  if (!st) return { kind: "none" };
  // Solo lstat dice si el destino mismo es un enlace (en Windows, también las junctions).
  // Comparar rutas reales no sirve: la carpeta padre puede ser un enlace (p. ej. ~/.claude/skills).
  if (st.isSymbolicLink()) {
    const real = realOrNull(dest);
    return { kind: samePath(real, realOrNull(SKILL_SRC)) ? "our-link" : "foreign-link", target: real };
  }
  const markerPath = path.join(dest, MARKER);
  if (fs.existsSync(markerPath)) {
    try {
      return { kind: "our-copy", info: JSON.parse(fs.readFileSync(markerPath, "utf8")) };
    } catch {
      return { kind: "our-copy", info: {} };
    }
  }
  return { kind: "foreign" };
}

function describe(state) {
  switch (state.kind) {
    case "none":
      return "no instalada";
    case "our-link":
      return "instalada (enlace a este repositorio)";
    case "our-copy":
      return `instalada (copia, versión ${state.info.version ?? "?"}, ${state.info.date ?? "?"})`;
    case "foreign-link":
      return `ocupada por un enlace a otra carpeta: ${state.target}`;
    default:
      return "ocupada por otra carpeta (no la instaló este script)";
  }
}

function backup(p, dryRun) {
  const dest = path.join(BACKUP_ROOT, timestamp(), path.basename(path.dirname(path.dirname(p))) + "-" + path.basename(path.dirname(p)), path.basename(p));
  if (dryRun) return dest;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const st = lstatOrNull(p);
  if (st && st.isSymbolicLink()) {
    // Un enlace no se copia: se anota a dónde apuntaba y se quita.
    fs.writeFileSync(dest + ".enlace.txt", `Apuntaba a: ${realOrNull(p)}\n`);
    removeLink(p);
    return dest + ".enlace.txt";
  }
  try {
    fs.renameSync(p, dest);
  } catch {
    fs.cpSync(p, dest, { recursive: true });
    fs.rmSync(p, { recursive: true, force: true });
  }
  return dest;
}

function removeLink(p) {
  // En Windows una junction se borra como carpeta vacía (rmdir), sin tocar su destino.
  try {
    fs.unlinkSync(p);
  } catch {
    fs.rmdirSync(p);
  }
}

function createLink(dest) {
  const type = process.platform === "win32" ? "junction" : "dir";
  fs.symlinkSync(SKILL_SRC, dest, type);
}

function createCopy(dest, scope) {
  fs.cpSync(SKILL_SRC, dest, { recursive: true });
  const info = { skill: SKILL_NAME, version: repoVersion(), date: new Date().toISOString(), scope };
  fs.writeFileSync(path.join(dest, MARKER), JSON.stringify(info, null, 2) + "\n");
}

// Varios agentes pueden compartir la misma carpeta: por configuración (codex y agents en un
// proyecto) o porque una carpeta de skills es un enlace a otra (p. ej. ~/.claude/skills →
// ~/.agents/skills). Se agrupan por la ruta real de la carpeta de skills.
function resolveTargets(agentIds, scope, projectDir) {
  const seen = new Map();
  for (const id of agentIds) {
    const a = AGENTS[id];
    if (!a) fail(`Agente desconocido: "${id}". Opciones: ${Object.keys(AGENTS).join(", ")}`);
    const dir = scope === "global" ? a.global() : a.project(projectDir);
    const dest = path.join(dir, SKILL_NAME);
    const key = path.join(realOrNull(dir) ?? path.resolve(dir), SKILL_NAME).toLowerCase();
    if (seen.has(key)) seen.get(key).agents.push(id);
    else seen.set(key, { dest, agents: [id] });
  }
  return [...seen.values()];
}

// ---------- comandos ----------

function install({ scope, projectDir, agentIds, mode, replaceLegacy, lang, dryRun }) {
  if (!fs.existsSync(path.join(SKILL_SRC, "SKILL.md"))) fail(`No se encuentra ${path.join(SKILL_SRC, "SKILL.md")}`);
  const prefix = dryRun ? "[simulación] " : "";
  const results = [];

  for (const { dest, agents } of resolveTargets(agentIds, scope, projectDir)) {
    const state = inspect(dest);
    const label = `${agents.join(", ")} → ${dest}`;

    if (state.kind === "our-link" && mode === "link") {
      results.push(`= ${label}: ya enlazada, sin cambios`);
      continue;
    }
    if (state.kind !== "none") {
      const saved = backup(dest, dryRun);
      results.push(`↺ ${prefix}respaldo del contenido anterior (${describe(state)}) en ${saved}`);
    }
    if (!dryRun) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      if (mode === "link") {
        try {
          createLink(dest);
        } catch (e) {
          results.push(`! no se pudo crear el enlace (${e.code ?? e.message}); se copia en su lugar`);
          createCopy(dest, scope);
          results.push(`✔ ${label}: copiada`);
          continue;
        }
      } else {
        createCopy(dest, scope);
      }
    }
    results.push(`✔ ${prefix}${label}: ${mode === "link" ? "enlazada al repositorio" : "copiada"}`);
  }

  if (scope === "global" && replaceLegacy) {
    for (const name of LEGACY_SKILLS) {
      const legacy = path.join(AGENTS.claude.global(), name);
      if (lstatOrNull(legacy)) {
        const saved = backup(legacy, dryRun);
        results.push(`↺ ${prefix}skill anterior "${name}" trasladada a respaldo: ${saved}`);
      }
    }
  }

  if (lang) {
    const config = readConfig();
    if (config.idioma === lang) {
      results.push(`= idioma: ${lang} (${LANGS[lang]}), sin cambios`);
    } else {
      if (!dryRun) writeConfig({ ...config, idioma: lang });
      results.push(`✔ ${prefix}idioma: ${lang} (${LANGS[lang]}) en ${CONFIG_PATH}`);
    }
  }

  console.log("\n" + results.join("\n"));
  console.log(`\nRespaldos: ${BACKUP_ROOT}`);
  if (scope === "project") {
    console.log(
      "\nSiguiente paso: abrir el proyecto con el agente y ejecutar /playbook init (proyecto con código)\n" +
        "o /playbook nuevo (proyecto vacío). Si la copia de la skill debe versionarse con el proyecto,\n" +
        "confirmarla con git; si no, agregar su carpeta al .gitignore.",
    );
  } else {
    console.log("\nSiguiente paso: en cualquier proyecto, /playbook init o /playbook nuevo.");
  }
}

function status({ scope, projectDir }) {
  const scopes = scope ? [scope] : ["global", "project"];
  for (const s of scopes) {
    console.log(`\n${s === "global" ? "Global" : `Proyecto (${projectDir})`}:`);
    for (const { dest, agents } of resolveTargets(Object.keys(AGENTS), s, projectDir)) {
      console.log(`  ${agents.join(", ").padEnd(24)} ${describe(inspect(dest))}  ${dest}`);
    }
  }
  const lang = currentLang();
  const origin = fs.existsSync(CONFIG_PATH) ? CONFIG_PATH : "valor por defecto";
  console.log(`\nIdioma de la documentación: ${lang} (${LANGS[lang]}) — ${origin}`);
  const legacy = LEGACY_SKILLS.map((n) => path.join(AGENTS.claude.global(), n)).filter((p) => lstatOrNull(p));
  if (legacy.length) console.log(`\nSkill anterior todavía presente: ${legacy.join(", ")} (usar --replace-legacy)`);
}

function uninstall({ scope, projectDir, agentIds, dryRun }) {
  const prefix = dryRun ? "[simulación] " : "";
  for (const { dest, agents } of resolveTargets(agentIds, scope, projectDir)) {
    const state = inspect(dest);
    if (state.kind === "our-link") {
      if (!dryRun) removeLink(dest);
      console.log(`✔ ${prefix}${agents.join(", ")}: enlace eliminado (${dest})`);
    } else if (state.kind === "our-copy") {
      const saved = backup(dest, dryRun);
      console.log(`✔ ${prefix}${agents.join(", ")}: copia trasladada a respaldo (${saved})`);
    } else if (state.kind === "none") {
      console.log(`= ${agents.join(", ")}: no estaba instalada`);
    } else {
      console.log(`! ${agents.join(", ")}: ${describe(state)}; no se modifica`);
    }
  }
}

// ---------- modo interactivo ----------

async function ask(rl, question, choices, def) {
  const list = choices.map((c, i) => `  ${i + 1}) ${c.label}${c.value === def ? " (por defecto)" : ""}`).join("\n");
  const answer = (await rl.question(`\n${question}\n${list}\n> `)).trim();
  if (!answer) return def;
  const n = Number(answer);
  if (Number.isInteger(n) && choices[n - 1]) return choices[n - 1].value;
  const byValue = choices.find((c) => c.value === answer);
  if (byValue) return byValue.value;
  console.log("Opción no válida; se usa la opción por defecto.");
  return def;
}

async function interactive(base) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    console.log(`Instalador de la skill "${SKILL_NAME}" (repositorio: ${REPO_DIR})`);
    const command = await ask(
      rl,
      "Acción:",
      [
        { label: "Instalar o actualizar", value: "install" },
        { label: "Ver estado", value: "status" },
        { label: "Desinstalar", value: "uninstall" },
      ],
      "install",
    );
    const scope = await ask(
      rl,
      "Alcance de la instalación:",
      [
        { label: "Global: disponible en todos los proyectos del usuario", value: "global" },
        { label: "Solo en un proyecto", value: "project" },
      ],
      "global",
    );
    let projectDir = base.projectDir;
    if (scope === "project") {
      const p = (await rl.question(`\nRuta del proyecto [${projectDir}]: `)).trim();
      if (p) projectDir = path.resolve(p);
      if (!fs.existsSync(projectDir)) fail(`No existe la carpeta ${projectDir}`);
    }
    if (command === "status") return status({ scope, projectDir });

    const agentsAnswer = (
      await rl.question(
        `\n¿Para qué agentes? (separados por coma)\n${Object.entries(AGENTS)
          .map(([id, a]) => `  ${id.padEnd(9)} ${a.label}`)
          .join("\n")}\n[claude,agents]: `,
      )
    ).trim();
    const agentIds = (agentsAnswer || "claude,agents").split(",").map((s) => s.trim()).filter(Boolean);

    if (command === "uninstall") return uninstall({ scope, projectDir, agentIds, dryRun: base.dryRun });

    const mode = await ask(
      rl,
      "Modo de instalación:",
      [
        { label: "Enlace al repositorio: los cambios se revisan en git (recomendado para global)", value: "link" },
        { label: "Copia fija: no depende de este repositorio (recomendado para proyecto)", value: "copy" },
      ],
      scope === "global" ? "link" : "copy",
    );
    let replaceLegacy = false;
    if (scope === "global" && LEGACY_SKILLS.some((n) => lstatOrNull(path.join(AGENTS.claude.global(), n)))) {
      replaceLegacy =
        (await ask(
          rl,
          `Se encontró la skill anterior "${LEGACY_SKILLS.join(", ")}". ¿Trasladarla a respaldo para evitar conflictos con la nueva?`,
          [
            { label: "Sí", value: "si" },
            { label: "No", value: "no" },
          ],
          "si",
        )) === "si";
    }
    const lang = await ask(
      rl,
      "Idioma de lo que redacta la skill / Language of the generated documentation:",
      Object.entries(LANGS).map(([value, label]) => ({ label, value })),
      base.lang ?? currentLang(),
    );
    const targets = resolveTargets(agentIds, scope, projectDir);
    console.log(`\nSe va a ${mode === "link" ? "enlazar" : "copiar"} la skill en:\n${targets.map((t) => "  " + t.dest).join("\n")}`);
    const ok = await ask(rl, "¿Continuar?", [{ label: "Sí", value: "si" }, { label: "No", value: "no" }], "si");
    if (ok !== "si") return console.log("Operación cancelada; no se realizaron cambios.");
    install({ scope, projectDir, agentIds, mode, replaceLegacy, lang, dryRun: base.dryRun });
  } finally {
    rl.close();
  }
}

// ---------- entrada ----------

const { command, flags } = parseArgs(process.argv.slice(2));
const [major] = process.versions.node.split(".").map(Number);
if (major < 18) fail(`Se requiere Node 18 o superior (versión actual: ${process.versions.node}).`);

const base = {
  scope: flags.scope,
  projectDir: path.resolve(flags.project ?? process.cwd()),
  agentIds: (flags.agents ?? "claude,agents").split(",").map((s) => s.trim()).filter(Boolean),
  mode: flags.mode,
  replaceLegacy: Boolean(flags["replace-legacy"]),
  lang: flags.lang,
  dryRun: Boolean(flags["dry-run"]),
};
if (base.scope && !["global", "project"].includes(base.scope)) fail('--scope debe ser "global" o "project"');
if (base.mode && !["link", "copy"].includes(base.mode)) fail('--mode debe ser "link" o "copy"');
if (base.lang && !LANGS[base.lang]) fail(`--lang debe ser uno de: ${Object.keys(LANGS).join(", ")}`);

if (!command || (!flags.yes && command === "install" && !base.scope)) {
  await interactive(base);
} else if (command === "status") {
  status(base);
} else if (command === "install") {
  if (!base.scope) fail("Falta --scope global|project");
  install({ ...base, mode: base.mode ?? (base.scope === "global" ? "link" : "copy") });
} else if (command === "uninstall") {
  if (!base.scope) fail("Falta --scope global|project");
  uninstall(base);
} else {
  fail(`Comando desconocido: "${command}". Usar install, status o uninstall.`);
}
