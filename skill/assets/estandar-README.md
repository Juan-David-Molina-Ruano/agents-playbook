# Reglas estándar de desarrollo

Lo que vale para cualquier persona y cualquier agente que trabaje en este repositorio, sin importar cómo
tenga configurado su entorno. Son **pautas flexibles**: guían cómo desarrollar bien, pero no
frenan el trabajo. Vienen del playbook de trabajo con agentes ([fecha de adopción]).

| Archivo | Para qué |
| --- | --- |
| [`reglas-base.md`](reglas-base.md) | Herramientas e implementación: una sola fuente de verdad, reutilizar, validar entradas |
| [`entrega.md`](entrega.md) | Incrementos, checklists y memoria de fallos |
| [`seguridad.md`](seguridad.md) | Recomendaciones de seguridad y guías que aplican al proyecto |
| [`memoria.md`](memoria.md) | Memoria persistente entre sesiones (Engram): recomendada, no obligatoria |
| [`consideraciones-tecnicas.md`](consideraciones-tecnicas.md) | Errores encontrados al desarrollar y su solución, para no tropezar dos veces |
| `sdd.md`, `pruebas.md` | Cómo se escriben las specs y las convenciones de pruebas, si aplican |
| `stack-<nombre>.md` | Reglas y comandos propios de cada tecnología del proyecto (por ejemplo `stack-node.md`, `stack-react.md`, `stack-rust.md`) |

Cada consideración sigue la forma **Regla / Por qué / Cómo comprobarla**.

## Qué no va aquí

Lo que cambia según la persona y la libertad que le da a su agente (subagentes, acciones
reservadas, explicación de los comandos, tono, specs, pruebas, rigor con dependencias) va en
[`docs/personal/`](../personal/README.md), que no se versiona salvo su README.

Las reglas del proyecto que sí detienen el trabajo están en `AGENTS.md` («Reglas que no se
rompen»), que manda ante cualquier diferencia.
