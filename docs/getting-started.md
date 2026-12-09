# Getting started

[← Back to home](../README.md) · [Español](es/primeros-pasos.md)

This guide describes how to install the skill and apply it to a project for the first time.

```mermaid
flowchart LR
    A[Clone the repository] --> B[node install.ts]
    B --> C{Where?}
    C -->|Global| D[Link in ~/.claude/skills<br/>and ~/.agents/skills]
    C -->|One project| E[Copy in .claude/skills<br/>or .agents/skills]
    D --> F[Open the project<br/>with the agent]
    E --> F
    F --> G["/playbook init<br/>or /playbook new"]
```

## 1. Requirements

- **Node 22.18 or later**, only to run the installer. It is a single TypeScript file that Node runs
  directly: no build step, no dependencies, no downloads.
- An agent that supports skills in `SKILL.md` format: Claude Code, Codex, Gemini CLI, OpenCode or
  any other that follows the Agent Skills standard.

## 2. Installation

```bash
git clone https://github.com/Juan-David-Molina-Ruano/agents-playbook.git
cd agents-playbook
node install.ts
```

Without arguments, the installer asks for the options interactively. Options can also be passed
directly:

```bash
# Global and linked to the repository (recommended)
node install.ts install --scope global --mode link --yes

# Global, with project documentation in English
node install.ts install --scope global --mode link --lang en --yes

# One project only, as a copy
node install.ts install --scope project --project ../my-project --mode copy --yes
```

### Global or per-project installation

| | Global (link) | Project (copy) |
| --- | --- | --- |
| Available in | Every project of the user | That project only |
| Updates | Automatic, with `git pull` in this repository | By reinstalling |
| Versioned with the project | No | Yes |
| Recommended for | Individual work environment | A team sharing the repository |

The **link** points to the `skill/` folder of this repository; on Windows it is created as a
*junction*, which requires no administrator rights. The **copy** includes a
`.playbook-install.json` file with the installed version and date.

### Target agents

The `--agents` option defines the targets (both by default):

| Value | Global | Project | Agents that read it |
| --- | --- | --- | --- |
| `claude` | `~/.claude/skills/` | `.claude/skills/` | Claude Code (and OpenCode, for compatibility) |
| `agents` | `~/.agents/skills/` | `.agents/skills/` | Codex, Gemini CLI, OpenCode and others |

### Language

The `--lang es|en` option (or the matching question in interactive mode) sets the language the
skill writes in within projects: `AGENTS.md`, guides, specs, runbooks, plans and reports. The skill
itself is written in Spanish; with `en`, the agent translates the templates as it writes them.
Folder and section names the skill relies on (`docs/estandar/`, `docs/personal/`, `docs/brain/`,
«Reglas personales») are not translated.

The choice is stored in `~/.agents-playbook/config.yml`, which applies to every installation mode
and can be edited by hand:

```yaml
idioma: en
```

Without that file, the language is Spanish. Reinstalling without `--lang` keeps the stored value.

> [!NOTE]
> If an item with the same name already exists at the target, the installer moves it to
> `~/.agents-playbook/backups/<date>/`. It deletes nothing. With `--dry-run` it shows the planned
> actions without touching the disk.

## 3. Verification

```bash
node install.ts status
```

For each target, the command shows whether the skill is linked, copied or absent, and the
configured language. In the agent, the skill should appear as `playbook` in the list of available
skills.

## 4. First use

With the project open in the agent, the subcommand depends on the state of the project:

```mermaid
flowchart TD
    Q{Does the project<br/>already have code?}
    Q -->|Yes| I["/playbook init"]
    Q -->|No, it is empty| N["/playbook new"]
    I --> R1[Reads the repository, builds an overview<br/>and documents what it observes]
    N --> R2[Asks for the minimum data<br/>and creates the base templates]
    R1 --> P["/playbook personal<br/>(optional)"]
    R2 --> P
```

- **`init`** analyzes what exists (manifests, configuration, structure) and documents what it
  observes. Whatever it cannot infer is marked as an open question; it is not filled in with
  assumptions.
- **`new`** asks for the stack, the infrastructure and the purpose, and creates the base structure
  to complete.
- **`personal`** is optional: it copies the strict-rules profile to `docs/personal/`, a folder that
  is not versioned.

In agents without slash commands, the skill is invoked by name, for example: "use the playbook
skill to run init".

Each subcommand is described in [Commands](commands.md).

## Updating and uninstalling

```bash
git pull                                       # global linked installation: nothing else needed
node install.ts install --scope project ...   # copy installation: reinstall
node install.ts uninstall --scope global      # removes only what this script installed
```
