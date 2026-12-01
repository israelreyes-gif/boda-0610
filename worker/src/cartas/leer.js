// Comprueba un mensaje: el texto (con sus saltos de línea) y la firma.
import { HttpError } from "../http/errors.js";
import { limpiar } from "../lib/texto.js";

const LARGO = 600;

function limpiarCarta(valor) {
  if (typeof valor !== "string") return "";
  return valor
    .replace(/\r\n?/g, "\n")
    .replace(/[^\S\n]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function leerCarta(datos) {
  const texto = limpiarCarta(datos.texto);
  const firma = limpiar(datos.firma, 40);
  if (!texto) throw new HttpError("Escribe tu mensaje");
  if (texto.length > LARGO) throw new HttpError(`El mensaje no puede pasar de ${LARGO} caracteres`);
  if (!firma) throw new HttpError("Firma con tu nombre");
  return { texto, firma };
}
