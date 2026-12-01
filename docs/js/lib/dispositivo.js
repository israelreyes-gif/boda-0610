// Testigo de este móvil como móvil de los novios (ver auth/dispositivo.js en el Worker).
import { leer, guardar } from "../store.js";
import { pedirTestigo } from "../api/seguridad.js";

// "renovar": tras entrar con el PIN o cambiarlo, el anterior ya no vale.
export async function asegurarDispositivo(renovar = false) {
  if (!leer("pin") || (leer("dispositivo") && !renovar)) return;
  try {
    guardar("dispositivo", (await pedirTestigo()).testigo);
  } catch {
    // si falla (sin conexión, espera…), se reintenta al abrir la zona de novios
  }
}
