// Una canción pedida, con quién la pide, escucharla y borrarla.
import { elemento } from "../../../ui/dom.js";
import { botonBorrarCancion } from "./borrar.js";

const buscar = (texto) => `https://www.youtube.com/results?search_query=${encodeURIComponent(texto)}`;

export function pedida(cancion, repintar) {
  const { titulo, artista, quien, votos } = cancion;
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
        { class: "boton secundario", href: buscar(`${titulo} ${artista}`.trim()), target: "_blank", rel: "noopener noreferrer" },
        "Escuchar ↗",
      ),
      botonBorrarCancion(cancion, repintar),
    ),
  );
}
