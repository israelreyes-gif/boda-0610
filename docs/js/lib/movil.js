// Un número al azar que distingue este móvil (para contar un corazón por móvil).
import { leer, guardar } from "../store.js";

export function idMovil() {
  let id = leer("movil");
  if (!id) {
    id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) => n.toString(16).padStart(2, "0")).join("");
    guardar("movil", id);
  }
  return id;
}
