// Dibujo de una mesa redonda: una silla por plaza, rellena si está ocupada.
import { pieza } from "../../../ui/svg.js";

export function dibujoMesa(ocupadas, plazas) {
  const radio = Math.min(9, 130 / plazas); // sillas más pequeñas en las mesas grandes
  const sillas = Array.from({ length: plazas }, (_, n) => {
    const angulo = (2 * Math.PI * n) / plazas - Math.PI / 2;
    return pieza("circle", {
      class: n < ocupadas ? "silla ocupada" : "silla",
      cx: (60 + 48 * Math.cos(angulo)).toFixed(1),
      cy: (60 + 48 * Math.sin(angulo)).toFixed(1),
      r: radio.toFixed(1),
    });
  });
  const cifra = pieza("text", { x: 60, y: 66, "text-anchor": "middle" }, `${ocupadas}/${plazas}`);
  return pieza(
    "svg",
    { viewBox: "0 0 120 120", class: ocupadas >= plazas ? "mesa-dibujo llena" : "mesa-dibujo", "aria-hidden": "true" },
    pieza("circle", { class: "tablero", cx: 60, cy: 60, r: 31 }),
    ...sillas,
    cifra,
  );
}
