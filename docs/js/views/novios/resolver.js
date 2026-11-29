// Hace lo que se haya elegido con una respuesta.
import { unirRespuesta, descartarRespuesta } from "../../api/invitados.js";
import { preguntar } from "../../ui/mensajes/advertencia.js";
import { accion } from "./accion.js";

export async function resolverRespuesta({ id, nombre }, eleccion, repintar) {
  if (eleccion.descartar) {
    const si = await preguntar("¿Descartar esta respuesta?", `La respuesta de «${nombre}» se borrará.`, "Descartar");
    if (si) accion(() => descartarRespuesta(id), repintar, "Respuesta descartada");
    return;
  }
  accion(() => unirRespuesta(id, eleccion), repintar, eleccion.nuevo ? "Invitado añadido" : "Respuesta unida");
}
