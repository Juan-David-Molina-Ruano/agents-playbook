# Stack: otros

Para un stack sin módulo propio (Python, Go, .NET, etc.), aplicar los principios de
`personal/cadena-de-suministro.md` con las herramientas oficiales del ecosistema, consultando su
documentación actualizada:

- **Lockfile versionado e instalación exacta** (por ejemplo, en Python un lockfile con hashes e
  instalación que los exige; en Go, `go.sum` y `go mod verify`).
- **Auditoría de vulnerabilidades** antes de instalar o en CI, con la herramienta oficial o la
  más reconocida del ecosistema.
- **Sin dependencias desde git o URL** salvo excepción escrita.
- Documentar en `AGENTS.md` los comandos reales de compilar, probar, linter, formato y auditoría.

Si el stack se usa en más de un proyecto, crear su módulo en `stacks/` del repositorio del
playbook (ver `nucleo/mejora-continua.md`).
