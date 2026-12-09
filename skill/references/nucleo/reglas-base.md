# Reglas base de desarrollo

Reglas de desarrollo que valen en cualquier repositorio: cómo elegir herramientas y cómo se
implementa. Son pautas, no frenos; no reemplazan el criterio de quien desarrolla.

## Herramientas

- Si el agente tiene **skills** disponibles, revisar si alguna ya cubre el trabajo
  (procesar PDF o planillas, revisar código, etc.) y usarla en vez de improvisar con
  comandos sueltos.
- Si hace falta saber cómo usar una librería, un framework o un servicio y no alcanza
  con el código y la documentación del proyecto, consultar la **documentación oficial
  actualizada** (por ejemplo, con una herramienta de documentación) en vez de asumir por
  memoria: puede estar desactualizada respecto de la versión instalada.
- **No instalar una dependencia de forma preventiva ni para dejarla lista a futuro.** Se
  instala solo lo que la tarea actual usa, y se integra en esa misma tarea.

## Implementación

- Identificar primero el **estado actual** y el **delta** que se va a introducir.
- Una sola fuente de verdad para tipos, catálogos, mapeos, cálculos, estados y permisos.
  No duplicar fetches, handlers ni transformaciones por cada vista.
- Reutilizar lo existente antes de crear una alternativa paralela. Extraer una pieza
  reutilizable cuando hay una repetición real o una responsabilidad clara, no de forma
  preventiva. Si la tarea es «que B funcione igual que A», la repetición ya está dada:
  extraer lo compartido en vez de copiar.
- Mantener separadas las capas de datos, reglas de dominio y representación.
- Los valores configurables (catálogos, límites, usuarios autorizados) vienen de datos
  o configuración administrables; no se hardcodean en un componente.
- Todo endpoint o entrada nueva que reciba datos **valida** lo que recibe, con el
  mecanismo que ya use el proyecto, antes de escribir.
- Verificar con el código real, no por estimación visual: al hacer que una pantalla se parezca a otra,
  leer los puntos de corte, alturas y condiciones de la original.
- Las estimaciones son rangos orientativos, sujetos a datos, diseño, revisión y validación.
