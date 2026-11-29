// Apartado de detalles: datos de la boda, horario del día y canciones.
import { subapartados } from "./subapartados.js";
import { datosBoda } from "./datos-boda.js";
import { listaHorario } from "./horario/lista.js";
import { gestionCanciones } from "./canciones/lista.js";

const PARTES = { datos: datosBoda, horario: listaHorario, canciones: gestionCanciones };
const OPCIONES = [
  ["datos", "Datos", "#/novios/detalles"],
  ["horario", "Horario", "#/novios/detalles/horario"],
  ["canciones", "Canciones", "#/novios/detalles/canciones"],
];

export async function apartadoDetalles({ detalle, repintar }) {
  const actual = PARTES[detalle] ? detalle : "datos";
  return [subapartados(OPCIONES, actual), ...(await PARTES[actual]({ repintar }))];
}
