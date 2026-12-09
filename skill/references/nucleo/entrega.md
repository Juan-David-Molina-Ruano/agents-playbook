# Entrega

Cómo se entrega el trabajo. Son pautas para avanzar con libertad, no frenos: lo que limita lo
que un agente puede ejecutar (despliegues, migraciones, commits, secretos) depende de cada
persona y vive en sus reglas personales (ver `AGENTS.md`).

- Entregar en **incrementos pequeños y verificables**, cada uno demostrable antes del siguiente.
- Al terminar una tarea, actualizar su checklist documental. Estados: `[ ]` pendiente,
  `[>]` en progreso, `[x]` terminado, `[!]` bloqueado (con el bloqueo anotado en la spec).
- **No marcar como terminado** lo que no se validó: ni decisiones, ni validaciones externas, ni
  despliegues pendientes. Mantener los checklists cortos y ligados a entregables funcionales, no
  a cada archivo técnico. Actualizarlos durante el trabajo, no solo al final.
- Si la spec marca algo como pendiente de decisión, no inventar el comportamiento.
- Calidad automática: el linter, el formateo y los chequeos de tipos se corren antes de entregar.
  Si el proyecto tiene hooks que los exigen al confirmar un cambio, no se saltean.
- En comentarios de revisión, no etiquetar bots que disparan una revisión por cada mención y
  gastan créditos; lo pide la persona cuando lo necesite.

## Tareas largas o sin supervisión

Cuando un agente trabaja durante mucho tiempo o sin una persona atenta (ejecuciones programadas,
lotes, integración continua):

- **Límites reales y visibles.** Indicarle el tiempo y el presupuesto de tokens disponibles, y si
  debe terminar rápido o puede usar todo lo disponible. Un agente que no conoce el límite calcula
  mal su ritmo.
- **Límites acordes a la tarea.** Un presupuesto insuficiente no ahorra: el agente deja la tarea a
  medias y produce notas de traspaso que nadie retoma. Los límites estrictos se mantienen como
  respaldo, no como forma de acortar el trabajo.
- **Canal para reportar problemas.** Darle un lugar donde informar fallos de la tarea o del entorno
  (un archivo que falta, una credencial que no funciona, una herramienta que falla sin error), por
  ejemplo un archivo de incidencias o una nota en la spec. Esos reportes sirven también como
  evidencia de lo ocurrido.
- **Paradas que se deben evitar.** Si el agente tiende a detenerse antes de tiempo, nombrar los
  tipos de parada que no corresponden (por ejemplo, pedir confirmación para pasos ya aprobados),
  manteniendo las aprobaciones que sí son obligatorias.

## Memoria de fallos

Cuando algo se rompe por una falta de contexto que se podía prever, la regla corta que lo habría
evitado se agrega a la documentación, no solo a la memoria de la sesión:

- Si el principio sirve en cualquier proyecto: `consideraciones-tecnicas.md`.
- Si depende de la tecnología o del dominio del proyecto: la documentación de ese proyecto.

El detalle completo del caso va en la memoria de sesión o en el documento del módulo; aquí y allí
solo la regla accionable.
