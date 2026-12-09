# Cómo funciona

[← Volver al inicio](../../README.es.md) · [English](../how-it-works.md)

Principio central: **lo que aplica a todos se escribe una sola vez, y lo que depende de un factor concreto se ubica en su
propio módulo**. De este modo la skill se adapta a cada proyecto sin duplicar reglas.

![Estructura de la skill y lo que deja en un proyecto](../img/estructura.svg)

## Los cuatro segmentos de la skill

| Segmento | Carpeta | Contenido | Aplicación |
| --- | --- | --- | --- |
| **Núcleo** | `skill/references/nucleo/` | Reglas base, entrega por incrementos, seguridad, memoria, specs, pruebas, reglas de despliegue, cerebro del proyecto y el catálogo de lecciones aprendidas | Siempre |
| **Personal** | `skill/references/personal/` | Reglas estrictas, acciones reservadas a la persona, delegación, control de dependencias | Si la persona lo pide |
| **Stacks** | `skill/references/stacks/` | `node`, `react`, `rust`, `otros` | Según la tecnología |
| **Infra** | `skill/references/infra/` | `cloudflare`, `vercel`, `otros` | Según dónde se despliega |

Los módulos se combinan según lo que detecta el diagnóstico:

```mermaid
flowchart LR
    subgraph P1[Web Next.js en Vercel]
        a1[núcleo] --- a2[node] --- a3[react] --- a4[vercel]
    end
    subgraph P2[App de escritorio Tauri]
        b1[núcleo] --- b2[rust] --- b3[node] --- b4[react]
    end
    subgraph P3[CLI en Rust, sin despliegue]
        c1[núcleo] --- c2[rust]
    end
```

## De la skill al proyecto

La skill no queda como dependencia: **escribe todo dentro del proyecto**, para que el repositorio
funcione aunque nadie la tenga instalada. Cada segmento se traslada a una ubicación concreta:

```mermaid
flowchart LR
    NU[núcleo] --> E[docs/estandar/]
    ST[stacks] --> E2[docs/estandar/stack-*.md]
    IN[infra] --> D[docs/deploy/]
    PE[personal] --> PP[docs/personal/<br/>fuera de git]
    AS[plantillas] --> AG[AGENTS.md · CLAUDE.md<br/>docs/specs · docs/brain]
```

Estructura típica resultante:

```
AGENTS.md                 reglas del proyecto; lo leen todos los agentes
CLAUDE.md                 importa AGENTS.md (Claude Code)
docs/
  README.md               índice: qué está vigente y qué está cerrado
  estandar/               reglas de desarrollo (núcleo + stack-<nombre>.md)
  deploy/                 runbooks y fichas por entorno (si hay despliegue)
  specs/                  SPEC-0001, SPEC-0002…
  brain/                  contexto, bitácora, decisiones (opcional)
  personal/               reglas de cada persona (solo el README se versiona)
DESIGN.md                 si hay interfaz
```

## Tres capas de reglas

El agente lee tres capas de reglas. Ante un conflicto, prevalece la más específica:

```mermaid
flowchart TB
    PR["<b>Proyecto</b><br/>«Reglas que no se rompen» en AGENTS.md<br/>Lo que nunca se negocia"]
    PE["<b>Personal</b><br/>docs/personal/<br/>Restricciones de cada persona"]
    ES["<b>Estándar</b><br/>docs/estandar/<br/>Pautas flexibles"]
    PR -->|manda sobre| PE -->|manda sobre| ES
```

- **Estándar:** pautas flexibles. El agente trabaja con autonomía dentro de ellas.
- **Personal:** cada persona **suma** restricciones (por ejemplo, «no hacer commits»). Nunca flexibiliza
  las del proyecto.
- **Proyecto:** pocas reglas duras, propias del dominio («los datos no salen del equipo»).

## Despliegue en dos capas

Las reglas de despliegue también se separan. Lo transversal aplica a cualquier proveedor; lo
específico se ubica en el módulo del proveedor:

| Capa | Ejemplos | Dónde |
| --- | --- | --- |
| Transversal | Un runbook por entorno, comprobar antes y después, plan de vuelta atrás, secretos fuera del repositorio | `nucleo/despliegue.md` |
| Proveedor | Comandos de `wrangler` o de `vercel`, variables, dominios | `infra/<proveedor>.md` |

## Seguridad: recomendaciones, no obligaciones

`docs/estandar/seguridad.md` incluye una base (secretos, validación de entradas, control de acceso,
dependencias, datos, manejo de fallos) y una tabla de qué guía OWASP aplica según el tipo de
proyecto: web, API, escritorio, móvil o aplicaciones con LLM. La skill deja solo las filas que
aplican. Endurecer la cadena de suministro (pnpm o cargo) se recomienda; solo es obligatorio si
el perfil personal lo pide.

## Principios

- **No sobrescribe lo existente:** fusiona e informa de las contradicciones.
- **Datos reales o pendientes:** lo que no se deduce del código queda marcado; no se supone.
- **Primero el plan:** nada se escribe sin aprobación.
