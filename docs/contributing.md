# Improving the skill

[← Back to home](../README.md) · [Español](es/contribuir.md)

The skill is not a closed document: it grows with what is learned in each project. This is the
cycle:

![Work cycle](img/flujo.svg)

## From a failure to a general rule

```mermaid
sequenceDiagram
    participant P as Project A
    participant S as Skill repository
    participant B as Project B
    P->>P: a failure occurs
    P->>P: /playbook learn "…"
    P->>P: rule in consideraciones-tecnicas.md
    P-->>S: if general: proposal to the catalog
    Note over S: reviewed with git diff<br/>and confirmed by the person
    S-->>B: /playbook update
    B->>B: the rule is incorporated without overwriting project changes
```

How the rule reaches the repository depends on the installation type:

| Installation | Result |
| --- | --- |
| **Global with link** | The installed skill *is* this repository's folder. The change stays pending here; it is reviewed with `git diff` and committed by the person. The agent does not commit. |
| **Copy** | The skill cannot write to this repository. The rule stays in the project, in the «Propuestas para el playbook» section, and is moved over by hand. |

## Where each rule goes

One question decides the location: **would it apply unchanged in a project with another technology,
another infrastructure and another domain?**

| If it depends on… | It goes in |
| --- | --- |
| Nothing: it is general | `skill/references/nucleo/consideraciones-tecnicas.md` |
| A technology | `skill/references/stacks/<stack>.md` |
| A deployment provider | `skill/references/infra/<provider>.md` |
| The person's way of working | `skill/references/personal/` |
| The project's domain | Only the project, never the skill |

The skill is written in Spanish, so new rules are written in Spanish. All of them follow the same
format (**Regla / Por qué / Cómo comprobarla**, that is, Rule / Why / How to check it):

```markdown
### Validar en el servidor aunque el cliente ya valide

- **Regla:** toda entrada se valida en el servidor.
- **Por qué:** la validación del cliente se puede omitir; una validación solo visual permitió datos inválidos.
- **Cómo comprobarla:** una prueba que llama a la API sin pasar por la interfaz.
```

## Adding a stack or a provider

```mermaid
flowchart LR
    A[Create stacks/go.md<br/>or infra/fly.md] --> B[Add it to the tables<br/>in SKILL.md]
    B --> C[Add its detection<br/>to step 1 of the diagnosis]
    C --> D[The core is not modified]
```

`stacks/otros.md` and `infra/otros.md` describe the sections a module needs: commands, recommended
configuration, implementation rules and what the diagnosis should look for.

## Versions

Releases follow [semantic versioning](https://semver.org/): `MAJOR.MINOR.PATCH`. What counts as each
level in this skill:

| Level | When | Examples |
| --- | --- | --- |
| **Major** | Something that worked stops working without changes on the user's side | Raising the minimum Node version; renaming the installer or its options; renaming the skill or a subcommand; changing the folders the skill creates in projects so that `update` no longer recognizes earlier projects |
| **Minor** | Something is added or improved and everything that worked keeps working | A new subcommand, installer option, stack or provider module; new rules in the core; new guides |
| **Patch** | Something is fixed without adding behavior | An installer bug, a broken link, a misplaced rule, wording |

Changes that do not reach people who use the skill (repository settings, CI, `.gitattributes`)
do not get a release of their own; they ship with the next one.

How a release is published:

- One version per set of merged pull requests, not per pull request.
- Annotated tag `vX.Y.Z` on the merge commit of the last pull request included.
- Notes start with one line saying why it is a major, minor or patch version, followed by the
  sections that apply: **Breaking changes**, **New**, **Changes**, **Fixes** and **Upgrading**.
  Every item cites its issue or pull request.

## Before committing a change

- [ ] No names of real people, companies, accounts, identifiers or project paths. Examples are
      fictitious.
- [ ] The rule is in the right segment (for example, nothing stack-specific in the core).
- [ ] If a file was added, `SKILL.md` lists it under «Archivos de esta skill».
- [ ] `node install.ts status` still shows the correct installation.
- [ ] The change is registered with an issue and merged through a pull request that closes it.
- [ ] If a guide in `docs/` changes, its counterpart in `docs/es/` changes too.
- [ ] The pull request states whether the change is major, minor or patch (see [Versions](#versions)).
