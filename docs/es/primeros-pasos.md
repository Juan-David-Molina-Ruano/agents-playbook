# Primeros pasos

[← Volver al inicio](../../README.es.md) · [English](../getting-started.md)

Esta guía describe cómo instalar la skill y aplicarla por primera vez a un proyecto.

```mermaid
flowchart LR
    A[Clonar el repositorio] --> B[node install.ts]
    B --> C{¿Dónde?}
    C -->|Global| D[Enlace en ~/.claude/skills<br/>y ~/.agents/skills]
    C -->|Un proyecto| E[Copia en .claude/skills<br/>o .agents/skills]
    D --> F[Abrir el proyecto<br/>con el agente]
    E --> F
    F --> G["/playbook init<br/>o /playbook nuevo"]
```

## 1. Requisitos

- **Node 22.18 o superior**, únicamente para ejecutar el instalador. Es un único archivo TypeScript que Node
  ejecuta directamente: sin compilación, sin dependencias y sin descargas.
- Un agente compatible con skills en formato `SKILL.md`: Claude Code, Codex, Gemini CLI, OpenCode u
  otro que siga el estándar Agent Skills.

## 2. Instalación

```bash
git clone https://github.com/Juan-David-Molina-Ruano/agents-playbook.git
cd agents-playbook
node install.ts
```

Sin argumentos, el instalador solicita las opciones de forma interactiva. También admite las
opciones directamente:

```bash
# Global y enlazada al repositorio (recomendado)
node install.ts install --scope global --mode link --yes

# Global, con la documentación de los proyectos en inglés
node install.ts install --scope global --mode link --lang en --yes

# Solo en un proyecto, como copia
node install.ts install --scope project --project ../mi-proyecto --mode copy --yes
```

### Instalación global o por proyecto

| | Global (enlace) | Proyecto (copia) |
| --- | --- | --- |
| Disponible en | Todos los proyectos del usuario | Solo ese proyecto |
| Actualización | Automática, con `git pull` en este repositorio | Reinstalando |
| Se versiona con el proyecto | No | Sí |
| Uso recomendado | Entorno de trabajo individual | Equipo que comparte el repositorio |

El **enlace** apunta a la carpeta `skill/` de este repositorio; en Windows se crea como *junction*,
que no requiere permisos de administrador. La **copia** incluye un archivo `.playbook-install.json`
con la versión y la fecha de instalación.

### Agentes de destino

La opción `--agents` define los destinos (por defecto, ambos):

| Valor | Global | Proyecto | Agentes que la leen |
| --- | --- | --- | --- |
| `claude` | `~/.claude/skills/` | `.claude/skills/` | Claude Code (y OpenCode, por compatibilidad) |
| `agents` | `~/.agents/skills/` | `.agents/skills/` | Codex, Gemini CLI, OpenCode y otros |

### Idioma

La opción `--lang es|en` (o la pregunta correspondiente del modo interactivo) define el idioma en
que la skill redacta en los proyectos: `AGENTS.md`, guías, specs, runbooks, planes e informes. La
skill está escrita en español; con `en`, el agente traduce las plantillas al escribirlas. Los
nombres de carpetas y secciones que la skill usa para orientarse (`docs/estandar/`,
`docs/personal/`, `docs/brain/`, «Reglas personales») no se traducen.

La elección se guarda en `~/.agents-playbook/config.yml`, que vale para cualquier modo de
instalación y puede editarse a mano:

```yaml
idioma: en
```

Sin ese archivo, el idioma es español. Al reinstalar sin `--lang` se conserva el valor guardado.

> [!NOTE]
> Si en el destino existe un elemento con el mismo nombre, el instalador lo traslada a
> `~/.agents-playbook/backups/<fecha>/`. No elimina ningún archivo. Con `--dry-run` muestra las
> acciones previstas sin modificar el disco.

## 3. Verificación

```bash
node install.ts status
```

El comando indica, para cada destino, si la skill está enlazada, copiada o ausente, y el idioma
configurado. En el agente,
la skill debe figurar como `playbook` en la lista de skills disponibles.

## 4. Primer uso

Con el proyecto abierto en el agente, el subcomando depende del estado del proyecto:

```mermaid
flowchart TD
    Q{¿El proyecto<br/>ya tiene código?}
    Q -->|Sí| I["/playbook init"]
    Q -->|No, está vacío| N["/playbook nuevo"]
    I --> R1[Lee el repositorio, elabora un panorama<br/>y documenta lo observado]
    N --> R2[Solicita los datos mínimos<br/>y crea las plantillas base]
    R1 --> P["/playbook personal<br/>(opcional)"]
    R2 --> P
```

- **`init`** analiza lo existente (manifiestos, configuración, estructura) y documenta lo observado.
  Lo que no puede deducir queda marcado como duda; no se completa con suposiciones.
- **`nuevo`** solicita el stack, la infraestructura y el propósito, y crea la estructura base para
  completar.
- **`personal`** es opcional: copia el perfil de reglas estrictas a `docs/personal/`, carpeta que no
  se versiona.

En agentes sin comandos de barra, la skill se invoca por su nombre, por ejemplo: «usar la skill
playbook para ejecutar init».

El detalle de cada subcomando está en [Comandos](comandos.md).

## Actualización y desinstalación

```bash
git pull                                       # instalación global enlazada: no requiere más pasos
node install.ts install --scope project ...   # instalación por copia: reinstalar
node install.ts uninstall --scope global      # elimina solo lo instalado por este script
```
