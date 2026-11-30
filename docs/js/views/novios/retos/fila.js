// Un reto, con sus fotos y los botones para cambiarlo.
import { elemento } from "../../../ui/dom.js";
import { botonBorrarReto } from "./borrar.js";

export function filaReto(reto, repintar) {
  const { id, texto, fotos } = reto;
  return elemento(
    "li",
    { class: "tarjeta reto-gestion" },
    elemento(
      "div",
      { class: "fila" },
      elemento("p", { class: "fuerte crece" }, texto),
      elemento("span", { class: "suave cuantas" }, fotos === 1 ? "1 foto" : `${fotos} fotos`),
    ),
    elemento(
      "div",
      { class: "acciones" },
      elemento(
        "a",
        { class: "boton secundario", href: `#/novios/detalles/reto-${id}`, "aria-label": `Editar «${texto}»` },
        "Editar",
      ),
      botonBorrarReto(reto, repintar),
    ),
  );
}
