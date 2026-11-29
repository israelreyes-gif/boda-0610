// Apartado de tareas: lista, presupuesto y proveedores.
import { listarTareas } from "../../api/tareas.js";
import { subapartados } from "./tareas/subapartados.js";
import { listaTareas } from "./tareas/lista.js";
import { presupuesto } from "./tareas/presupuesto.js";
import { proveedores } from "./tareas/proveedores.js";

const PARTES = { lista: listaTareas, presupuesto, proveedores };

export async function apartadoTareas({ detalle, repintar }) {
  const actual = PARTES[detalle] ? detalle : "lista";
  const datos = await listarTareas();
  return [subapartados(actual), ...PARTES[actual](datos, repintar)];
}
