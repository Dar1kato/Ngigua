# Declaración de uso de IA

Registro de las tareas realizadas con ayuda de agentes de IA en este proyecto. Cada entrada indica qué prompt la originó y qué archivos se modificaron.

**Reglas:** las entradas se agregan al final y no se editan las anteriores. El campo "Revisión humana" lo actualiza una persona del equipo tras revisar los cambios.

**Formato de cada entrada:**

```markdown
## AAAA-MM-DD · Título corto de la tarea

- **Autor:** nombre de quien dio el prompt
- **Herramienta / modelo:** nombre del agente y modelo
- **Prompt:** "texto del prompt"
- **Cambios:**
  - `ruta/archivo`: qué se hizo
- **Revisión humana:** Aprovada
```

---

## Entradas

## 2026-11-15 · Fix bug TypeError en Tabla.jsx (slice de undefined)

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Antigravity / Claude Opus 4.6
- **Prompt:** "Ayudame a debugear el siguiente error: Uncaught TypeError: Cannot read properties of undefined (reading 'slice') at Tabla (Tabla.jsx:19:39). itemsFiltrados es un useMemo que llama a una funcion filtrarDatos() en logic/glosario.js. Esa funcion en glosario.js, escrita tal cual dentro del useMemo si funciona, pero al pasar la logica fuera de Tabla.jsx a su respectivo archivo de logica se rompe"
- **Cambios:**
  - `src/components/Glosario/Tabla.jsx`: Agregado `return` implícito en el `useMemo` que llama a `filtrarDatos`; corregido el `.map()` del render para iterar objetos en vez de destructurar como arreglo; eliminado import no usado de `useEffect`
- **Revisión humana:** Aprovada

## 2026-11-15 · Fix bug TypeError en Filtros.jsx (setBusqueda is not a function)

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Antigravity / Claude Opus 4.6
- **Prompt:** "Tengo el siguiente error en el componente de `<Filtros />`: Filtros.jsx:4 Uncaught TypeError: setBusqueda is not a function at onChange (Filtros.jsx:4:64)"
- **Cambios:**
  - `src/components/Glosario/Filtros.jsx`: Corregida la firma de la función para recibir props como objeto destructurado `{ busqueda, setBusqueda, categoria, setCategoria }` en vez de parámetros individuales
- **Revisión humana:** Aprovada

## 2026-11-15 · Fix bug en handleIngresarLetra (letras siempre marcadas como malas)

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Antigravity / Claude Opus 4.6
- **Prompt:** "donde se encuentra el bug en mi funcion handleIngresarLetra()? En este momento cualquier letra que añada al formulario de entrada de letras me marca como letra mala, a pesar de que si sea una letra valida"
- **Cambios:**
  - `src/components/Juegos/Ahorcado/JuegoAhorcado.jsx`: Corregido `onChange` para pasar `e.target.value` en vez del evento completo a `handleIngresarLetra`
  - `src/logic/ahorcado.js`: Corregido typo `lenght` → `length` en la guarda de longitud de `verificarLetra`
- **Revisión humana:** Aprovada

## 2026-11-15 · Input controlado para formulario de letras en Ahorcado

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Antigravity / Claude Opus 4.6
- **Prompt:** "pregunta, como puedo hacer que el formulario se limpie al ingresar cualquier letra? actualmente borrar la letra existente cuenta como un intento y añadir una letra adicional extiende el input, haciendolo incorrecto"
- **Cambios:**
  - `src/components/Juegos/Ahorcado/JuegoAhorcado.jsx`: Agregado estado `inputLetra` para hacer el input controlado; se limpia con `setInputLetra("")` después de procesar la letra; añadido `value={inputLetra}` y `maxLength={1}` al input
- **Revisión humana:** Aprovada

## 2026-11-15 · Diagnóstico de estado del botón de reset en Ahorcado

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Antigravity / Gemini 3.8 Flash
- **Prompt:** "Por que el boton de reseteo no se actualiza cuando se gana o pierde la partida?"
- **Cambios:**
  - Ninguno (consulta y diagnóstico: explicación de la condición booleana en el atributo `disabled` de `JuegoAhorcado.jsx` y correcciones en los valores de retorno de `checkDerrota` y `checkVictoria` en `ahorcado.js`)
- **Revisión humana:** Aprovada

## 2026-11-16 · Diagnóstico de TypeError en Abecedario.jsx (prop letrasUsadas undefined)

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Antigravity / Gemini 3.8 Flash
- **Prompt:** "ayudame a resolver este bug: Uncaught TypeError: Cannot read properties of undefined (reading 'includes') at Abecedario.jsx:12:34"
- **Cambios:**
  - Ninguno (consulta y diagnóstico: identificación de discrepancia en el nombre de la prop `letrasEncontradas` vs `letrasUsadas` entre `JuegoAhorcado.jsx` y `Abecedario.jsx`)
- **Revisión humana:** Aprovada

## 2026-11-16 · Corrección de tabla y filtro del glosario

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Copilot SDK en VS Code / modelo no disponible
- **Prompt:** "hay un bug en Tabla, los datos no estan mostrandose correctamente. Al recargar la pagina la tabla esta vacia, solo al escribir una letra es cuando inicia la visualizacion de elementos. Ademas, el dropdown para filtrar por categorias dejo de funciona."
- **Cambios:**
  - `src/components/Glosario/Tabla.jsx`: Recalcula los resultados al cargar palabras y reinicia la paginación al cambiar filtros.
  - `src/logic/glosario.js`: Admite datos en arreglo u objeto, normaliza categoría y preserva IDs.
  - Validación: lint focalizado, build y pruebas manuales de lógica aprobados.
- **Revisión humana:** Aprovada

## 2026-11-17 · Corrección de paginación del glosario

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Copilot SDK en VS Code / modelo no disponible
- **Prompt:** "El elemento de paginacion no esta funcionando correctamente"
- **Cambios:**
  - `src/components/Glosario/Tabla.jsx`: Pasa el total de resultados filtrados al paginador.
  - `src/components/Glosario/Paginacion.jsx`: Corrige navegación anterior/siguiente y botones de página.
  - `src/logic/glosario.js`: Calcula páginas a partir del total de elementos.
  - Validación: lint focalizado, build y pruebas de cálculo aprobados.
- **Revisión humana:** Aprovada

## 2026-11-18 · Corrección del giro de tarjetas del memorama

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Copilot SDK en VS Code / modelo no disponible
- **Prompt:** "por que las tarjetas ocupan que les de dos click para que se volteen? Ayudame a resolver ese bug. A partir de ahora ya puedes modificar archivos, y ya debes ingresar tus logs de uso de ia"
- **Cambios:**
  - `src/components/Juegos/Memorama/JuegoMemorama.jsx`: Reinicia las cartas anteriores y voltea la seleccionada con el mismo clic.
  - `src/components/Juegos/Memorama/Tarjeta.jsx`: Elimina una importación de lógica que no se utilizaba.
  - Validación: build aprobado; ESLint focalizado reporta el setter `setBloqueo` sin uso, ya existente.
- **Revisión humana:** Aprovada

## 2026-11-18 · Implementación del chequeo de parejas

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Copilot SDK en VS Code / modelo no disponible
- **Prompt:** "Ayudame a terminar la implementación del chequeo de parejas. Recuerda añadir tu entrada al log"
- **Cambios:**
  - `src/components/Juegos/Memorama/JuegoMemorama.jsx`: Compara la segunda carta, conserva parejas correctas y reinicia intentos fallidos.
  - `src/logic/memorama.js`: Marca ambas cartas de una pareja como volteadas y emparejadas.
  - Validación: build y ESLint del componente aprobados; ESLint de la lógica reporta la referencia preexistente a `items` en el valor predeterminado de `shuffle`.
- **Revisión humana:** Aprovada

## 2026-11-18 · Ocultamiento temporizado de parejas incorrectas

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Copilot SDK en VS Code / modelo no disponible
- **Prompt:** "Ayudame a completar el useEffect, para que despues de 1 segundo de voltear la segunda carta, y si no son pareja, estas se vuelvan a ocultar"
- **Cambios:**
  - `src/components/Juegos/Memorama/JuegoMemorama.jsx`: Oculta los intentos fallidos un segundo después y bloquea clics durante la espera.
  - Validación: build y ESLint del componente aprobados.
- **Revisión humana:** Aprovada

## 2026-11-23 · Consolidación del panel de administración

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Copilot SDK en VS Code / modelo no disponible
- **Prompt:** "Refactoriza `src/panel_admin`: consolida páginas y estilos en sus ubicaciones actuales, revisa imports y agrupa componentes admin en `src/components/admin`. (resumen)"
- **Cambios:**
  - `src/App.jsx`: Actualiza la importación de `RutaProtegida`.
  - `src/pages/Admin.jsx`: Usa los componentes agrupados bajo `components/admin`.
  - `src/pages/Login.jsx`: Usa el formulario de login desde `components/admin`.
  - `src/components/admin/BarraLateralAdmin/BarraLateralAdmin.css`: Reubica los estilos de la barra lateral.
  - `src/components/admin/BarraLateralAdmin/BarraLateralAdmin.jsx`: Reubica la barra lateral.
  - `src/components/admin/BarraLateralAdmin/index.js`: Conserva el punto de entrada de la barra lateral.
  - `src/components/admin/FormularioLogin/FormularioLogin.jsx`: Reubica el formulario y actualiza la importación de autenticación.
  - `src/components/admin/FormularioLogin/index.js`: Conserva el punto de entrada del formulario de login.
  - `src/components/admin/FormularioPalabra/FormularioPalabra.css`: Reubica los estilos del formulario de palabra.
  - `src/components/admin/FormularioPalabra/FormularioPalabra.jsx`: Reubica el formulario de palabra.
  - `src/components/admin/FormularioPalabra/index.js`: Conserva el punto de entrada del formulario de palabra.
  - `src/components/admin/PanelDiccionario/PanelDiccionario.css`: Reubica los estilos del panel de diccionario.
  - `src/components/admin/PanelDiccionario/PanelDiccionario.jsx`: Reubica el panel de diccionario.
  - `src/components/admin/PanelDiccionario/index.js`: Conserva el punto de entrada del panel de diccionario.
  - `src/components/admin/PanelEstadisticas/PanelEstadisticas.css`: Reubica los estilos del panel de estadísticas.
  - `src/components/admin/PanelEstadisticas/PanelEstadisticas.jsx`: Reubica el panel de estadísticas.
  - `src/components/admin/PanelEstadisticas/index.js`: Conserva el punto de entrada del panel de estadísticas.
  - `src/components/admin/RutaProtegida/RutaProtegida.jsx`: Reubica la protección de ruta y corrige la ruta de autenticación.
  - `src/components/admin/RutaProtegida/index.js`: Conserva el punto de entrada de la protección de ruta.
  - `src/components/admin/TablaPalabras/TablaPalabras.css`: Reubica los estilos de la tabla de palabras.
  - `src/components/admin/TablaPalabras/TablaPalabras.jsx`: Reubica la tabla de palabras.
  - `src/components/admin/TablaPalabras/index.js`: Conserva el punto de entrada de la tabla de palabras.
  - `src/components/admin/TarjetaEstadistica/TarjetaEstadistica.css`: Reubica los estilos de la tarjeta estadística.
  - `src/components/admin/TarjetaEstadistica/TarjetaEstadistica.jsx`: Reubica la tarjeta estadística.
  - `src/components/admin/TarjetaEstadistica/index.js`: Conserva el punto de entrada de la tarjeta estadística.
  - `src/panel_admin/`: Elimina copias antiguas; reutiliza la página y el estilo ya existentes en `src/pages` y `src/styles`.
  - Validación: build y ESLint aprobados; sin importaciones ni referencias restantes a `panel_admin`.
- **Revisión humana:** Aprovada

## 2026-11-25 · Corrección de ruta del fondo de Inicio

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Copilot SDK en VS Code / modelo no disponible
- **Prompt:** "como lo soluciono?"
- **Cambios:**
  - `src/styles/styles.css`: Corrige la ruta de la imagen de fondo para servirla desde `public/`.
- **Revisión humana:** Aprovada

## 2026-11-27 · Corregir selección de palabra en ahorcado

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Copilot SDK en VS Code (modelo no especificado)
- **Prompt:** "ayudame a debugear el error «palabra is not iterable» en generarPalabra, llamado desde JuegoAhorcado. (resumen)"
- **Cambios:**
  - `src/logic/ahorcado.js`: seleccionar palabras desde registros con campo `ng` y manejar listas vacías.
  - `src/App.jsx`: pasar el estado de carga de vocabulario a la página del ahorcado.
  - `src/pages/Ahorcado.jsx`: esperar la carga antes de montar el juego.
  - `src/components/Juegos/Ahorcado/JuegoAhorcado.jsx`: evitar victorias o intentos con una palabra vacía.
- **Revisión humana:** Aprovada

## 2026-11-27 · Corregir reproducción de audio del glosario

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Copilot SDK en VS Code (modelo no especificado)
- **Prompt:** "ayudame a debugear por que el boton de play de audio por palabra no esta reproducioendose correctamente"
- **Cambios:**
  - `src/components/Glosario/Tabla.jsx`: asociar cada botón con su reproductor y mostrar errores de audio.
- **Revisión humana:** Aprovada

## 2026-11-27 · Diseñar la columna de audio del glosario

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Copilot SDK en VS Code (modelo no especificado)
- **Prompt:** "Me ayudas a darle estilo a la tabla para acomodar la seccion de audio y para darle diseño al boton de reproducción?"
- **Cambios:**
  - `src/components/Glosario/Tabla.jsx`: aplicar clase al botón de reproducción y corregir el ancho de la fila vacía.
  - `src/styles/Glosario.css`: distribuir columnas y diseñar el botón de audio con ajustes responsivos.
- **Revisión humana:** Aprovada

## 2026-11-29 · Documentar arquitectura de lógica y datos

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Copilot SDK en VS Code (modelo no especificado)
- **Prompt:** "crea un archivo docs/03-arquitectura, donde se expliquen las funciones de cada archivo dentro de las rutas /logic y /data"
- **Cambios:**
  - `docs/03-arquitectura.md`: documentar los módulos de lógica y acceso a Firestore, incluyendo sus funciones exportadas.
  **Revisión humana:** Aprovada

## 2026-11-11 · Reestructuración del glosario con componente Ficha y corrección de campos inexistentes

- **Autor:** Javier
- **Herramienta / modelo:** Claude (claude.ai) / Claude Sonnet 5.5
- **Prompt:** “Estructura el diseño de un componente reutilizable en `src/components` que presente cada palabra del vocabulario en formato de ficha, indicando la ubicación del archivo y su contenido, sin devolver el proyecto completo."
- **Cambios:**
  - `src/components/Glosario/Glosario.jsx`: Se detectó que leía `contenido.traduccion`, un campo que no existe en `data.json` (los campos son `ngigua` y `español`), por lo que las celdas salían vacías. Se corrigió la lectura de campos y se reemplazó la tabla por el nuevo componente. Se eliminó un `import { useState }` sin uso.
  - `src/components/Ficha/Ficha.jsx`: Tarjeta que se voltea al hacer clic (ngigua al frente, español al reverso), con `<button>` para que funcione con teclado.
  - `src/components/Ficha/Ficha.css` e `index.js`: Estilos, animación de giro y punto de entrada del componente.
  - Se detectó que `Memorama.jsx` tenía el mismo error de campo (`contenido.traduccion`) y se indicó la corrección.
- **Revisión humana:** Aprovada

## 2026-11-11 · Guía para subir cambios a la rama de otro desarrollador

- **Autor:** Javier
- **Herramienta / modelo:** Claude (claude.ai) / Claude Sonnet 5.5
- **Prompt:** “Ayudame con el procedimiento para integrar los cambios de la rama `dev` en la rama de otro desarrollador. (Todavía no he aprendido GitHub del todo)”
- **Cambios:**
  - Ninguno (consulta: explicación de commit y push a `dev`, Pull Request, `merge` y `cherry-pick` hacia la rama del otro desarrollador).
- **Revisión humana:** Aprovada


## 2026-11-12 · Ficha de proyecto y corrección de inconsistencias en la regla base de datos

- **Autor:** Javier
- **Herramienta / modelo:** Claude (claude.ai) / Claude Sonnet 5.5
- **Prompt:** “Dame tu opinión sobre como la ficha de proyecto podría ser a partir del documento que te adjuntaré, que incluya: problema y usuario objetivo, roles y flujos de la demostración, historias de usuario indispensables, datos con su responsable y arquitectura de pantallas."
- **Cambios:**
  - Documento "Ficha de proyecto" (fuera de `src/`): Tema, problema, roles y flujo de demo, regla base, historias, datos con responsables y arquitectura de pantallas.
  - Se corrigió el JSON de la regla base del markdown (faltaba una coma después de `"categoria"`).
  - Se detectó una inconsistencia entre la regla base (`ng` y `es`) y el código (`ngigua` y `español`), que quedó registrada como pendiente por unificar.
- **Revisión humana:** Aprovada

## 2026-11-16 · Reestructuración del acceso de administrador con Firebase Authentication

- **Autor:** Javier
- **Herramienta / modelo:** Claude (claude.ai) / Claude Sonnet 5.5
- **Prompt:** "Como podría ser el inicio de sesión que restrinja el acceso al panel de administración según el rol del usuario, separando la página de login (`pages`) del componente de formulario (`components`), conforme a la recomendación del equipo."
- **Cambios:**
  - Se reestructuró el acceso separando la página del formulario, como lo sugirió el equipo, y se agregó la verificación de rol: el usuario debe tener su documento en la colección `admins` de Firestore.
  - `src/firebase.js`: Exporta `auth` con `getAuth(app)`.
  - `src/logic/auth.js`: Inicio de sesión, cierre de sesión y verificación de rol.
  - `src/components/FormularioLogin/`: Formulario de correo y contraseña con mensajes de error.
  - `src/components/RutaProtegida/`: Envuelve la ruta `/admin` y redirige a `/login` si no hay un admin con sesión.
  - `src/pages/Login.jsx`, `src/pages/Admin.jsx` y `src/App.jsx`: Uso del formulario, botón de cerrar sesión y ruta `/admin` protegida.
  - Se indicaron los pasos en la consola de Firebase (activar correo/contraseña, crear el usuario, crear su documento en `admins` y la regla de lectura).
  - Validación: no se probó contra el proyecto de Firebase del equipo.
- **Revisión humana:** Aprovada

## 2026-11-16 · Fix PARSE_ERROR: `await` fuera de una función async en Admin.jsx

- **Autor:** Javier
- **Herramienta / modelo:** Claude (claude.ai) / Claude Sonnet 5.5
- **Prompt:** "Me dio el siguiente error de compilación al ejecutar `npm run dev`: [plugin:vite:oxc] Transform failed with 1 error: [PARSE_ERROR] `await` is only allowed within async functions and at the top levels of modules, en src/pages/Admin.jsx:12:5."
- **Cambios:**
  - `src/pages/Admin.jsx`: La función `salir` pasa a ser `async function salir()`, porque contiene un `await cerrarSesion()`.
- **Revisión humana:** Aprovada

## 2026-11-16 · Fix SyntaxError: "Illegal return statement" por estructura mezclada en Admin.jsx

- **Autor:** Javier
- **Herramienta / modelo:** Claude (claude.ai) / Claude Sonnet 5.5
- **Prompt:** "Hay un error en consola `Admin.jsx:25 Uncaught SyntaxError: Illegal return statement`. Se adjunta el contenido del archivo, que presenta líneas de dos versiones distintas mezcladas."
- **Cambios:**
  - `src/pages/Admin.jsx`: Se reescribió el componente completo. El `return` había quedado fuera de la función `Admin` por una llave `}` de más, y faltaban `const navigate = useNavigate()` y la definición de `salir`. Los hooks y el `return` quedan dentro del componente.
- **Revisión humana:** Aprovada

## 2026-11-16 · Fix SyntaxError: `logic/auth.js` no exportaba `cerrarSesion`

- **Autor:** Javier
- **Herramienta / modelo:** Claude (claude.ai) / Claude Sonnet 5.5
- **Prompt:** "Hay otro error en consola: `Admin.jsx:8 Uncaught SyntaxError: The requested module '/src/logic/auth.js' does not provide an export named 'cerrarSesion'`."
- **Cambios:**
  - `src/logic/auth.js`: Se reemplazó por la versión completa, con `iniciarSesion`, `cerrarSesion` y `escucharAdmin` exportadas. El archivo estaba incompleto o con otros nombres.
- **Revisión humana:** Aprovada

## 2026-11-16 · Fix SyntaxError: `firebase.js` no exportaba `auth`

- **Autor:** Javier
- **Herramienta / modelo:** Claude (claude.ai) / Claude Sonnet 5.5
- **Prompt:** "Otro condenado error en consola: `auth.js:3 Uncaught SyntaxError: The requested module '/src/firebase.js' does not provide an export named 'auth'`."
- **Cambios:**
  - `src/firebase.js`: Se agregó `import { getAuth } from "firebase/auth"` y `export const auth = getAuth(app)`, que faltaban en la versión local.
- **Revisión humana:** Aprovada

## 2026-11-16 · Fix `auth/invalid-api-key` y pantalla en blanco por falta de `.env`

- **Autor:** Javier
- **Herramienta / modelo:** Claude (claude.ai) / Claude Sonnet 5.5
- **Prompt:** "Ahora me puedes decir sobre este error en consola, con la aplicación en blanco: `Uncaught FirebaseError: Firebase: Error (auth/invalid-api-key). at getAuth (firebase.js:18:21)`."
- **Cambios:**
  - Ninguno en código (diagnóstico): `getAuth` valida la clave al arrancar, a diferencia de Firestore, y como no existía el archivo `.env` toda la app quedaba en blanco.
  - Se indicó crear `.env` en la raíz con las variables `VITE_FB_*`, reiniciar Vite y mantener `.env` fuera de Git.
- **Revisión humana:** Aprovada

## 2026-11-17 · Fix PARSE_ERROR "Unexpected token" en firebase.js (carácter invisible)

- **Autor:** Javier
- **Herramienta / modelo:** Claude (claude.ai) / Claude Sonnet 5.5
- **Prompt:** "Hola soy yo de nuevo, me puedes ayudar a entender este error `[PARSE_ERROR] Unexpected token` en `src/firebase.js:18:1` (`export const auth = getAuth(app);`), aunque el contenido del archivo, al revisarlo, parece sintácticamente correcto."
- **Cambios:**
  - Se comprobó que el código pegado era válido (parseó sin errores) y que un espacio de ancho cero antes de la línea 18 produce exactamente ese error.
  - `src/firebase.js`: Se limpiaron los caracteres no visibles de la línea 18 (comando `sed` o reescribir la línea a mano). La causa probable fue un carácter invisible al copiar y pegar.
- **Revisión humana:** Aprovada

## 2026-11-18 · Reestructuración del panel de administración y corrección de archivos mal ubicados

- **Autor:** Javier
- **Herramienta / modelo:** Claude (claude.ai) / Claude Sonnet 5.5
- **Prompt:** "Me puedes ayudar a combinar el diseño de la pantalla de login y de los widgets del panel de administración, sin implementar funcionalidades y señalando las que quedan pendientes, tomando como referencia dos imágenes de maqueta."
- **Cambios:**
  - Se reestructuró la pantalla de admin en una barra lateral y un contenido que cambia por sección, sin crear rutas nuevas.
  - `src/components/BarraLateralAdmin/`, `PanelDiccionario/`, `TablaPalabras/`, `TarjetaEstadistica/` y `PanelEstadisticas/`: Componentes nuevos (búsqueda, tabla con fila seleccionable, botones Agregar, Modificar y Eliminar, y tarjetas de estadísticas).
  - `src/pages/Admin.jsx` y `src/styles/Admin.css`: Cambio de sección. Las funciones aún sin hacer quedaron vacías y marcadas con `TODO`.
  - Se eliminó `PanelHerramientas`, que dejó de usarse.
  - Validación: se comprobó la sintaxis de los `.jsx` con `esbuild`.
- **Revisión humana:** Aprovada

## 2026-12-02 · Normalización de revisión humana en el log de IA

- **Autor:** Daniel Peña
- **Herramienta / modelo:** Copilot SDK en VS Code / modelo no especificado
- **Prompt:** "cambia todos los campos de **revision humana** de "Pendiente" a "Aprovada". Corrige todos los "Aprobada" a "Aprovada"."
- **Cambios:**
  - `docs/99-uso-de-IA.md`: Cambió todos los estados "Pendiente" y "Aprobada" a "Aprovada".
- **Revisión humana:** Aprovada

- ## 2026-11-12 · Configuración inicial de Firebase Firestore y carga de la base de datos

- **Autor:** Omar Reyes
- **Herramienta / modelo:** Gemini
- **Prompt:** "[Resumen] Configurar Firebase Firestore en el proyecto React."
- **Cambios:**
  - `src/firebase.js`: Se inicializó Firebase y se configuró la instancia de Cloud Firestore (`getFirestore`) leyendo las credenciales desde variables de entorno.
  - `.env`: Se configuraron las variables `VITE_FB_*` correspondientes al proyecto de Firebase.
  - Colección `palabras` (Firestore): Se cargaron los registros iniciales del diccionario ngigua–español y se adaptó la lectura de datos en el frontend.
- **Revisión humana:** aprobada

## 2026-11-16 · Enlace masivo de imágenes en la colección de Firestore

- **Autor:** Omar Reyes
- **Herramienta / modelo:** Gemini
- **Prompt:** "[Resumen] Crear un script en Node.js con Firebase Admin para enlazar automáticamente las imágenes de `public/img` con cada palabra en Firestore."
- **Cambios:**
  - `actualizar_imagenes.js`: Se creó el script con `firebase-admin` y `serviceAccountKey.json` para normalizar los nombres de las palabras (minúsculas, sin acentos y guiones bajos)`.
- **Revisión humana:** aprobada

## 2026-11-17 · Enlace de audios en Firestore y ajuste de scripts de Node

- **Autor:** Omar Reyes
- **Herramienta / modelo:** Gemini
- **Prompt:** "[Resumen] Crear el script para vincular los audios de `public/audio` a los documentos de Firestore y corregir errores de compatibilidad de módulos."
- **Cambios:**
  - `actualizar_audios.cjs` → `actualizar_audios.js`: Se implementó el script con `firebase-admin` para asociar los archivos de audio al campo `audio` de cada palabra en Firestore y se unificó la extensión de `.cjs` a `.js`.
- **Revisión humana:** aprobada

## 2026-11-18 · Limpieza de registros duplicados en Firestore

- **Autor:** Omar Reyes
- **Herramienta / modelo:** Gemini
- **Prompt:** "[Resumen] Eliminar documentos duplicados en la colección `palabras` de Firestore para dejar únicamente entradas únicas."
- **Cambios:**
  - `eliminar_duplicados.js`: Se creó el script de mantenimiento para detectar y borrar entradas repetidas en la colección `palabras`, dejando la base depurada en ~510 registros únicos.
- **Revisión humana:** aprobada

## 2026-11-22 · Seguridad de Firestore, colección `admins` y conexión con Auth

- **Autor:** Omar Reyes
- **Herramienta / modelo:** Gemini
- **Prompt:** "[Resumen] Proteger la base de datos en Firestore para que cualquiera pueda leer el diccionario pero solo administradores autenticados puedan escribir."
- **Cambios:**
  - `src/firebase.js`: Se integró `getAuth` y se exportó `auth` junto con `db`.
  - Reglas de Cloud Firestore y colección `admins` (Firebase Console): Se configuraron reglas de seguridad con lectura pública (`allow read: if true`) y escritura restringida a usuarios autenticados registrados en la colección `admins`.
- **Revisión humana:** aprobada

- ## 2026-11-22 · CRUD de palabras en el panel de administración

- **Autor:** Omar Reyes
- **Herramienta / modelo:** Gemini
- **Prompt:** "para agregar, editar y eliminar vamos con esto en admin"
- **Cambios:**
  - `src/logic/palabras.js`: Se implementaron las operaciones CRUD contra la colección `palabras` en Firestore (`obtenerPalabras`, `agregarPalabra`, `editarPalabra` y `eliminarPalabra`).
  - `src/components/Admin/Admin.jsx`: Se integró el formulario para agregar y editar entradas, un buscador en tiempo real y la tabla de gestión con botones de edición y eliminación con confirmación.
- **Revisión humana:** aprobada

## 2026-11-23 · Migración de imágenes y audios a Firebase Storage

- **Autor:** Omar Reyes
- **Herramienta / modelo:** Gemini
- **Prompt:** "Como se carga la colecion a storage de firebase." / "pero quiero que los audios e imagenes se suban a storage y estan de manera local"
- **Cambios:**
  - `subir_multimedia_storage.js`: Se creó y ejecutó el script con `firebase-admin` para subir los archivos de `public/img` y `public/audio` al bucket `diccionario-ngigua.firebasestorage.app` y actualizar en lotes las URLs públicas en Firestore (305 imágenes y 235 audios enlazados).
  - Reglas de Firebase Storage (Firebase Console): Se configuró lectura pública y escritura restringida a usuarios registrados en la colección `admins` de Firestore.
- **Revisión humana:** aprobada

## 2026-11-24 · Respaldo local (fallback) para multimedia

- **Autor:** Omar Reyes
- **Herramienta / modelo:** Gemini
- **Prompt:** "las imagenes se cargan de manera local por eso esas carptetas estan con la siguiente direccion C:\Users\omare\OneDrive\Escritorio\Ngigua\public, revisa que ya no se utilice esa ruta"
- **Cambios:**
  - `src/logic/multimedia.js`: Se crearon las funciones `obtenerRutaLocal`, `manejarErrorImagen` y `reproducirAudioConRespaldo` para priorizar la carga desde Firebase Storage y usar `public/img` o `public/audio` únicamente si falla la descarga.
- **Revisión humana:** aprobada
## 2026-11-28 · Optimización de imágenes a WebP y limpieza de Firebase Storage

- **Autor:** Omar Reyes
- **Herramienta / modelo:** Gemini
- **Prompt:** imagenes de la base de datos a web "
- **Cambios:**
  - Firebase Storage (`img/`) y Firestore (`palabras`): Se convirtieron 305 imágenes existentes y se enlazaron 17 imágenes adicionales con nombres dispares a formato `.webp` (reducción de peso de ~90%–99%), corrigiendo la entrada `Hichado` a `Hinchado`.
- **Revisión humana:** aprobada

- 2026-12-01 · Generación de imágenes con Inteligencia Artificial
Autor: Omar Reyes

Herramienta / modelo: Gemini (Imagen)

Prompt: "hazme imágenes para [palabra] en estilo de ilustración infantil " (solicitudes específicas para cada palabra de la lista).

Cambios:

Se generó el banco de ilustraciones para el diccionario (incluyendo Hualacate, Huitlacoche, Izote, Maguey, Mezquite, Nixtamal, Olote, Pescado, Piedra, Pirul, Pollo, Pulga, Reboso, Sábila, Sal, Temolote de molcajete, Tierra y Tortuga), manteniendo siempre a los mismos personajes y el estilo visual de acuarela sobre fondo blanco para ilustrar cada concepto.

Revisión humana: aprobada
