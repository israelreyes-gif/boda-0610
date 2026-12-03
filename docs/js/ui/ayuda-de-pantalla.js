// A dónde lleva "Ayuda" en el pie fijo del menú (null: esa pantalla no lo lleva).
import { leer } from "../store.js";
import { enlaceAyuda } from "../views/ayuda/tema-de-pantalla.js";

export function ayudaDePantalla({ nombre, apartado, detalle }) {
  if (nombre === "ayuda") return null;
  if (nombre === "novios" && (!leer("pin") || apartado === "ayuda")) return null; // sin PIN no hay ayuda de novios
  return enlaceAyuda(nombre, apartado, detalle);
}
