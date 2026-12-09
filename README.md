<p align="center"><img src="docs/img/banner.jpg" alt="Agents Playbook" width="800"></p>

**English** · [Español](README.es.md)

# Agents Playbook

A skill (`playbook`) that sets up in a project **the rules and documentation needed to work with
AI agents**: Claude Code, Codex, Gemini CLI, OpenCode and any other agent compatible with
`SKILL.md`. It also keeps those rules current with what is learned in each project.

Agents produce better results when the project documents how work is done: which commands are
used, what must not be modified, how a task is specified and which mistakes have already been made.
The skill writes that documentation from the repository and stores it **inside the project**, so it
works even when nobody else has the skill installed.

![Structure of the skill and what it leaves in a project](docs/img/estructura.svg)

## Components

- **Core:** what applies to any project (way of working, specs, tests, security, deployment,
  lessons learned). Always applied.
- **Stacks and infrastructure:** modules added only when the project uses that technology (Node,
  React, Rust…) or that provider (Cloudflare, Vercel…).
- **Personal:** each person's strict rules and subagents, in `docs/personal/`, outside git.
- **Precedence:** when rules conflict, the project prevails, then personal rules, and finally the
  standard.

## Language

The skill is written in Spanish and writes in the language chosen at installation time. With
`--lang en`, everything it writes in a project (`AGENTS.md`, guides, specs, runbooks, plans and
reports) is in English. Folder and section names the skill relies on to recognize a project
(`docs/estandar/`, `docs/personal/`, `docs/brain/`, «Reglas personales») keep their original names. Details in [Getting started](docs/getting-started.md#language).

The choice is stored in `~/.agents-playbook/config.yml` and can be edited by hand:

```yaml
idioma: en
```

Without that file, the language is Spanish. Reinstalling without `--lang` keeps the stored value.

## Quick start

```bash
git clone https://github.com/Juan-David-Molina-Ruano/agents-playbook.git
cd agents-playbook
node install.ts install --scope global --mode link --lang en --yes
```

Run `node install.ts` without arguments for interactive mode, and `node install.ts status` to see
where the skill is installed and which language is configured.

| | Global (link) | Project (copy) |
| --- | --- | --- |
| Available in | Every project of the user | That project only |
| Updates | Automatic, with `git pull` in this repository | By reinstalling |
| Versioned with the project | No | Yes |

Then, in the project: `/playbook init` if it already has code, or `/playbook new` if it is empty.
In agents without slash commands, ask for the skill by name: "use the playbook skill to run init".

## Commands

| Command | Purpose |
| --- | --- |
| `/playbook init` | Project with code: analyzes it and writes the initial documentation |
| `/playbook new` | Empty project: creates the base configuration |
| `/playbook spec <topic>` | Creates a spec with its ID (`SPEC-NNNN`) |
| `/playbook learn <lesson>` | Turns a failure into a rule |
| `/playbook update` | Incorporates new skill content without overwriting project-specific changes |
| `/playbook personal` | Personal rules and subagents, outside git |
| `/playbook status` | Documents present and missing in the project |

Each command also accepts its Spanish name (`nuevo`, `aprender`, `actualizar`, `estado`).

No file is written before the plan is approved. The skill does not commit, install dependencies or
deploy.

## Documentation

| Guide | Contents |
| --- | --- |
| [Getting started](docs/getting-started.md) | Requirements, global or per-project installation, language, first use |
| [Commands](docs/commands.md) | Each subcommand, when to use it and what it produces |
| [How it works](docs/how-it-works.md) | Segments, rule layers and resulting project structure |
| [Specs](docs/specs.md) | IDs, YAML metadata and the lifecycle of a spec |
| [Personal rules and subagents](docs/personal-rules.md) | The `docs/personal/` folder and where each subagent is referenced |
| [Memory with Engram](docs/engram.md) | What it is, why it is recommended and how to work without it |
| [Improving the skill](docs/contributing.md) | From a failure to a rule, and how to add a stack or a provider |

The guides are also available [in Spanish](README.es.md#documentación). The diagrams contain
Spanish text.

## Requirements

Node 22.18 or later, only for the installer: a single TypeScript file that Node runs directly, with no build
step and no dependencies. Everything else is Markdown.

## License

[GPL-3.0](LICENSE): the content may be used, copied, modified and distributed freely. Any modified
version that is distributed must remain open and under the same license. Contributions through pull
requests are accepted under GPL-3.0.
