# Memoria persistente con Engram

[← Volver al inicio](../README.md)

## El problema

Un agente empieza cada sesión **sin recordar nada**. Lo que descubrió ayer (un error y su causa,
una decisión, una convención del equipo) se pierde al cerrar la sesión o cuando el contexto se
compacta. Sin memoria, vuelve a investigar lo mismo y a veces repite el mismo error.

## Qué es Engram

[Engram](https://github.com/Gentleman-Programming/engram) es una memoria persistente para agentes
de IA. Se conecta al agente por MCP y le da herramientas para guardar y recuperar observaciones
entre sesiones. Todo se guarda en tu equipo.

```mermaid
flowchart LR
    subgraph S1[Sesión de hoy]
        T1[Trabajo] -->|mem_save| M[(Engram)]
        T1 -->|al cerrar:<br/>mem_session_summary| M
    end
    subgraph S2[Sesión de mañana]
        M -->|al empezar:<br/>mem_context| T2[Trabajo]
        M -->|mem_search| T2
    end
```

| Herramienta | Cuándo la usa el agente |
| --- | --- |
| `mem_context` | Al empezar, o al retomar después de una compactación |
| `mem_search` / `mem_get_observation` | Cuando se menciona trabajo anterior |
| `mem_save` | Justo después de una decisión, un error corregido, un hallazgo o una convención |
| `mem_session_summary` | Al cerrar: objetivo, hallazgos, lo hecho, siguientes pasos y archivos |

## Recomendada, no obligatoria

No todas las personas tienen Engram, y el proyecto funciona igual sin él. La skill lo trata así:

```mermaid
flowchart TD
    I[El agente empieza] --> Q{¿Tiene las<br/>herramientas de Engram?}
    Q -->|Sí| U[Las usa según el protocolo]
    Q -->|No| N["Lo dice una vez:<br/>«No tengo Engram; trabajo con la documentación del repo»"]
    N --> D[Lo que valga para otros<br/>va a la documentación]
```

- **Si está disponible**, el agente la usa siempre, sin esperar a que se lo pidan.
- **Si no está**, lo dice **una sola vez** y sigue. No insiste ni lo instala.
- Si la quieres obligatoria para ti, se anota en tus [reglas personales](reglas-personales.md).

Para instalarlo, sigue las instrucciones del
[repositorio oficial](https://github.com/Gentleman-Programming/engram), que cambian con cada
versión y cada agente.

## Memoria y documentación no compiten

| | Engram | Documentación del repo |
| --- | --- | --- |
| Quién la ve | Solo tú | Todo el equipo |
| Para qué | Recordar lo que el agente aprendió trabajando contigo | Reglas, decisiones y estado del proyecto |
| Fuente de verdad | No | **Sí** |

Qué **no** va a la memoria:

- Secretos, credenciales o datos personales.
- Lo que ya está en el repo (código, historial, documentos): se enlaza, no se copia.
- Reglas del equipo: van a la documentación, porque tu memoria no la ven los demás.
