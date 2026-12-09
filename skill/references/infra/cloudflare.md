# Proveedor: Cloudflare (Workers, D1, KV, R2)

Complementa `nucleo/despliegue.md` (reglas transversales). Los comandos usan Wrangler; verificar su sintaxis en la
documentación oficial de la versión instalada antes de escribirlos en un runbook.

## Comandos para el runbook

| Paso del runbook | Comando |
| --- | --- |
| Identidad del CLI | `wrangler whoami` (cuenta y correo; comparar con `environment.md`) |
| Migraciones pendientes | `wrangler d1 migrations list <BASE> --remote` |
| Respaldo de la base | `wrangler d1 export <BASE> --remote --output=backups/<entorno>-<fecha>.sql` |
| Aplicar migraciones | `wrangler d1 migrations apply <BASE> --remote` |
| Validación en seco | `wrangler deploy --dry-run` (con `--env <entorno>` si aplica) |
| Despliegue | `wrangler deploy` (con `--env <entorno>` si aplica) |
| Verificación | `wrangler deployments list` · `wrangler tail` para ver registros |
| Reversa (solo si la persona la pide) | `wrangler rollback` |

Envolverlos en scripts de un solo propósito por entorno (`deploy:prod`, `db:migrate:list:prod`,
`db:export:prod`…).

## Ficha de recursos (`environment.md`)

Account ID, Workers (nombre, archivo `wrangler.jsonc`/`wrangler.toml`, qué hace), D1 (binding,
`database_name`, `database_id`, carpeta de migraciones), KV (binding, namespace id), R2 (bucket) y
nombres de variables y secretos (`wrangler secret`), nunca sus valores.

## Cuidados propios

- **Cuentas separadas:** el paso «Comparativa dev vs prod» se agrega solo si dev y prod son
  cuentas distintas (distinto Account ID). Con la misma cuenta y recursos distintos, se verifica
  el `--env` y los ids de la ficha.
- `--remote` opera sobre la base real; sin él, Wrangler opera sobre la copia local. Un comando remoto
  nunca lo ejecuta el agente.
- Los secretos se cargan con `wrangler secret put` por la persona; el agente solo los nombra.
