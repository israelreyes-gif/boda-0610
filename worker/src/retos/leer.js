// Comprueba el texto de un reto.
import { HttpError } from "../http/errors.js";
import { limpiar } from "../lib/texto.js";

export function leerTexto(datos) {
  const texto = limpiar(datos.texto, 60);
  if (!texto) throw new HttpError("Escribe el reto");
  return texto;
}
