// Dibujo de cada tipo de mensaje.
const TRAZOS = {
  nota: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "M12 11v5", "M12 7.5v.5"],
  advertencia: ["M12 4 2.8 20h18.4z", "M12 10v4.5", "M12 17.3v.4"],
  error: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "M9 9l6 6", "M15 9l-6 6"],
};

export function dibujo(tipo) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const atributos = {
    viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    "stroke-width": 1.8, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true",
  };
  Object.entries(atributos).forEach(([k, v]) => svg.setAttribute(k, v));
  for (const d of TRAZOS[tipo]) {
    const trazo = document.createElementNS(ns, "path");
    trazo.setAttribute("d", d);
    svg.append(trazo);
  }
  return svg;
}
