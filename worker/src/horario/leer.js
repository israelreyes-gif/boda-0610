// Comprueba un momento del horario.
import { HttpError } from "../http/errors.js";
import { limpiar } from "../lib/texto.js";
import { DIBUJOS } from "./dibujos.js";

export const esHora = (valor) => /^([01]\d|2[0-3]):[0-5]\d$/.test(valor);

export function leerMomento(datos) {
  const hora = limpiar(datos.hora, 5);
  if (!esHora(hora)) throw new HttpError("Indica la hora");
  const titulo = limpiar(datos.titulo, 60);
  if (!titulo) throw new HttpError("Escribe qué pasa a esa hora");
  const dibujo = DIBUJOS.includes(datos.dibujo) ? datos.dibujo : "corazon";
  return { hora, titulo, lugar: limpiar(datos.lugar, 100), dibujo };
}
