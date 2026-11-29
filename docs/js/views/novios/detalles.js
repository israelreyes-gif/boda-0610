// Apartado de detalles: los datos de la boda y el horario del día.
import { subapartados } from "./subapartados.js";
import { datosBoda } from "./datos-boda.js";
import { listaHorario } from "./horario/lista.js";

const PARTES = { datos: datosBoda, horario: listaHorario };
const OPCIONES = [
  ["datos", "Datos", "#/novios/detalles"],
  ["horario", "Horario", "#/novios/detalles/horario"],
];

export async function apartadoDetalles({ detalle, repintar }) {
  const actual = PARTES[detalle] ? detalle : "datos";
  return [subapartados(OPCIONES, actual), ...(await PARTES[actual]({ repintar }))];
}
