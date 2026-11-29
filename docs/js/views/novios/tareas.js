// Apartado de tareas: lista, presupuesto y proveedores.
import { listarTareas } from "../../api/tareas.js";
import { subapartados } from "./subapartados.js";
import { listaTareas } from "./tareas/lista.js";
import { presupuesto } from "./tareas/presupuesto.js";
import { proveedores } from "./tareas/proveedores.js";

const PARTES = { lista: listaTareas, presupuesto, proveedores };
const OPCIONES = [
  ["lista", "Lista", "#/novios/tareas"],
  ["presupuesto", "Presupuesto", "#/novios/tareas/presupuesto"],
  ["proveedores", "Proveedores", "#/novios/tareas/proveedores"],
];

export async function apartadoTareas({ detalle, repintar }) {
  const actual = PARTES[detalle] ? detalle : "lista";
  const datos = await listarTareas();
  return [subapartados(OPCIONES, actual), ...PARTES[actual](datos, repintar)];
}
