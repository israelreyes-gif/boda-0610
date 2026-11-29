// Teléfono: números, espacios y los signos habituales.
import { HttpError } from "../http/errors.js";
import { limpiar } from "../lib/texto.js";

export function leerTelefono(valor) {
  const texto = limpiar(valor, 30);
  if (!texto) return "";
  if (!/^\+?[\d ().-]+$/.test(texto) || texto.replace(/\D/g, "").length < 3) {
    throw new HttpError("El teléfono no es válido");
  }
  return texto;
}
