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

## Encargos a agentes

Cómo se escribe una instrucción para un agente, ya sea en una spec, en el `AGENTS.md`, en una
regla o en un encargo a un subagente. Los modelos actuales planifican, verifican su trabajo y
deciden cuándo delegar sin que se les indique; la estructura que compensaba esas carencias en
modelos anteriores hoy limita el resultado y aumenta el costo.

- **Objetivo, motivo y criterio de finalización.** Indicar qué se quiere, para qué y cómo se sabe
  que está terminado. El método lo decide el agente.
- **Pasos solo cuando el orden importa.** Una secuencia se prescribe únicamente si su orden o su
  completitud son necesarios (por ejemplo, el respaldo antes de una migración). En otro caso, se
  enumera lo que debe cumplirse.
- **Sin refuerzos.** No usar mayúsculas ni términos como «IMPORTANTE», «CRÍTICO» o «SIEMPRE» para
  pedir más cuidado: el agente lo interpreta como señal de esfuerzo extra y añade trabajo
  innecesario. Si un resultado es superficial, se ajusta el nivel de esfuerzo del agente o se
  aclara el objetivo.
- **Sin rituales de verificación.** No pedir «revisar dos veces» ni revisiones intermedias por
  cada paso. Se verifica el trabajo terminado contra el criterio de finalización y, si falla, se
  devuelve el fallo concreto.
- **Reglas que se adaptan al contexto.** Preferir reglas que remitan al código existente («seguir
  la densidad de comentarios, los nombres y el estilo del código que rodea el cambio») a reglas
  fijas («no escribir comentarios»).
- **Cada regla dice cuándo aplica y por qué.** Una regla sin motivo no se puede aplicar con
  criterio en los casos que no describe. Las reglas que ya no corresponden se eliminan.
- **Se mantienen los límites duros:** acciones reservadas a la persona, aprobaciones obligatorias,
  datos de producción y secretos. Ninguna de estas pautas los flexibiliza.
