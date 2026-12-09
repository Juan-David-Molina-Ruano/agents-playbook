# Memoria persistente (recomendada)

La documentación del repositorio (`docs/`, `AGENTS.md`, el cerebro si se usa) es **siempre la
fuente de verdad**. Una memoria persistente entre sesiones la complementa: guarda lo que el agente
descubre, decide o corrige, y lo recupera en la próxima sesión o tras una compactación del
contexto.

La recomendada es **Engram** ([repositorio oficial](https://github.com/Gentleman-Programming/engram)).
Es una **recomendación, no un requisito**: no todas las personas la tienen instalada, y el proyecto
funciona igual sin ella. Instalarla y configurarla es decisión de cada persona (para quien la quiera
obligatoria, se anota en sus reglas personales).

## Al empezar: detectar

El agente revisa si tiene disponibles las herramientas de Engram (`mem_context`, `mem_search`,
`mem_save`, `mem_session_summary`, a veces con un prefijo del servidor o del plugin).

- **Si las tiene:** las usa según el protocolo de abajo.
- **Si no las tiene:** lo dice **una vez** («No tengo Engram disponible; trabajo solo con la
  documentación del repositorio») y sigue. No insiste, no lo instala ni lo pide en cada respuesta. Lo que
  habría guardado en la memoria y valga para otros va a la documentación (bitácora, ADR,
  consideraciones técnicas).

## Protocolo con Engram

- **Al empezar o retomar** (también después de una compactación): `mem_context` para lo reciente
  del proyecto; ante una referencia a trabajo anterior, `mem_search` y, si hace falta el detalle,
  `mem_get_observation`.
- **Durante el trabajo, sin esperar a que se lo pidan:** `mem_save` inmediatamente después de una
  decisión, un error corregido, un hallazgo, una convención o un cambio de configuración. Contenido
  corto: qué, por qué, dónde y qué se aprendió.
- **Conflictos:** si `mem_save` informa que la memoria nueva puede contradecir otra, resolverlo
  con la herramienta de juicio de Engram; si la confianza es baja o reemplaza una decisión de
  arquitectura, preguntarle a la persona.
- **Al cerrar** una tarea o sesión: `mem_session_summary` con objetivo, hallazgos, lo hecho, los
  siguientes pasos y los archivos relevantes.
- La memoria es contabilidad interna: la respuesta a la persona se da completa igual.

## Qué no va a la memoria

- Secretos, credenciales o datos personales.
- Lo que ya está en el repositorio (código, historial de git, documentos): se enlaza, no se copia.
- Reglas del equipo: van a la documentación versionada, porque la memoria de una persona no la ven
  los demás.
