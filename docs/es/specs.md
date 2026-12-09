# Specs

[← Volver al inicio](../../README.es.md) · [English](../specs.md)

Una spec describe **qué** se va a construir y **cómo se sabe que está bien**, antes de escribir
código. Con ella, el agente y la persona trabajan sobre la misma definición, y cualquier tarea se solicita con una
frase corta: «implementar SPEC-0007».

## Ubicación

```
docs/specs/
  README.md                    índice + siguiente ID libre
  0001-captura-de-audio/
    spec.md                    la spec, con metadatos YAML
    plan.md                    plan de implementación (opcional)
    referencias/               material de origen (opcional)
  0002-exportar-reuniones/
    spec.md
```

- El ID es `SPEC-NNNN`, correlativo. **Nunca se reutiliza**, aunque la spec se descarte.
- `/playbook spec <tema>` toma el siguiente ID libre, crea la carpeta y la suma al índice.

## Metadatos

Cada `spec.md` empieza con un bloque YAML. Permite filtrar, ordenar y conocer de inmediato el estado de
cada spec:

```yaml
---
id: SPEC-0007
titulo: Exportar reuniones a PDF
descripcion: Permite exportar una reunión con sus notas curadas a un PDF.
estado: borrador
prioridad: media
creada: 2026-12-08
actualizada: 2026-12-08
responsable: dueño del producto
origen: reunión de planificación
relacionadas: [SPEC-0002]
reemplazada_por:
---

# SPEC-0007: Exportar reuniones a PDF
```

## Ciclo de vida

```mermaid
stateDiagram-v2
    [*] --> borrador: /playbook spec
    borrador --> en_revision: sin dudas que bloqueen
    en_revision --> borrador: hay cambios
    en_revision --> aprobada: la persona aprueba
    aprobada --> en_progreso: se empieza a implementar
    en_progreso --> bloqueada: falta algo externo
    bloqueada --> en_progreso: se resuelve el bloqueo
    en_progreso --> completada: pasan los escenarios
    borrador --> descartada
    aprobada --> reemplazada: otra spec la sustituye
    completada --> [*]
    descartada --> [*]
    reemplazada --> [*]
```

| Estado | Quién lo cambia |
| --- | --- |
| `borrador` → `en-revision` | El agente, cuando no quedan dudas que bloqueen |
| `en-revision` → `aprobada` | **Solo la persona** |
| `aprobada` → `en-progreso` → `completada` | El agente, al implementar y verificar |
| `bloqueada`, `descartada`, `reemplazada` | El agente propone, la persona confirma |

## De la idea al código

```mermaid
sequenceDiagram
    actor P as Persona
    participant A as Agente
    participant R as Repositorio
    P->>A: /playbook spec exportar-reuniones
    A->>R: crea SPEC-0007 (borrador)
    A->>P: dudas: [DUDA: … — responde: persona]
    P->>A: respuestas
    A->>R: estado: en-revision
    P->>A: aprobada
    P->>A: implementar SPEC-0007
    A->>R: código + pruebas de los escenarios
    A->>R: estado: completada
```

Las dudas no se completan con supuestos: quedan marcadas como `[DUDA: … — responde: persona]`
hasta que alguien las responde. Si la spec nace de una transcripción o un documento, se parte de
ese material y se guarda en `referencias/`.

La guía para redactar una spec está en `skill/references/nucleo/sdd.md`.
