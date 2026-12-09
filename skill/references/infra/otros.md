# Proveedor: otros

Para un proveedor sin módulo propio, elaborar el runbook con la estructura transversal de
`assets/deploy/runbook.md` y llenar cada paso con los comandos oficiales del proveedor,
consultando su documentación actualizada:

| Paso | Qué buscar en la documentación del proveedor |
| --- | --- |
| Identidad del CLI | comando que muestra la cuenta o el proyecto activo |
| Migraciones y respaldo | herramienta de la base de datos (no siempre la del proveedor) |
| Validación en seco | despliegue de prueba, preview o `--dry-run` |
| Despliegue | comando por entorno |
| Verificación | versiones activas y registros |
| Reversa | volver a la versión anterior |

Si un paso no existe en ese proveedor, el runbook lo dice explícitamente en vez de omitirlo.
Si el proveedor se usa en más de un proyecto, crear su módulo en `infra/` del repositorio del
playbook (ver `nucleo/mejora-continua.md`).

**Sin despliegue** (herramienta local, binario, librería): no hay runbook; `AGENTS.md` documenta
cómo se compila, se empaqueta y se instala, y publicar una versión queda reservado a la persona.
