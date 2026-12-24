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
- **Versión del compilador fijada** en `rust-toolchain.toml`, para que todas las máquinas y la CI
  compilen con la misma.
- **Auditar antes de compilar:** `cargo build`, `check` y `clippy` ejecutan los `build.rs` y las macros
  de las dependencias. Tras cambiar el lockfile, la auditoría va primero.
- **Scripts de compilación (`build.rs`)** de dependencias nuevas se leen antes de aceptarlas.
- Código nativo enlazado (C/C++) se incorpora como submódulo en un commit fijo y se compila desde
  el código fuente.

## Comandos a documentar en `AGENTS.md`

- Compilar: `cargo build --locked` · Release: `cargo build --release --locked`
- Chequeo: `cargo check --locked` · Linter: `cargo clippy --locked --all-targets -- -D warnings`
  (sin `--all-targets` no revisa las pruebas)
- Formato: `cargo fmt --check` · Pruebas: `cargo test --locked`
- Seguridad: `cargo audit` · `cargo deny check`

## Reglas de implementación propias del stack

- Sin `unsafe` salvo en una capa de FFI aislada, con un comentario que explica la invariante.
- Errores tipados en librerías; `unwrap`/`expect` solo en pruebas o con la razón escrita.
- La entrada externa (archivos, red, JSON) se valida al borde y se convierte a tipos propios.
- `unsafe_code = "deny"` en `[workspace.lints.rust]`, con `lints.workspace = true` en cada crate, y
  `#![allow(unsafe_code)]` solo en los módulos de FFI: un `unsafe` nuevo fuera de esa capa no compila.
- Lo que entrega una API nativa (identificadores, memoria, registros) se guarda en un tipo propio que lo
  libera en `Drop`, para que un retorno anticipado con `?` no lo deje tomado.
- En un workspace, las versiones van una sola vez en `[workspace.dependencies]`, y lo que usan dos
  binarios va en un crate interno, no copiado.

## Binarios de release

- El consumo se mide en `--release`, antes y después del cambio: `debug` no representa lo que recibe
  el usuario.
- Para un binario que se distribuye, considerar `lto = true`, `codegen-units = 1` y `strip = true` en
  `[profile.release]`. Alargan la compilación: medir tamaño y tiempo antes y después para decidir.
- Una app gráfica de Windows lleva
  `#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]`: sin eso abre una consola; con
  la condición, en `debug` se conservan los mensajes.

## Lecciones aprendidas

### Un crate interno también declara su versión

- **Regla:** una dependencia por `path` lleva además `version = "=x.y.z"`.
- **Por qué:** sin ella, `cargo deny` la toma como comodín y falla cuando `wildcards = "deny"`.
- **Cómo comprobarla:** `cargo deny check bans` pasa con el crate interno agregado.

## Tauri

Una app Tauri carga este módulo para el núcleo en Rust y, si su interfaz es web, también `node.md`
y `react.md` (o la guía del framework que use). Reglas propias:

- Los comandos expuestos al frontend son una frontera de confianza: validan su entrada como
  cualquier endpoint.
- Permisos y capacidades de Tauri al mínimo necesario, declarados en su configuración y revisados
  en cada cambio.

## Slint

Una app con interfaz en Slint carga solo este módulo: no necesita `node.md`. Reglas propias:

- **Renderizador elegido a propósito:** `default-features = false` y solo las funciones que se usan.
  `renderer-skia` puede descargar binarios precompilados al compilar; si el proyecto exige que todo
  salga de código auditado, usar `renderer-femtovg` o `renderer-software`.
- **La interfaz se toca solo desde su hilo:** el trabajo lento va en otro hilo y vuelve con
  `upgrade_in_event_loop` o `invoke_from_event_loop`.
- **Los callbacks capturan `as_weak()`,** nunca el componente: una referencia fuerte crea un ciclo y la
  ventana no se libera.
- **Un modelo se cambia solo si sus datos cambiaron:** comparar antes de reemplazarlo y, si cambia una
  fila, usar `set_row_data`. Reemplazarlo en cada lectura rehace todas las filas y puede cortar un clic
  o una animación. Se comprueba dejando el mouse sobre una fila mientras se actualiza: no debe
  parpadear.
