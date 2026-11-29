// "Mesa 1", "Mesa 2"…: el primero que no esté usado.
import { claveNombre } from "../lib/texto.js";

export function nombreLibre(mesas) {
  const usados = new Set(mesas.map((m) => claveNombre(m.nombre)));
  let n = 1;
  while (usados.has(`mesa ${n}`)) n++;
  return `Mesa ${n}`;
}
