// Cambiar o borrar un momento.
import { elemento } from "../../../ui/dom.js";
import { formulario } from "../../../ui/formulario.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { verHorario, guardarMomento } from "../../../api/horario.js";
import { camposMomento } from "./campos.js";
import { botonBorrarMomento } from "./borrar.js";

const HORARIO = "#/novios/detalles/horario";

export async function fichaMomento({ detalle }) {
  const { momentos } = await verHorario();
  const momento = momentos.find((m) => `momento-${m.id}` === detalle);
  if (!momento) {
    location.replace(HORARIO);
    return [];
  }
  const guardar = async (datos) => {
    await guardarMomento(momento.id, datos);
    notificar("Guardado");
  };
  return [
    elemento("h1", {}, "Momento"),
    formulario("Guardar", guardar, ...camposMomento(momento)),
    elemento("a", { class: "boton secundario", href: HORARIO }, "Volver al horario"),
    botonBorrarMomento(momento, HORARIO),
  ];
}
