# Reglas personales y subagentes

[← Volver al inicio](../../README.es.md) · [English](../personal-rules.md)

Cada persona trabaja de una forma distinta: una aprueba cada commit, otra delega en subagentes,
otra exige auditoría de dependencias. Esas preferencias **no pertenecen al proyecto**, por lo que no
se incluyen en el repositorio. Se guardan en una carpeta fija que git ignora.

## La carpeta `docs/personal/`

```mermaid
flowchart LR
    A[AGENTS.md<br/>sección «Reglas personales»] -->|si hay archivos,<br/>leerlos| P[docs/personal/]
    P --> R[README.md<br/>✅ versionado]
    P --> X[reglas-estrictas.md<br/>acciones-reservadas.md<br/>agentes.md …<br/>🚫 fuera de git]
```

- **El nombre es fijo:** `docs/personal/`. `AGENTS.md` y `.gitignore` dependen de esa ruta.
- **Solo se versiona el README**, que describe el propósito de la carpeta. El resto se excluye con:

  ```gitignore
  /docs/personal/*
  !/docs/personal/README.md
  ```

- **Cómo llegan al agente:** `AGENTS.md` indica «si hay archivos en `docs/personal/`, leerlos además
  de este; si no, trabajar con las reglas flexibles». `CLAUDE.md` no los importa con `@` porque
  pueden no existir.

## Perfil incluido en la skill

`/playbook personal` ofrece copiar los siguientes archivos (la persona elige cuáles):

| Archivo | Qué define |
| --- | --- |
| `reglas-estrictas.md` | Explicación previa de los comandos que modifican algo, no suponer decisiones, cuándo solicitar QA, uso de memoria si está disponible |
| `acciones-reservadas.md` | Acciones que solo realiza la persona: commits, publicaciones, eliminaciones, cambios en producción |
| `delegacion.md` | Cómo se delega en subagentes y qué contexto se les entrega |
| `cadena-de-suministro.md` | Convierte en obligatorias las recomendaciones sobre dependencias (pnpm endurecido, `cargo audit`, `cargo deny`) |

Cada persona puede editarlos libremente. El principio que se mantiene: **las reglas personales
añaden restricciones; nunca flexibilizan las del proyecto.**

## Subagentes (opcionales)

La skill **no incluye ni instala subagentes**. Los crea la persona, directamente o a través del
agente, y la skill los detecta y los referencia donde corresponde.

Las skills comparten un estándar (`.agents/skills`), pero los subagentes no: cada herramienta usa
su propia carpeta y su propio formato.

| Herramienta | Global | Proyecto | Formato |
| --- | --- | --- | --- |
| Claude Code | `~/.claude/agents/` | `.claude/agents/` | Markdown |
| Codex | `~/.codex/agents/` | `.codex/agents/` | TOML |
| OpenCode | `~/.config/opencode/agents/` | `.opencode/agents/` | Markdown |

### Dónde se referencia cada uno

```mermaid
flowchart TD
    S[Un subagente] --> Q{¿Cuál es su alcance?}
    Q -->|Conoce este proyecto:<br/>sus reglas, su stack| D[Dedicado]
    Q -->|Es personal y genérico| G{¿Aplica a<br/>este proyecto?}
    D --> DA["Se guarda en el repositorio (.claude/agents/…)<br/>Se referencia en <b>AGENTS.md</b><br/>Lo usa todo el equipo"]
    G -->|Sí| GA["Se guarda en la carpeta global<br/>Se referencia en <b>docs/personal/agentes.md</b>"]
    G -->|No| GN[No se referencia]
```

`docs/personal/agentes.md` contiene una tabla con cada subagente, en qué casos se le delega y qué
reglas del proyecto se copian en el encargo (un subagente no lee `AGENTS.md` por su cuenta). La
persona decide qué subagentes aplican; la skill propone y consulta.

Al agregar o quitar un subagente, se vuelve a ejecutar `/playbook personal`.
