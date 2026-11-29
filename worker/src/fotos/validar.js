// Solo se admiten fotos JPEG ya comprimidas por la app (nada de vídeos).
import { HttpError } from "../http/errors.js";

export async function comprobarFoto(archivo, maximo) {
  if (!archivo || typeof archivo.arrayBuffer !== "function") throw new HttpError("Falta la foto");
  if (archivo.size > maximo) throw new HttpError("La foto pesa demasiado", 413);
  const [a, b, c] = new Uint8Array(await archivo.slice(0, 3).arrayBuffer());
  if (a !== 0xff || b !== 0xd8 || c !== 0xff) throw new HttpError("Solo se pueden subir fotos", 415);
}
