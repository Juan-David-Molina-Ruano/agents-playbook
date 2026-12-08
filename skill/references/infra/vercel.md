# Proveedor: Vercel

Complementa `nucleo/despliegue.md` (reglas transversales). Los comandos usan la CLI de Vercel; verificar su sintaxis en la
documentación oficial de la versión instalada antes de escribirlos en un runbook.

## Comandos para el runbook

| Paso del runbook | Comando |
| --- | --- |
| Identidad del CLI | `vercel whoami` y `vercel project ls` / revisar `.vercel/project.json` (equipo y proyecto vinculados) |
| Variables del entorno | `vercel env ls <entorno>` (solo nombres; comparar con `environment.md`) |
| Compilación local idéntica | `vercel build --prod` (o sin `--prod` para preview) |
| Validación previa | desplegar primero como **preview**: `vercel deploy --prebuilt` y probar esa URL |
| Despliegue a producción | `vercel deploy --prebuilt --prod`, o `vercel promote <url-preview>` |
| Verificación | `vercel inspect <url>` · `vercel logs <url>` |
| Reversa (solo si la persona la pide) | `vercel rollback` |

## Base de datos

Vercel no gestiona las migraciones del proyecto: el respaldo y las migraciones se hacen con la
herramienta de la base de datos (un servicio gestionado o una base propia) y se documentan en el runbook con sus
comandos. El orden transversal no cambia: respaldo → migraciones → despliegue.

## Ficha de recursos (`environment.md`)

Equipo y proyecto de Vercel, dominios por entorno (production, preview, development), integración
con git (qué rama despliega a producción) y nombres de variables por entorno, nunca sus valores.

## Cuidados propios

- **Despliegue automático por git:** si el proyecto está conectado a un repositorio, un push a la
  rama de producción despliega solo. Eso convierte el push en una acción reservada; el runbook lo
  deja dicho.
- Las variables se definen por entorno; una variable que falta en production no falla en preview.
  Comparar `vercel env ls` de ambos antes de promover.
