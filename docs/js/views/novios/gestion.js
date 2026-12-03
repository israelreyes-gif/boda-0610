// Apartado de gestión, en dos partes: los accesos (códigos) y lo que se hace después de la boda.
import { subapartados } from "./subapartados.js";
import { accesos } from "./gestion/accesos.js";
import { despuesDeLaBoda } from "./gestion/despues.js";

const PARTES = { accesos, boda: despuesDeLaBoda };
const OPCIONES = [
  ["accesos", "Accesos", "#/novios/gestion"],
  ["boda", "Después de la boda", "#/novios/gestion/boda"],
];

export async function apartadoGestion({ detalle, repintar }) {
  const actual = PARTES[detalle] ? detalle : "accesos";
  return [subapartados(OPCIONES, actual), ...(await PARTES[actual](repintar))];
}
