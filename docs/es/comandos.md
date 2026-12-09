# Comandos

[← Volver al inicio](../../README.es.md) · [English](../commands.md)

La skill se invoca con `/playbook <subcomando>`. En agentes sin comandos de barra se solicita por su
nombre, por ejemplo: «usar la skill playbook para crear la spec de exportación a PDF». Sin
subcomando, la skill diagnostica el proyecto y propone el que corresponde.

| Subcomando | Cuándo se usa | Resultado |
| --- | --- | --- |
| [`init`](#init) | El proyecto ya tiene código | Documentación inicial basada en lo observado |
| [`nuevo`](#nuevo) | El proyecto está vacío | Configuración base lista para completar |
| [`spec <tema>`](#spec-tema) | Hay una funcionalidad nueva que especificar | `docs/specs/NNNN-tema/spec.md` con su ID |
| [`aprender <lección>`](#aprender-lección) | Se produjo un fallo o un hallazgo | Una regla nueva, ubicada en el segmento correcto |
| [`actualizar`](#actualizar) | La skill tiene una versión más reciente | Incorporación de las novedades sin sobrescribir lo propio |
| [`personal`](#personal) | Se incorpora una persona o cambia su configuración | Sus reglas en `docs/personal/`, fuera de git |
| [`estado`](#estado) | En cualquier momento | Documentos presentes, faltantes y desactualizados |

Los subcomandos admiten alias en inglés: `new`, `update`, `learn` y `status`. `init`, `spec` y
`personal` se escriben igual en ambos idiomas.

## Idioma de redacción

La skill redacta en el idioma configurado en `~/.agents-playbook/config.yml` (español si no hay
configuración; ver [Primeros pasos](primeros-pasos.md#idioma)). Eso incluye los documentos del
proyecto, el panorama, el plan y el informe de cierre. Los nombres de carpetas y secciones que la
skill usa para reconocer el proyecto (`docs/estandar/`, `docs/personal/`, «Reglas personales»,
estados de las specs) no se traducen. Un proyecto ya documentado conserva su idioma salvo que se
pida cambiarlo.

## Cómo determina la skill qué hacer

Todo subcomando comienza con un diagnóstico **de solo lectura**. No se escribe ningún archivo hasta
que el plan está aprobado.

```mermaid
flowchart TD
    D[Diagnóstico<br/>solo lectura] --> S{¿Qué encuentra?}
    S -->|Sin documentación ni código| N[nuevo]
    S -->|Código sin documentación| I[init]
    S -->|Documentación parcial| IA[init en modo auditoría]
    S -->|Ya usa el playbook| A[actualizar]
    N & I & IA & A --> P[Propone un plan]
    P --> OK{¿Se aprueba?}
    OK -->|Sí| W[Escribe]
    OK -->|Ajustes| P
    W --> C[Informe de cierre:<br/>creado, omitido, pendiente]
```

El diagnóstico revisa los manifiestos (`package.json`, `Cargo.toml`…) para determinar **qué
módulos de stack** cargar, la configuración de despliegue (`wrangler.*`, `vercel.json`…) para
determinar **qué módulos de infraestructura** aplican, y si hay [memoria persistente](engram.md)
disponible.

## `init`

Para un proyecto existente. La skill:

1. Analiza el repositorio: estructura, scripts, pruebas, integración continua, base de datos e
   interfaz.
2. Presenta un **panorama** breve: propósito, stack detectado, documentación existente y faltante.
3. Propone la lista de documentos y espera la aprobación.
4. Escribe con datos reales (comandos, rutas, entornos). Lo que no puede deducir queda como
   `[pendiente: …]` o `[DUDA: … — responde: persona]`. **No define decisiones de negocio.**

Si el proyecto ya tiene documentos, los **fusiona**: agrega lo que falta respetando su formato e
informa de las contradicciones.

## `nuevo`

Para un proyecto vacío. Formula todas las preguntas en un solo mensaje (propósito, stack, destino
de despliegue, existencia de interfaz, trabajo individual o en equipo) y crea las plantillas base.
Además propone la configuración recomendada del stack, por ejemplo un `pnpm-workspace.yaml`
endurecido en Node o un `deny.toml` en Rust. Solo la aplica si se acepta o si las
[reglas personales](reglas-personales.md) la hacen obligatoria. No instala dependencias.

## `spec <tema>`

Crea la siguiente spec con un ID que no se reutiliza:

```
/playbook spec exportar-reuniones
→ docs/specs/0007-exportar-reuniones/spec.md   (SPEC-0007, estado: borrador)
```

A partir de ese momento, la tarea se solicita por su ID: «implementar SPEC-0007». El detalle
completo está en [Specs](specs.md).

## `aprender <lección>`

Convierte un fallo en una regla para evitar que se repita. La ubicación se decide con una pregunta:
*¿aplicaría sin cambios en otro proyecto, con otra tecnología y otro dominio?*

```mermaid
flowchart LR
    L[Lección] --> Q{¿De qué depende?}
    Q -->|De nada: es general| NU[Núcleo<br/>catálogo de la skill]
    Q -->|De una tecnología| ST[Módulo de stack]
    Q -->|Del proveedor| IN[Módulo de infraestructura]
    Q -->|De la persona| PE[Perfil personal]
    Q -->|Del dominio| PR[Solo el proyecto]
```

Cada regla sigue el formato **Regla / Por qué / Cómo comprobarla**. Si es general, además de
registrarse en el proyecto se propone a la skill. Más información en
[Mejorar la skill](contribuir.md).

## `actualizar`

Compara los documentos del proyecto con la versión actual de la skill, segmento por segmento, y
distingue tres casos: reglas nuevas que aplican, cambios de redacción y adaptaciones intencionales
del proyecto (estas no se modifican). Propone el cambio y espera la aprobación.

## `personal`

Copia el perfil de reglas estrictas a `docs/personal/`, detecta los subagentes de la persona, los
referencia donde corresponde y comprueba que ninguno de esos archivos entre en git. Ver
[Reglas personales y subagentes](reglas-personales.md).

## `estado`

Informe breve: qué documentos del playbook tiene el proyecto, cuáles faltan y cuáles están
desactualizados respecto de la skill. No modifica nada.

## Lo que la skill no hace

- Commits, instalación de dependencias, despliegues ni cambios en el código de la aplicación.
- Decisiones de producto.
- Envío de información fuera del proyecto.
