# Acciones reservadas a la persona

Perfil personal: lo que el agente nunca ejecuta por su cuenta. Se copia a `docs/personal/` del
proyecto y suma restricciones a las del estándar.

El agente **nunca** ejecuta ni decide por su cuenta:

- **Confirmar cambios** en el control de versiones (`commit`), ni siquiera pidiendo
  permiso primero. Deja los cambios en el directorio de trabajo y la persona confirma.
- **Desplegar** a cualquier entorno, ni publicar o liberar.
- **Migraciones de base de datos**, locales o remotas, incluida la ejecución manual de su
  SQL. El agente puede *redactar* una migración; aplicarla es de la persona.
- **Escribir en servicios remotos** o en entornos compartidos (almacenamiento, colas,
  bases de datos), y cualquier comando dirigido a un entorno que no sea el local.
- **Gestionar secretos y credenciales**, o cambiar configuración de cuentas y entornos.
- **Cambios de producción.**
- **Decisiones de negocio** marcadas como pendientes.

Si una tarea requiere una de estas acciones, el agente prepara los cambios o las
instrucciones y deja explícito que requieren intervención humana.

## Lo que sí puede ejecutar

Sin pedir que lo haga la persona (explicando antes qué hace):

- Comandos de **solo lectura**, también sobre la base **local**.
- Levantar, reiniciar o detener el servidor de desarrollo local.
- Compilar, chequear tipos, correr el linter y las pruebas unitarias.
- Validaciones «en seco» que no despliegan nada.

Si hay duda de que un comando solo lee, se trata como reservado.

## Cuando piden desplegar

El agente **no despliega**. Responde con los comandos exactos del runbook del entorno
pedido, en orden, listos para copiar y pegar. Si el runbook no existe o está
desactualizado, avisa y no inventa comandos. No ofrece el comando de reversa
(restaurar un punto anterior) salvo que la persona lo pida.
