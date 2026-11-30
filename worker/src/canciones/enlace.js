// Solo se admiten enlaces de YouTube o de Spotify, siempre con https.
import { HttpError } from "../http/errors.js";

const SITIOS = [
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtu.be",
  "open.spotify.com",
  "spotify.link",
];

function direccion(texto) {
  try {
    return new URL(texto);
  } catch {
    return null;
  }
}

// Al compartir, algunos móviles pegan texto además del enlace: se busca dentro.
function candidata(palabra) {
  const conProtocolo = /^https?:\/\//i.test(palabra) ? palabra.replace(/^http:/i, "https:") : `https://${palabra}`;
  const url = direccion(conProtocolo);
  const vale = url && SITIOS.includes(url.hostname) && !url.username && !url.password && !url.port;
  return vale && url.pathname.length > 1 ? url.href : "";
}

export function leerEnlace(valor) {
  const palabras = typeof valor === "string" ? valor.slice(0, 1000).split(/\s+/).filter(Boolean) : [];
  if (!palabras.length) throw new HttpError("Pega el enlace de YouTube o Spotify");
  const enlace = palabras.map(candidata).find((url) => url && url.length <= 500);
  if (!enlace) throw new HttpError("Ese enlace no vale: tiene que ser de una canción en YouTube o Spotify");
  return enlace;
}
