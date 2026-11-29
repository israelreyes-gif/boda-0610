// Solo direcciones web. "www.ejemplo.com" se completa con https://.
import { HttpError } from "../http/errors.js";

const MAL = "El enlace no es una dirección web válida";

export function leerEnlace(valor) {
  const texto = typeof valor === "string" ? valor.trim() : "";
  if (!texto) return "";
  const conProtocolo = /^https?:\/\//i.test(texto) ? texto : `https://${texto}`;
  let url;
  try {
    url = new URL(conProtocolo);
  } catch {
    throw new HttpError(MAL);
  }
  // Sin usuario delante (así no cuela "javascript:..." ni "mailto:...").
  if (url.username || url.password || !url.hostname.includes(".") || /\s/.test(texto)) throw new HttpError(MAL);
  if (url.href.length > 500) throw new HttpError("El enlace es demasiado largo");
  return url.href;
}
