# Desarrollo guiado por especificación (SDD)

Cómo escribir specs para trabajar con agentes de IA. Es portable: no asume un stack. La
adaptación a un proyecto concreto (qué reemplaza a una herramienta de diseño si no está
disponible, otra carpeta si el proyecto ya tiene una) va en el `AGENTS.md` de ese proyecto.

## Dónde viven y cómo se identifican

- **Una carpeta por spec:** `docs/specs/NNNN-tema-corto/`, con `spec.md` como documento principal.
  En la misma carpeta van sus anexos: `plan.md` (cómo se construye), `referencias/` (capturas,
  PDFs, transcripciones del requerimiento) y lo que haga falta.
- **Identificador:** `SPEC-NNNN`, número consecutivo de 4 dígitos que **no se reutiliza** aunque la
  spec se descarte. El siguiente número es el mayor de `docs/specs/` más uno.
- **Se nombra por su ID:** «implementar SPEC-0007», «¿qué falta de SPEC-0012?». El ID va en la
  metadata, en el título y en la carpeta, así que basta para encontrarla.
- **Índice:** `docs/specs/README.md` lista todas las specs con ID, título, estado y fecha
  (lo crea la skill con `/playbook spec`). Se actualiza en el mismo cambio que crea una spec o cambia
  su estado.
- Una spec reemplazada no se borra: queda con estado `reemplazada` y `reemplazada_por`.

## Metadata (frontmatter YAML)

Toda `spec.md` empieza con este bloque, antes de cualquier otro texto:

```yaml
---
id: SPEC-0007
titulo: Exportar reuniones por proyecto
descripcion: Permitir exportar a un archivo todas las reuniones y notas de un proyecto.
estado: borrador          # borrador | en-revision | aprobada | en-progreso | bloqueada | completada | descartada | reemplazada
prioridad: media          # alta | media | baja
creada: 2026-12-08
actualizada: 2026-12-08
responsable: [persona o rol que aprueba]
origen: [reunión, ticket, documento o fecha]
relacionadas: []          # otras specs: [SPEC-0003]
reemplazada_por:          # solo si estado es reemplazada
---
```

| Estado | Significa | Quién lo cambia |
| --- | --- | --- |
| `borrador` | Se está escribiendo | El agente o la persona |
| `en-revision` | Lista para que la revise quien aprueba | El agente o la persona |
| `aprobada` | Se puede implementar | Solo la persona responsable |
| `en-progreso` | Se está implementando | El agente, al empezar |
| `bloqueada` | Espera una decisión o algo externo; el bloqueo se anota en «Supuestos y dudas» | El agente o la persona |
| `completada` | Implementada **y** verificada de punta a punta | El agente propone; la persona confirma |
| `descartada` | No se hará; se anota el porqué | La persona |
| `reemplazada` | La sustituye otra spec (`reemplazada_por`) | La persona |

Reglas: no se implementa una spec que no esté `aprobada` (salvo que la persona lo pida); `actualizada`
cambia con cada edición; el estado del índice y el del frontmatter siempre coinciden.

## Qué responde una spec

1. ¿Qué vamos a construir?
2. ¿Qué no debe romperse?
3. ¿Cómo sabremos que quedó bien?

## La regla de oro

Lo que sabemos, se escribe. Lo que el agente decide, se anota como supuesto. Lo que no
está escrito, el agente lo inventa.

## Flujo

El orden del ciclo no cambia con agentes; cambia quién implementa y cuánto pesan las
etapas previas: mientras mejor definidos lleguen el diseño, la spec y el plan, menos se
itera después.

| Etapa             | Qué responde                                     | Entregable                                  |
| ----------------- | ------------------------------------------------ | ------------------------------------------- |
| 1. Descubrimiento | ¿Qué problema resolvemos y para quién?           | Transcripción, ficha de requerimiento       |
| 2. Diseño         | ¿Cómo lo va a usar la persona?                   | Flujos y prototipo aprobados                |
| 3. Spec           | ¿Qué construimos y cómo sabremos que quedó bien? | Spec revisada                               |
| 4. Plan           | ¿Cómo lo construimos?                            | Plan y tareas                               |
| 5. Implementación | ¿Lo hecho cumple la spec?                        | Cambios por tarea, pruebas en verde         |
| 6. QA y seguridad | ¿Cumple los criterios y es seguro?               | Criterios verificados                       |
| 7. Despliegue     | ¿Funciona sin romper nada?                       | Versión publicada y monitoreada             |
| 8. Aprendizaje    | ¿Qué faltó en la spec?                           | Lecciones llevadas a la plantilla           |

No es una cascada: el descubrimiento ocurre en paralelo al desarrollo, un paso por
delante. Backend y datos necesitan la spec, no el diseño final; el frontend sí necesita
el diseño aprobado. Si no hay diseño, se genera un prototipo a partir de la spec y se
valida con quien lo pidió.

## Plantilla de una spec

```
---
[frontmatter YAML de arriba]
---

# SPEC-NNNN: [título]

Diseño: [enlace a pantallas aprobadas · N/A si no hay interfaz]

## Por qué
Cómo es hoy (estado actual) y cómo debe quedar (delta). 3 a 5 líneas.

## Escenarios de usuario
Historia, prioridad, prueba independiente y escenarios de aceptación.

## Requisitos
- El sistema DEBE [...]
- CUANDO [evento], ENTONCES el sistema DEBE [...]
- SI [error], ENTONCES el sistema DEBE [...]

## Datos (si aplica)
Campo · tipo · obligatorio · formato · regla · ejemplo

## Impacto
Qué módulos existentes se ven afectados, qué debe seguir funcionando igual, cómo se revierte.

## Criterios de éxito (medibles, sin tecnología)

## Alcance
Incluye · fuera de alcance · deseable a futuro.

## Supuestos y dudas

## Verificación de punta a punta

## Checklist
```

## Reglas de redacción

| Regla                       | En la práctica                                                                        |
| --------------------------- | ------------------------------------------------------------------------------------- |
| Un requisito, una idea      | Si tiene «y», probablemente son dos.                                                  |
| Verificable, no descriptivo | Mal: «debe ser rápido». Bien: «300 filas se validan en menos de 10 s».                |
| Palabras con peso fijo      | **DEBE** obligatorio, **DEBERÍA** recomendado, **PUEDE** opcional.                    |
| Frases con patrón           | `CUANDO [evento]` / `MIENTRAS [estado]` / `SI [error]`, `ENTONCES el sistema DEBE`.   |
| Escenarios verificables     | `Dado [estado], cuando [acción], entonces [resultado]`.                               |
| Dudas con responsable       | `[DUDA: ... — responde: persona]`. Lo claro se decide y se anota como supuesto.       |
| Éxito sin tecnología        | Mal: «la API responde en 200 ms». Bien: «el usuario ve el resultado en 1 minuto».     |
| Qué no debe romperse        | `CUANDO [condición], el sistema DEBE SEGUIR [comportamiento actual]`.                 |
| Cierre verificable          | Nombrar archivos e interfaces, decir qué queda fuera y terminar con una verificación. |

Si una duda bloquea un supuesto, no se inventa comportamiento: se marca y se pregunta.

## La sección «Impacto» es obligatoria

Las specs suelen explicar bien lo nuevo pero no qué puede romperse. Toda spec incluye:

- **Qué módulos existentes se ven afectados** (tablas, consultas, endpoints, componentes
  compartidos) más allá de la pantalla nueva.
- **Qué debe seguir funcionando igual**, como criterio de regresión explícito, no un
  «no romper nada» genérico.
- **Cómo se revierte** si algo sale mal (reversa de migración, interruptor, revertir
  el cambio), cuando afecta a datos existentes o un flujo en producción.

Si una spec ya escrita no la tiene, se agrega al retomarla, antes de implementar.

## Del requerimiento a la spec

- Partir de la transcripción o el documento original; un agente puede proponer el borrador
  y una persona lo revisa pregunta por pregunta.
- Si el origen es un PDF, comprobar si contiene imágenes embebidas (ver
  `consideraciones-tecnicas.md`).
- Donde el documento y la reunión se contradicen, manda la reunión más reciente, y la
  decisión previa queda marcada como reemplazada.

## Cómo se entrega una tarea a un agente

Una tarea a la vez, con contexto, límites y una forma de comprobar el resultado. El encargo
incluye:

- La spec por su ID (`SPEC-NNNN`) y el enlace a su carpeta, no un resumen en el chat.
- Qué pruebas existen y que no se modifican, y qué partes del código quedan fuera.
- El criterio de finalización: las pruebas en verde y su resultado visible en la entrega.
- Que lo ambiguo se pregunte en lugar de suponerse.

El método de implementación lo decide el agente (ver «Encargos a agentes» en `reglas-base.md`).

## Checklist antes de entregar una spec

- ¿Cada requisito se comprueba con un sí o un no?
- ¿Cada dato dice si es obligatorio, su formato y un ejemplo?
- ¿Las pantallas están enlazadas?
- ¿Dice qué no debe romperse y qué queda fuera?
- ¿Las dudas tienen responsable y los supuestos están escritos?
- ¿Termina con una verificación de punta a punta?
- ¿La revisó otra persona?

## Fuentes de las prácticas

- Spec-driven development: documentación pública de GitHub Spec Kit, Kiro y OpenSpec.
- EARS, «Easy Approach to Requirements Syntax» (Mavin et al., 2009).
- RFC 2119, palabras clave para niveles de requisito.
- ISO/IEC/IEEE 29148, ingeniería de requisitos.
- WCAG 2.2, accesibilidad web.
