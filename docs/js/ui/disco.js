// Un disco de vinilo con la galleta de color.
import { pieza } from "./svg.js";

const COLORES = ["#d96c8a", "#9a5b2e", "#6f8a5e", "#e9c46a"];

export function disco(numero, clase = "disco") {
  const surcos = [42, 36, 30, 24].map((r) => pieza("circle", { class: "surco", cx: 50, cy: 50, r }));
  return pieza(
    "svg",
    { class: clase, viewBox: "0 0 100 100", "aria-hidden": "true" },
    pieza("circle", { cx: 50, cy: 50, r: 49, fill: "#1f2a20" }),
    ...surcos,
    pieza("circle", { cx: 50, cy: 50, r: 18, fill: COLORES[numero % COLORES.length] }),
    pieza("circle", { cx: 50, cy: 50, r: 3.5, fill: "#fbfbf8" }),
  );
}
