// Apartado de detalles: datos de la boda, horario del día, canciones y cartel de mesa.
import { subapartados } from "./subapartados.js";
import { datosBoda } from "./datos-boda.js";
import { listaHorario } from "./horario/lista.js";
import { gestionCanciones } from "./canciones/lista.js";
import { cartelMesas } from "./cartel/vista.js";

const PARTES = { datos: datosBoda, horario: listaHorario, canciones: gestionCanciones, cartel: cartelMesas };
const OPCIONES = [
  ["datos", "Datos", "#/novios/detalles"],
  ["horario", "Horario", "#/novios/detalles/horario"],
  ["canciones", "Canciones", "#/novios/detalles/canciones"],
  ["cartel", "Cartel", "#/novios/detalles/cartel"],
];

export async function apartadoDetalles({ detalle, repintar }) {
  const actual = PARTES[detalle] ? detalle : "datos";
  return [subapartados(OPCIONES, actual), ...(await PARTES[actual]({ repintar }))];
}
