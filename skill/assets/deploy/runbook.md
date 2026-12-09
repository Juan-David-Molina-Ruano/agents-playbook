# Runbook de despliegue — entorno [entorno]

> Estos comandos los corre una persona, no el agente. Cuando se pide desplegar, el agente
> responde con estos pasos en orden, listos para copiar y pegar.

## Objetivo

Desplegar `[proyecto]` al entorno `[entorno]` de forma manual y segura, con respaldo y validación
en seco antes de modificar el entorno real.

## Recursos

- Servicios: `[nombres]` · Base de datos: `[nombre]` · Caché o almacenamiento: `[nombres]`
- Ficha completa: [`environment.md`](environment.md)
- Scripts: compilar `[comando]` · desplegar `[comando]`

## Preflight obligatorio

### 1. Confirmar la identidad del CLI

```bash
[comando whoami del proveedor]
```

Verificar que la cuenta coincide con la documentada en `environment.md` para `[entorno]`.

<!-- Solo si dev y prod son cuentas del proveedor realmente separadas:
### 2. Comparativa dev vs prod
Confirmar que la cuenta activa es la de este entorno y no la del otro, comparando los
identificadores de ambos environment.md. Si son la misma cuenta, borrar este paso. -->

### 2. Migraciones pendientes (solo lectura)

```bash
[comando para listar migraciones pendientes]
```

Si hay pendientes, anotarlas: se aplican después del respaldo.

### 3. Respaldo obligatorio de la base

Siempre, haya o no migraciones, antes de modificar el entorno:

```bash
[comando de exportación] > backups/[entorno]-AAAAMMDD-HHMM.[ext]
```

Verificar que el archivo existe y tiene contenido. `backups/` está en `.gitignore`. Anotar el
respaldo en el registro de abajo.

Si había migraciones pendientes, aplicarlas en este punto:

```bash
[comando para aplicar migraciones]
```

### 4. Estado del repositorio y compilación

```bash
git status --short
git diff --stat
[comando de compilación]
```

## Validación en seco

```bash
[comando que valida sin desplegar]
```

## Despliegue

```bash
[comando de despliegue]
```

## Verificación posterior

- `[comandos para ver versiones y registros]`
- Validar: inicio de sesión, lectura y escritura de los módulos tocados y lo que la spec marque
  como criterio de regresión.

## Notas

- [Diferencias con otros entornos, datos de prueba o reales, cuidados.]
- [Credenciales y secretos: quién los gestiona.]

## Registro de despliegues

| Fecha | Versión | Respaldo | Migraciones | Resultado |
| --- | --- | --- | --- | --- |
