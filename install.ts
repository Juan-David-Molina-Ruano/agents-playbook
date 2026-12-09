#!/usr/bin/env node
// Instalador de la skill "playbook". Sin dependencias: solo módulos de Node (>= 22.18).
// Node ejecuta este archivo directamente, eliminando los tipos; no requiere compilación.
// Por eso solo se usa sintaxis de TypeScript borrable (sin enum, namespace ni propiedades de
// parámetro). La verificación de tipos es opcional: npm install && npm run check.
//
//   node install.ts                      modo interactivo
//   node install.ts install [opciones]   instalar sin preguntas (con --yes)
//   node install.ts status  [opciones]   ver dónde está instalada
//   node install.ts uninstall [opciones] quitarla (solo lo que instaló este script)
//
// Opciones:
//   --scope global|project   global: en la carpeta del usuario; project: dentro de un proyecto
//   --project <ruta>         proyecto destino (por defecto, la carpeta actual)
//   --agents a,b             claude, agents (por defecto: ambos)
//   --mode link|copy         link: enlace al repositorio (mejora continua); copy: copia fija
//   --lang es|en             idioma de lo que redacta la skill (por defecto: el configurado, o es)
//   --replace-legacy         trasladar a respaldo la skill anterior "playbook-docs" (solo global)
//   --yes                    no preguntar; usar las opciones dadas
//   --dry-run                mostrar qué haría, sin tocar nada

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import readline from "node:readline/promises";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

type Scope = "global" | "project";
type Mode = "link" | "copy";
type Lang = "es" | "en";
type AgentId = "claude" | "agents";

interface AgentDef {
  label: string;
  global: () => string;
  project: (projectDir: string) => string;
}

interface InstallInfo {
  skill?: string;
  version?: string;
  date?: string;
  scope?: Scope;
}

type State =
  | { kind: "none" }
  | { kind: "our-link"; target: string | null }
  | { kind: "foreign-link"; target: string | null }
  | { kind: "our-copy"; info: InstallInfo }
  | { kind: "foreign" };

interface Target {
  dest: string;
  agents: string[];
}

interface Options {
  scope?: Scope;
  projectDir: string;
  agentIds: string[];
  mode?: Mode;
  replaceLegacy: boolean;
  lang?: Lang;
  dryRun: boolean;
}

interface Choice<T extends string> {
  label: string;
  value: T;
}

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
const LANGS: Record<Lang, string> = { es: "Español", en: "English" };

// Carpetas de skills (verificado en la documentación oficial, 2026-12):
// - Claude Code lee ~/.claude/skills y .claude/skills.
// - El estándar Agent Skills usa ~/.agents/skills y .agents/skills: lo leen Codex (su
//   ~/.codex/skills quedó obsoleta), Gemini CLI (con prioridad sobre .gemini/skills) y OpenCode.
// Si una herramienta cambia sus rutas, actualizar esta tabla.
const AGENTS: Record<AgentId, AgentDef> = {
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

function isAgentId(id: string): id is AgentId {
  return Object.hasOwn(AGENTS, id);
}

function isLang(value: string | undefined): value is Lang {
  return value !== undefined && Object.hasOwn(LANGS, value);
}

function parseArgs(argv: string[]): { command: string | null; flags: Record<string, string | true> } {
  const opts: { command: string | null; flags: Record<string, string | true> } = { command: null, flags: {} };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--")) {
      if (!opts.command) opts.command = a;
      continue;
    }
    const key = a.slice(2);
    if (["yes", "dry-run", "replace-legacy"].includes(key)) opts.flags[key] = true;
    else opts.flags[key] = argv[++i] ?? "";
  }
  return opts;
}

function fail(msg: string): never {
  console.error(`\n✖ ${msg}`);
  process.exit(1);
}

function errorCode(e: unknown): string {
  if (e instanceof Error) return (e as NodeJS.ErrnoException).code ?? e.message;
  return String(e);
}

function lstatOrNull(p: string): fs.Stats | null {
  try {
    return fs.lstatSync(p);
  } catch {
    return null;
  }
}

function realOrNull(p: string): string | null {
  try {
    return fs.realpathSync(p);
  } catch {
    return null;
  }
}

function samePath(a: string | null, b: string | null): boolean {
  const norm = (x: string) => path.resolve(x).toLowerCase().replace(/[\\/]+$/, "");
  return Boolean(a && b && norm(a) === norm(b));
}

function repoVersion(): string {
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
function readConfig(): Record<string, string> {
  const config: Record<string, string> = {};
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

function writeConfig(config: Record<string, string>): void {
  const lines = [
    "# Configuración de agents-playbook. La genera install.ts; puede editarse a mano.",
    "# idioma: idioma de lo que redacta la skill en los proyectos (es | en).",
    ...Object.entries(config).map(([k, v]) => `${k}: ${v}`),
  ];
  fs.mkdirSync(CONFIG_DIR, { recursive: true });
  fs.writeFileSync(CONFIG_PATH, lines.join("\n") + "\n");
}

function currentLang(): Lang {
  const lang = readConfig().idioma;
  return isLang(lang) ? lang : "es";
}

function timestamp(): string {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

// Qué hay en el destino: nada, nuestro enlace, nuestra copia u otra cosa.
function inspect(dest: string): State {
  const st = lstatOrNull(dest);
  if (!st) return { kind: "none" };
  // Solo lstat dice si el destino mismo es un enlace (en Windows, también las junctions).
  // Comparar rutas reales no sirve: la carpeta padre puede ser un enlace (p. ej. ~/.claude/skills).
  if (st.isSymbolicLink()) {
    const real = realOrNull(dest);
    return samePath(real, realOrNull(SKILL_SRC)) ? { kind: "our-link", target: real } : { kind: "foreign-link", target: real };
  }
  const markerPath = path.join(dest, MARKER);
  if (fs.existsSync(markerPath)) {
    try {
      return { kind: "our-copy", info: JSON.parse(fs.readFileSync(markerPath, "utf8")) as InstallInfo };
    } catch {
      return { kind: "our-copy", info: {} };
    }
  }
  return { kind: "foreign" };
}

function describe(state: State): string {
  switch (state.kind) {
    case "none":
      return "no instalada";
    case "our-link":
      return "instalada (enlace a este repositorio)";
    case "our-copy":
      return `instalada (copia, versión ${state.info.version ?? "?"}, ${state.info.date ?? "?"})`;
    case "foreign-link":
      return `ocupada por un enlace a otra carpeta: ${state.target}`;
    case "foreign":
      return "ocupada por otra carpeta (no la instaló este script)";
  }
}

function removeLink(p: string): void {
  // En Windows una junction se borra como carpeta vacía (rmdir), sin tocar su destino.
  try {
    fs.unlinkSync(p);
  } catch {
    fs.rmdirSync(p);
  }
}

function backup(p: string, dryRun: boolean): string {
  const dest = path.join(
    BACKUP_ROOT,
    timestamp(),
    path.basename(path.dirname(path.dirname(p))) + "-" + path.basename(path.dirname(p)),
    path.basename(p),
  );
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

function createLink(dest: string): void {
  const type = process.platform === "win32" ? "junction" : "dir";
  fs.symlinkSync(SKILL_SRC, dest, type);
}

function createCopy(dest: string, scope: Scope): void {
  fs.cpSync(SKILL_SRC, dest, { recursive: true });
  const info: InstallInfo = { skill: SKILL_NAME, version: repoVersion(), date: new Date().toISOString(), scope };
  fs.writeFileSync(path.join(dest, MARKER), JSON.stringify(info, null, 2) + "\n");
}

// Varios agentes pueden compartir la misma carpeta: por configuración (codex y agents en un
// proyecto) o porque una carpeta de skills es un enlace a otra (p. ej. ~/.claude/skills →
// ~/.agents/skills). Se agrupan por la ruta real de la carpeta de skills.
function resolveTargets(agentIds: string[], scope: Scope, projectDir: string): Target[] {
  const seen = new Map<string, Target>();
  for (const id of agentIds) {
    if (!isAgentId(id)) fail(`Agente desconocido: "${id}". Opciones: ${Object.keys(AGENTS).join(", ")}`);
    const a = AGENTS[id];
    const dir = scope === "global" ? a.global() : a.project(projectDir);
    const dest = path.join(dir, SKILL_NAME);
    const key = path.join(realOrNull(dir) ?? path.resolve(dir), SKILL_NAME).toLowerCase();
    const existing = seen.get(key);
    if (existing) existing.agents.push(id);
    else seen.set(key, { dest, agents: [id] });
  }
  return [...seen.values()];
}

// ---------- comandos ----------

interface InstallArgs {
  scope: Scope;
  projectDir: string;
  agentIds: string[];
  mode: Mode;
  replaceLegacy: boolean;
  lang?: Lang;
  dryRun: boolean;
}

function install({ scope, projectDir, agentIds, mode, replaceLegacy, lang, dryRun }: InstallArgs): void {
  if (!fs.existsSync(path.join(SKILL_SRC, "SKILL.md"))) fail(`No se encuentra ${path.join(SKILL_SRC, "SKILL.md")}`);
  const prefix = dryRun ? "[simulación] " : "";
  const results: string[] = [];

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
          results.push(`! no se pudo crear el enlace (${errorCode(e)}); se copia en su lugar`);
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

function status({ scope, projectDir }: { scope?: Scope; projectDir: string }): void {
  const scopes: Scope[] = scope ? [scope] : ["global", "project"];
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

function uninstall({ scope, projectDir, agentIds, dryRun }: { scope: Scope; projectDir: string; agentIds: string[]; dryRun: boolean }): void {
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

async function ask<T extends string>(rl: readline.Interface, question: string, choices: Choice<T>[], def: T): Promise<T> {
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

async function interactive(base: Options): Promise<void> {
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
    const scope = await ask<Scope>(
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

    const mode = await ask<Mode>(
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
    const lang = await ask<Lang>(
      rl,
      "Idioma de lo que redacta la skill / Language of the generated documentation:",
      (Object.keys(LANGS) as Lang[]).map((value) => ({ label: LANGS[value], value })),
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
const [major, minor] = process.versions.node.split(".").map(Number);
if (major < 22 || (major === 22 && minor < 18)) {
  fail(`Se requiere Node 22.18 o superior (versión actual: ${process.versions.node}).`);
}

const flag = (name: string): string | undefined => {
  const v = flags[name];
  return typeof v === "string" ? v : undefined;
};

const scopeFlag = flag("scope");
const modeFlag = flag("mode");
const langFlag = flag("lang");
if (scopeFlag !== undefined && scopeFlag !== "global" && scopeFlag !== "project") fail('--scope debe ser "global" o "project"');
if (modeFlag !== undefined && modeFlag !== "link" && modeFlag !== "copy") fail('--mode debe ser "link" o "copy"');
if (langFlag !== undefined && !isLang(langFlag)) fail(`--lang debe ser uno de: ${Object.keys(LANGS).join(", ")}`);

const base: Options = {
  scope: scopeFlag as Scope | undefined,
  projectDir: path.resolve(flag("project") ?? process.cwd()),
  agentIds: (flag("agents") ?? "claude,agents").split(",").map((s) => s.trim()).filter(Boolean),
  mode: modeFlag as Mode | undefined,
  replaceLegacy: Boolean(flags["replace-legacy"]),
  lang: langFlag as Lang | undefined,
  dryRun: Boolean(flags["dry-run"]),
};

if (!command || (!flags.yes && command === "install" && !base.scope)) {
  await interactive(base);
} else if (command === "status") {
  status(base);
} else if (command === "install") {
  if (!base.scope) fail("Falta --scope global|project");
  install({ ...base, scope: base.scope, mode: base.mode ?? (base.scope === "global" ? "link" : "copy") });
} else if (command === "uninstall") {
  if (!base.scope) fail("Falta --scope global|project");
  uninstall({ ...base, scope: base.scope });
} else {
  fail(`Comando desconocido: "${command}". Usar install, status o uninstall.`);
}
