# Memoria persistente con Engram

[← Volver al inicio](../../README.es.md) · [English](../engram.md)

## El problema

Un agente comienza cada sesión **sin recordar nada**. Lo que descubrió en una sesión anterior (un
error y su causa, una decisión, una convención del equipo) se pierde al cerrarla o cuando el
contexto se compacta. Sin memoria, vuelve a investigar lo mismo y puede repetir el mismo error.

## Qué es Engram

[Engram](https://github.com/Gentleman-Programming/engram) es una memoria persistente para agentes
de IA. Se conecta al agente por MCP y le proporciona herramientas para guardar y recuperar
observaciones entre sesiones. Los datos se almacenan en el equipo local.

```mermaid
flowchart LR
    subgraph S1[Sesión actual]
        T1[Trabajo] -->|mem_save| M[(Engram)]
        T1 -->|al cerrar:<br/>mem_session_summary| M
    end
    subgraph S2[Sesión siguiente]
        M -->|al empezar:<br/>mem_context| T2[Trabajo]
        M -->|mem_search| T2
    end
```

| Herramienta | Cuándo la usa el agente |
| --- | --- |
| `mem_context` | Al comenzar, o al retomar después de una compactación |
| `mem_search` / `mem_get_observation` | Cuando se hace referencia a trabajo anterior |
| `mem_save` | Después de una decisión, un error corregido, un hallazgo o una convención |
| `mem_session_summary` | Al cerrar: objetivo, hallazgos, trabajo realizado, siguientes pasos y archivos |

## Recomendada, no obligatoria

No todos los entornos tienen Engram, y el proyecto funciona igual sin él. La skill lo trata así:

```mermaid
flowchart TD
    I[El agente comienza] --> Q{¿Dispone de las<br/>herramientas de Engram?}
    Q -->|Sí| U[Las usa según el protocolo]
    Q -->|No| N["Lo informa una vez:<br/>«Engram no está disponible; se trabaja con la documentación del repositorio»"]
    N --> D[Lo que sea útil para otros<br/>se registra en la documentación]
```

- **Si está disponible**, el agente la usa sin necesidad de que se le indique.
- **Si no está disponible**, lo informa **una sola vez** y continúa. No insiste ni la instala.
- Para hacerla obligatoria en un perfil, se indica en las [reglas personales](reglas-personales.md).

La instalación se realiza según las instrucciones del
[repositorio oficial](https://github.com/Gentleman-Programming/engram), que varían con cada versión
y cada agente.

## Memoria y documentación no compiten

| | Engram | Documentación del repositorio |
| --- | --- | --- |
| Quién la consulta | Solo la persona que la usa | Todo el equipo |
| Propósito | Conservar lo que el agente aprendió durante el trabajo | Reglas, decisiones y estado del proyecto |
| Fuente de verdad | No | **Sí** |

Lo que **no** se guarda en la memoria:

- Secretos, credenciales o datos personales.
- Lo que ya está en el repositorio (código, historial, documentos): se enlaza, no se copia.
- Reglas del equipo: se registran en la documentación, porque la memoria individual no es visible
  para los demás.
