// Cabecera con los nombres.
import { elemento } from "../../ui/dom.js";

export function portada({ nombre1, nombre2 }, fecha) {
  const titulo =
    nombre1 && nombre2
      ? [elemento("span", {}, nombre1), elemento("span", { class: "union" }, "&"), elemento("span", {}, nombre2)]
      : ["Nuestra boda"];
  return elemento(
    "div",
    { class: "portada" },
    elemento("p", { class: "antetitulo" }, "NOS CASAMOS"),
    elemento("h1", {}, ...titulo),
    elemento("p", { class: "fecha" }, fecha),
  );
}
