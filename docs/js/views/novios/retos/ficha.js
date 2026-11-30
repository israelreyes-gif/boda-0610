// Cambiar el texto de un reto.
import { elemento } from "../../../ui/dom.js";
import { formulario } from "../../../ui/formulario.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { verRetos, guardarReto } from "../../../api/retos.js";
import { camposReto } from "./campos.js";

const RETOS = "#/novios/detalles/retos";

export async function fichaReto({ detalle }) {
  const { retos } = await verRetos();
  const reto = retos.find((r) => `reto-${r.id}` === detalle);
  if (!reto) {
    location.replace(RETOS);
    return [];
  }
  const guardar = async (datos) => {
    await guardarReto(reto.id, datos);
    notificar("Guardado");
  };
  return [
    elemento("h1", {}, "Reto"),
    formulario("Guardar", guardar, ...camposReto(reto)),
    elemento("a", { class: "boton secundario", href: RETOS }, "Volver a los retos"),
  ];
}
