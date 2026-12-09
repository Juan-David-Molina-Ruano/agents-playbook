# Personal rules and subagents

[← Back to home](../README.md) · [Español](es/reglas-personales.md)

Everyone works differently: one person approves every commit, another delegates to subagents,
another requires dependency audits. Those preferences **do not belong to the project**, so they are
not stored in the repository. They live in a fixed folder that git ignores.

## The `docs/personal/` folder

```mermaid
flowchart LR
    A[AGENTS.md<br/>section «Reglas personales»] -->|if there are files,<br/>read them| P[docs/personal/]
    P --> R[README.md<br/>✅ versioned]
    P --> X[reglas-estrictas.md<br/>acciones-reservadas.md<br/>agentes.md …<br/>🚫 outside git]
```

- **The name is fixed:** `docs/personal/`. `AGENTS.md` and `.gitignore` depend on that path, so it
  is not translated.
- **Only the README is versioned**; it describes the purpose of the folder. Everything else is
  excluded with:

  ```gitignore
  /docs/personal/*
  !/docs/personal/README.md
  ```

- **How they reach the agent:** `AGENTS.md` says "if there are files in `docs/personal/`, read them
  in addition to this one; otherwise, work with the flexible rules". `CLAUDE.md` does not import them
  with `@` because they may not exist.

## Profile included in the skill

`/playbook personal` offers to copy the following files (the person chooses which ones):

| File | What it defines |
| --- | --- |
| `reglas-estrictas.md` | Explaining commands that modify something beforehand, not assuming decisions, when to request QA, using memory when available |
| `acciones-reservadas.md` | Actions only the person performs: commits, publishing, deletions, production changes |
| `delegacion.md` | How work is delegated to subagents and what context they receive |
| `cadena-de-suministro.md` | Makes the dependency recommendations mandatory (hardened pnpm, `cargo audit`, `cargo deny`) |

Each person can edit them freely. The principle that always holds: **personal rules add
restrictions; they never relax the project's rules.**

## Subagents (optional)

The skill **does not include or install subagents**. The person creates them, directly or through
the agent, and the skill detects them and references them where appropriate.

Skills share a standard (`.agents/skills`), but subagents do not: each tool uses its own folder and
format.

| Tool | Global | Project | Format |
| --- | --- | --- | --- |
| Claude Code | `~/.claude/agents/` | `.claude/agents/` | Markdown |
| Codex | `~/.codex/agents/` | `.codex/agents/` | TOML |
| OpenCode | `~/.config/opencode/agents/` | `.opencode/agents/` | Markdown |

### Where each one is referenced

```mermaid
flowchart TD
    S[A subagent] --> Q{What is its scope?}
    Q -->|Knows this project:<br/>its rules, its stack| D[Dedicated]
    Q -->|Personal and generic| G{Does it apply<br/>to this project?}
    D --> DA["Stored in the repository (.claude/agents/…)<br/>Referenced in <b>AGENTS.md</b><br/>Used by the whole team"]
    G -->|Yes| GA["Stored in the global folder<br/>Referenced in <b>docs/personal/agentes.md</b>"]
    G -->|No| GN[Not referenced]
```

`docs/personal/agentes.md` contains a table with each subagent, when work is delegated to it and
which project rules are copied into the request (a subagent does not read `AGENTS.md` on its own).
The person decides which subagents apply; the skill proposes and asks.

After adding or removing a subagent, run `/playbook personal` again.
