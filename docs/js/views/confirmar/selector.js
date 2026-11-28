// Dos botones: sí voy / no puedo.
import { elemento } from "../../ui/dom.js";

export function selectorAsistencia() {
  let elegido = null;
  const botones = [["Sí, allí estaré", true], ["No puedo ir", false]].map(([texto, valor]) =>
    elemento(
      "button",
      {
        type: "button",
        "aria-pressed": "false",
        onClick: (e) => {
          elegido = valor;
          botones.forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget)));
        },
      },
      texto,
    ),
  );
  return { nodo: elemento("div", { class: "opciones" }, ...botones), valor: () => elegido };
}
