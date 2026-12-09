# Delegación: cómo se le encarga trabajo a un agente

Los subagentes son **opcionales** y los define cada persona (en `~/.claude/agents/`,
`.claude/agents/` o el equivalente de su herramienta). Si existen, deben ser genéricos: traen el
*cómo* de su rol y nada de ningún proyecto. Quien los invoca (el orquestador, normalmente la sesión
principal) pone el *qué* y todo el contexto del proyecto en cada encargo. Un encargo sin contexto
produce trabajo genérico; un encargo bien preparado produce trabajo que encaja.

Los agentes que la persona usa en un proyecto se listan en `docs/personal/agentes.md` (no se
versiona), con las reglas del proyecto que se copian en cada encargo.

## Cuándo delegar

Delegar cuando la tarea:

- **satura el contexto**: leer muchos archivos, correr pruebas con salida larga, procesar
  documentos extensos, revisar capturas;
- o **se puede hacer en paralelo** con otra, porque no depende de ella.

No delegar: conversaciones, decisiones, ediciones pequeñas ni nada que necesite una
respuesta de la persona. Un agente arranca sin memoria y gasta recursos; para una lectura
puntual conviene hacerla directo.

Si la tarea tiene vida propia (una rama, un PR, otro repositorio), no es un subagente:
es una **sesión aparte**.

## El encargo (briefing)

El agente no hereda la conversación: el encargo es todo lo que sabe. Un buen encargo contiene
lo siguiente, en el orden que resulte más claro:

- **Objetivo y motivo:** qué se quiere lograr y para qué, en una o dos frases.
- **Contexto del proyecto:** qué leer y dónde (índice de documentación, spec, documento de
  marca, inventario de componentes, capturas de referencia, comandos para ejecutar el proyecto).
- **Reglas del proyecto que aplican:** **copiadas en el encargo**, no solo mencionadas. Ejemplos:
  «partir de los componentes del sistema de diseño», «textos de interfaz en tono neutro», «sin
  fuentes ni scripts de terceros».
- **Restricciones:** qué no modificar, en qué entorno trabajar (solo local) y qué acciones están
  reservadas a la persona (ver `acciones-reservadas.md`).
- **Entregable y formato:** qué devuelve y dónde deja los archivos, si los hay.
- **Criterio de finalización:** cómo se sabe que terminó bien.
- **Si falta información:** devolver preguntas concretas en lugar de suponer el estilo, el
  comportamiento o una decisión de negocio.

El encargo describe qué se necesita, no cómo hacerlo paso a paso: el agente decide el método.

## Lo que devuelve el agente

Un informe **corto**, para no saturar la sesión que lo invocó:

- **Resultado:** lo que se pidió, en pocas líneas.
- **Evidencia:** rutas, números, capturas o el fragmento mínimo necesario.
- **Supuestos:** lo que decidió por su cuenta, para que alguien lo valide.
- **Preguntas o pendientes:** lo que no pudo resolver y por qué.

Quien invoca verifica el resultado antes de darlo por bueno: el informe describe lo que
el agente intentó, no prueba que sea correcto.

## Reglas para todos los agentes

- Leer primero el índice y las reglas del proyecto que recibe en el encargo.
- No ejecutar acciones reservadas (commits, despliegues, migraciones, escrituras en
  servicios remotos, secretos, producción).
- No ampliar el alcance: hacer lo pedido y avisar de lo demás.
- Si dos agentes escriben, que no toquen los mismos archivos.
