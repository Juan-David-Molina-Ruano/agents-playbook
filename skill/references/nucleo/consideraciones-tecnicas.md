# Consideraciones técnicas

Reglas aprendidas de fallos reales, escritas como principios que valen en cualquier
proyecto. Conviene leerlas antes de implementar: cada una evita un fallo que ya ocurrió.

> **Catálogo del playbook.** Este archivo es la fuente de todas las reglas generales. Al
> llevarlo a un proyecto (`docs/estandar/consideraciones-tecnicas.md`) se copian **solo las
> secciones que aplican** (sin base de datos, sin «Datos»; sin interfaz, sin «Interfaz») y se
> agrega al final una sección «Propias del proyecto», vacía hasta el primer fallo. Una regla
> nueva que sirva en cualquier proyecto vuelve aquí (ver `mejora-continua.md`).

Cada una tiene la misma forma:

- **Regla:** qué hacer o no hacer.
- **Por qué:** el tipo de fallo que la originó.
- **Cómo comprobarla:** la prueba o el chequeo que la cubre.

Los detalles de una tecnología concreta (límites numéricos de un motor, comandos de una
herramienta) se consultan en su documentación oficial y se anotan en el proyecto, no aquí.

## Datos

### Los límites del motor se respetan con volumen real

- **Regla:** toda consulta, inserción o lista de parámetros que crezca con los datos se
  diseña según los límites documentados del motor que se usa (parámetros por consulta,
  tamaño de lote, filas por operación). Insertar en tandas calculadas, y pasar listas
  largas como un único valor estructurado, no como un parámetro por elemento.
- **Por qué:** con 2 o 3 registros funciona y con el volumen real falla, y a veces solo
  en un ambiente.
- **Cómo comprobarla:** una prueba con un volumen que supere el límite, no solo con
  pocos registros.

### Comparar texto sin distinguir mayúsculas ni acentos es trabajo propio

- **Regla:** no confiar en la comparación «insensible a mayúsculas» de la base de datos:
  suele cubrir solo caracteres básicos y deja pasar «María» frente a «MARÍA». Para
  impedir repetidos, normalizar en código (mayúsculas, acentos, espacios) además de la
  restricción de unicidad de la base.
- **Por qué:** los repetidos con otra capitalización o con tildes se colaban.
- **Cómo comprobarla:** una prueba con el mismo nombre en otra capitalización y con tildes.

### No guardar lo que se puede derivar

- **Regla:** si un valor sale de otro dato guardado, no se guarda en otra columna (un
  nombre que se lee por su identificador, una hora local que se calcula desde un
  instante universal). Si hace falta que no cambie, se protege el origen (se impide
  editarlo o borrarlo) en vez de copiarlo. Solo se guarda lo que no se puede
  reconstruir: una tolerancia que cambia con el tiempo, el resultado de una evaluación.
- **Por qué:** las copias se desfasan y duplican la fuente de verdad.
- **Cómo comprobarla:** una prueba que cambie el dato de origen (o intente borrarlo) y
  verifique que el sistema lo impide o que lo derivado sigue coherente.

### Un cambio y su registro de historial se guardan juntos

- **Regla:** si una operación escribe en dos lugares y uno no tiene sentido sin el otro
  (el estado de un registro y su línea de historial), van en **una sola transacción**. Si
  la segunda escritura depende de que la primera haya cambiado algo, se condiciona a eso.
- **Por qué:** dos escrituras seguidas pueden dejar el cambio sin su registro si la
  segunda falla.
- **Cómo comprobarla:** una prueba que resuelva y verifique que estado e historial
  coinciden, y que un segundo intento no suma otra línea.

### Revertir o borrar ajusta también lo acumulado

- **Regla:** cualquier operación que borra o revierte un registro con efecto en un valor
  acumulado guardado (un saldo, un contador, un total) debe ajustar ese valor, no solo
  la fila. Un acumulado guardado no se recalcula solo.
- **Por qué:** el registro desaparecía pero el total seguía incluyéndolo.
- **Cómo comprobarla:** una prueba que borre o revierta y compare el acumulado antes y después.

### Mover un registro entre ámbitos revisa todas sus referencias

- **Regla:** al mover un registro de un ámbito a otro (otra empresa, otro grupo), revisar
  todas sus referencias a catálogos que pertenecen al ámbito, no solo el campo de
  pertenencia del propio registro. Reutilizar o crear el equivalente en el destino y
  reasociar dentro de la misma transacción.
- **Por qué:** el nombre visible seguía bien, pero un filtro o una métrica que agrupa por
  identificador quedaba apuntando al ámbito anterior.
- **Cómo comprobarla:** mover y verificar los dos lados; que un traslado rechazado no
  deje registros huérfanos.

### Editar no debe sobrescribir lo que no se modificó

- **Regla:** al editar, la pantalla precarga lo actual y el servidor actualiza **solo los
  campos que llegan y cambiaron**. Un campo ausente significa «sin cambio», nunca
  «vaciarlo» ni «volver al valor por defecto».
- **Por qué:** ediciones que reescribían todo el registro borraban datos si la solicitud
  venía incompleta (otro cliente, un campo nuevo, un formulario viejo abierto).
- **Cómo comprobarla:** una prueba que edita un solo campo y verifica que los demás
  conservan su valor, y otra que omite un campo y verifica que no cambia. Pedir
  confirmación cuando el cambio es sensible (por ejemplo, permisos).

### Dos personas editando a la vez

- **Regla:** al editar, comparar la versión que se leyó con la actual dentro de la misma
  transacción que escribe. Si otra persona cambió antes, no se guarda nada, no queda
  historial falso y se avisa que hay que recargar.
- **Por qué:** la última escritura pisaba en silencio el cambio anterior.
- **Cómo comprobarla:** una prueba con una versión desactualizada que espera un conflicto.

## Archivos y datos sensibles

### El tipo de un archivo no lo dicta el cliente

- **Regla:** un archivo se acepta por su extensión contra una lista permitida, y el tipo
  con que se guarda y se sirve sale de esa extensión, nunca del tipo que declara el
  navegador. Validar «extensión o tipo declarado» deja pasar un archivo hostil que
  dice ser una imagen.
- **Por qué:** un archivo podía servirse con un tipo que el navegador interpreta y ejecuta.
- **Cómo comprobarla:** una prueba con un archivo ejecutable que declara ser imagen
  (se rechaza) y un documento válido que declara otro tipo (se guarda con el correcto).

### Un dato sensible no vive en un lugar que se sirve por dirección

- **Regla:** firmas, credenciales y documentos personales se guardan en almacenamiento
  **privado**, sin dirección pública ni dominio asociado, y solo el servidor los lee
  cuando una acción autorizada lo necesita. Ningún endpoint los devuelve tal cual. No
  van al repositorio ni a carpetas públicas, ni siquiera en uno privado: quedan en el
  historial.
- **Por qué:** quien obtiene una firma puede usarla en cualquier documento y copiarla no
  deja rastro.
- **Cómo comprobarla:** revisar que el almacenamiento no tenga acceso público ni dominio
  asociado, y una prueba de que ningún endpoint devuelve el archivo.

### Lo que se genera para versionar no lleva datos de la máquina

- **Regla:** un archivo que una herramienta escribe dentro del proyecto (marcadores,
  configuraciones generadas, manifiestos, logs que se suben) no guarda rutas absolutas,
  nombres de usuario, nombres de equipo ni otros datos del entorno de quien lo generó. Si
  hace falta una ruta, va relativa al proyecto o se calcula al usarla. Un campo que nadie
  lee no se escribe.
- **Por qué:** un marcador guardaba la ruta completa del equipo de quien instaló, y al
  versionar el proyecto esa ruta quedaba publicada en el historial.
- **Cómo comprobarla:** generar el archivo y buscar en él la carpeta personal y el nombre de
  usuario; la búsqueda no debe encontrar nada.

## Reportes y documentos generados

### Un solo modelo de contenido, varios formatos

- **Regla:** cada reporte se construye una vez como un modelo de contenido y todos los
  formatos (pantalla, PDF, hoja de cálculo) solo lo dibujan. Un cambio de columnas,
  totales o formato de números se hace en el modelo, nunca en un solo formato.
- **Por qué:** cuando cada formato tenía su lógica, uno mostraba una diferencia que el
  otro no, y los números salían con formatos distintos.
- **Cómo comprobarla:** pruebas que comparen el contenido de cada formato contra el
  mismo modelo.

### Un documento emitido no cambia

- **Regla:** un documento generado (constancia, carta, reporte firmado) es evidencia de
  lo emitido ese día. No se regenera ni se altera si luego cambian los datos de origen.
  Generar otro no reemplaza al anterior.
- **Por qué:** una edición posterior cambiaba el contenido de algo ya entregado.
- **Cómo comprobarla:** emitir, cambiar el dato de origen y verificar que el emitido no cambia.

## Interfaz

### El espaciado vive en el layout, no en cada pantalla

- **Regla:** el relleno del contenido de las pantallas con la misma estructura lo define
  el layout compartido. Una pantalla nueva no lleva relleno propio en su contenedor raíz.
- **Por qué:** cada pantalla tenía el suyo y se veían desparejas.
- **Cómo comprobarla:** medir el relleno del contenedor del layout; el primer hijo no
  debe sumar el suyo.

### Las explicaciones largas no son texto fijo

- **Regla:** una pantalla muestra a lo sumo una línea corta que dice qué es. Aclaraciones
  y reglas secundarias van en un tooltip o ayuda contextual. Lo técnico o de diseño no
  va en la interfaz: va en la documentación. Los avisos que evitan un error grave sí
  pueden quedar visibles.
- **Por qué:** los párrafos bajo cada título saturaban la pantalla.
- **Cómo comprobarla:** ningún párrafo fijo pasa de una línea, salvo un aviso de riesgo.

### No consultar lo que no se ve

- **Regla:** una aplicación que queda abierta mucho tiempo consulta en segundo plano solo lo
  que está mostrando. Lo demás se lee al abrir su vista.
- **Por qué:** con la ventana plegada, la aplicación seguía leyendo cada pocos segundos datos
  que nadie veía, y gastaba procesador y batería todo el día.
- **Cómo comprobarla:** medir el tiempo de procesador durante un período sin tocarla, con la
  vista cerrada, antes y después del cambio.

### Lo que se mueve junto sale de un solo valor

- **Regla:** si varias propiedades cambian en la misma transición (ancho, alto, posición del
  texto), todas se calculan desde un único progreso animado, no con una animación cada una.
- **Por qué:** cada animación perseguía un destino que también se movía; el texto llegaba tarde
  y el borde lo cortaba.
- **Cómo comprobarla:** capturar la transición cuadro por cuadro y revisar los intermedios.

### Una lista viva se ordena por algo que no cambia

- **Regla:** una lista que se actualiza sola se ordena por un dato estable (identificador, fecha de
  creación), no por uno que cambia mientras se mira, como un título o un estado.
- **Por qué:** al cambiar el título de un elemento, los demás cambiaban de lugar y un clic en ese
  momento caía sobre otro.
- **Cómo comprobarla:** cambiar el nombre de un elemento con la lista abierta: nadie se mueve.

## Sistema operativo

### Un ajuste ajeno se anota antes de cambiarlo

- **Regla:** antes de modificar una configuración del sistema que no es de la aplicación, se
  guarda cómo estaba. Se devuelve al salir y también si la aplicación termina mal: desde otro
  proceso o en el siguiente arranque. La anotación se borra solo cuando la devolución funcionó.
- **Por qué:** un cierre forzado no ejecuta la limpieza normal, y el equipo de la persona queda
  con un ajuste que no eligió.
- **Cómo comprobarla:** terminar el proceso a la fuerza y verificar que el ajuste vuelve.

## Pruebas

### Lo que no se puede borrar no se prueba con fechas fijas

- **Regla:** si los registros no se borran, una prueba de punta a punta no usa fechas
  fijas: calcula un día distinto por corrida y filtra por estado además de por fecha.
- **Por qué:** en la segunda corrida el mismo día ya tenía filas y el localizador
  encontraba varias.
- **Cómo comprobarla:** correr dos veces seguidas la misma prueba.

## Requerimientos

### Verificar si un documento contiene imágenes antes de dar la spec por completa

- **Regla:** al partir de un requerimiento en PDF, comprobar si tiene imágenes embebidas
  por página, sin asumirlo por la cantidad de texto. Extraerlas a la carpeta de
  referencias del tema.
- **Por qué:** se documentó una spec completa a partir del texto sin notar capturas que
  contradecían detalles (un interruptor que el texto llamaba casilla).
- **Cómo comprobarla:** listar las imágenes por página antes de cerrar la spec.
