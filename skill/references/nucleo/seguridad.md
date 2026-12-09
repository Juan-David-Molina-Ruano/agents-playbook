# Seguridad

Recomendaciones transversales: valen para cualquier proyecto, stack o infraestructura. **No son
frenos**: el agente las aplica por defecto y, si una no encaja, lo dice y sigue. Lo obligatorio
vive en otro lado: en «Reglas que no se rompen» del `AGENTS.md` (para todo el equipo) o en las
reglas personales (para una persona). Lo propio de una tecnología está en su módulo de
`stacks/`, y lo de una plataforma, en `infra/`.

## Recomendaciones base

### Secretos

- Fuera del repositorio: en `.env` o el gestor del entorno. El repositorio contiene solo los nombres
  (`.env.example`).
- Nunca en registros, mensajes de error, URLs ni respuestas de la aplicación.
- Si un secreto llegó al historial de git, se rota: borrarlo del archivo no alcanza.

### Entradas

- Toda entrada externa (formularios, API, archivos, argumentos, mensajes entre procesos) se valida
  al borde, con el mecanismo que ya use el proyecto, antes de usarla.
- Consultas parametrizadas; nunca construir SQL, comandos de shell ni HTML concatenando texto externo.
- El tipo de un archivo lo dicta la extensión contra una lista permitida, no lo que declara quien
  lo sube (ver `consideraciones-tecnicas.md`).

### Acceso

- Mínimo privilegio: cada usuario, proceso, token y servicio tiene solo los permisos que usa.
- La autorización se comprueba en el servidor (o en el proceso de confianza), en cada operación;
  ocultar un botón no es control de acceso.

### Dependencias

- Pocas y justificadas. Lockfile versionado e instalación exacta de lo que dice el lockfile.
- Auditoría de vulnerabilidades antes de instalar o en CI.
- Las recomendaciones concretas de cada gestor están en su módulo (`stacks/node.md`,
  `stacks/rust.md`). La versión obligatoria, para quien la quiera, está en el perfil personal
  `personal/cadena-de-suministro.md`.

### Datos

- Datos personales y sensibles: solo los necesarios, con un plazo de conservación y en
  almacenamiento privado (ver `consideraciones-tecnicas.md`).
- Registros sin contenido sensible: eventos e identificadores, no datos de las personas.
- Cifrado en tránsito siempre; en reposo, cuando los datos lo justifican.

### Fallos

- Los errores que ve el usuario no revelan detalles internos (rutas, consultas, versiones).
- Ante la duda, la operación falla cerrada (niega), no abierta.

## Qué guía aplicar según el tipo de proyecto

Las guías de OWASP son la referencia. No todas aplican a todo: se elige por tipo de proyecto y se
consulta la **edición vigente** en el sitio de OWASP (cambian con los años).

| Tipo de proyecto | Guía de referencia | Notas |
| --- | --- | --- |
| Aplicación web | OWASP Top 10 (riesgos) y ASVS (requisitos verificables) | La base para cualquier interfaz o backend web |
| API (REST, GraphQL, RPC) | OWASP API Security Top 10 | Autorización por objeto, límites de uso, exposición de datos |
| Escritorio (Tauri, Electron, nativa) | OWASP Desktop App Security Top 10, más lo aplicable del Top 10 web si tiene interfaz web | Comandos o IPC entre interfaz y núcleo como frontera de confianza, almacenamiento local, actualizaciones firmadas, permisos del sistema |
| Móvil | OWASP Mobile Top 10 y MASVS | Almacenamiento en el dispositivo, comunicación, permisos |
| Aplicación con modelos de IA | OWASP Top 10 for LLM Applications | Inyección de instrucciones, datos que salen hacia el modelo, salidas que se ejecutan |
| Herramienta local o CLI | Recomendaciones base de este archivo | Entradas, archivos, permisos del proceso y dependencias son lo principal |

En una spec que afecta a autenticación, autorización, archivos, pagos o datos personales, la sección
«Impacto» menciona qué riesgos de la guía aplicable se consideraron.

## Revisión

Antes de entregar un cambio que afecta a una de esas áreas, revisar el diff contra estas
recomendaciones y la guía que aplica. Si hay una skill o un subagente de revisión de seguridad
disponible, usarlo en vez de improvisar.
