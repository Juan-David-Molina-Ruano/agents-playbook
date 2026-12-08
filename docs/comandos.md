# Comandos

[← Volver al inicio](../README.md)

La skill se usa con `/playbook <subcomando>`. En agentes sin comandos de barra se pide por nombre:
«usa la skill playbook para `spec` de exportación a PDF». Sin subcomando, la skill diagnostica el
proyecto y propone cuál conviene.

| Subcomando | Cuándo usarlo | Resultado |
| --- | --- | --- |
| [`init`](#init) | El proyecto ya tiene código | Documentación inicial escrita con lo observado |
| [`nuevo`](#nuevo) | El proyecto está vacío | Setup base listo para llenar |
| [`spec <tema>`](#spec-tema) | Hay algo nuevo que especificar | `docs/specs/NNNN-tema/spec.md` con su ID |
| [`aprender <lección>`](#aprender-lección) | Algo falló o se descubrió algo | Una regla nueva, en el lugar correcto |
| [`actualizar`](#actualizar) | La skill mejoró desde la última vez | Lo nuevo traído al proyecto sin pisar lo propio |
| [`personal`](#personal) | Persona nueva o cambió su setup | Sus reglas en `docs/personal/`, fuera de git |
| [`estado`](#estado) | Cuando haga falta | Qué hay, qué falta y qué está desactualizado |

## Cómo decide la skill qué hacer

Todo subcomando arranca con un diagnóstico **de solo lectura**. Nada se escribe hasta que apruebas
el plan.

```mermaid
flowchart TD
    D[Diagnóstico<br/>solo lectura] --> S{¿Qué encuentra?}
    S -->|Sin docs ni código| N[nuevo]
    S -->|Código sin docs| I[init]
    S -->|Docs a medias| IA[init en modo auditoría]
    S -->|Ya usa el playbook| A[actualizar]
    N & I & IA & A --> P[Propone un plan]
    P --> OK{¿Lo apruebas?}
    OK -->|Sí| W[Escribe]
    OK -->|Ajustes| P
    W --> C[Informe de cierre:<br/>creado, omitido, pendiente]
```

El diagnóstico revisa los manifiestos (`package.json`, `Cargo.toml`…) para saber **qué módulos de
stack** cargar, la configuración de despliegue (`wrangler.*`, `vercel.json`…) para saber **qué
módulos de infraestructura** aplican, y si hay [memoria persistente](engram.md) disponible.

## `init`

Para un proyecto que ya existe. La skill:

1. Lee el repositorio: estructura, scripts, pruebas, CI, base de datos, interfaz.
2. Te muestra un **panorama** corto: qué es, qué stack detectó, qué documentación hay y qué falta.
3. Propone la lista de documentos y espera tu visto bueno.
4. Escribe con datos reales (comandos, rutas, entornos). Lo que no puede deducir lo deja como
   `[pendiente: …]` o `[DUDA: … — responde: persona]`. **No inventa decisiones de negocio.**

Si el proyecto ya tenía documentos, los **fusiona**: agrega lo que falta respetando su formato y te
avisa de lo que contradice.

## `nuevo`

Para un proyecto vacío. Hace todas las preguntas en un solo mensaje (qué hace, stack, dónde se
despliega, si tiene interfaz, si trabajas en equipo) y deja las plantillas base. Además te propone
la configuración recomendada del stack, por ejemplo un `pnpm-workspace.yaml` endurecido en Node o
un `deny.toml` en Rust. Solo la aplica si aceptas o si tus [reglas personales](reglas-personales.md)
la hacen obligatoria. No instala dependencias.

## `spec <tema>`

Crea la siguiente spec con un ID que nunca se reutiliza:

```
/playbook spec exportar-reuniones
→ docs/specs/0007-exportar-reuniones/spec.md   (SPEC-0007, estado: borrador)
```

Después se pide por su ID: «implementar SPEC-0007». Detalle completo en [Specs](specs.md).

## `aprender <lección>`

Convierte un fallo en una regla para no repetirlo. La skill decide dónde va con una sola pregunta:
*¿aplicaría tal cual en otro proyecto, con otra tecnología y otro dominio?*

```mermaid
flowchart LR
    L[Lección] --> Q{¿De qué depende?}
    Q -->|De nada: es general| NU[Núcleo<br/>catálogo de la skill]
    Q -->|De una tecnología| ST[Módulo de stack]
    Q -->|Del proveedor| IN[Módulo de infra]
    Q -->|De la persona| PE[Perfil personal]
    Q -->|Del dominio| PR[Solo el proyecto]
```

Cada regla se escribe igual: **Regla / Por qué / Cómo comprobarla**. Si es general, además de
quedar en el proyecto se propone a la skill. Más en [Mejorar la skill](contribuir.md).

## `actualizar`

Compara los documentos del proyecto con la versión actual de la skill, segmento por segmento, y
separa tres cosas: reglas nuevas que aplican, cambios de redacción y adaptaciones que el proyecto
hizo a propósito (esas no se tocan). Propone el cambio y espera aprobación.

## `personal`

Copia tus reglas estrictas a `docs/personal/`, detecta tus subagentes y los referencia donde
corresponde, y comprueba que nada de eso entre a git. Ver [Reglas personales y subagentes](reglas-personales.md).

## `estado`

Un informe rápido: qué documentos del playbook tiene el proyecto, cuáles faltan y cuáles quedaron
atrás respecto a la skill. No cambia nada.

## Lo que la skill nunca hace

- Commits, instalar dependencias, desplegar o tocar el código de la aplicación.
- Decidir cuestiones de producto.
- Subir algo fuera del proyecto.
