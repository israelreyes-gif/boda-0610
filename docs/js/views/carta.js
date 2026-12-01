// Mensaje sorpresa: la carta por escribir o el sobre ya cerrado.
import { elemento } from "../ui/dom.js";
import { leer } from "../store.js";
import { miCarta } from "../api/cartas.js";
import { verDetalles } from "../api/detalles.js";
import { escribir } from "./carta/escribir.js";
import { guardada } from "./carta/guardada.js";

export async function vistaCarta({ repintar }) {
  const [estado, detalles] = await Promise.all([miCarta(), verDetalles()]);
  if (estado.enviada) return guardada(estado, detalles);
  const novios = Boolean(leer("pin"));
  if (!estado.abiertas && !novios) {
    return [
      elemento("h1", { class: "centro" }, "Un mensaje para los novios"),
      elemento("p", { class: "suave centro" }, "Todavía no está disponible."),
      elemento("a", { class: "boton secundario", href: "#/inicio" }, "Volver al inicio"),
    ];
  }
  return escribir(estado, detalles, repintar);
}
