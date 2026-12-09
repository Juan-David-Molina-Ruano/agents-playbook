# Primeros pasos

[← Volver al inicio](../README.md)

En cinco minutos la skill queda instalada y tu primer proyecto con sus reglas escritas.

```mermaid
flowchart LR
    A[Clonar el repo] --> B[node install.mjs]
    B --> C{¿Dónde?}
    C -->|Global| D[Enlace en ~/.claude/skills<br/>y ~/.agents/skills]
    C -->|Un proyecto| E[Copia en .claude/skills<br/>o .agents/skills]
    D --> F[Abrir el proyecto<br/>con el agente]
    E --> F
    F --> G["/playbook init<br/>o /playbook nuevo"]
```

## 1. Requisitos

- **Node 18 o superior**, solo para correr el instalador. No descarga paquetes: es un único archivo
  sin dependencias.
- Un agente que lea skills con formato `SKILL.md`: Claude Code, Codex, Gemini CLI, OpenCode u otro
  compatible con el estándar Agent Skills.

## 2. Instalar

```bash
git clone https://github.com/Juan-David-Molina-Ruano/agents-playbook.git
cd agents-playbook
node install.mjs
```

Sin argumentos, el instalador pregunta qué hacer. Si ya sabes lo que quieres, pásalo directo:

```bash
# Global y enlazada al repo (recomendado)
node install.mjs install --scope global --mode link --yes

# Solo en un proyecto, como copia
node install.mjs install --scope project --project ../mi-proyecto --mode copy --yes
```

### ¿Global o por proyecto?

| | Global (enlace) | Proyecto (copia) |
| --- | --- | --- |
| Disponible en | Todos tus proyectos | Solo ese proyecto |
| Se actualiza | Sola, con `git pull` en este repo | Volviendo a instalar |
| Viaja con el repo del proyecto | No | Sí |
| Ideal para | Tu equipo personal | Un equipo que comparte el repo |

El **enlace** apunta a la carpeta `skill/` de este repo; en Windows es una *junction*, que no pide
permisos de administrador. La **copia** deja un `.playbook-install.json` con la versión y la fecha.

### ¿Para qué agentes?

`--agents` elige los destinos (por defecto, los dos):

| Valor | Global | Proyecto | Lo leen |
| --- | --- | --- | --- |
| `claude` | `~/.claude/skills/` | `.claude/skills/` | Claude Code (y OpenCode, por compatibilidad) |
| `agents` | `~/.agents/skills/` | `.agents/skills/` | Codex, Gemini CLI, OpenCode y otros |

> [!NOTE]
> Si en el destino ya había algo con el mismo nombre, el instalador lo mueve a
> `~/.agents-playbook/backups/<fecha>/`. Nunca borra nada. Con `--dry-run` muestra lo que haría
> sin tocar el disco.

## 3. Comprobar

```bash
node install.mjs status
```

Lista cada destino y si la skill está enlazada, copiada o ausente. Después, en el agente, la skill
debe aparecer como `playbook` en la lista de skills disponibles.

## 4. Primer uso

Abre tu proyecto con el agente y elige según el caso:

```mermaid
flowchart TD
    Q{¿El proyecto<br/>ya tiene código?}
    Q -->|Sí| I["/playbook init"]
    Q -->|No, está vacío| N["/playbook nuevo"]
    I --> R1[Lee el repo, arma un panorama<br/>y escribe lo observado]
    N --> R2[Pregunta lo mínimo<br/>y deja las plantillas base]
    R1 --> P["/playbook personal<br/>(opcional)"]
    R2 --> P
```

- **`init`** lee lo que ya existe (manifiestos, configuración, estructura) y documenta lo que
  observa. Lo que no puede deducir lo marca como duda en vez de inventarlo.
- **`nuevo`** pregunta stack, infraestructura y propósito, y deja el esqueleto listo para llenar.
- **`personal`** es opcional: copia tus reglas estrictas a `docs/personal/`, que no se versiona.

En agentes sin comandos de barra, pídelo por nombre: «usa la skill playbook para hacer init».

Sigue con [Comandos](comandos.md) para ver cada subcomando en detalle.

## Actualizar y desinstalar

```bash
git pull                                       # instalación global enlazada: listo
node install.mjs install --scope project ...   # instalación por copia: reinstalar
node install.mjs uninstall --scope global      # quita solo lo que instaló este script
```
