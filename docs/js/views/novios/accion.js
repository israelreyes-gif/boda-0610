// Hace un cambio, avisa si falla (o confirma que se ha hecho) y vuelve a pintar.
import { mostrarError } from "../../ui/mensajes/error.js";
import { notificar } from "../../ui/mensajes/nota.js";

export async function accion(cambio, repintar, hecho) {
  try {
    await cambio();
    if (hecho) notificar(hecho);
  } catch (e) {
    mostrarError(e.message);
  }
  repintar();
}
