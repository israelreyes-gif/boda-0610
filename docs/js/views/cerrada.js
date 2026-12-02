// Pantalla para los invitados cuando la app ya se ha cerrado.
import { elemento } from "../ui/dom.js";

export function vistaCerrada(mensaje) {
  return [
    elemento("h1", { class: "centro" }, "Gracias por venir"),
    elemento("p", { class: "suave centro" }, mensaje),
    elemento("a", { class: "boton secundario", href: "#/privacidad" }, "Privacidad"),
  ];
}
