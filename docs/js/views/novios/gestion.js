// Apartado de gestión: las claves de entrada.
import { codigoInvitados } from "./gestion/codigo-invitados.js";
import { pinNovios } from "./gestion/pin-novios.js";
import { intentosPin } from "./gestion/intentos.js";

export async function apartadoGestion({ repintar }) {
  return [...(await codigoInvitados(repintar)), ...pinNovios(repintar), ...(await intentosPin())];
}
