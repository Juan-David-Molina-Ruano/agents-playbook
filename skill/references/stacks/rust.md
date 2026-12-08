# Stack: Rust

Se aplica cuando el proyecto tiene `Cargo.toml`. Verificar las opciones de cada herramienta en su
documentación oficial antes de usarlas.

## Recomendaciones de cadena de suministro

Son recomendaciones: el agente las propone y las aplica por defecto en proyectos nuevos; la
persona puede omitir alguna. Para quien las quiera obligatorias, ver
`personal/cadena-de-suministro.md`.

- **`Cargo.lock` versionado** también en binarios y librerías internas. Compilar y probar con
  `--locked` (falla si el lockfile no coincide) y, donde aplique, `--frozen` (sin red).
- **Versiones exactas** en `Cargo.toml` (`=1.2.3`) para dependencias directas sensibles.
- **Dependencias mínimas** y con `default-features = false` cuando se usan pocas funciones.
- **Vendorizar** si el proyecto procesa datos sensibles o debe compilar sin red: `cargo vendor` y
  la configuración que imprime en `.cargo/config.toml`. Los cambios en `vendor/` se revisan como
  código propio.
- **Auditoría:** `cargo audit` (vulnerabilidades conocidas) y `cargo deny check` (licencias,
  fuentes permitidas, duplicados, advisories) en local y en CI. Un fallo bloquea la entrega.
- **Fuentes permitidas:** solo crates.io; nada desde git salvo excepción escrita en `deny.toml`.
- **Scripts de compilación (`build.rs`)** de dependencias nuevas se leen antes de aceptarlas.
- Código nativo enlazado (C/C++) se incorpora como submódulo en un commit fijo y se compila desde
  el código fuente.

## Comandos a documentar en `AGENTS.md`

- Compilar: `cargo build --locked` · Release: `cargo build --release --locked`
- Chequeo: `cargo check --locked` · Linter: `cargo clippy --locked -- -D warnings`
- Formato: `cargo fmt --check` · Pruebas: `cargo test --locked`
- Seguridad: `cargo audit` · `cargo deny check`

## Reglas de implementación propias del stack

- Sin `unsafe` salvo en una capa de FFI aislada, con un comentario que explica la invariante.
- Errores tipados en librerías; `unwrap`/`expect` solo en pruebas o con la razón escrita.
- La entrada externa (archivos, red, JSON) se valida al borde y se convierte a tipos propios.

## Tauri

Una app Tauri carga este módulo para el núcleo en Rust y, si su interfaz es web, también `node.md`
y `react.md` (o la guía del framework que use). Reglas propias:

- Los comandos expuestos al frontend son una frontera de confianza: validan su entrada como
  cualquier endpoint.
- Permisos y capacidades de Tauri al mínimo necesario, declarados en su configuración y revisados
  en cada cambio.
