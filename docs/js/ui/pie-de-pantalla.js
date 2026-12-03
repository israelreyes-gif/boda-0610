// El pie de enlaces que el router pone al final de cada pantalla (menos en la ayuda y en los errores).
import { leer } from "../store.js";
import { enlaceAyuda } from "../views/ayuda/tema-de-pantalla.js";
import { pieEnlaces } from "./pie-enlaces.js";

export function pieDePantalla({ nombre, apartado, detalle, contenido }) {
  if (nombre === "ayuda") return null;
  if (nombre === "novios" && (!leer("pin") || apartado === "ayuda")) return null; // sin PIN no hay ayuda de novios
  // Si la pantalla ya empuja algo al fondo (el botón de confirmar), el pie va debajo sin empujar.
  const yaEmpuja = contenido.some((n) => n.classList?.contains("empuja"));
  return pieEnlaces(enlaceAyuda(nombre, apartado, detalle), !yaEmpuja);
}
