// Elegir el dibujo de un momento.
import { elemento } from "../../../ui/dom.js";
import { DIBUJOS, dibujo } from "../../../ui/dibujos.js";

export function elegirDibujo(elegido) {
  const opcion = ([clave, { nombre }]) => {
    const radio = elemento("input", { type: "radio", name: "dibujo", value: clave });
    radio.checked = clave === elegido;
    return elemento("label", {}, radio, elemento("span", {}, dibujo(clave), nombre));
  };
  return elemento(
    "fieldset",
    { class: "dibujos" },
    elemento("legend", {}, "Dibujo"),
    elemento("div", {}, Object.entries(DIBUJOS).map(opcion)),
  );
}
