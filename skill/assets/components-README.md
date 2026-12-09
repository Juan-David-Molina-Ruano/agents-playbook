# Componentes reutilizables

Este README es un catálogo **vivo**: se actualiza en el mismo cambio que
agrega o elimina un componente o hook reutilizable (ver `docs/estandar/stack-react.md`).
Solo entran aquí piezas usadas en 2 o más lugares;
los componentes de uso único no se listan, aunque estén escritos de forma
genérica.

## `ui/` (primitivas reutilizadas en 2+ lugares)

<!-- ejemplo -->
| Componente | Archivo | Qué hace | Usado en |
|---|---|---|---|
| {{COMPONENT_NAME}} | `ui/{{COMPONENT_FILE}}` | {{COMPONENT_PURPOSE}} | {{USED_IN_LIST}} |

## Formateo y utilidades

Helpers compartidos no-componentes, en `src/lib/` y `src/hooks/`.

<!-- ejemplo -->
| Utilidad | Archivo | Qué hace |
|---|---|---|
| `{{UTIL_NAME}}` | `{{UTIL_FILE}}` | {{UTIL_PURPOSE}} |

## Notas

- Los componentes de uso único quedan excluidos de este catálogo aunque estén
  escritos de forma genérica: cada uno tiene un solo punto de composición
  hoy, así que no aplican como "reutilizables" según la regla de 2+ usos. Si
  en el futuro se usan en un segundo lugar, agregarlos aquí en el mismo
  cambio.
