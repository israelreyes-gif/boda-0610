// Lo escrito en el formulario se conserva mientras se va a buscar el enlace.
import { leer, guardar, borrar } from "../../store.js";

const CLAVE = "cancion";

export function leerBorrador() {
  try {
    return JSON.parse(leer(CLAVE)) || {};
  } catch {
    return {};
  }
}

export const guardarBorrador = (datos) => guardar(CLAVE, JSON.stringify(datos));
export const olvidarBorrador = () => borrar(CLAVE);
