// Lectura segura del cuerpo JSON.
import { HttpError } from "./errors.js";

export async function leerJson(request) {
  try {
    const datos = await request.json();
    if (datos && typeof datos === "object" && !Array.isArray(datos)) return datos;
  } catch {
    // se trata abajo
  }
  throw new HttpError("Datos no válidos");
}
