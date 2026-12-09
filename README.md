# Playbook de trabajo con agentes

Una skill (`playbook`) que deja cualquier proyecto con **sus reglas y su documentación escritas
para agentes de IA**: Claude Code, Codex, Gemini CLI, OpenCode y cualquier otro compatible con
`SKILL.md`. También las mantiene al día con lo que se aprende en cada proyecto.

Los agentes trabajan mejor cuando el proyecto les dice cómo se hacen las cosas: qué comandos usar,
qué no se toca, cómo se especifica una tarea y qué errores ya se cometieron. Esta skill escribe eso
por ti a partir de lo que encuentra en el repo, y lo deja **dentro del proyecto**, para que funcione
aunque nadie más la tenga instalada.

![Estructura de la skill y lo que deja en un proyecto](docs/img/estructura.svg)

## En una frase por parte

- **Núcleo:** lo que vale para cualquier proyecto (forma de trabajar, specs, pruebas, seguridad,
  despliegue, lecciones aprendidas). Se aplica siempre.
- **Stacks e infra:** módulos que se suman solo si el proyecto usa esa tecnología (Node, React,
  Rust…) o ese proveedor (Cloudflare, Vercel…).
- **Personal:** tus reglas estrictas y tus subagentes, en `docs/personal/`, fuera de git.
- **Precedencia:** si dos reglas chocan, manda el proyecto, después lo personal y al final el
  estándar.

## Empezar

```bash
git clone https://github.com/Juan-David-Molina-Ruano/agents-playbook.git
cd agents-playbook
node install.mjs
```

![Cómo se instala](docs/img/instalacion.svg)

Después, en tu proyecto: `/playbook init` si ya tiene código, o `/playbook nuevo` si está vacío.
Las opciones de instalación, cómo comprobarla y cómo actualizarla están en
**[Primeros pasos](docs/primeros-pasos.md)**.

## Cómo se trabaja

![Ciclo de trabajo](docs/img/flujo.svg)

| Comando | Para qué |
| --- | --- |
| `/playbook init` | Proyecto con código: lo lee y escribe la documentación inicial |
| `/playbook nuevo` | Proyecto vacío: deja el setup base |
| `/playbook spec <tema>` | Crea una spec con su ID (`SPEC-NNNN`) |
| `/playbook aprender <lección>` | Convierte un fallo en una regla |
| `/playbook actualizar` | Trae lo nuevo de la skill sin pisar lo propio |
| `/playbook personal` | Tus reglas y subagentes, fuera de git |
| `/playbook estado` | Qué tiene el proyecto y qué falta |

Nada se escribe sin que apruebes el plan, y la skill nunca hace commits, instala dependencias ni
despliega.

## Documentación

| Guía | Qué vas a encontrar |
| --- | --- |
| [Primeros pasos](docs/primeros-pasos.md) | Requisitos, instalación global o por proyecto, primer uso |
| [Comandos](docs/comandos.md) | Cada subcomando, cuándo usarlo y qué produce |
| [Cómo funciona](docs/como-funciona.md) | Segmentos, capas de reglas y qué queda en tu proyecto |
| [Specs](docs/specs.md) | IDs, metadata YAML y ciclo de vida de una spec |
| [Reglas personales y subagentes](docs/reglas-personales.md) | La carpeta `docs/personal/` y dónde se referencia cada subagente |
| [Memoria con Engram](docs/engram.md) | Qué es, por qué se recomienda y qué pasa si no lo tienes |
| [Mejorar la skill](docs/contribuir.md) | De un fallo a una regla, y cómo sumar un stack o un proveedor |

## Requisitos

Node 18 o superior, solo para el instalador (un archivo sin dependencias). El resto son archivos
Markdown.

## Licencia

[GPL-3.0](LICENSE): puedes usarla, copiarla, modificarla y compartirla libremente. Si distribuyes
una versión modificada, debe seguir abierta y bajo la misma licencia. Los aportes por pull request
se aceptan bajo GPL-3.0.
