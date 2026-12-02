// Pasada la fecha de cierre, el código de invitados deja de servir.
import { HttpError } from "../http/errors.js";
import { estadoCierre } from "./estado.js";

export async function comprobarAbierta(db) {
  if ((await estadoCierre(db)).cerrada) {
    throw new HttpError("La app ya está cerrada. Gracias por vuestras fotos, canciones y palabras: ahora las guardan los novios.", 410);
  }
}
