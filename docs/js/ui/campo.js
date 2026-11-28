// Campo de formulario con su etiqueta.
import { elemento } from "./dom.js";

export function campo(etiqueta, atributos, tipo = "input") {
  return elemento("label", {}, etiqueta, elemento(tipo, atributos));
}
