# boda-0610

PWA para organizar una boda.

| Carpeta | Qué es | Dónde se publica |
|---|---|---|
| `docs/` | La app | GitHub Pages (rama `main`, carpeta `/docs`) |
| `worker/` | La API | Cloudflare Workers + D1 |

## Reglas de la app

Tenerlas en cuenta **siempre**, en cada pantalla o función nueva.

1. **Sin pellizco:** no se puede ampliar con dos dedos ni con doble toque.
2. **Sin rebote:** la página no se estira al llegar arriba o abajo. Solo se desplaza el contenido.
3. **Siempre actualizada:** cada apertura descarga la app de nuevo. La copia guardada es solo para cuando no hay conexión.
4. **Animación de los novios:** sale solo al abrir la página o la app (unos 6 segundos), nunca al cambiar de sección.
5. **Mensajes con el estilo de la app:** nunca `alert`, `confirm` ni `prompt` del navegador. Usar `docs/js/ui/mensajes/`: nota (se quita sola), advertencia (pregunta antes de borrar) y error (se queda hasta cerrarlo).

Cómo se cumple:

- `docs/index.html`: etiqueta `viewport` sin zoom.
- `docs/css/gestos.css`: página fija; se desplazan `main` y `textarea`.
- `docs/js/gestos/`: bloquea el pellizco y el rebote en iPhone.
- Una zona nueva con desplazamiento propio necesita `overflow-y: auto` y `overscroll-behavior: none`.
- Los campos de texto usan letra de 16 px o más, para que iPhone no amplíe al escribir.
- `docs/sw.js`: pide cada fichero a la red, sin usar la caché del navegador.
- `docs/img/novios.svg`: el dibujo animado. Si cambia su duración, cambiarla también en `docs/js/carga.js`.
- `docs/js/carga.js` y `docs/css/carga.css`: quitan la animación cuando termina y la app está lista (máximo 15 segundos).

## Código y PIN

- Los dos secretos de Cloudflare son los **iniciales**. Los novios los cambian en Novios → Gestión; desde el primer cambio, el antiguo deja de valer.
- El PIN nuevo se guarda sellado (no en claro) en la tabla `privado` de D1. Mejor largo.
- Las claves antiguas se recuerdan para que un móvil desactualizado no cuente como intento fallido.
- PIN olvidado: en la consola de D1 ejecutar `DELETE FROM privado WHERE clave = 'pin_novios';` y vuelve a valer `PIN_NOVIOS`.

## Invitados

- **Mi lista** la escriben los novios. El contador de confirmados sale de ella.
- Lo que envían los invitados es una **respuesta**. Si el nombre coincide con la lista (sin mirar mayúsculas ni tildes) se une sola; si no, queda **por unir**.
- Al unir una respuesta, la app la recuerda: si esa persona vuelve a responder, se actualiza su ficha.
- Separar una respuesta impide que se vuelva a unir sola.
- **Una persona, una respuesta.** Una ficha solo puede tener una respuesta unida: el servidor rechaza unir otra (409) y tampoco se une sola. Para cambiarla, primero se separa la que tiene. En la ventana de unir no salen los invitados que ya tienen una.
- Quitar a un invitado borra también sus respuestas unidas.
- En la ficha se anota lo que digan de palabra. Una respuesta sin menú o sin mensaje no borra lo anotado.

## Tareas, presupuesto y proveedores

- La lista resalta las tareas **atrasadas** y las que vencen en **30 días o menos** (`docs/js/lib/vencimiento.js`).
- **Cargar plan sugerido** (`worker/src/tareas/plan.js`) añade las que falten, comparando por título; las fechas se calculan desde el día de la boda en ese momento.
- Cada tarea puede tener fecha, notas, enlace web, proveedor, teléfono, coste, pagado y fecha del próximo pago.
- **Presupuesto** y **Proveedores** salen de las tareas. Lo comprometido de una tarea es su coste (o lo pagado, si es más). El dinero se guarda en céntimos.
- Las columnas nuevas de una tabla ya creada se añaden en `worker/src/db/migraciones.js`.

## Mesas

- Están en **Invitados → Mesas** (solo novios). Cada mesa tiene nombre y de 1 a 30 plazas.
- Solo se sienta quien ha confirmado. Si deja de venir, pierde la mesa (`worker/src/db/invitados.js`).
- El Worker impide llenar una mesa de más, o dejarla con menos plazas que personas sentadas.
- Al borrar una mesa, su gente queda sin mesa.

## Horario del día

- Los novios lo preparan en **Detalles → Horario**. Los invitados lo ven (botón en Inicio) solo cuando marcan **Mostrar a los invitados**.
- Se ordena por hora; lo anterior a las 6:00 se considera madrugada y va al final.
- El día de la boda se marca el momento actual según la hora del móvil (`docs/js/lib/horario.js`).
- Los dibujos están en `docs/js/ui/dibujos.js`; sus nombres deben coincidir con `worker/src/horario/dibujos.js`.

## Canciones

- Los invitados entran desde Inicio (**Pide tu canción**) cuando los novios marcan **Detalles → Canciones → Abrir a los invitados**.
- Un corazón por canción y móvil (`docs/js/lib/movil.js`): no hay usuarios, así que dos móviles son dos votos.
- Para pedir una son obligatorios la canción, el nombre y un enlace de YouTube o Spotify (solo esos sitios; lo comprueba `worker/src/canciones/enlace.js`).
- Se escucha tocando el disco, que abre ese enlace.
- Una canción repetida no se duplica: suma un corazón y conserva el primer enlace. Cada móvil de invitado puede añadir hasta 15.
- Quién pide cada canción solo lo ven los novios.

## Cartel de mesa con QR

- **Novios → Detalles → Cartel**: genera una hoja A4 con 4 carteles para imprimir.
- El QR abre la app con el código tras `#entrar=` (esa parte no se envía al servidor de la página) y se entra sin escribirlo. Quien tenga el cartel puede entrar.
- Si se cambia el código, los carteles impresos dejan de valer.
- El QR se calcula en el móvil con `docs/js/vendor/qrcode.js` ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 2.0.4, licencia MIT, sin modificar).
- El dibujo es `docs/img/novios-quietos.svg`, la escena final de la apertura: si cambia `novios.svg`, hay que actualizarlo.

## Retos de fotos

- Los invitados entran desde Inicio (**Retos de fotos**) cuando los novios marcan **Detalles → Retos → Abrir a los invitados**.
- Cada reto es una polaroid: al tocarla se elige o se hace la foto, que va al álbum con el nombre del reto debajo.
- Lo completado se cuenta por móvil. La copia que se ve en el reto se guarda en ese móvil, así que funciona aunque los invitados no puedan ver el álbum.
- Si los novios borran una foto, el reto vuelve a quedar pendiente. Si borran un reto, sus fotos siguen en el álbum.

## Acceso y límite de intentos

- Tras los tres primeros fallos con el PIN hay una espera creciente (5 s, 15 s, 30 s… hasta 15 min) para toda la app. El código de invitados mantiene su límite (100 fallos en 15 min).
- Un móvil de los novios que ya entró con el PIN guarda un testigo firmado (cabecera `X-Session`, la que el proxy de Netlify ya deja pasar) y no espera, pero sigue necesitando el PIN. Cambiar el PIN anula todos los testigos.
- El PIN se guarda con PBKDF2 (20.000 vueltas, anotadas en el propio sello). No son más porque el PIN se comprueba en cada petición de los novios y el plan gratuito de Workers da pocos milisegundos de CPU. Los PIN sellados a la antigua se renuevan solos al entrar. Mínimo 8 caracteres al cambiarlo.
- **Gestión** tiene dos partes: **Accesos** (código de invitados, PIN e intentos fallidos) y **Después de la boda** (cierre, copia y borrado, con un enlace al cambio de código). En Accesos los novios ven cuántos intentos fallidos hubo en el último día.

## Mensajes sorpresa

- Los invitados entran desde Inicio (**Mensaje a los novios**) cuando los novios marcan **Detalles → Mensajes → Abrir a los invitados**.
- Un mensaje por móvil (en realidad, por navegador), de hasta 600 caracteres. Se pide confirmación porque no se puede cambiar.
- Antes de la fecha de lectura el Worker solo dice cuántos hay: no entrega ningún texto, tampoco a los novios.
- La fecha nunca puede ser anterior al día siguiente a la boda (la de **Detalles → Datos**), a las 00:00 de España. Se puede retrasar.
- Desde esa fecha los novios los leen y pueden borrarlos. Al borrar uno, ese móvil puede enviar otro.
- Para probar la lectura antes de la boda: poner en Datos una fecha pasada, mirar los mensajes, borrarlos y volver a poner la fecha buena (y revisar la fecha de lectura).

## Cierre y datos después de la boda

- **Cierre automático.** A partir de la fecha de cierre el Worker rechaza el código de invitados con un 410 ("La app ya está cerrada") y la app enseña una despedida. Por defecto son 30 días después de la boda; en **Gestión → Después de la boda → Cierre de la app** se cambia (nunca antes del día siguiente a la boda). Los novios siguen entrando con el PIN. Para reabrir basta poner una fecha futura.
- **Aviso.** Pasada la boda, al abrir la zona de novios sale un mensaje (una vez por apertura) que lleva a Gestión → Después de la boda. Tiene tres versiones: con la app abierta (dice cuándo se cierra), con la app cerrada (copiar, borrar y cambiar el código) y tras borrar los datos ("Casi está todo": falta cambiar el código). Deja de salir cuando se han borrado los datos y se ha cambiado el código de invitados después. No hay notificaciones push.
- **Copia.** Solo cuando la app ya está cerrada a los invitados. **Gestión → Después de la boda → Descargar copia** baja un `datos-boda.json` con invitados, respuestas, mesas, canciones, retos, horario y tareas. Sin identificadores de móvil. Los mensajes sorpresa solo salen si ya se pueden leer.
- **Borrado.** Solo con la app cerrada, después de descargar la copia y con confirmación. Borra invitados, respuestas, canciones, votos y mensajes sorpresa, y quita el identificador de móvil de las fotos. Se quedan detalles, tareas, horario, retos, mesas y las fotos del álbum (que están en el Drive de los novios).
- Si la fecha de la boda se pone en un día que aún no ha pasado, la copia y el borrado vuelven a empezar de cero.
- **Privacidad.** `#/privacidad` se abre sin código (enlace al pie del acceso y del inicio). El texto está en `docs/js/views/privacidad/texto.js`: conviene revisarlo antes de la boda.
- **Inicio tras la boda.** Pasado el día de la boda el inicio esconde "Confirmar asistencia", el horario, las canciones y los retos; quedan el álbum y el mensaje sorpresa.
- **Inicio sin desplazarse.** El inicio cabe en una pantalla (probado desde 390×844): los nombres (en tres líneas) crecen con la altura (`--sobra` en `home.css`), la cuenta atrás va en una sola fila discreta, el sobrante se reparte entre bloques, "Confirmar asistencia" va encima de los accesos y, con cuatro, estos van en horizontal. En móviles muy pequeños se desplaza. Al enviar una respuesta se guarda `boda.confirmado` en ese móvil y el botón pasa a "Ya has respondido · Volver a responder".
- Cambiar el código de invitados sigue siendo cosa de los novios (Gestión).

## Ayuda

- **Dos guías.** Invitados (`#/ayuda`) y novios (`#/novios/ayuda`). Cada tema son pasos numerados con pantallazos.
- **Enlaces fijos.** «Ayuda · Privacidad» es una línea fija justo encima del menú inferior (invitados y zona de novios), salvo en los errores, en la despedida y en la entrada con PIN (también están en Privacidad y en la propia ayuda, donde «Ayuda» vuelve al índice). «Ayuda» lleva al tema de esa pantalla (`views/ayuda/tema-de-pantalla.js`) o, si no lo hay, al índice. Lo pone el router con `ui/menu.js` (`enlacesDelMenu`) y `ui/ayuda-de-pantalla.js`: las vistas no llevan el suyo.
- **Qué se enseña a cada invitado.** Solo lo que sirve ahora: pasada la boda quedan el álbum y el mensaje sorpresa, y lo que los novios no han abierto (canciones, retos, mensajes) no sale. Con la app cerrada no hay ayuda de invitados (se ve la despedida); la de los novios siempre está.
- **Textos y temas** en `docs/js/views/ayuda/temas-invitados.js` y `temas-novios.js`. Cada paso es `[texto, imagen, descripción]`; `**así**` pone negrita.
- **Pantallazos** en `docs/img/ayuda/`. Están sacados con la app local. Todo es inventado (lugar, hora, invitados, canciones…) salvo los nombres de los novios y la fecha de la boda, que se han dejado a propósito aunque el repositorio sea público (decisión de Israel). Las marcas se dibujan sobre la posición real de cada elemento y sus números son los de los pasos. Si cambia una pantalla, hay que volver a sacarlos.

## Álbum de fotos

- **Solo fotos**, sin vídeos. El móvil las comprime antes de subirlas (lado mayor 1800 px, unos 500 KB como mucho) y crea la miniatura. Al redibujarlas se quitan los datos ocultos, como el lugar.
- Se guardan en Google Drive, carpeta «Fotos de la boda» (y dentro «miniaturas»). **No borrar ni mover esas carpetas a mano.**
- La app solo tiene permiso sobre los archivos que ella crea (`drive.file`).
- Quién las ve se elige en Novios → Fotos. Por defecto, solo los novios. Subir pueden todos.
- Al borrar una foto en la app va a la papelera de Drive.
- Tope de la app: 10 GB (`worker/src/fotos/limites.js`).
- Las rutas usan el almacén a través de `worker/src/storage/index.js`: para cambiar de servicio se cambia ahí.

### Conectar Google Drive (una sola vez)

1. Crear una cuenta de Google para la boda.
2. En Google Cloud Console, crear un proyecto y activar **Google Drive API**.
3. Configurar la pantalla de consentimiento (usuario externo) y **publicarla en producción**; en pruebas la conexión caduca a los 7 días.
   Para publicarla hay que poner en la página de marca la página de inicio (`docs/info/`) y la de privacidad (`docs/info/privacidad.html`), y el dominio autorizado donde se publican.
4. Crear un cliente OAuth de tipo aplicación web con esta URI de redirección: la de `URL_VUELTA` en `worker/wrangler.jsonc`.
5. Guardar su identificador y su secreto como Secrets en Cloudflare.
6. En la app: Novios → Fotos → Conectar con Google Drive.

## Secretos del Worker

Se crean en el dashboard de Cloudflare, como tipo **Secret**. Nunca se guardan en el repositorio.

| Nombre | Para qué |
|---|---|
| `CODIGO_INVITADOS` | Código que escriben los invitados |
| `PIN_NOVIOS` | Clave de la zona de novios (mejor 8 caracteres o más) |
| `GOOGLE_CLIENT_ID` | Identificador del cliente OAuth de Google |
| `GOOGLE_CLIENT_SECRET` | Secreto del cliente OAuth de Google |

La app llama a la API a través del proxy de Netlify (`/boda-0610`).

Sin código solo se pueden ver los nombres y la fecha (`GET /portada`), para la pantalla de entrada. La otra ruta abierta es la vuelta de Google (`GET /drive/vuelta`), que exige la clave de un solo uso creada desde la zona de novios. Todo lo demás pide código o PIN.

## Pantallas anchas

A partir de 740 px de ancho y 560 de alto (ordenador, iPad en vertical y horizontal) el menú pasa a un **lateral izquierdo** (`css/ancho.css`). Las pestañas de la zona de novios (Invitados, Tareas, Fotos, Detalles, Gestión) salen como submenú de "Novios" (`ui/menu-novios.js`) y en la cabecera solo quedan el título y las subpestañas. "Ayuda · Privacidad" queda al final del lateral. El inicio va en dos columnas (una sola por debajo de 1020 px, iPad en vertical). Un móvil en horizontal es demasiado bajo y conserva el diseño de móvil. En móvil nada cambia: las pestañas siguen arriba y el menú abajo. Todo es CSS y un submenú oculto en móvil; no hay dos apps.
