// El día de la boda, momento a momento.
import { elemento } from "../ui/dom.js";
import { verDetalles } from "../api/detalles.js";
import { verHorario } from "../api/horario.js";
import { fechaLarga } from "../lib/fechas.js";
import { rama } from "./horario/rama.js";

export async function vistaHorario() {
  const [{ fecha }, { visible, momentos }] = await Promise.all([verDetalles(), verHorario()]);
  return [
    elemento("h1", { class: "centro" }, "El gran día"),
    elemento("p", { class: "suave centro" }, fechaLarga(fecha)),
    // Solo los novios reciben momentos sin publicar.
    momentos.length > 0 && !visible && elemento("p", { class: "tarjeta centro" }, "Los invitados todavía no lo ven."),
    momentos.length ? rama(momentos, fecha) : elemento("p", { class: "suave centro" }, "Todavía no está disponible."),
    elemento("a", { class: "boton secundario", href: "#/inicio" }, "Volver al inicio"),
  ].filter(Boolean);
}
