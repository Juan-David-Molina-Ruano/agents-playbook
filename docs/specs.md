# Specs

[← Back to home](../README.md) · [Español](es/specs.md)

A spec describes **what** will be built and **how to know it is right**, before any code is written.
With it, the agent and the person work from the same definition, and any task can be requested with
a short sentence: "implement SPEC-0007".

## Location

```
docs/specs/
  README.md                    index + next free ID
  0001-audio-capture/
    spec.md                    the spec, with YAML metadata
    plan.md                    implementation plan (optional)
    referencias/               source material (optional)
  0002-export-meetings/
    spec.md
```

- The ID is `SPEC-NNNN`, sequential. **It is never reused**, even if the spec is discarded.
- `/playbook spec <topic>` takes the next free ID, creates the folder and adds it to the index.

## Metadata

Every `spec.md` starts with a YAML block. It makes it possible to filter, sort and see the state of
each spec at a glance. The keys and state values keep their Spanish names in every language,
because the skill relies on them:

```yaml
---
id: SPEC-0007
titulo: Export meetings to PDF
descripcion: Exports a meeting with its curated notes to a PDF.
estado: borrador
prioridad: media
creada: 2026-12-08
actualizada: 2026-12-08
responsable: product owner
origen: planning meeting
relacionadas: [SPEC-0002]
reemplazada_por:
---

# SPEC-0007: Export meetings to PDF
```

## Lifecycle

| State | Meaning |
| --- | --- |
| `borrador` | Draft |
| `en-revision` | In review |
| `aprobada` | Approved |
| `en-progreso` | In progress |
| `bloqueada` | Blocked |
| `completada` | Completed |
| `descartada` | Discarded |
| `reemplazada` | Superseded |

```mermaid
stateDiagram-v2
    [*] --> borrador: /playbook spec
    borrador --> en_revision: no blocking questions
    en_revision --> borrador: changes needed
    en_revision --> aprobada: the person approves
    aprobada --> en_progreso: implementation starts
    en_progreso --> bloqueada: something external is missing
    bloqueada --> en_progreso: the block is resolved
    en_progreso --> completada: scenarios pass
    borrador --> descartada
    aprobada --> reemplazada: another spec replaces it
    completada --> [*]
    descartada --> [*]
    reemplazada --> [*]
```

| Transition | Who makes it |
| --- | --- |
| `borrador` → `en-revision` | The agent, when no blocking questions remain |
| `en-revision` → `aprobada` | **Only the person** |
| `aprobada` → `en-progreso` → `completada` | The agent, while implementing and verifying |
| `bloqueada`, `descartada`, `reemplazada` | The agent proposes, the person confirms |

## From idea to code

```mermaid
sequenceDiagram
    actor P as Person
    participant A as Agent
    participant R as Repository
    P->>A: /playbook spec export-meetings
    A->>R: creates SPEC-0007 (borrador)
    A->>P: questions: [DUDA: … — responde: persona]
    P->>A: answers
    A->>R: estado: en-revision
    P->>A: approved
    P->>A: implement SPEC-0007
    A->>R: code + tests for the scenarios
    A->>R: estado: completada
```

Open questions are not filled in with assumptions: they stay marked as
`[DUDA: … — responde: persona]` until someone answers them. If the spec comes from a transcript or a
document, it starts from that material, which is stored in `referencias/`.

The guide for writing a spec is `skill/references/nucleo/sdd.md` (in Spanish).
