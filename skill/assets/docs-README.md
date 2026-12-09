# Índice de documentación

Punto de entrada para agentes y personas. Indica qué documentación está **vigente** (se
trabaja hoy) y cuál está **cerrada** (requerimientos ya implementados y validados).

## Requerimiento vigente

| Carpeta | Tema | Estado |
| ------- | ---- | ------ |
| [`carpeta/`](carpeta/) | [tema] | [alcance, avance y qué falta] |

Leer solo esta carpeta para el trabajo en curso.

## Requerimientos cerrados (no releer)

Estos requerimientos están **completados**. No hace falta leerlos para trabajar en lo
vigente. Consultarlos solo si una tarea afecta directamente a ese módulo, y entonces
preferir el código y las migraciones como fuente de verdad.

| Carpeta | Tema |
| ------- | ---- |
| [`carpeta/`](carpeta/) | [tema] |

## Transversal

- [`estandar/`](estandar/): reglas de desarrollo (núcleo y stacks), seguridad y
  consideraciones técnicas.
- [`deploy/`](deploy/): runbooks y fichas de cada entorno, si hay despliegue.
- [`personal/`](personal/README.md): reglas de cada persona (no se versionan).
- [`brain/`](brain/): contexto, bitácora, decisiones y plan, si se usa el cerebro.

## Cómo se organiza `docs/`

Los documentos van agrupados por tema en subcarpetas, no sueltos en la raíz. Cada tema
tiene un `README.md` (alcance y orden de lectura) y un documento de contexto y
decisiones. Si el tema es nuevo, se crea una carpeta.
