// La hoja de la carta: saludo, texto, firma y sello.
import { elemento } from "../../ui/dom.js";
import { leer } from "../../store.js";
import { leerBorrador } from "./borrador.js";
import { cuerpo } from "./cuerpo.js";
import { sello } from "./sello.js";

export function papel(detalles) {
  const { nombre1, nombre2 } = detalles;
  const borrador = leerBorrador();
  const saludo = nombre1 && nombre2 ? `Queridos ${nombre1} y ${nombre2}:` : "Queridos novios:";
  const firma = elemento("input", {
    name: "firma", required: true, maxlength: 40, autocomplete: "name",
    "aria-label": "Tu nombre", placeholder: "Tu nombre", value: borrador.firma ?? leer("quien"),
  });
  return elemento(
    "div",
    { class: "carta" },
    elemento("p", { class: "saludo" }, saludo),
    ...cuerpo(borrador.texto || ""),
    elemento("div", { class: "firma" }, elemento("span", {}, "Con cariño,"), firma),
    sello(detalles),
  );
}
