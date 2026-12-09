# Commands

[← Back to home](../README.md) · [Español](es/comandos.md)

The skill is invoked with `/playbook <subcommand>`. In agents without slash commands it is requested
by name, for example: "use the playbook skill to create the spec for PDF export". Without a
subcommand, the skill diagnoses the project and proposes the one that applies.

| Subcommand | When to use it | Result |
| --- | --- | --- |
| [`init`](#init) | The project already has code | Initial documentation based on what is observed |
| [`new`](#new) | The project is empty | Base configuration ready to complete |
| [`spec <topic>`](#spec-topic) | A new feature needs to be specified | `docs/specs/NNNN-topic/spec.md` with its ID |
| [`learn <lesson>`](#learn-lesson) | A failure or a finding occurred | A new rule, placed in the right segment |
| [`update`](#update) | A newer version of the skill exists | New content incorporated without overwriting project-specific changes |
| [`personal`](#personal) | A person joins or their setup changes | Their rules in `docs/personal/`, outside git |
| [`status`](#status) | At any time | Documents present, missing and outdated |

Each subcommand also accepts its Spanish name: `nuevo`, `aprender`, `actualizar` and `estado`.
`init`, `spec` and `personal` are the same in both languages.

## Writing language

The skill writes in the language set in `~/.agents-playbook/config.yml` (Spanish if there is no
configuration; see [Getting started](getting-started.md#language)). This covers the project
documents, the overview, the plan and the closing report. Folder and section names the skill uses
to recognize the project (`docs/estandar/`, `docs/personal/`, «Reglas personales», spec states) are
not translated. A project that is already documented keeps its language unless a change is
requested.

## How the skill decides what to do

Every subcommand starts with a **read-only** diagnosis. No file is written until the plan is
approved.

```mermaid
flowchart TD
    D[Diagnosis<br/>read-only] --> S{What does it find?}
    S -->|No documentation and no code| N[new]
    S -->|Code without documentation| I[init]
    S -->|Partial documentation| IA[init in audit mode]
    S -->|Already uses the playbook| A[update]
    N & I & IA & A --> P[Proposes a plan]
    P --> OK{Approved?}
    OK -->|Yes| W[Writes]
    OK -->|Changes| P
    W --> C[Closing report:<br/>created, skipped, pending]
```

The diagnosis reviews the manifests (`package.json`, `Cargo.toml`…) to decide **which stack
modules** to load, the deployment configuration (`wrangler.*`, `vercel.json`…) to decide **which
infrastructure modules** apply, and whether [persistent memory](engram.md) is available.

## `init`

For an existing project. The skill:

1. Analyzes the repository: structure, scripts, tests, continuous integration, database and
   interface.
2. Presents a short **overview**: purpose, detected stack, existing and missing documentation.
3. Proposes the list of documents and waits for approval.
4. Writes with real data (commands, paths, environments). Whatever it cannot infer remains as
   `[pendiente: …]` or `[DUDA: … — responde: persona]`. **It does not make business decisions.**

If the project already has documents, it **merges** them: it adds what is missing in their format
and reports contradictions.

## `new`

For an empty project. It asks every question in a single message (purpose, stack, deployment
target, whether there is an interface, individual or team work) and creates the base templates. It
also proposes the recommended configuration for the stack, for example a hardened
`pnpm-workspace.yaml` in Node or a `deny.toml` in Rust. It applies it only if accepted or if the
[personal rules](personal-rules.md) make it mandatory. It does not install dependencies.

## `spec <topic>`

Creates the next spec with an ID that is never reused:

```
/playbook spec export-meetings
→ docs/specs/0007-export-meetings/spec.md   (SPEC-0007, estado: borrador)
```

From then on, the task is requested by its ID: "implement SPEC-0007". Full details in
[Specs](specs.md).

## `learn <lesson>`

Turns a failure into a rule so it does not happen again. Placement is decided with one question:
*would it apply unchanged in another project, with another technology and another domain?*

```mermaid
flowchart LR
    L[Lesson] --> Q{What does it depend on?}
    Q -->|Nothing: it is general| NU[Core<br/>skill catalog]
    Q -->|A technology| ST[Stack module]
    Q -->|The provider| IN[Infrastructure module]
    Q -->|The person| PE[Personal profile]
    Q -->|The domain| PR[Only the project]
```

Every rule follows the **Rule / Why / How to check it** format. If it is general, it is recorded in
the project and also proposed to the skill. More in [Improving the skill](contributing.md).

## `update`

Compares the project documents with the current version of the skill, segment by segment, and
separates three cases: new rules that apply, wording changes, and intentional adaptations made by
the project (these are left untouched). It proposes the change and waits for approval.

## `personal`

Copies the strict-rules profile to `docs/personal/`, detects the person's subagents, references them
where appropriate and checks that none of those files enters git. See
[Personal rules and subagents](personal-rules.md).

## `status`

Short report: which playbook documents the project has, which are missing and which are outdated
compared to the skill. It changes nothing.

## What the skill does not do

- Commits, dependency installation, deployments or changes to application code.
- Product decisions.
- Sending information outside the project.
