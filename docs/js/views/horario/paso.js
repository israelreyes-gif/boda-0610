// Un momento: hora, nombre, lugar y su dibujo.
import { elemento } from "../../ui/dom.js";
import { dibujo } from "../../ui/dibujos.js";

export function paso({ hora, titulo, lugar, dibujo: clave }) {
  return elemento(
    "li",
    {},
    elemento(
      "div",
      { class: "momento-caja" },
      elemento(
        "div",
        { class: "momento-texto" },
        elemento("span", { class: "momento-ahora" }, "Ahora"),
        elemento("time", {}, hora),
        elemento("p", { class: "fuerte" }, titulo),
        lugar && elemento("p", { class: "suave" }, lugar),
      ),
      elemento("span", { class: "momento-dibujo" }, dibujo(clave)),
    ),
  );
}
