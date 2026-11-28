// Una persona de la lista.
import { elemento } from "../../ui/dom.js";
import { cambiarEstado, borrarInvitado } from "../../api/invitados.js";
import { accion } from "./accion.js";

const ESTADOS = [["pendiente", "Pendiente"], ["si", "Viene"], ["no", "No viene"]];

export function filaInvitado({ id, nombre, estado, menu, mensaje }, repintar) {
  const selector = elemento(
    "select",
    { "aria-label": `Respuesta de ${nombre}`, onChange: (e) => accion(() => cambiarEstado(id, e.target.value), repintar) },
    ESTADOS.map(([v, t]) => elemento("option", { value: v }, t)),
  );
  selector.value = estado;
  const quitar = () => {
    if (confirm(`¿Quitar a ${nombre} de la lista?`)) accion(() => borrarInvitado(id), repintar);
  };
  return elemento(
    "li",
    { class: "tarjeta fila" },
    elemento(
      "div",
      { class: "crece" },
      elemento("p", { class: "fuerte" }, nombre),
      menu && elemento("p", { class: "suave" }, `Menú: ${menu}`),
      mensaje && elemento("p", { class: "suave" }, `«${mensaje}»`),
    ),
    selector,
    elemento("button", { class: "quitar", type: "button", "aria-label": `Quitar a ${nombre}`, onClick: quitar }, "×"),
  );
}
