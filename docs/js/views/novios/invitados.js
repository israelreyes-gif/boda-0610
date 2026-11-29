// Apartado de invitados: la lista y las mesas.
import { subapartados } from "./subapartados.js";
import { listaInvitados } from "./lista-invitados.js";
import { planoMesas } from "./mesas/plano.js";

const PARTES = { lista: listaInvitados, mesas: planoMesas };
const OPCIONES = [
  ["lista", "Lista", "#/novios/invitados"],
  ["mesas", "Mesas", "#/novios/invitados/mesas"],
];

export async function apartadoInvitados({ detalle, repintar }) {
  const actual = PARTES[detalle] ? detalle : "lista";
  return [subapartados(OPCIONES, actual), ...(await PARTES[actual]({ repintar }))];
}
