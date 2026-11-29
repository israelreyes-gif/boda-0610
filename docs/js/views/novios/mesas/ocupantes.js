// Quién está sentado en la mesa.
import { elemento } from "../../../ui/dom.js";
import { levantar } from "../../../api/mesas.js";
import { accion } from "../accion.js";
import { filaAsiento } from "./fila-asiento.js";

export function ocupantes(mesa, aqui, repintar) {
  const fila = (i) =>
    filaAsiento(i, {
      texto: "Quitar",
      clase: "secundario asiento",
      alTocar: () => accion(() => levantar(mesa.id, i.id), repintar),
    });
  return [
    elemento("h2", {}, `En esta mesa (${aqui.length} de ${mesa.plazas})`),
    aqui.length
      ? elemento("ul", { class: "lista" }, aqui.map(fila))
      : elemento("p", { class: "suave centro" }, "Todavía no hay nadie."),
  ];
}
