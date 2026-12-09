---
name: playbook
description: Playbook de trabajo con agentes. Crea o actualiza la documentación y las reglas de un proyecto (AGENTS.md, CLAUDE.md, docs/estandar, docs/personal, índice, specs, pruebas, runbooks de despliegue, DESIGN.md, cerebro del proyecto) con un núcleo transversal más módulos por stack (Node, React, Rust…) e infraestructura (Cloudflare, Vercel…). Usar al iniciar un proyecto nuevo, al incorporar uno existente sin reglas, cuando se pida "configurar la documentación", "setup del proyecto", "playbook init", "actualizar las reglas", registrar una lección aprendida, o antes de delegar trabajo a agentes en un proyecto sin reglas escritas. También ante pedidos en inglés: "set up project docs", "agent rules", "playbook init", "update the rules".
argument-hint: "[init | nuevo/new | spec <tema> | actualizar/update | aprender/learn <lección> | personal | estado/status]"
---

# Playbook de trabajo con agentes

Guía del **orquestador** (la sesión principal) para dejar un proyecto con su documentación y sus
reglas de trabajo, y mantenerlas vivas. Todo lo que produce se escribe **dentro del proyecto**, para
que el repositorio funcione sin esta skill.

## Subcomandos

Se invoca como `/playbook <subcomando>` (en otros agentes, pidiéndolo por su nombre). Argumento
recibido: `$ARGUMENTS`. Sin argumento, diagnosticar (paso 1) y proponer el subcomando que aplica.

| Subcomando | Cuándo | Qué hace |
| --- | --- | --- |
| `init` | Proyecto **ya iniciado** (con código) | Analiza el repositorio, elabora un panorama y escribe la documentación inicial con lo observado |
| `nuevo` | Proyecto **vacío o creado recientemente** | Solicita los datos mínimos y crea la configuración base: plantillas, capas de reglas, stack e infraestructura |
| `actualizar` | Proyecto que ya usa el playbook | Compara sus documentos con la versión actual de la skill y propone incorporar las novedades |
| `spec <tema>` | Hay que especificar algo nuevo | Crea `docs/specs/NNNN-tema/spec.md` con el siguiente ID libre, en `borrador`, y la suma al índice |
| `aprender <lección>` | Tras un fallo o hallazgo | Registra la regla donde corresponde (proyecto o módulo del playbook) |
| `personal` | Persona nueva en el proyecto, o cambio en su configuración | Copia su perfil de reglas a `docs/personal/` (no se versiona) y documenta sus subagentes |
| `estado` | Cuando haga falta | Informa qué documentos del playbook tiene el proyecto, cuáles faltan y cuáles están desactualizados |

Alias en inglés, equivalentes en todo: `new` (`nuevo`), `update` (`actualizar`), `learn`
(`aprender`), `status` (`estado`). `init`, `spec` y `personal` son iguales en ambos idiomas.

## Idioma de redacción

La skill está escrita en español, pero redacta en el idioma que la persona configuró, para que la
documentación del proyecto quede en el idioma de quien la va a leer y mantener.

- **Dónde se lee:** clave `idioma` de `~/.agents-playbook/config.yml` (`es` o `en`). Si el archivo
  no existe o no tiene la clave, el idioma es español. El instalador escribe ese archivo con
  `--lang`.
- **Qué se redacta en ese idioma:** todo lo que la skill escribe en el proyecto (`AGENTS.md`,
  `CLAUDE.md`, `docs/`, specs, runbooks, `DESIGN.md`, cerebro), además del panorama, el plan y el
  informe de cierre. Las plantillas de `assets/` y las reglas de `references/` se traducen al
  escribirlas, sin cambiar su contenido.
- **Qué no se traduce:** los nombres de los que dependen el diagnóstico, `actualizar` y
  `.gitignore`: las carpetas `docs/estandar/`, `docs/personal/`, `docs/deploy/`, `docs/specs/` y
  `docs/brain/`, los nombres de archivo que vienen de la skill, la sección «Reglas personales» del
  `AGENTS.md`, los estados de una spec y las marcas `[pendiente: …]` y `[DUDA: …]`. Si se
  tradujeran, la skill dejaría de reconocer el proyecto como propio.
- **Proyecto ya documentado:** conserva el idioma en que está escrito, aunque la configuración diga
  otro. Solo se cambia si la persona lo pide.
- La conversación con la persona sigue el idioma en que ella escribe.

## Cómo está organizada la skill

Cuatro segmentos, cada uno con un propósito, sin mezclarse:

| Segmento | Carpeta | Qué contiene | Cuándo se aplica |
| --- | --- | --- | --- |
| **Núcleo** | `references/nucleo/` | Lo transversal: reglas base, entrega, seguridad (recomendaciones y qué guía OWASP aplica), memoria persistente (Engram, recomendada), consideraciones técnicas (catálogo), specs (SDD), pruebas, reglas de despliegue, cerebro, mejora continua | **Siempre**, en cualquier proyecto, stack o infraestructura |
| **Personal** | `references/personal/` | Reglas que dependen de la persona: reglas estrictas, acciones reservadas, delegación, cadena de suministro | Solo si la persona lo pide; van a `docs/personal/`, fuera de git |
| **Stacks** | `references/stacks/` | Lo que depende de la tecnología: `node.md`, `react.md`, `rust.md`, `otros.md` | Solo los módulos del stack del proyecto; pueden combinarse |
| **Infraestructura** | `references/infra/` | Lo que depende de dónde se despliega: `cloudflare.md`, `vercel.md`, `otros.md` | Solo los proveedores que el proyecto usa; pueden combinarse |

Criterio para ubicar una regla:

> ¿Aplicaría tal cual a un proyecto con otra tecnología, otra infraestructura y otro dominio?

- Sí → **núcleo**. Depende de la persona → **personal**. Depende de una tecnología → **stacks**.
  Depende de la plataforma de despliegue → **infra**. Depende del dominio → solo el proyecto.

Ejemplos de combinación: una web Next.js en Vercel carga `node` + `react` + `vercel`; una app
Tauri con interfaz React carga `rust` + `node` + `react`; una CLI en Rust sin despliegue carga solo
`rust`. Agregar un stack o un proveedor es crear su módulo; el núcleo no se modifica.

## Capas de reglas en el proyecto

| Capa | Dónde vive | Versionada | Qué contiene | Fuente |
| --- | --- | --- | --- | --- |
| Estándar | `docs/estandar/` | Sí | Núcleo adaptado + un `stack-<nombre>.md` por stack cargado | `nucleo/`, `stacks/` |
| Despliegue | `docs/deploy/` | Sí | Runbooks y fichas por entorno | `nucleo/despliegue.md` + `infra/` |
| Personal | `docs/personal/` | **No** (solo su README) | Reglas de la persona y sus subagentes | `personal/` |
| Proyecto | `AGENTS.md` («Reglas que no se rompen») y `docs/<tema>/` | Sí | Dominio, comandos reales, cuentas productivas, secretos | Lo observado |

**Precedencia:** proyecto («Reglas que no se rompen») > personal > estándar. Las reglas personales
**suman** restricciones, nunca aflojan las del proyecto.

### La carpeta personal (convención fija)

- **Nombre:** siempre `docs/personal/`. No se renombra ni se mueve: `AGENTS.md` y `.gitignore`
  dependen de esa ruta.
- **Qué se versiona:** solo `docs/personal/README.md` (plantilla `assets/personal-README.md`). Lo
  demás queda fuera de git con estas líneas en `.gitignore` (ver `assets/gitignore.txt`):

  ```gitignore
  /docs/personal/*
  !/docs/personal/README.md
  ```

- **Cómo se referencia:** `AGENTS.md` lleva la sección «Reglas personales» (en `assets/AGENTS.md`):
  si hay archivos en `docs/personal/`, leerlos además de este; si no, trabajar con las reglas
  flexibles. `CLAUDE.md` no los importa con `@`: como pueden no existir, se leen por la instrucción
  del `AGENTS.md`.
- **Nombres de archivo libres.** Los del perfil son `reglas-estrictas.md`, `acciones-reservadas.md`,
  `delegacion.md`, `cadena-de-suministro.md` y, si la persona usa subagentes, `agentes.md`.

## Principios

- **No sobrescribir lo existente.** Si un documento ya existe, se fusiona: se agrega lo que falta, en
  su formato y tono, y se avisa de lo que contradice. Ante un conflicto de reglas, se pregunta.
- **Adaptar, no copiar a ciegas.** Cada documento se llena con datos reales (comandos, rutas,
  entornos) leyendo el código. Lo que no se pueda deducir queda como `[pendiente: …]`.
- **No se inventan decisiones de negocio.** Se registran como `[DUDA: … — responde: persona]`.
- **Primero el plan, después escribir.** Antes de crear o modificar archivos se presenta la lista
  y se espera aprobación.

## Paso 1: diagnosticar (solo lectura)

Mirar, sin modificar nada:

- `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/` (qué existe y cómo está organizado).
- Manifiestos (`package.json`, `Cargo.toml`, `pyproject.toml`, `go.mod`…) y lockfiles: lenguaje,
  gestor de paquetes, framework, scripts → **qué módulos de `stacks/` cargar**.
- Configuración de despliegue (`wrangler.*`, `vercel.json`, `.vercel/`, Dockerfile, CI) →
  **qué módulos de `infra/` cargar**.
- Pruebas, hooks de commit, integración continua, base de datos y migraciones, interfaz y sistema
  de diseño, `.gitignore`.
- Requerimientos sin documentar (PDF, transcripciones) que convenga procesar antes.
- Subagentes que la persona tenga (ver «Agentes y delegación»).
- El idioma de redacción (ver «Idioma de redacción») y, si el proyecto ya tiene documentación, el
  idioma en que está escrita.
- Si hay memoria persistente (herramientas de Engram) disponible; si la hay, empezar con su
  contexto del proyecto (ver `nucleo/memoria.md`). Si no, anotarlo una vez y seguir.

Clasificar:

| Situación | Señal | Subcomando |
| --- | --- | --- |
| Nuevo o vacío | Sin `docs/` ni `AGENTS.md`; poco o ningún código | `nuevo` |
| Existente sin documentación | Código y scripts, sin `docs/` ni reglas | `init` |
| Existente con docs parciales | Hay `docs/` o `AGENTS.md` con huecos | `init` (modo auditoría) |
| Ya usa el playbook | Tiene `docs/estandar/` y la sección «Reglas personales» | `actualizar` |

Y responder: ¿tiene **interfaz**? ¿**base de datos**? ¿**despliegue**, a qué proveedor y a cuántos
entornos? ¿**pruebas** automatizadas? ¿se escriben **specs**? ¿trabaja **un equipo**?

## `init`: proyecto ya iniciado

1. Diagnóstico completo (paso 1). Si el repositorio es grande y la persona tiene un subagente de
   exploración, delegarle el mapeo.
2. Presentar un **panorama** corto: qué es, stack e infraestructura detectados (con los módulos que
   se cargarán), estructura, comandos, entornos, qué documentación existe y qué falta.
3. Proponer el plan de documentos («Qué se crea») y esperar aprobación.
4. Escribir con lo **observado**. En `docs/estandar/consideraciones-tecnicas.md` sembrar solo las
   reglas del catálogo que aplican.
5. Cerrar (paso final).

## `nuevo`: proyecto vacío

1. Preguntar lo mínimo, en un solo mensaje: qué hace y para quién; stack previsto (lenguaje,
   framework, base de datos, gestor de paquetes); dónde se desplegará y cuántos entornos (o si es
   solo local); si habrá interfaz; si trabaja solo o en equipo.
2. Proponer el plan, con los módulos de stack e infraestructura que aplican, y esperar aprobación.
3. Crear la base con las plantillas de `assets/`. Lo que todavía no existe queda como
   `[pendiente: …]`.
4. Proponer la configuración recomendada de cada módulo de stack (por ejemplo, `package.json` y
   `pnpm-workspace.yaml` endurecidos en Node; `deny.toml` en Rust) y aplicarla si la persona acepta,
   o directamente si su perfil personal la hace obligatoria. No instalar
   dependencias: eso lo hace la persona o una tarea posterior.
5. Si el cerebro aplica, crear `docs/brain/` (ver `nucleo/cerebro.md`).
6. Cerrar.

## Qué se crea

| Documento en el proyecto | Cuándo aplica | Fuente |
| --- | --- | --- |
| `AGENTS.md` | Siempre | `assets/AGENTS.md` |
| `CLAUDE.md` (importa `@AGENTS.md`) | Siempre | `assets/CLAUDE.md` |
| `docs/README.md` (índice vigente / cerrado) | Siempre | `assets/docs-README.md` |
| `docs/estandar/README.md`, `reglas-base.md`, `entrega.md`, `consideraciones-tecnicas.md` | Siempre | `assets/estandar-README.md`, `nucleo/` |
| `docs/estandar/memoria.md` | Siempre (recomendación, no requisito) | `nucleo/memoria.md` |
| `docs/estandar/seguridad.md` | Siempre (con la tabla de guías reducida al tipo de proyecto) | `nucleo/seguridad.md` |
| `docs/estandar/sdd.md` | Si se escriben specs | `nucleo/sdd.md` |
| `docs/specs/README.md` (índice con el siguiente ID libre) | Si se escriben specs | `assets/specs-README.md`; cada spec nueva parte de `assets/spec.md` |
| `docs/estandar/pruebas.md` | Si hay pruebas automatizadas | `nucleo/pruebas.md` |
| `docs/estandar/stack-<nombre>.md` | Uno por módulo de stack cargado | `stacks/<nombre>.md` (sus comandos reales van también a «Stack y comandos» del `AGENTS.md`) |
| `docs/deploy/<entorno>-deploy-runbook.md` y `environment.md` | Si hay despliegue | `assets/deploy/` + `nucleo/despliegue.md` + `infra/<proveedor>.md` |
| `docs/personal/README.md` + líneas en `.gitignore` | Siempre | `assets/personal-README.md`, `assets/gitignore.txt` |
| `docs/personal/*.md` (perfil y `agentes.md`) | Con `personal` | `personal/` y lo detectado |
| `src/components/README.md` (o la ruta del proyecto) | Si se carga `stacks/react.md` | `assets/components-README.md` |
| `DESIGN.md` | Si hay interfaz (web o de escritorio) | `assets/DESIGN.md` |
| `docs/brain/` | Si trabaja un equipo o hay muchas decisiones | `assets/cerebro/`, `nucleo/cerebro.md` |

Al copiar `nucleo/consideraciones-tecnicas.md`, el proyecto recibe **solo las secciones que
aplican** (sin base de datos, sin «Datos»; sin interfaz, sin «Interfaz») y una sección vacía
«Propias del proyecto».

## `actualizar`

1. Leer los documentos del proyecto que vienen del playbook (`docs/estandar/`, `docs/deploy/`,
   secciones del `AGENTS.md`).
2. Compararlos con la versión actual de la skill, segmento por segmento (núcleo, stacks e infra
   cargados). Listar: reglas nuevas que aplican, cambios de redacción y diferencias que el proyecto
   hizo a propósito (esas no se tocan).
3. Proponer el cambio y esperar aprobación.

## `spec <tema>`

1. Leer `docs/specs/README.md` y tomar el siguiente ID libre (el mayor existente más uno; nunca
   reutilizar uno).
2. Crear `docs/specs/NNNN-tema-corto/spec.md` desde `assets/spec.md`, con `estado: borrador` y las
   fechas del día. Si la spec nace de un documento o una transcripción, partir de ahí
   (`nucleo/sdd.md`, «Del requerimiento a la spec»).
3. Agregarla al índice y actualizar el siguiente ID libre.
4. Las dudas quedan como `[DUDA: … — responde: persona]`; no se pasa a `en-revision` con dudas que
   bloquean.

## `aprender <lección>`

Seguir `nucleo/mejora-continua.md`: ubicar la regla con el criterio de los segmentos, escribirla
con la forma **Regla / Por qué / Cómo comprobarla**, registrarla en el proyecto y, si es general o
de un stack o proveedor, proponerla también al módulo del playbook.

## `personal`

1. Copiar a `docs/personal/` los archivos de `personal/` que la persona elija (por defecto, todos
   menos su `README.md`, que se reemplaza por `assets/personal-README.md`).
2. Detectar sus subagentes y escribir `docs/personal/agentes.md` si tiene (ver abajo).
3. Verificar que `.gitignore` tenga las líneas de `docs/personal/` y que `git status` no muestre
   esos archivos. Avisar que no se versionan.

## Agentes y delegación (opcional)

El playbook **no incluye ni instala subagentes**. Los crea cada persona (o el agente, a pedido de
ella), y la skill solo los detecta y los referencia donde corresponde.

### Dónde los busca cada herramienta

A diferencia de las skills (que comparten el estándar `.agents/skills`), los subagentes **no tienen
una carpeta común**: cada herramienta usa la suya y su formato.

| Herramienta | Global | Proyecto | Formato |
| --- | --- | --- | --- |
| Claude Code | `~/.claude/agents/` | `.claude/agents/` | Markdown con frontmatter |
| Codex | `~/.codex/agents/` | `.codex/agents/` | TOML |
| OpenCode | `~/.config/opencode/agents/` | `.opencode/agents/` | Markdown con frontmatter |
| Otras | según su documentación | | |

Verificar estas rutas en la documentación oficial si cambia la versión de la herramienta.

### Dónde se referencian

| Tipo de subagente | Dónde vive | Dónde se referencia |
| --- | --- | --- |
| **Dedicado al proyecto** (conoce sus reglas, su stack, sus rutas) | En el repositorio: `.claude/agents/`, `.codex/agents/`… | En `AGENTS.md`, sección «Subagentes del proyecto», porque es parte del proyecto y lo usa todo el equipo |
| **De propósito general** de la persona, que usa en este proyecto | En su carpeta global | En `docs/personal/agentes.md` (no se versiona), con qué reglas del proyecto se copian en cada encargo |
| De propósito general que **no** aplica al proyecto | En su carpeta global | En ningún lado |

Qué subagentes aplican lo decide la persona; la skill propone y pregunta.

### Pasos

1. Buscar los subagentes en las carpetas de la tabla (globales y del proyecto). Si no hay, no se
   crea nada y se trabaja sin delegar.
2. Proponer la clasificación (dedicado, general que aplica, no aplica) y esperar confirmación.
3. Escribir las referencias: los dedicados en `AGENTS.md`; los generales que aplican en
   `docs/personal/agentes.md` con una tabla (agente, cuándo se le delega, qué reglas del proyecto
   se copian en su encargo). Seguir `personal/delegacion.md`.
4. Si la persona agrega, quita o cambia un subagente, `/playbook personal` vuelve a detectarlos.
5. Si la persona pide **crear** un subagente: preguntar si es dedicado al proyecto o de propósito
   general, crearlo en la carpeta correspondiente de su herramienta y referenciarlo según la tabla.

## Paso final: cerrar

Informar en pocas líneas: qué se creó, actualizó u omitió (y por qué); qué módulos se cargaron;
qué quedó como `[pendiente: …]` y quién lo resuelve; contradicciones encontradas.

## Lo que esta skill no hace

- No hace commits, no instala dependencias, no despliega y no modifica el código de la aplicación.
- No decide cuestiones de producto.
- No sube nada fuera del proyecto.

## Archivos de esta skill

- `references/nucleo/`: `reglas-base.md`, `entrega.md`, `seguridad.md`, `memoria.md`, `consideraciones-tecnicas.md` (catálogo),
  `sdd.md`, `pruebas.md`, `despliegue.md`, `cerebro.md`, `mejora-continua.md`.
- `references/personal/`: `README.md`, `reglas-estrictas.md`, `acciones-reservadas.md`,
  `delegacion.md`, `cadena-de-suministro.md`.
- `references/stacks/`: `node.md`, `react.md`, `rust.md`, `otros.md`.
- `references/infra/`: `cloudflare.md`, `vercel.md`, `otros.md`.
- `assets/`: `AGENTS.md`, `CLAUDE.md`, `docs-README.md`, `estandar-README.md`,
  `personal-README.md`, `gitignore.txt`, `specs-README.md`, `spec.md`, `DESIGN.md`, `components-README.md`,
  `deploy/`, `cerebro/`.
