// Apartado de gestión: las claves de entrada, el cierre y los datos.
import { codigoInvitados } from "./gestion/codigo-invitados.js";
import { pinNovios } from "./gestion/pin-novios.js";
import { intentosPin } from "./gestion/intentos.js";
import { cierreApp } from "./gestion/cierre.js";
import { datosInvitados } from "./gestion/datos.js";

export async function apartadoGestion({ repintar }) {
  return [
    ...(await codigoInvitados(repintar)),
    ...(await cierreApp(repintar)),
    ...(await datosInvitados(repintar)),
    ...pinNovios(repintar),
    ...(await intentosPin()),
  ];
}
