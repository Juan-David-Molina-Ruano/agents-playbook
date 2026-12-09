# Despliegue: runbooks manuales

Idea central: **el agente nunca despliega, nunca aplica migraciones ni gestiona secretos**. Cuando
la persona pide desplegar, el agente responde con los comandos exactos del runbook del entorno, en
orden, listos para copiar y pegar, y la persona los ejecuta. Si el runbook no existe o está
desactualizado, avisa y no inventa comandos.

## Dos capas

| Capa | Archivo | Qué contiene |
| --- | --- | --- |
| **Transversal** | este archivo | Reglas que valen en cualquier proveedor: quién despliega, estructura del runbook, respaldo, validación en seco, verificación, ficha de recursos sin secretos, scripts de un solo propósito |
| **Proveedor** | `infra/<proveedor>.md` (`cloudflare.md`, `vercel.md`; para otro, `otros.md`) | Comandos concretos de identidad, migraciones, respaldo, validación, despliegue y reversa, y los cuidados propios de esa plataforma |

Al escribir un runbook se parte de `assets/deploy/runbook.md` (estructura transversal) y se llenan
los `[comandos]` con el módulo del proveedor. Si el proyecto despliega en varios (por ejemplo, la
web en Vercel y una base o un worker en Cloudflare), se cargan los módulos de cada uno y el runbook
indica a qué proveedor pertenece cada paso. Cambiar de proveedor reemplaza el módulo, no las reglas.

## Qué se deja en el proyecto

1. **Un runbook por entorno** en `docs/deploy/<entorno>-deploy-runbook.md` (plantilla
   `assets/deploy/runbook.md`), con esta forma: Objetivo → Recursos → Preflight (identidad del
   CLI, migraciones pendientes, estado del repositorio, compilación) → Respaldo obligatorio (si hay una
   base real en ese entorno) → Validación en seco → Despliegue → Verificación posterior → Notas →
   Registro de despliegues.
2. **Paso «Comparativa dev vs prod»** en el preflight **solo** cuando dev y prod son cuentas del
   proveedor realmente separadas. Si es la misma cuenta o no hay dev real, no se agrega.
3. **Ficha de recursos** `docs/deploy/environment.md` (o una por entorno; plantilla
   `assets/deploy/environment.md`): cuenta, servicios, base de datos, cachés y **nombres** de
   variables. Nunca valores secretos: solo identificadores para comparar contra lo real.
4. **Scripts de un solo propósito** por entorno y acción (`build:prod`, `deploy:prod`,
   `db:migrate:list:prod`, o su equivalente en el stack), en vez de uno que encadene compilación,
   migraciones y despliegue sin una pausa humana entre pasos.
5. En `AGENTS.md`, la lista de runbooks por entorno dentro de «Acciones reservadas: comandos
   concretos».

## Antes de escribir, preguntar

1. ¿Un solo entorno (solo prod) o dev y prod separados?
2. Si hay dev y prod, ¿son cuentas del proveedor separadas o la misma con recursos distintos?
3. ¿Qué proveedor y qué comandos de compilar, migrar y desplegar existen hoy?

Lo que no se sepa queda como `[pendiente: …]`.

## Proyecto sin despliegue

Si el proyecto corre solo en local (una herramienta personal, un binario), no se crean runbooks.
En su lugar, `AGENTS.md` documenta cómo se compila y se instala, y la sección «Acciones
reservadas» dice que publicar versiones o binarios es de la persona.
