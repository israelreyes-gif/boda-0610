// Preparar el horario: publicarlo, añadir momentos y verlos.
import { elemento } from "../../../ui/dom.js";
import { verHorario } from "../../../api/horario.js";
import { interruptor } from "./interruptor.js";
import { filaMomento } from "./fila-momento.js";
import { botonEjemplo } from "./ejemplo.js";

export async function listaHorario({ repintar }) {
  const { visible, momentos } = await verHorario();
  return [
    interruptor(visible, repintar),
    elemento("a", { class: "boton", href: "#/novios/detalles/momento-nuevo" }, "+ Nuevo momento"),
    momentos.length
      ? elemento("ul", { class: "lista" }, momentos.map(filaMomento))
      : elemento("p", { class: "suave centro" }, "Todavía no hay nada en el horario."),
    momentos.length
      ? elemento("a", { class: "boton secundario", href: "#/horario" }, "Ver cómo queda")
      : botonEjemplo(repintar),
  ];
}
