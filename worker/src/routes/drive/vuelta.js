// Google vuelve aquí después de pedir el permiso. Es una ruta abierta,
// protegida por la clave de un solo uso que creó «Conectar».
import { pagina } from "../../http/pagina.js";
import { HttpError } from "../../http/errors.js";
import { conectar } from "../../storage/index.js";

export async function vueltaDrive({ request, env, db }) {
  const { searchParams } = new URL(request.url);
  try {
    await conectar(env, db, { code: searchParams.get("code"), state: searchParams.get("state") });
    return pagina("Google Drive conectado", "Ya se pueden subir fotos.");
  } catch (e) {
    if (!(e instanceof HttpError)) throw e;
    return pagina("No se ha podido conectar", e.message, e.status);
  }
}
