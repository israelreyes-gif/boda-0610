// Lo escrito se conserva en el móvil hasta que se envía.
import { leer, guardar, borrar } from "../../store.js";

const CLAVE = "carta";

export function leerBorrador() {
  try {
    return JSON.parse(leer(CLAVE)) || {};
  } catch {
    return {};
  }
}

export const guardarBorrador = (datos) => guardar(CLAVE, JSON.stringify(datos));
export const olvidarBorrador = () => borrar(CLAVE);
