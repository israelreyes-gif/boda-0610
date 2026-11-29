// Nombre y plazas de una mesa.
import { elemento } from "../../../ui/dom.js";
import { campo } from "../../../ui/campo.js";

export function camposMesa({ nombre = "", plazas = 8 } = {}, ayuda = "Nombre") {
  return elemento(
    "div",
    { class: "datos-mesa" },
    campo(ayuda, { name: "nombre", value: nombre, maxlength: 30 }),
    campo("Plazas", { name: "plazas", type: "number", value: String(plazas), min: 1, max: 30, required: true, inputmode: "numeric" }),
  );
}
