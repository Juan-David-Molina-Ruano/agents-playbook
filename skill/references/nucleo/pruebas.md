# Pruebas

Convenciones de pruebas para cualquier proyecto. Los comandos y herramientas concretos se
declaran en el `AGENTS.md` del proyecto.

## Pruebas unitarias

- Se prueba **lógica pura**: cálculos, mapeos, validaciones, reglas de estado. Lo que
  depende de servicios externos (base de datos real, almacenamiento) o de componentes
  visuales queda fuera, o se prueba con un simulador que el proyecto ya tenga.
- Archivos de prueba **junto al módulo** que prueban.
- No asumir un framework de pruebas que no esté confirmado como instalado en el proyecto.
- Toda regla aprendida de un fallo lleva su prueba (ver `consideraciones-tecnicas.md`).
- Probar con **volumen real** cuando hay límites (más elementos que el tope del motor), no
  solo con 2 o 3 registros.

## Pruebas de punta a punta

- Un archivo por **flujo de negocio**, no por componente.
- El inicio de sesión con un proveedor externo **no se automatiza**: se graba una sesión
  una sola vez a mano y todas las pruebas la reutilizan. Se repite solo cuando expira.
- **Preflight de sesión:** antes de correr nada, una verificación corta que falla en
  segundos y con un mensaje claro si la sesión venció. Sin esto, una sesión vencida hace
  fallar cada prueba una por una tras su tiempo de espera.
- Cada prueba **crea sus propios datos**, con nombres únicos (por ejemplo, con marca de
  tiempo), y no depende de datos sembrados. Así corren en cualquier orden sin pisarse.
- Si los registros no se pueden borrar, no usar fechas fijas: calcular un día distinto
  por corrida y filtrar por estado además de por fecha.
- Correr con **un solo worker** mientras todas las pruebas compartan una misma base mutable.
- Correr **siempre contra el entorno local**. Nunca apuntar la suite a entornos de
  desarrollo compartido ni a producción.
- Guards para no perder tiempo: tiempos acotados, corte tras N fallas, reintento de los
  clics que abren diálogos o menús (la interfaz puede no estar lista aún) y ocultar
  barras de herramientas de desarrollo.
- Una acción que **no se puede deshacer** no se ejecuta en una prueba: se valida su
  entrada y su salida, y la lógica va en pruebas unitarias.
