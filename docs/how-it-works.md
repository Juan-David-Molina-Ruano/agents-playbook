# How it works

[← Back to home](../README.md) · [Español](es/como-funciona.md)

Core principle: **what applies to everyone is written once, and what depends on a specific factor
lives in its own module**. This way the skill adapts to each project without duplicating rules.

![Structure of the skill and what it leaves in a project](img/estructura.svg)

## The four segments of the skill

| Segment | Folder | Contents | Applies |
| --- | --- | --- | --- |
| **Core** | `skill/references/nucleo/` | Base rules, incremental delivery, security, memory, specs, tests, deployment rules, project brain and the catalog of lessons learned | Always |
| **Personal** | `skill/references/personal/` | Strict rules, actions reserved for the person, delegation, dependency control | If the person asks for it |
| **Stacks** | `skill/references/stacks/` | `node`, `react`, `rust`, `otros` | By technology |
| **Infra** | `skill/references/infra/` | `cloudflare`, `vercel`, `otros` | By deployment target |

Modules are combined according to what the diagnosis detects:

```mermaid
flowchart LR
    subgraph P1[Next.js website on Vercel]
        a1[core] --- a2[node] --- a3[react] --- a4[vercel]
    end
    subgraph P2[Tauri desktop app]
        b1[core] --- b2[rust] --- b3[node] --- b4[react]
    end
    subgraph P3[Rust CLI, no deployment]
        c1[core] --- c2[rust]
    end
```

## From the skill to the project

The skill does not remain a dependency: **it writes everything inside the project**, so the
repository works even when nobody has it installed. Each segment goes to a specific location:

```mermaid
flowchart LR
    NU[core] --> E[docs/estandar/]
    ST[stacks] --> E2[docs/estandar/stack-*.md]
    IN[infra] --> D[docs/deploy/]
    PE[personal] --> PP[docs/personal/<br/>outside git]
    AS[templates] --> AG[AGENTS.md · CLAUDE.md<br/>docs/specs · docs/brain]
```

Typical resulting structure:

```
AGENTS.md                 project rules; read by every agent
CLAUDE.md                 imports AGENTS.md (Claude Code)
docs/
  README.md               index: what is current and what is closed
  estandar/               development rules (core + stack-<name>.md)
  deploy/                 runbooks and per-environment sheets (if there is deployment)
  specs/                  SPEC-0001, SPEC-0002…
  brain/                  context, log, decisions (optional)
  personal/               each person's rules (only the README is versioned)
DESIGN.md                 if there is an interface
```

Folder names stay the same whatever the configured language; the files inside are written in that
language.

## Three rule layers

The agent reads three rule layers. When they conflict, the most specific one prevails:

```mermaid
flowchart TB
    PR["<b>Project</b><br/>«Reglas que no se rompen» in AGENTS.md<br/>Never negotiable"]
    PE["<b>Personal</b><br/>docs/personal/<br/>Each person's restrictions"]
    ES["<b>Standard</b><br/>docs/estandar/<br/>Flexible guidelines"]
    PR -->|overrides| PE -->|overrides| ES
```

- **Standard:** flexible guidelines. The agent works autonomously within them.
- **Personal:** each person **adds** restrictions (for example, "do not commit"). It never relaxes
  the project's rules.
- **Project:** a few hard rules specific to the domain ("data never leaves the machine").

## Deployment in two layers

Deployment rules are also split. What is general applies to any provider; what is specific lives in
the provider's module:

| Layer | Examples | Where |
| --- | --- | --- |
| General | One runbook per environment, checks before and after, rollback plan, secrets outside the repository | `nucleo/despliegue.md` |
| Provider | `wrangler` or `vercel` commands, variables, domains | `infra/<provider>.md` |

## Security: recommendations, not obligations

`docs/estandar/seguridad.md` includes a baseline (secrets, input validation, access control,
dependencies, data, failure handling) and a table of which OWASP guide applies by project type: web,
API, desktop, mobile or LLM applications. The skill keeps only the rows that apply. Hardening the
supply chain (pnpm or cargo) is recommended; it is mandatory only if the personal profile asks for
it.

## Principles

- **Does not overwrite what exists:** it merges and reports contradictions.
- **Real data or pending:** what cannot be inferred from the code is marked; nothing is assumed.
- **Plan first:** nothing is written without approval.
