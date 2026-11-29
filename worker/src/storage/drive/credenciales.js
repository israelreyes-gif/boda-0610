// Identificador y secreto de la aplicación de Google (Secrets de Cloudflare).
import { HttpError } from "../../http/errors.js";

export function credenciales(env) {
  const id = (env.GOOGLE_CLIENT_ID || "").trim();
  const secreto = (env.GOOGLE_CLIENT_SECRET || "").trim();
  if (!id || !secreto) throw new HttpError("Faltan los secretos de Google en Cloudflare", 503);
  return { client_id: id, client_secret: secreto };
}
