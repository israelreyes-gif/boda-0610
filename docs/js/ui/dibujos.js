// Dibujos de los momentos del día.
import { pieza } from "./svg.js";

const circulo = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;

export const DIBUJOS = {
  anillos: { nombre: "Anillos", trazos: [circulo(9, 14, 5.5), circulo(15, 14, 5.5), "M13 5l2-2 2 2-2 2.5z"] },
  copas: { nombre: "Brindis", trazos: ["M4 4h7l-1 6a2.5 2.5 0 0 1-5 0zM7.5 13v7M5 20h5", "M13 4h7l-1 6a2.5 2.5 0 0 1-5 0zM16.5 13v7M14 20h5"] },
  cubiertos: { nombre: "Comida", trazos: ["M6 3v6a2.5 2.5 0 0 0 5 0V3M8.5 3v18", "M18 21V3c-2.5 1-3.5 4-3.5 8H18"] },
  tarta: { nombre: "Tarta", trazos: ["M5 20v-7h14v7zM3 20h18", "M7.5 13V9h9v4M12 9V6M12 3.5v.01", "M5 16c2.3 2 4.7-2 7 0s4.7-2 7 0"] },
  musica: { nombre: "Música", trazos: ["M9 18V5l11-2v13", circulo(6.5, 18, 2.5), circulo(17.5, 16, 2.5)] },
  bus: { nombre: "Autobús", trazos: ["M7 5h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z", "M4 11h16M8 17v2M16 17v2M8 14h.01M16 14h.01"] },
  camara: { nombre: "Fotos", trazos: ["M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z", circulo(12, 13.5, 3.5)] },
  corazon: { nombre: "Corazón", trazos: ["M12 20C4 15 3 11 3 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.5C21 11 20 15 12 20z"] },
};

// Estos no se ofrecen para los momentos del día.
const OTROS = {
  sobre: { trazos: ["M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z", "M3.5 7l8.5 6.5L20.5 7"] },
};

export function dibujo(clave) {
  const { trazos } = DIBUJOS[clave] || OTROS[clave] || DIBUJOS.corazon;
  return pieza(
    "svg",
    {
      class: "dibujo", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
      "stroke-width": 1.6, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true",
    },
    ...trazos.map((d) => pieza("path", { d })),
  );
}
