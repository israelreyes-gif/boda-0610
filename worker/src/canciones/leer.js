// Comprueba una petición de canción.
// Canción, nombre y enlace son obligatorios; el artista no.
import { HttpError } from "../http/errors.js";
import { limpiar, claveNombre } from "../lib/texto.js";
import { leerEnlace } from "./enlace.js";
import { leerMovil } from "../lib/movil.js";

export function leerCancion(datos) {
  const titulo = limpiar(datos.titulo, 80);
  if (!titulo) throw new HttpError("Escribe la canción");
  const quien = limpiar(datos.quien, 40);
  if (!quien) throw new HttpError("Escribe tu nombre");
  const artista = limpiar(datos.artista, 80);
  return {
    titulo,
    artista,
    quien,
    enlace: leerEnlace(datos.enlace),
    tituloClave: claveNombre(titulo),
    artistaClave: claveNombre(artista),
    movil: leerMovil(datos.movil),
  };
}
