# Mejorar la skill

[← Volver al inicio](../README.md)

La skill no es un documento cerrado: crece con lo que se aprende en cada proyecto. Este es el
circuito:

![Ciclo de trabajo](img/flujo.svg)

## De un fallo a una regla para todos

```mermaid
sequenceDiagram
    participant P as Proyecto A
    participant S as Repo de la skill
    participant B as Proyecto B
    P->>P: algo falla
    P->>P: /playbook aprender «…»
    P->>P: regla en consideraciones-tecnicas.md
    P-->>S: si es general: propuesta al catálogo
    Note over S: la revisas con git diff<br/>y la confirmas tú
    S-->>B: /playbook actualizar
    B->>B: la regla llega sin pisar lo propio
```

Cómo llega la regla al repositorio depende de cómo instalaste la skill:

| Instalación | Qué pasa |
| --- | --- |
| **Global con enlace** | La skill instalada *es* la carpeta de este repo. El cambio queda pendiente aquí; lo ves con `git diff` y lo confirmas tú. El agente no hace el commit. |
| **Copia** | La skill no puede escribir en este repo. La regla queda en el proyecto bajo «Propuestas para el playbook» y la traes a mano. |

## Dónde va cada regla

Una pregunta decide el lugar: **¿aplicaría tal cual en un proyecto con otra tecnología, otra
infraestructura y otro dominio?**

| Si depende de… | Va a |
| --- | --- |
| Nada: es general | `skill/references/nucleo/consideraciones-tecnicas.md` |
| Una tecnología | `skill/references/stacks/<stack>.md` |
| Un proveedor de despliegue | `skill/references/infra/<proveedor>.md` |
| Cómo trabaja la persona | `skill/references/personal/` |
| El dominio del proyecto | Solo el proyecto, nunca la skill |

Todas se escriben igual:

```markdown
### Validar en el servidor aunque el cliente ya valide

- **Regla:** toda entrada se valida en el servidor.
- **Por qué:** el cliente se puede saltar; una validación solo visual dejó pasar datos inválidos.
- **Cómo comprobarla:** una prueba que llama a la API sin pasar por la interfaz.
```

## Sumar un stack o un proveedor

```mermaid
flowchart LR
    A[Crear stacks/go.md<br/>o infra/fly.md] --> B[Agregarlo a las tablas<br/>de SKILL.md]
    B --> C[Sumar su detección<br/>al paso 1 de diagnóstico]
    C --> D[El núcleo no se toca]
```

Usa `stacks/otros.md` o `infra/otros.md` como guía de qué secciones lleva un módulo: comandos,
configuración recomendada, reglas de implementación y lo que el diagnóstico debe buscar.

## Antes de confirmar un cambio

- [ ] No hay nombres de personas, empresas, cuentas, identificadores ni rutas de proyectos reales.
      Los ejemplos se inventan.
- [ ] La regla está en el segmento correcto (no algo de un stack metido en el núcleo).
- [ ] Si se agregó un archivo, `SKILL.md` lo cita en «Archivos de esta skill».
- [ ] `node install.mjs status` sigue mostrando la instalación correcta.
