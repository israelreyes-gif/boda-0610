// Cuántas fotos hay y cuánto ocupan.
import { elemento } from "../../ui/dom.js";
import { tamano } from "../../lib/tamano.js";

export function espacio({ cuantas, bytes, tope }) {
  const relleno = elemento("div");
  relleno.style.width = `${Math.min(100, (bytes / tope) * 100)}%`;
  return elemento(
    "div",
    { class: "tarjeta" },
    elemento("div", { class: "cifra" }, elemento("span", { class: "fuerte" }, "Fotos"), elemento("strong", {}, String(cuantas))),
    elemento("div", { class: "barra" }, relleno),
    elemento("p", { class: "suave" }, `${tamano(bytes)} de ${tamano(tope)}`),
  );
}
