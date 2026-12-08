# Cerebro del proyecto (módulo opcional)

Carpeta `docs/brain/` versionada que guarda el **estado del proyecto** para cualquier persona o
agente, sin depender de la memoria de nadie. Conviene cuando trabaja un equipo, cuando hay muchas
decisiones de arquitectura o proveedor, o cuando el proyecto se retoma después de semanas.

## Archivos (plantillas en `assets/cerebro/`)

| Archivo | Qué guarda |
| --- | --- |
| `CONTEXTO.md` | Qué es, para quién, personas, stack, integraciones, reglas de producto, «el proyecto fracasa si…», preguntas abiertas. Corto y con fecha |
| `bitacora.md` | Lo que pasa, lo más reciente arriba: `## AAAA-MM-DD` y viñetas `[quién] qué pasó → enlace` |
| `decisiones/` | Un ADR por decisión (`NNNN-titulo.md` desde `0000-plantilla.md`) e índice en su `README.md` |
| `plan.md` | Alcance, arquitectura, fases con casillas y verificación |

## Cómo se conecta

- `CLAUDE.md` importa `@docs/brain/CONTEXTO.md` además de `@AGENTS.md`.
- `AGENTS.md` lleva la sección «Cerebro del proyecto»: qué leer al empezar y qué actualizar al
  terminar.
- **Regla que no se rompe** (va en `AGENTS.md`): un cambio no está terminado hasta que el cerebro
  queda al día en el mismo cambio (bitácora, ADR con su índice, casillas del plan y `CONTEXTO.md`
  con su fecha).

## ADRs

- Una decisión, un archivo de 10 a 20 líneas. Si es más largo, probablemente son dos.
- Estados: `Propuesta` → `Aceptada` | `Rechazada` | `Reemplazada por NNNN`.
- Las decisiones viejas no se borran: se marcan como reemplazadas.
- Entran: arquitectura, proveedor, regla de negocio que afecta al código y los «no vamos a hacer X».

## Sin cerebro

Si el proyecto no lo usa, las decisiones van en la documentación de cada tema (`docs/<tema>/`),
como hasta ahora.
