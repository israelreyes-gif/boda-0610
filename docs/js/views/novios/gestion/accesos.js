// Parte "Accesos": código de invitados, PIN de los novios e intentos fallidos.
import { codigoInvitados } from "./codigo-invitados.js";
import { pinNovios } from "./pin-novios.js";
import { intentosPin } from "./intentos.js";

export async function accesos(repintar) {
  return [...(await codigoInvitados(repintar)), ...pinNovios(repintar), ...(await intentosPin())];
}
