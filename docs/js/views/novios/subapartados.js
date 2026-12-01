// Selector entre las partes de un apartado. Cada opción: [clave, texto, dirección].
import { elemento } from "../../ui/dom.js";

export function subapartados(opciones, actual) {
  return elemento(
    "div",
    { class: opciones.length > 5 ? "sub filas" : "sub" }, // seis no caben en una fila
    opciones.map(([clave, texto, href]) => elemento("a", { href, "aria-current": clave === actual ? "page" : false }, texto)),
  );
}
