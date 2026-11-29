// Da la dirección de Google en la que se concede el permiso.
import { json } from "../../http/response.js";
import { urlConexion } from "../../storage/index.js";

export async function conectarDrive({ env, db }) {
  return json({ url: await urlConexion(env, db) });
}
