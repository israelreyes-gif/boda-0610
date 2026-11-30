// Apartado de gestión: las claves de entrada y el cartel con QR.
import { codigoInvitados } from "./gestion/codigo-invitados.js";
import { pinNovios } from "./gestion/pin-novios.js";
import { botonCartel } from "./gestion/boton-cartel.js";

export async function apartadoGestion({ repintar }) {
  return [botonCartel(), ...(await codigoInvitados(repintar)), ...pinNovios(repintar)];
}
