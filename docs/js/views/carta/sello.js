// El sello de lacre, con las iniciales de los novios.
import { elemento } from "../../ui/dom.js";
import { dibujo } from "../../ui/dibujos.js";

export function sello({ nombre1, nombre2 }) {
  const inicial = (nombre) => [...nombre][0].toUpperCase();
  const dentro = nombre1 && nombre2 ? `${inicial(nombre1)}&${inicial(nombre2)}` : dibujo("corazon");
  return elemento("span", { class: "sello-lacre", "aria-hidden": "true" }, dentro);
}
