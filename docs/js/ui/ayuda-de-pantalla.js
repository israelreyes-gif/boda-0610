// A dónde lleva "Ayuda" en el pie fijo del menú (null: esa pantalla no lo lleva).
import { leer } from "../store.js";
import { enlaceAyuda } from "../views/ayuda/tema-de-pantalla.js";

export function ayudaDePantalla({ nombre, apartado, detalle }) {
  if (nombre === "ayuda") return "#/ayuda"; // dentro de la ayuda, "Ayuda" vuelve al índice
  if (nombre === "novios" && !leer("pin")) return null; // sin PIN no hay ayuda de novios
  if (nombre === "novios" && apartado === "ayuda") return "#/novios/ayuda";
  return enlaceAyuda(nombre, apartado, detalle);
}
