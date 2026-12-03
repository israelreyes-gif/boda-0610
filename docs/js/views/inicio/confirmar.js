// Sobre las demás opciones: el botón de confirmar o, si ya se respondió en este móvil, un enlace discreto para cambiarla.
import { elemento } from "../../ui/dom.js";
import { leer } from "../../store.js";

export function confirmarAsistencia() {
  if (leer("confirmado")) {
    return elemento("p", { class: "suave centro confirmada" }, "Ya has respondido · ", elemento("a", { class: "pie-enlace", href: "#/confirmar" }, "Volver a responder"));
  }
  return elemento("a", { class: "boton confirmar-inicio", href: "#/confirmar" }, "Confirmar asistencia");
}
