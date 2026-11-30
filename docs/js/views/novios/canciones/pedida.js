// Una canción pedida, con quién la pide, escucharla y borrarla.
import { elemento } from "../../../ui/dom.js";
import { botonBorrarCancion } from "./borrar.js";
import { buscarEnYouTube } from "../../../lib/enlaces.js";

export function pedida(cancion, repintar) {
  const { titulo, artista, quien, votos, enlace } = cancion;
  // Sin enlace (pedidas antes de ser obligatorio), se busca en YouTube.
  const escuchar = enlace || buscarEnYouTube(`${titulo} ${artista}`.trim());
  const detalle = [artista, `la pide ${quien || "alguien"}`].filter(Boolean).join(" · ");
  return elemento(
    "li",
    { class: "tarjeta pedida" },
    elemento(
      "div",
      { class: "fila" },
      elemento("div", { class: "crece" }, elemento("p", { class: "fuerte" }, titulo), elemento("p", { class: "suave" }, detalle)),
      elemento("strong", { class: "cuantos", "aria-label": `Corazones: ${votos}` }, `♥ ${votos}`),
    ),
    elemento(
      "div",
      { class: "acciones" },
      elemento(
        "a",
        { class: "boton secundario", href: escuchar, target: "_blank", rel: "noopener noreferrer" },
        "Escuchar ↗",
      ),
      botonBorrarCancion(cancion, repintar),
    ),
  );
}
