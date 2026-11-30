// Las canciones pedidas, las más queridas arriba.
import { elemento } from "../../ui/dom.js";
import { verCanciones } from "../../api/canciones.js";
import { leer } from "../../store.js";
import { cabecera } from "./cabecera.js";
import { fila } from "./fila.js";

export async function listaCanciones(repintar) {
  const { abiertas, canciones } = await verCanciones();
  const volver = elemento("a", { class: "boton secundario", href: "#/inicio" }, "Volver al inicio");
  // Cerrado, solo entran los novios (con su PIN).
  if (!abiertas && !leer("pin")) {
    return [...cabecera(), elemento("p", { class: "suave centro" }, "Todavía no está disponible."), volver];
  }
  return [
    ...cabecera(),
    !abiertas && elemento("p", { class: "tarjeta centro" }, "Los invitados todavía no pueden pedir canciones."),
    elemento("a", { class: "boton", href: "#/canciones/pedir" }, "+ Pedir una canción"),
    canciones.some((c) => c.enlace) && elemento("p", { class: "suave centro" }, "Toca el disco para escucharla."),
    canciones.length
      ? elemento("ul", { class: "lista" }, canciones.map((c) => fila(c, repintar)))
      : elemento("p", { class: "suave centro" }, "Todavía no hay canciones. ¡Estrena la lista!"),
    volver,
  ].filter(Boolean);
}
