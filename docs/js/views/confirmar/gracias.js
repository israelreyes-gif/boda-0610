// Pantalla tras responder.
import { elemento } from "../../ui/dom.js";

export function gracias(asiste, repintar) {
  return [
    elemento("h1", {}, "¡Gracias!"),
    elemento("p", {}, asiste ? "Qué ganas de verte allí." : "Te echaremos de menos."),
    elemento("button", { class: "secundario", type: "button", onClick: repintar }, "Responder por otra persona"),
    elemento("a", { class: "boton", href: "#/inicio" }, "Volver al inicio"),
  ];
}
