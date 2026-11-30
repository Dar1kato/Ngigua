# Arquitectura de lógica y acceso a datos

Este documento describe los archivos presentes en `src/logic/` y `src/data/`.
En general, `logic` concentra reglas y transformaciones de la aplicación, y
`data` agrupa el acceso a la fuente de datos. En la implementación actual,
`logic/auth.js` también verifica usuarios con Firestore y `logic/palabras.js`
realiza escrituras en Firestore. Ninguna de estas capas renderiza la interfaz.

## `src/logic/`

### `ahorcado.js`

Contiene las reglas del juego del ahorcado:

- `generarPalabra(palabras)`: elige al azar una palabra ngigua de una lista de
  cadenas o registros con campo `ng` y la devuelve como arreglo de caracteres.
  Devuelve un arreglo vacío si no hay candidatas.
- `obtenerPista(palabras, palabra)`: busca la traducción al español (`es`) de la
  palabra seleccionada; acepta la palabra como cadena o como arreglo.
- `verificarLetra(letra, letrasUsadas, palabra)`: indica si la letra tiene un
  solo carácter, no se había usado y está en la palabra.
- `checkVictoria(letrasUsadas, palabra)`: comprueba si todas las letras de la
  palabra aparecen entre las letras usadas.
- `checkDerrota(intentos)`: indica derrota cuando los intentos llegan a cero.
- `resetearAbecedario()`: función aún sin implementar.

### `memorama.js`

Prepara y actualiza las tarjetas y parejas del memorama:

- `shuffle(array, n)`: mezcla el arreglo con Fisher–Yates y devuelve hasta `n`
  elementos. La mezcla modifica el arreglo recibido.
- `crearTarjetasMemorama(palabras, cantidad)`: selecciona registros que tengan
  `es`, `ng` e `imagen`, crea una tarjeta de texto y otra de imagen por palabra,
  y mezcla las tarjetas.
- `girarTarjeta(tarjeta)`: cambia el estado de volteada, salvo que ya esté
  emparejada.
- `emparejarTarjetas(tarjetas, tarjeta1, tarjeta2)`: marca ambas tarjetas como
  emparejadas y volteadas.
- `resetTarjetas(tarjetas)`: vuelve a ocultar las tarjetas que no estén
  emparejadas.
- `updateTarjetas(tarjetas, nuevaTarjeta)`: reemplaza la tarjeta que tenga el
  mismo `id`.
- `isPreja(tarjeta1, tarjeta2)`: comprueba que dos tarjetas distintas tengan el
  mismo identificador de pareja.
- `checkVictoria()`: función aún sin implementar.

### `palabras.js`

Proporciona las operaciones administrativas de escritura de palabras en
Firestore:

- `agregarPalabra(palabra)`: limpia los campos, calcula el siguiente `id`,
  guarda el registro en la colección `palabras` y devuelve el documento creado
  junto con su `docId`.
- `editarPalabra(docId, palabra)`: limpia y actualiza los campos del documento
  indicado, y devuelve los datos actualizados.
- `eliminarPalabra(docId)`: elimina el documento indicado.

La lectura de la colección se realiza en `src/data/Firestore_data.js`. El `id`
se calcula consultando los existentes para conservar el formato usado por las
palabras actuales.

### `auth.js`

Gestiona la autenticación y la comprobación de permisos administrativos con
Firebase:

- `verificarEsAdmin(uid)`: comprueba si existe el documento del usuario en la
  colección `admins`.
- `iniciarSesionAdmin(email, password)`: inicia sesión y verifica que la cuenta
  tenga documento de administrador; cierra la sesión si no tiene permiso.
- `cerrarSesion()`: cierra la sesión actual.
- `escucharAdmin(callback)`: notifica los cambios de sesión y entrega el usuario
  solo si tiene permisos de administrador; devuelve la función de Firebase para
  dejar de escuchar.

### `glosario.js`

Contiene transformaciones para mostrar y navegar los registros del glosario:

- `filtrarDatos(data, busqueda, categoria)`: acepta una lista o un objeto de
  registros, descarta los que no tienen `ng`, filtra por coincidencia de texto
  en `ng` o `es` y, si se indicó, por categoría. Devuelve los registros con un
  `id`.
- `generarPaginas(totalElementos, tamañoTabla)`: devuelve los números de página
  necesarios para repartir los elementos según el tamaño de tabla.

### `traductor.js`

Busca coincidencias exactas de palabras, sin distinguir entre mayúsculas y
minúsculas:

- `getTraduccionNgigua(palabra, palabras)`: busca el texto en el campo `es` y
  devuelve su traducción `ng`.
- `getTraduccionEspañol(palabra, palabras)`: busca el texto en `ng` y devuelve
  su traducción `es`.

Ambas funciones devuelven una cadena vacía si la entrada está vacía y
`"No encontrado"` si no hay coincidencia.

## `src/data/`

### `Firestore_data.js`

Concentra la lectura del vocabulario desde Firestore:

- `cargarElementos()`: consulta la colección `palabras`, ordena los documentos
  por `id` ascendente y devuelve sus datos junto con el identificador de
  Firestore (`docId`). También normaliza nombres antiguos de campos: usa
  `español` cuando falta `es` y `ngigua` cuando falta `ng`.

Las operaciones administrativas para agregar, editar y eliminar palabras están
en `src/logic/palabras.js`; este módulo se ocupa de la lectura.
