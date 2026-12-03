// Cabecera fija de una pantalla: no sale por arriba al desplazarse (ver .cabecera en base.css).
import { elemento } from "./dom.js";

export const cabecera = (...hijos) => elemento("div", { class: "cabecera" }, ...hijos);
