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

Cómo se cumple:

- `docs/index.html`: etiqueta `viewport` sin zoom.
- `docs/css/gestos.css`: página fija; se desplazan `main` y `textarea`.
- `docs/js/gestos/`: bloquea el pellizco y el rebote en iPhone.
- Una zona nueva con desplazamiento propio necesita `overflow-y: auto` y `overscroll-behavior: none`.
- Los campos de texto usan letra de 16 px o más, para que iPhone no amplíe al escribir.
- `docs/sw.js`: pide cada fichero a la red, sin usar la caché del navegador.
- `docs/img/novios.svg`: el dibujo animado. Si cambia su duración, cambiarla también en `docs/js/carga.js`.
- `docs/js/carga.js` y `docs/css/carga.css`: quitan la animación cuando termina y la app está lista (máximo 15 segundos).

## Secretos del Worker

Se crean en el dashboard de Cloudflare, como tipo **Secret**. Nunca se guardan en el repositorio.

| Nombre | Para qué |
|---|---|
| `CODIGO_INVITADOS` | Código que escriben los invitados |
| `PIN_NOVIOS` | Clave de la zona de novios (mejor 8 caracteres o más) |

La app llama a la API a través del proxy de Netlify (`/boda-0610`).

Sin código solo se pueden ver los nombres y la fecha (`GET /portada`), para la pantalla de entrada. Todo lo demás pide código o PIN.
