// Pide confirmación y envía el mensaje: no hay segunda oportunidad.
import { preguntar } from "../../ui/mensajes/advertencia.js";
import { enviarCarta } from "../../api/cartas.js";
import { guardar } from "../../store.js";
import { olvidarBorrador } from "./borrador.js";
import { animarSobre } from "./sobre.js";

export async function cerrarSobre(datos, repintar) {
  if (!datos.texto.trim()) throw new Error("Escribe tu mensaje");
  if (!datos.firma.trim()) throw new Error("Firma con tu nombre");
  const seguro = await preguntar(
    "¿Cerrar el sobre?",
    "Solo puedes enviar un mensaje desde este móvil y después no se puede cambiar.",
    "Enviar",
  );
  if (!seguro) return;
  await enviarCarta(datos);
  guardar("quien", datos.firma.trim()); // para no volver a escribirlo
  olvidarBorrador();
  animarSobre();
  await repintar();
  document.getElementById("vista").scrollTop = 0;
}
