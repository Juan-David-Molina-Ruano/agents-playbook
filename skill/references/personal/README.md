# Perfil personal

Reglas que dependen de **cómo trabaja la persona** con sus agentes, no del proyecto. Son más
estrictas que el estándar. Con `/playbook personal` se copian a `docs/personal/` del proyecto, que
no se versiona (salvo su README), así cada integrante del equipo puede tener las suyas.

| Archivo | Qué fija |
| --- | --- |
| `reglas-estrictas.md` | Explicar los comandos que modifican algo, commits solo a pedido, preguntar ante ambigüedad, quién ejecuta qué pruebas |
| `acciones-reservadas.md` | Lo que el agente nunca ejecuta (commits, despliegues, migraciones, secretos, producción) y lo que sí puede |
| `delegacion.md` | Cuándo delegar en subagentes y cómo preparar el encargo |
| `cadena-de-suministro.md` | Dependencias, binarios y modelos: auditoría, versiones fijas, hashes, sin red |

Para cambiar el perfil, se editan estos archivos en el repositorio del playbook (ver
`nucleo/mejora-continua.md`), no la copia del proyecto.
