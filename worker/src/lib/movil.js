// El número al azar con el que se distingue cada móvil.
import { HttpError } from "../http/errors.js";

export function leerMovil(valor) {
  if (typeof valor !== "string" || !/^[a-z0-9-]{8,40}$/.test(valor)) throw new HttpError("Datos no válidos");
  return valor;
}
