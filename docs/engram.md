# Persistent memory with Engram

[← Back to home](../README.md) · [Español](es/engram.md)

## The problem

An agent starts every session **remembering nothing**. What it discovered in a previous session (an
error and its cause, a decision, a team convention) is lost when the session closes or the context
is compacted. Without memory, it investigates the same things again and may repeat the same mistake.

## What Engram is

[Engram](https://github.com/Gentleman-Programming/engram) is a persistent memory for AI agents. It
connects to the agent through MCP and gives it tools to save and retrieve observations across
sessions. Data is stored on the local machine.

```mermaid
flowchart LR
    subgraph S1[Current session]
        T1[Work] -->|mem_save| M[(Engram)]
        T1 -->|on close:<br/>mem_session_summary| M
    end
    subgraph S2[Next session]
        M -->|on start:<br/>mem_context| T2[Work]
        M -->|mem_search| T2
    end
```

| Tool | When the agent uses it |
| --- | --- |
| `mem_context` | At the start, or when resuming after a compaction |
| `mem_search` / `mem_get_observation` | When earlier work is referenced |
| `mem_save` | After a decision, a fixed error, a finding or a convention |
| `mem_session_summary` | On close: goal, findings, work done, next steps and files |

## Recommended, not required

Not every environment has Engram, and the project works the same without it. The skill handles it
like this:

```mermaid
flowchart TD
    I[The agent starts] --> Q{Are the Engram<br/>tools available?}
    Q -->|Yes| U[Uses them according to the protocol]
    Q -->|No| N["Reports it once:<br/>«Engram is not available; working with the repository documentation»"]
    N --> D[Whatever is useful to others<br/>is recorded in the documentation]
```

- **If it is available**, the agent uses it without being told.
- **If it is not available**, it reports this **only once** and continues. It does not insist or
  install it.
- To make it mandatory in a profile, state so in the [personal rules](personal-rules.md).

Installation follows the instructions in the
[official repository](https://github.com/Gentleman-Programming/engram), which vary with each version
and each agent.

## Memory and documentation do not compete

| | Engram | Repository documentation |
| --- | --- | --- |
| Who reads it | Only the person who uses it | The whole team |
| Purpose | Keep what the agent learned while working | Rules, decisions and project state |
| Source of truth | No | **Yes** |

What is **not** stored in memory:

- Secrets, credentials or personal data.
- What is already in the repository (code, history, documents): it is linked, not copied.
- Team rules: they go in the documentation, because individual memory is not visible to others.
