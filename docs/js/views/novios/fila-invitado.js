// Una persona de la lista.
import { elemento } from "../../ui/dom.js";
import { cambiarEstado, borrarInvitado } from "../../api/invitados.js";
import { accion } from "./accion.js";
import { preguntar } from "../../ui/mensajes/advertencia.js";

const ESTADOS = [["pendiente", "Pendiente"], ["si", "Viene"], ["no", "No viene"]];

export function filaInvitado({ id, nombre, estado, menu, mensaje }, repintar) {
  const selector = elemento(
    "select",
    { "aria-label": `Respuesta de ${nombre}`, onChange: (e) => accion(() => cambiarEstado(id, e.target.value), repintar) },
    ESTADOS.map(([v, t]) => elemento("option", { value: v }, t)),
  );
  selector.value = estado;
  const quitar = async () => {
    const si = await preguntar(`¿Quitar a ${nombre}?`, "Saldrá de la lista de invitados.", "Quitar");
    if (si) accion(() => borrarInvitado(id), repintar, "Invitado quitado");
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
