// Comprueba lo que se escribe en una tarea.
import { HttpError } from "../http/errors.js";
import { limpiar, esFecha } from "../lib/texto.js";
import { leerEnlace } from "./enlace.js";

export function leerBase(datos) {
  const titulo = limpiar(datos.titulo, 120);
  const fecha = limpiar(datos.fecha, 10);
  if (!titulo) throw new HttpError("Escribe la tarea");
  if (fecha && !esFecha(fecha)) throw new HttpError("La fecha no es válida");
  return { titulo, fecha };
}

// Las notas conservan los saltos de línea.
function leerNotas(valor) {
  return typeof valor === "string" ? valor.replace(/\r\n?/g, "\n").trim().slice(0, 2000) : "";
}

export function leerTarea(datos) {
  return { ...leerBase(datos), notas: leerNotas(datos.notas), enlace: leerEnlace(datos.enlace) };
}
