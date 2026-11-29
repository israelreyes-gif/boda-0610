// Llama al teléfono guardado en una tarea.
import { elemento } from "../../ui/dom.js";

export function enlaceLlamar(telefono, clase) {
  return elemento("a", { class: clase, href: `tel:${telefono.replace(/[^+\d]/g, "")}` }, "Llamar");
}
