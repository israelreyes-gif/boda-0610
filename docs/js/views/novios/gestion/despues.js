// Parte "Después de la boda": cierre de la app, copia y borrado, y el enlace al cambio de código.
import { cierreApp } from "./cierre.js";
import { datosInvitados } from "./datos.js";
import { enlaceCodigo } from "./enlace-codigo.js";

export async function despuesDeLaBoda(repintar) {
  return [...(await cierreApp(repintar)), ...(await datosInvitados(repintar)), enlaceCodigo()];
}
