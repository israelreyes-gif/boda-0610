// Comprueba lo que se escribe en una tarea.
import { HttpError } from "../http/errors.js";
import { limpiar, esFecha } from "../lib/texto.js";
import { leerEnlace } from "./enlace.js";
import { leerDinero } from "./dinero.js";
import { leerTelefono } from "./telefono.js";

function leerFecha(valor) {
  const fecha = limpiar(valor, 10);
  if (fecha && !esFecha(fecha)) throw new HttpError("La fecha no es válida");
  return fecha;
}

// Las notas conservan los saltos de línea.
function leerNotas(valor) {
  return typeof valor === "string" ? valor.replace(/\r\n?/g, "\n").trim().slice(0, 2000) : "";
}

export function leerTarea(datos) {
  const titulo = limpiar(datos.titulo, 120);
  if (!titulo) throw new HttpError("Escribe la tarea");
  return {
    titulo,
    fecha: leerFecha(datos.fecha),
    notas: leerNotas(datos.notas),
    enlace: leerEnlace(datos.enlace),
    proveedor: limpiar(datos.proveedor, 80),
    telefono: leerTelefono(datos.telefono),
    coste: leerDinero(datos.coste),
    pagado: leerDinero(datos.pagado),
    fecha_pago: leerFecha(datos.fecha_pago),
  };
}
