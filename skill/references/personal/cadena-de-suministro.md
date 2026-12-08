# Cadena de suministro (perfil personal, estricto)

Para esta persona, las **recomendaciones** de seguridad de dependencias del núcleo
(`docs/estandar/seguridad.md`) y de cada stack (`docs/estandar/stack-node.md`,
`docs/estandar/stack-rust.md`) son **obligatorias**.
Este archivo dice cuáles y agrega las que valen para cualquier gestor.

## Por stack

- **Node, proyecto nuevo:** solo pnpm, con todo lo de «Recomendado» en `docs/estandar/stack-node.md`:
  `pnpm-workspace.yaml` endurecido, script `instalar` con auditoría previa y npm bloqueado con
  `packageManager` + `devEngines`. Nunca `npm install`, `npm run`, `npx` ni yarn; para consultar el
  registro, `pnpm view`. Instalar siempre con `pnpm run instalar`. Comprobar al crear el proyecto
  que una instalación limpia pasa y que una dependencia vulnerable (en una copia temporal) sale con
  error sin crear `node_modules`.
- **Node, proyecto existente:** se respeta su gestor; no se migra sin pedirlo.
- **Rust:** todo lo de `docs/estandar/stack-rust.md` (`--locked`, `cargo audit`, `cargo deny`, vendorizar si se
  procesan datos sensibles).

## Para cualquier gestor

- **Dependencias mínimas.** Antes de agregar una, preguntar si la plataforma o la librería estándar
  ya lo resuelve. Cada dependencia nueva se justifica en el cambio que la agrega.
- **Versiones exactas y lockfile versionado.** Se instala exactamente lo del lockfile.
- **Auditoría antes de instalar.** Si falla, no se instala nada.
- **Antigüedad mínima:** no instalar versiones publicadas hace menos de 3 días.
- **Sin scripts de instalación no aprobados** y **sin dependencias desde git o URL**.
- **Fuente oficial.** Preferir el paquete del autor u organización reconocida; un fork o una
  conversión de la comunidad se usa solo con una razón escrita y revisión del código.

## Binarios y modelos

- **Compilar desde el código fuente** en un commit fijo, no descargar ejecutables precompilados,
  cuando sea posible. Revisar el diff antes de cada actualización.
- **Modelos y artefactos pesados** se descargan en una revisión fija (hash de commit), con su
  SHA256 en un manifiesto versionado que se verifica en cada arranque.
- **Formatos de datos, no de código:** preferir safetensors, GGUF u ONNX frente a pickle.

## Ejecución

- Lo que no necesita red, no la tiene: bloquear conexiones salientes del binario cuando procesa
  datos sensibles.
- Actualizar dependencias es una tarea propia, deliberada y revisada; nunca automática ni de pasada
  dentro de otra tarea.
