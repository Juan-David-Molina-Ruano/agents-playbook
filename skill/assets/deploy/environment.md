# Entorno: [proyecto] ([entorno])

Identifica los recursos de la cuenta que usa este entorno. **No contiene valores secretos**: solo
identificadores, para comprobar que el CLI opera sobre el entorno correcto antes de ejecutar
comandos remotos.

## Cuenta

| Dato | Valor |
| --- | --- |
| Proveedor | [proveedor] |
| Cuenta / identificador | [pendiente: completar con el comando de identidad] |

## Servicios

| Nombre | Configuración | Qué hace | Observabilidad |
| --- | --- | --- | --- |
| `[servicio]` | `[ruta del archivo de configuración]` | [propósito] | [registros, métricas] |

## Base de datos

| Dato | Valor |
| --- | --- |
| Nombre | `[nombre]` |
| Identificador | `[id]` |
| Migraciones | `[carpeta]` |

## Caché y almacenamiento

| Nombre | Identificador | Uso |
| --- | --- | --- |
| `[nombre]` | `[id]` | [uso] |

## Variables y secretos (solo nombres, nunca valores)

| Nombre | Naturaleza |
| --- | --- |
| `[VARIABLE]` | [secreto / configuración pública] |

## Comprobación obligatoria antes de operar

```bash
[comando de identidad del proveedor]
```

## Otros entornos

[Si es el único entorno, decirlo. Si hay varios, aclarar que este archivo describe solo
`[entorno]` y enlazar los demás.]
