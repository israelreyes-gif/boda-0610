// Horario de ejemplo, contado desde la hora de la ceremonia.
import { esHora } from "./leer.js";

// [minutos después de la ceremonia, nombre, dibujo]
const PASOS = [
  [0, "Ceremonia", "anillos"],
  [60, "Cóctel", "copas"],
  [180, "Banquete", "cubiertos"],
  [330, "Tarta y brindis", "tarta"],
  [360, "Baile", "musica"],
];

const dos = (n) => String(n).padStart(2, "0");

export function horarioEjemplo(ceremonia) {
  const [h, m] = (esHora(ceremonia) ? ceremonia : "18:00").split(":").map(Number);
  return PASOS.map(([despues, titulo, dibujo]) => {
    const t = (h * 60 + m + despues) % 1440;
    return { hora: `${dos(Math.floor(t / 60))}:${dos(t % 60)}`, titulo, lugar: "", dibujo };
  });
}
