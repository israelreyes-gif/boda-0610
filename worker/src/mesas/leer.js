// Comprueba el nombre y las plazas de una mesa.
import { HttpError } from "../http/errors.js";
import { limpiar } from "../lib/texto.js";

const MAXIMO = 30;

export function leerMesa(datos) {
  const plazas = Number(datos.plazas);
  if (!Number.isInteger(plazas) || plazas < 1 || plazas > MAXIMO) {
    throw new HttpError(`Las plazas deben ser un número entre 1 y ${MAXIMO}`);
  }
  return { nombre: limpiar(datos.nombre, 30), plazas };
}
