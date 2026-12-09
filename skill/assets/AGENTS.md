# Instrucciones para agentes

Este archivo define **cómo trabajar en este repositorio**. Vale para cualquier agente (Claude,
Codex, Gemini, Cursor…) y para cualquier persona. No reemplaza las specs ni contiene decisiones de
producto.

## Reglas transversales

Pautas de desarrollo que valen en cualquier proyecto, en `docs/estandar/`. Leerlas antes de
implementar:

- [`reglas-base.md`](docs/estandar/reglas-base.md): herramientas, implementación, una sola fuente
  de verdad, validar entradas, reutilizar, cómo se encarga trabajo a un agente.
- [`entrega.md`](docs/estandar/entrega.md): incrementos, checklists y memoria de fallos.
- [`consideraciones-tecnicas.md`](docs/estandar/consideraciones-tecnicas.md): reglas aprendidas de
  fallos, para no repetirlos. Conviene leerlas antes de implementar en el área afectada.
- `stack-<nombre>.md`: reglas propias de cada tecnología del proyecto [listar los que apliquen].

Son pautas flexibles: el agente desarrolla con libertad y solo lo marcado en «Reglas que no se
rompen» (más abajo) lo detiene.

- [`seguridad.md`](docs/estandar/seguridad.md): recomendaciones de seguridad y qué guía aplica a
  este proyecto.
- [`memoria.md`](docs/estandar/memoria.md): memoria persistente entre sesiones (Engram), recomendada
  y no obligatoria. Al empezar, comprobar si está disponible: si sí, usarla según ese documento; si
  no, decirlo una vez y seguir con la documentación del repositorio.

<!-- Si aplican, agregar: docs/estandar/sdd.md (cómo se escriben las specs) y docs/estandar/pruebas.md -->

## Reglas personales

Lo que depende de la configuración de cada persona (si delega en subagentes y en cuáles, qué acciones se
reserva como commits, despliegues o migraciones, si quiere que se le expliquen los comandos, el tono,
cómo prefiere specs y pruebas, qué tan estricta es con las dependencias) **no está en el repositorio**.

Cada persona deja sus `.md` en `docs/personal/` (ver su [README](docs/personal/README.md); el resto
de la carpeta no se versiona). **Si hay archivos ahí, leerlos además de este; si no, trabajar con
las reglas flexibles.** Las reglas personales pueden sumar restricciones, pero no aflojar las
«Reglas que no se rompen».

## Qué es este proyecto

[Una o dos frases: qué hace y para quién.]

## Stack y comandos

- Stack: [lenguaje, framework, base de datos, gestor de paquetes, hosting].
- Levantar en local: `[comando]`
- Compilar y chequear tipos: `[comando]`
- Linter y formato: `[comando]`
- Pruebas unitarias: `[comando]` · De punta a punta: `[comando]`
- Auditoría de dependencias: `[comando]`

## Documentación

- Índice: [`docs/README.md`](docs/README.md) (qué está vigente y qué está cerrado).
- Specs: [`docs/specs/`](docs/specs/README.md), una carpeta por spec con ID `SPEC-NNNN` y metadata
  YAML. Se piden por su ID («implementar SPEC-0007»). [Si aplica.]
- [Runbooks de despliegue: `docs/deploy/` · Documento de marca: `DESIGN.md` · Inventario de
  componentes: `[ruta]` · Cerebro: `docs/brain/`, si aplican.]

## Arquitectura

[Estructura de carpetas, capas y decisiones propias que no son obvias leyendo el código. Solo lo
verificado; lo demás como `[pendiente: …]`.]

## Reglas de dominio

[Reglas de negocio que cambian cómo se escribe el código. Una por línea, con su porqué.]

## Subagentes del proyecto

[Solo si el proyecto tiene subagentes dedicados versionados en el repositorio (`.claude/agents/`,
`.codex/agents/`…): nombre, ruta y cuándo se les delega. Los subagentes generales de cada persona
no van aquí: van en `docs/personal/agentes.md`. Si no hay, borrar esta sección.]

## Despliegue

[Si hay despliegue: el agente no despliega; cuando se lo piden, responde con los comandos exactos
del runbook del entorno, en orden. Lista de runbooks por entorno. Si no existe el runbook, avisa y
no inventa comandos. Si el proyecto es solo local, cómo se compila e instala.]

## Reglas que no se rompen

Valen para cualquier persona y cualquier agente, aunque sus reglas personales sean más flexibles.
Cada regla indica por qué existe:

- Los secretos van en `.env` (o el mecanismo del proyecto), nunca en el repositorio; `.env.example` lleva
  solo los nombres. Por qué: un secreto en el historial de git queda expuesto aunque se borre después.
- [Cuentas o servicios productivos: qué operaciones están permitidas y cuáles no, y por qué.]
- [Otras reglas del proyecto que detienen el trabajo, cada una con su motivo.]
