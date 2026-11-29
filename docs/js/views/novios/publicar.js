// Casilla para abrir o cerrar algo a los invitados.
import { elemento } from "../../ui/dom.js";
import { accion } from "./accion.js";

export function casillaPublicar({ titulo, activo, siActivo, siNo, cambiar }, repintar) {
  const alCambiar = (e) => {
    const casilla = e.target;
    casilla.disabled = true; // un solo toque
    accion(() => cambiar(casilla.checked), repintar);
  };
  const casilla = elemento("input", { type: "checkbox", onChange: alCambiar });
  casilla.checked = activo;
  return elemento(
    "label",
    { class: "tarjeta publicar" },
    elemento(
      "span",
      { class: "crece" },
      elemento("span", { class: "fuerte" }, titulo),
      elemento("span", { class: "suave" }, activo ? siActivo : siNo),
    ),
    casilla,
  );
}
