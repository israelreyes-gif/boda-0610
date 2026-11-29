// Mostrar u ocultar el horario a los invitados.
import { elemento } from "../../../ui/dom.js";
import { publicarHorario } from "../../../api/horario.js";
import { accion } from "../accion.js";

export function interruptor(visible, repintar) {
  const cambiar = (e) => {
    const casilla = e.target;
    casilla.disabled = true; // un solo toque
    accion(() => publicarHorario(casilla.checked), repintar);
  };
  const casilla = elemento("input", { type: "checkbox", onChange: cambiar });
  casilla.checked = visible;
  return elemento(
    "label",
    { class: "tarjeta publicar" },
    elemento(
      "span",
      { class: "crece" },
      elemento("span", { class: "fuerte" }, "Mostrar a los invitados"),
      elemento("span", { class: "suave" }, visible ? "Ya pueden verlo desde el inicio" : "Ahora solo lo veis vosotros"),
    ),
    casilla,
  );
}
