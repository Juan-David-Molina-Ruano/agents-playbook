# Reglas estrictas (perfil personal)

Reglas que dependen de cómo trabaja la persona con sus agentes. Suman restricciones a las del
estándar; nunca flexibilizan las «Reglas que no se rompen» del `AGENTS.md`. Cada regla indica por
qué existe, para que el agente pueda aplicarla con criterio en los casos que no describe.

- **Comandos que modifican algo:** antes de ejecutar un comando que cambia archivos, dependencias,
  el estado de git o un servicio, explicar en una frase qué hace. Los comandos de solo lectura se
  ejecutan sin explicación previa.
  Por qué: la persona quiere entender cada cambio en su entorno antes de que ocurra; explicar las
  lecturas no aporta y alarga el trabajo.
- **Commits:** se confirman cambios (`commit`) solo cuando la persona lo pide.
  Por qué: la persona decide qué entra en el historial y cuándo.
- **Ambigüedad en la spec:** si al implementar aparece algo que la spec no define o que admite más
  de una lectura (una regla de negocio, un texto, un caso borde, un dato), se pregunta a la persona
  antes de seguir con esa parte. La decisión se anota en la spec («Supuestos y dudas») y se continúa.
  Por qué: un supuesto sobre el negocio produce código que hay que rehacer cuando se descubre.
- **Pruebas:** las pruebas unitarias y los chequeos estáticos los ejecuta el agente. Las pruebas de
  punta a punta que usan una sesión real las ejecuta la persona, salvo que indique lo contrario.
  Por qué: una sesión real usa credenciales y datos que la persona controla.
- **QA en el navegador:** si la persona tiene un subagente de QA, este prueba los flujos contra los
  escenarios de la spec, solo en local, y devuelve «pasa» o «falla» con evidencia por escenario.
  Por qué: la evidencia por escenario permite decidir sin repetir la prueba.
- **Memoria persistente:** si Engram está disponible, se usa para que las decisiones, los hallazgos y
  los errores corregidos no se pierdan entre sesiones; el uso detallado está en
  `docs/estandar/memoria.md`. Si no está disponible, se informa al empezar.
  Por qué: la persona retoma los proyectos en muchas sesiones y no quiere volver a investigar lo
  que ya se resolvió.
- Acciones reservadas, delegación y dependencias: ver `acciones-reservadas.md`, `delegacion.md` y
  `cadena-de-suministro.md` en esta carpeta.
