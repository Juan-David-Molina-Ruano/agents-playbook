# Mejorar la skill

[← Volver al inicio](../../README.es.md) · [English](../contributing.md)

La skill no es un documento cerrado: se amplía con lo que se aprende en cada proyecto. Este es el
circuito:

![Ciclo de trabajo](../img/flujo.svg)

## De un fallo a una regla general

```mermaid
sequenceDiagram
    participant P as Proyecto A
    participant S as Repositorio de la skill
    participant B as Proyecto B
    P->>P: se produce un fallo
    P->>P: /playbook aprender «…»
    P->>P: regla en consideraciones-tecnicas.md
    P-->>S: si es general: propuesta al catálogo
    Note over S: se revisa con git diff<br/>y la persona la confirma
    S-->>B: /playbook actualizar
    B->>B: la regla se incorpora sin sobrescribir lo propio
```

La forma en que la regla llega al repositorio depende del tipo de instalación:

| Instalación | Resultado |
| --- | --- |
| **Global con enlace** | La skill instalada *es* la carpeta de este repositorio. El cambio queda pendiente aquí; se revisa con `git diff` y lo confirma la persona. El agente no hace el commit. |
| **Copia** | La skill no puede escribir en este repositorio. La regla queda en el proyecto, en la sección «Propuestas para el playbook», y se traslada manualmente. |

## Ubicación de cada regla

Una pregunta determina la ubicación: **¿aplicaría sin cambios en un proyecto con otra tecnología,
otra infraestructura y otro dominio?**

| Si depende de… | Se ubica en |
| --- | --- |
| Nada: es general | `skill/references/nucleo/consideraciones-tecnicas.md` |
| Una tecnología | `skill/references/stacks/<stack>.md` |
| Un proveedor de despliegue | `skill/references/infra/<proveedor>.md` |
| La forma de trabajar de la persona | `skill/references/personal/` |
| El dominio del proyecto | Solo el proyecto, nunca la skill |

Todas siguen el mismo formato:

```markdown
### Validar en el servidor aunque el cliente ya valide

- **Regla:** toda entrada se valida en el servidor.
- **Por qué:** la validación del cliente se puede omitir; una validación solo visual permitió datos inválidos.
- **Cómo comprobarla:** una prueba que llama a la API sin pasar por la interfaz.
```

## Agregar un stack o un proveedor

```mermaid
flowchart LR
    A[Crear stacks/go.md<br/>o infra/fly.md] --> B[Agregarlo a las tablas<br/>de SKILL.md]
    B --> C[Incorporar su detección<br/>al paso 1 del diagnóstico]
    C --> D[El núcleo no se modifica]
```

`stacks/otros.md` e `infra/otros.md` sirven como guía de las secciones que lleva un módulo:
comandos, configuración recomendada, reglas de implementación y lo que el diagnóstico debe buscar.

## Versiones

Los releases siguen el [versionado semántico](https://semver.org/lang/es/): `MAYOR.MENOR.PARCHE`.
Qué cuenta como cada nivel en esta skill:

| Nivel | Cuándo | Ejemplos |
| --- | --- | --- |
| **Mayor** | Algo que funcionaba deja de funcionar sin cambios del lado de quien la usa | Subir la versión mínima de Node; renombrar el instalador o sus opciones; renombrar la skill o un subcomando; cambiar las carpetas que la skill crea en los proyectos de modo que `actualizar` no reconozca proyectos anteriores |
| **Menor** | Se agrega o mejora algo y todo lo que funcionaba sigue funcionando | Un subcomando, una opción del instalador o un módulo de stack o proveedor nuevos; reglas nuevas en el núcleo; guías nuevas |
| **Parche** | Se corrige algo sin agregar comportamiento | Un error del instalador, un enlace roto, una regla mal ubicada, la redacción |

Los cambios que no llegan a quien usa la skill (configuración del repositorio, integración continua,
`.gitattributes`) no generan un release propio: se publican con el siguiente.

Cómo se publica un release:

- Una versión por conjunto de pull requests integrados, no una por pull request.
- Tag anotado `vX.Y.Z` sobre el merge commit del último pull request incluido.
- Las notas empiezan con una línea que explica por qué es versión mayor, menor o parche, y siguen
  con las secciones que apliquen: **Rompe compatibilidad**, **Novedades**, **Cambios**,
  **Correcciones** y **Actualización**. Cada punto cita su issue o pull request.

## Antes de confirmar un cambio

- [ ] No hay nombres de personas, empresas, cuentas, identificadores ni rutas de proyectos reales.
      Los ejemplos son ficticios.
- [ ] La regla está en el segmento correcto (por ejemplo, nada específico de un stack en el núcleo).
- [ ] Si se agregó un archivo, `SKILL.md` lo cita en «Archivos de esta skill».
- [ ] `node install.ts status` sigue mostrando la instalación correcta.
- [ ] El cambio se registra con un issue y se integra mediante un pull request que lo cierra.
- [ ] Si cambia una guía de `docs/es/`, cambia también su versión en inglés en `docs/`.
- [ ] El pull request indica si el cambio es mayor, menor o parche (ver [Versiones](#versiones)).
