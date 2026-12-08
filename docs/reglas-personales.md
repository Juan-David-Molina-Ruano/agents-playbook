# Reglas personales y subagentes

[← Volver al inicio](../README.md)

Cada persona trabaja distinto: una quiere aprobar cada commit, otra delega en subagentes, otra
exige auditoría de dependencias. Esas preferencias **no son del proyecto**, así que no van al
repositorio. Viven en una carpeta fija que git ignora.

## La carpeta `docs/personal/`

```mermaid
flowchart LR
    A[AGENTS.md<br/>sección «Reglas personales»] -->|si hay archivos,<br/>leerlos| P[docs/personal/]
    P --> R[README.md<br/>✅ versionado]
    P --> X[reglas-estrictas.md<br/>acciones-reservadas.md<br/>agentes.md …<br/>🚫 fuera de git]
```

- **El nombre es fijo:** siempre `docs/personal/`. `AGENTS.md` y `.gitignore` dependen de esa ruta.
- **Solo se versiona el README**, que explica para qué es la carpeta. El resto queda fuera con:

  ```gitignore
  /docs/personal/*
  !/docs/personal/README.md
  ```

- **Cómo llega al agente:** `AGENTS.md` dice «si hay archivos en `docs/personal/`, leerlos además
  de este; si no, trabajar con las reglas flexibles». `CLAUDE.md` no los importa con `@` porque
  pueden no existir.

## El perfil que trae la skill

`/playbook personal` te ofrece copiar estos archivos (eliges cuáles):

| Archivo | Qué define |
| --- | --- |
| `reglas-estrictas.md` | Explicar cada comando, no inventar decisiones, cuándo pedir QA, uso obligatorio de memoria si está disponible |
| `acciones-reservadas.md` | Lo que solo haces tú: commits, publicar, borrar, tocar producción |
| `delegacion.md` | Cómo se delega en subagentes y qué contexto se les pasa |
| `cadena-de-suministro.md` | Convierte en obligatorias las recomendaciones de dependencias (pnpm endurecido, `cargo audit`, `cargo deny`) |

Los editas a tu gusto: son tuyos. Recuerda la regla de oro: **las reglas personales suman
restricciones, nunca aflojan las del proyecto.**

## Subagentes (opcionales)

La skill **no trae ni instala subagentes**. Los creas tú, o le pides al agente que los cree, y la
skill los detecta y los referencia donde corresponde.

Las skills comparten un estándar (`.agents/skills`), pero los subagentes no: cada herramienta usa
su carpeta y su formato.

| Herramienta | Global | Proyecto | Formato |
| --- | --- | --- | --- |
| Claude Code | `~/.claude/agents/` | `.claude/agents/` | Markdown |
| Codex | `~/.codex/agents/` | `.codex/agents/` | TOML |
| OpenCode | `~/.config/opencode/agents/` | `.opencode/agents/` | Markdown |

### ¿Dónde se referencia cada uno?

```mermaid
flowchart TD
    S[Un subagente] --> Q{¿Para qué sirve?}
    Q -->|Conoce este proyecto:<br/>sus reglas, su stack| D[Dedicado]
    Q -->|Es tuyo y genérico| G{¿Aplica a<br/>este proyecto?}
    D --> DA["Vive en el repo (.claude/agents/…)<br/>Se referencia en <b>AGENTS.md</b><br/>Lo usa todo el equipo"]
    G -->|Sí| GA["Vive en tu carpeta global<br/>Se referencia en <b>docs/personal/agentes.md</b>"]
    G -->|No| GN[No se referencia]
```

En `docs/personal/agentes.md` queda una tabla con cada subagente, cuándo se le delega y qué reglas
del proyecto se le copian en el encargo (un subagente no lee `AGENTS.md` por su cuenta). Qué
subagentes aplican lo decides tú: la skill propone y pregunta.

Si agregas o quitas uno, vuelve a correr `/playbook personal`.
