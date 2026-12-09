# Stack: Node / TypeScript

Se carga cuando el proyecto tiene `package.json`. Lo de este módulo son **recomendaciones**: el
agente las propone y las aplica por defecto en proyectos nuevos, pero la persona puede elegir otro
camino (por ejemplo, npm). Para quien las quiera como obligatorias, ver
`personal/cadena-de-suministro.md`. Verificar los nombres de los ajustes en la documentación
oficial de pnpm si cambia la versión.

## Proyecto existente

Se respeta el gestor que ya usa (su lockfile: `pnpm-lock.yaml`, `package-lock.json`,
`yarn.lock`). **No se migra** sin que la persona lo pida. Los comandos que se documentan son los de
ese gestor. Las recomendaciones de abajo se ofrecen, no se imponen.

## Recomendado: pnpm con la cadena de suministro endurecida

### Por qué pnpm

Permite bloquear versiones publicadas recientemente, exigir que no baje la confianza de un paquete,
rechazar subdependencias desde git o URL y aprobar uno por uno los scripts de instalación. Con npm
se puede acercar (lockfile, `npm ci`, `npm audit`, `ignore-scripts`), pero sin varios de esos
controles.

### `pnpm-workspace.yaml`

```yaml
saveExact: true                  # versiones exactas, sin ^
verifyDepsBeforeRun: warn        # pnpm run/exec nunca instalan solos
minimumReleaseAge: 4320          # no instalar versiones con menos de 3 días
minimumReleaseAgeStrict: true    # si ninguna versión cumple, fallar
trustPolicy: no-downgrade        # fallar si baja la confianza (firma/procedencia)
trustPolicyIgnoreAfter: 10080    # salvo versiones publicadas hace más de 7 días
blockExoticSubdeps: true         # sin subdependencias desde git o URL
strictDepBuilds: true            # un script de instalación no aprobado hace fallar
allowBuilds: {}                  # aprobar a mano, paquete por paquete
overrides: {}                    # reescribir o forzar versiones de dependencias
```

### Auditar antes de instalar

Script en `package.json`:

```json
"instalar": "pnpm install --lockfile-only && pnpm audit && pnpm install --frozen-lockfile"
```

`--lockfile-only` resuelve sin descargar, `pnpm audit` corta si hay vulnerabilidades y
`--frozen-lockfile` instala exactamente lo auditado. Agregar una dependencia:
`pnpm add <paquete> --lockfile-only` y luego `pnpm run instalar`.

### Fijar el gestor (opcional)

Si se decide usar solo pnpm, se puede impedir que alguien instale con npm:

```json
"packageManager": "pnpm@<versión instalada>",
"devEngines": { "packageManager": { "name": "pnpm", "onFail": "error" } }
```

### Si se elige npm

Lockfile versionado, `npm ci` en lugar de `npm install` para instalar lo exacto, `npm audit` antes
de aceptar dependencias nuevas, versiones exactas (`save-exact=true` en `.npmrc`) y
`ignore-scripts=true` salvo para los paquetes que lo necesiten.

## Comandos a documentar en `AGENTS.md`

Levantar en local, compilar, chequear tipos, linter y formato, pruebas unitarias y de punta a punta,
y auditoría, tal como estén en `scripts`. Scripts de un solo propósito por entorno (`build:prod`,
`deploy:prod`, `db:migrate:list:prod`), nunca uno que encadene todo sin pausa.

Si la interfaz usa React, cargar además `stacks/react.md`.
