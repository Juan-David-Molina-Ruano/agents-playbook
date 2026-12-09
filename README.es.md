<p align="center"><img src="docs/img/banner.jpg" alt="Agents Playbook" width="800"></p>

[English](README.md) · **Español**

# Agents Playbook

Skill (`playbook`) que establece en un proyecto **las reglas y la documentación necesarias para
trabajar con agentes de IA**: Claude Code, Codex, Gemini CLI, OpenCode y cualquier otro compatible
con `SKILL.md`. Además, mantiene esas reglas actualizadas con lo que se aprende en cada proyecto.

Los agentes obtienen mejores resultados cuando el proyecto documenta cómo se trabaja: qué comandos
se usan, qué no se modifica, cómo se especifica una tarea y qué errores ya se cometieron. La skill
redacta esa documentación a partir del repositorio y la guarda **dentro del proyecto**, de modo que
funciona aunque nadie más la tenga instalada.

![Estructura de la skill y lo que deja en un proyecto](docs/img/estructura.svg)

## Componentes

- **Núcleo:** lo aplicable a cualquier proyecto (forma de trabajo, specs, pruebas, seguridad,
  despliegue, lecciones aprendidas). Se aplica siempre.
- **Stacks e infraestructura:** módulos que se incorporan solo si el proyecto usa esa tecnología
  (Node, React, Rust…) o ese proveedor (Cloudflare, Vercel…).
- **Personal:** reglas estrictas y subagentes de cada persona, en `docs/personal/`, fuera de git.
- **Precedencia:** ante un conflicto entre reglas, prevalece el proyecto, luego lo personal y por
  último el estándar.

## Inicio

```bash
git clone https://github.com/Juan-David-Molina-Ruano/agents-playbook.git
cd agents-playbook
node install.ts
```

![Proceso de instalación](docs/img/instalacion.svg)

A continuación, en el proyecto: `/playbook init` si ya tiene código, o `/playbook nuevo` si está
vacío. Las opciones de instalación, la verificación y la actualización se describen en
**[Primeros pasos](docs/es/primeros-pasos.md)**.

La skill redacta en español por defecto. Con `--lang en` en el instalador, todo lo que escribe en
los proyectos queda en inglés ([detalle](docs/es/primeros-pasos.md#idioma)).

## Flujo de trabajo

![Ciclo de trabajo](docs/img/flujo.svg)

| Comando | Propósito |
| --- | --- |
| `/playbook init` | Proyecto con código: lo analiza y redacta la documentación inicial |
| `/playbook nuevo` | Proyecto vacío: crea la configuración base |
| `/playbook spec <tema>` | Crea una spec con su ID (`SPEC-NNNN`) |
| `/playbook aprender <lección>` | Convierte un fallo en una regla |
| `/playbook actualizar` | Incorpora las novedades de la skill sin sobrescribir lo propio |
| `/playbook personal` | Reglas personales y subagentes, fuera de git |
| `/playbook estado` | Documentos presentes y faltantes en el proyecto |

No se escribe ningún archivo sin la aprobación previa del plan. La skill no hace commits, no
instala dependencias y no despliega.

## Documentación

| Guía | Contenido |
| --- | --- |
| [Primeros pasos](docs/es/primeros-pasos.md) | Requisitos, instalación global o por proyecto, idioma, primer uso |
| [Comandos](docs/es/comandos.md) | Cada subcomando, cuándo se usa y qué produce |
| [Cómo funciona](docs/es/como-funciona.md) | Segmentos, capas de reglas y estructura resultante en el proyecto |
| [Specs](docs/es/specs.md) | IDs, metadatos YAML y ciclo de vida de una spec |
| [Reglas personales y subagentes](docs/es/reglas-personales.md) | La carpeta `docs/personal/` y dónde se referencia cada subagente |
| [Memoria con Engram](docs/es/engram.md) | Qué es, por qué se recomienda y cómo se trabaja sin ella |
| [Mejorar la skill](docs/es/contribuir.md) | De un fallo a una regla, y cómo agregar un stack o un proveedor |

## Requisitos

Node 22.18 o superior, únicamente para el instalador: un archivo TypeScript que Node ejecuta
directamente, sin compilación ni dependencias. El resto del contenido son archivos Markdown.

## Licencia

[GPL-3.0](LICENSE): permite usar, copiar, modificar y distribuir el contenido libremente. Toda
versión modificada que se distribuya debe mantenerse abierta y bajo la misma licencia. Las
contribuciones mediante pull request se aceptan bajo GPL-3.0.
