# Stack: React (interfaz web con componentes)

Se aplica, **además de `node.md`**, cuando el proyecto tiene interfaz en React (Next.js, Vite,
Remix, o React dentro de una app de escritorio como Tauri o Electron). Si la interfaz usa otro
framework de componentes, estas reglas sirven como guía, adaptando los nombres.

## Componentes

- Componentizar por **responsabilidad de producto** (sección, tabla, fila, filtros, indicadores,
  estados, acciones), no por hiper-atomización.
- Un componente reutilizable no depende del lugar donde se muestra.
- Evitar wrappers o microcomponentes sin comportamiento, semántica o reutilización propia.
- Antes de crear un componente o hook, **revisar el inventario**: no duplicar un mismo primitivo
  en distintos componentes.
- Los valores configurables no se hardcodean en un componente: vienen de datos o configuración.

## Inventario de componentes

- Archivo vivo en `src/components/README.md` (o la ruta del proyecto), desde la plantilla
  `assets/components-README.md`.
- Solo entran piezas usadas en **2 o más lugares**; las de uso único no se listan aunque sean
  genéricas.
- Se actualiza **en el mismo cambio** que agrega, elimina o vuelve reutilizable un componente o
  hook.
- `AGENTS.md` enlaza el inventario en «Documentación».

## Interfaz

Además de las reglas de interfaz del catálogo (`nucleo/consideraciones-tecnicas.md`) y del
`DESIGN.md` del proyecto:

### El modo de una tabla sale de los datos que muestra

- **Regla:** cuando una vista cambia de modo según la consulta (un día frente a un
  período), el modo se decide con los **datos recibidos**, no con el estado del
  selector. Mientras llegan datos nuevos se conservan los anteriores, y por un instante
  selector y datos no coinciden.
- **Por qué:** la tabla dibujaba filas de varios días con el formato de un solo día, con
  claves repetidas y filas viejas colgadas.
- **Cómo comprobarla:** pasar de un período largo a un día y volver: una fila por
  elemento y sin avisos de claves repetidas.

### Un listado nuevo sigue el patrón responsive del resto

- **Regla:** filtros secundarios en una hoja en pantallas pequeñas; tabla o tarjetas según
  el ancho **real de la lista**, no de la ventana; paginación con tope; ningún elemento
  queda solo en su fila con un hueco al lado; las tarjetas conservan las funciones de la
  tabla (selección múltiple y acciones por fila).
- **Por qué:** las pantallas nacían con tabla fija, filtros apilados y listas sin tope.
- **Cómo comprobarla:** abrir a tres anchos (teléfono, tableta, escritorio) y comparar
  columna por columna lo que la tabla permitía.

