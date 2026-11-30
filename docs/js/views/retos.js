// Retos de fotos: una polaroid por reto, que se llena al subir la foto.
import { elemento } from "../ui/dom.js";
import { leer } from "../store.js";
import { verRetos } from "../api/retos.js";
import { avance } from "./retos/avance.js";
import { carta } from "./retos/carta.js";

export async function vistaRetos({ repintar }) {
  const { abiertos, album, retos } = await verRetos();
  const titulo = elemento("h1", { class: "centro" }, "Retos de fotos");
  const volver = elemento("a", { class: "boton secundario", href: "#/inicio" }, "Volver al inicio");
  const solo = (texto) => [titulo, elemento("p", { class: "suave centro" }, texto), volver];
  const novios = Boolean(leer("pin"));
  if (!abiertos && !novios) return solo("Todavía no está disponible.");
  if (!album) return solo("Muy pronto podrás subir aquí tus fotos.");
  if (!retos.length) return solo("Todavía no hay retos.");
  return [
    titulo,
    !abiertos && elemento("p", { class: "tarjeta centro" }, "Los invitados todavía no pueden ver los retos."),
    ...avance(retos),
    elemento("p", { class: "suave centro" }, "Toca una para hacer la foto."),
    elemento("ul", { class: "polaroids" }, retos.map((r) => carta(r, repintar))),
    volver,
  ].filter(Boolean);
}
