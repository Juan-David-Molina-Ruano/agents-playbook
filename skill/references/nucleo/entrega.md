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

## Memoria de fallos

Cuando algo se rompe por una falta de contexto que se podía prever, la regla corta que lo habría
evitado se agrega a la documentación, no solo a la memoria de la sesión:

- Si el principio sirve en cualquier proyecto: `consideraciones-tecnicas.md`.
- Si depende de la tecnología o del dominio del proyecto: la documentación de ese proyecto.

El detalle completo del caso va en la memoria de sesión o en el documento del módulo; aquí y allí
solo la regla accionable.
