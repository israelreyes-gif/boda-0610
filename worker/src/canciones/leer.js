// Comprueba una petición de canción y el identificador del móvil.
import { HttpError } from "../http/errors.js";
import { limpiar, claveNombre } from "../lib/texto.js";

export function leerMovil(valor) {
  if (typeof valor !== "string" || !/^[a-z0-9-]{8,40}$/.test(valor)) throw new HttpError("Datos no válidos");
  return valor;
}

export function leerCancion(datos) {
  const titulo = limpiar(datos.titulo, 80);
  if (!titulo) throw new HttpError("Escribe la canción");
  const artista = limpiar(datos.artista, 80);
  return {
    titulo,
    artista,
    quien: limpiar(datos.quien, 40),
    tituloClave: claveNombre(titulo),
    artistaClave: claveNombre(artista),
    movil: leerMovil(datos.movil),
  };
}
