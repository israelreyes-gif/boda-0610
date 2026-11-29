// Una canción: su disco, el título y el corazón.
import { elemento } from "../../ui/dom.js";
import { disco } from "../../ui/disco.js";
import { corazon } from "./corazon.js";

export function fila(cancion, repintar) {
  const { id, titulo, artista } = cancion;
  return elemento(
    "li",
    { class: "tarjeta fila vinilo" },
    disco(id),
    elemento("div", { class: "crece" }, elemento("p", { class: "fuerte" }, titulo), artista && elemento("p", { class: "suave" }, artista)),
    corazon(cancion, repintar),
  );
}
