// Una canción: su disco (para escucharla), el título y el corazón.
import { elemento } from "../../ui/dom.js";
import { discoEscuchar } from "./escuchar.js";
import { corazon } from "./corazon.js";

export function fila(cancion, repintar) {
  const { titulo, artista } = cancion;
  return elemento(
    "li",
    { class: "tarjeta fila vinilo" },
    discoEscuchar(cancion),
    elemento("div", { class: "crece" }, elemento("p", { class: "fuerte" }, titulo), artista && elemento("p", { class: "suave" }, artista)),
    corazon(cancion, repintar),
  );
}
