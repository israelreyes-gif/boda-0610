# boda-0610

PWA para organizar una boda.

| Carpeta | Qué es | Dónde se publica |
|---|---|---|
| `docs/` | La app | GitHub Pages (rama `main`, carpeta `/docs`) |
| `worker/` | La API | Cloudflare Workers + D1 |

## Secretos del Worker

Se crean en el dashboard de Cloudflare, como tipo **Secret**. Nunca se guardan en el repositorio.

| Nombre | Para qué |
|---|---|
| `CODIGO_INVITADOS` | Código que escriben los invitados |
| `PIN_NOVIOS` | Clave de la zona de novios (mejor 8 caracteres o más) |

La app llama a la API a través del proxy de Netlify (`/boda-0610`).
