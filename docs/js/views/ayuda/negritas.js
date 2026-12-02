// Convierte "Pulsa **Enviar**" en texto con negrita, sin usar innerHTML.
import { elemento } from "../../ui/dom.js";

export const conNegritas = (texto) =>
  texto.split("**").map((trozo, i) => (i % 2 ? elemento("strong", {}, trozo) : trozo));
