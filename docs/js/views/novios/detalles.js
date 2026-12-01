// Apartado de detalles: datos de la boda, horario, canciones, retos, mensajes y cartel.
import { subapartados } from "./subapartados.js";
import { datosBoda } from "./datos-boda.js";
import { listaHorario } from "./horario/lista.js";
import { gestionCanciones } from "./canciones/lista.js";
import { cartelMesas } from "./cartel/vista.js";
import { listaRetos } from "./retos/lista.js";
import { gestionCartas } from "./cartas/lista.js";

const PARTES = { datos: datosBoda, horario: listaHorario, canciones: gestionCanciones, retos: listaRetos, mensajes: gestionCartas, cartel: cartelMesas };
const OPCIONES = [
  ["datos", "Datos", "#/novios/detalles"],
  ["horario", "Horario", "#/novios/detalles/horario"],
  ["canciones", "Canciones", "#/novios/detalles/canciones"],
  ["retos", "Retos", "#/novios/detalles/retos"],
  ["mensajes", "Mensajes", "#/novios/detalles/mensajes"],
  ["cartel", "Cartel", "#/novios/detalles/cartel"],
];

export async function apartadoDetalles({ detalle, repintar }) {
  const actual = PARTES[detalle] ? detalle : "datos";
  return [subapartados(OPCIONES, actual), ...(await PARTES[actual]({ repintar }))];
}
