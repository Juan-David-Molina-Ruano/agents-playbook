# Mejora continua

El playbook mejora con lo que se aprende en cada proyecto. El circuito:

```
fallo o hallazgo en un proyecto
   └─ /playbook aprender <lección>
        ├─ regla del proyecto  → docs/estandar/consideraciones-tecnicas.md («Propias del proyecto»)
        │                        o la documentación del tema
        └─ regla general       → además, al catálogo del playbook
                                 (references/nucleo/consideraciones-tecnicas.md del repositorio)
```

## Cómo decidir dónde va

> ¿Aplicaría tal cual a un proyecto nuevo, con otra tecnología y otro dominio?

- **Sí:** es general. Va al catálogo del playbook y, si aplica, también al proyecto.
- **Depende de una plataforma de despliegue:** va al módulo `references/infra/<proveedor>.md`.
- **Depende de una tecnología:** va al módulo de ese stack (`references/stacks/<stack>.md`) si
  sirve a cualquier proyecto con ese stack; si no, solo al proyecto.
- **Depende del dominio o del proyecto:** solo al proyecto.
- **Depende de cómo trabaja la persona** (permisos, qué se reserva, tono): al perfil personal
  (`references/personal/`).

Si menciona una librería concreta, un servicio, un cliente o una regla de negocio, **no** va al
catálogo general.

## Formato de una regla

```markdown
### [Título en forma de principio]

- **Regla:** qué hacer o no hacer.
- **Por qué:** el tipo de fallo que la originó (sin nombres de clientes ni datos reales).
- **Cómo comprobarla:** la prueba o el chequeo que la cubre.
```

## Cómo llega al repositorio del playbook

- **Instalación global con enlace** (la recomendada): la skill instalada **es** la carpeta del
  repositorio. Editar el catálogo desde cualquier proyecto deja el cambio pendiente en el repositorio del
  playbook; la persona lo revisa con `git diff` y lo confirma. El agente avisa en qué archivo quedó
  y no hace el commit.
- **Instalación copiada** (por proyecto, o global sin enlace): la skill no puede escribir en el
  repositorio. El agente deja la regla propuesta en el proyecto, en
  `docs/estandar/consideraciones-tecnicas.md` bajo «Propuestas para el playbook», y avisa para
  llevarla a mano.

En ambos casos, después de llevar una regla al catálogo, los demás proyectos la reciben con
`/playbook actualizar`.

## Antes de publicar el catálogo

Revisar que no haya nombres de personas, empresas, cuentas, identificadores ni rutas de un
proyecto concreto. Los ejemplos se inventan.
