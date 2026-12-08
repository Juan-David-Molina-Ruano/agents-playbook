# Reglas estrictas (perfil personal)

Reglas que dependen de cómo trabaja la persona con sus agentes. Suman restricciones a las del
estándar; nunca aflojan las «Reglas que no se rompen» del `AGENTS.md`.

- Antes de ejecutar un comando, explicar en una frase qué hace, si solo lee o si modifica algo, y
  recién después correrlo. Vale también para los de solo lectura.
- Confirmar cambios (`commit`) solo cuando la persona lo pide.
- Si al implementar aparece algo que la spec no define o que admite más de una lectura (una regla
  de negocio, un texto, un caso borde, un dato), detenerse y preguntarle a la persona antes de seguir.
  No se resuelve suponiendo. Cuando responda, se anota la decisión en la spec (en "Supuestos y
  dudas") y se continúa.
- Las pruebas unitarias y los chequeos estáticos los puede correr el agente. Las pruebas de punta
  a punta que usan una sesión real las corre la persona, salvo que indique lo contrario.
- Si la persona tiene un subagente de QA, prueba flujos en el navegador contra los escenarios de la spec, solo en local, y
  devuelve «pasa» o «falla» con evidencia por escenario.
- Acciones reservadas, delegación y dependencias: ver `acciones-reservadas.md`, `delegacion.md` y `cadena-de-suministro.md` en
  esta carpeta.
- Memoria persistente: para esta persona Engram es obligatorio cuando está disponible. Seguir
  siempre el protocolo de `docs/estandar/memoria.md` (contexto al empezar, guardar decisiones y hallazgos al
  momento, resumen al cerrar). Si no está disponible en la sesión, avisarlo al empezar.
