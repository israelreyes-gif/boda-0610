// Borrar un mensaje ya abierto.
import { elemento } from "../../../ui/dom.js";
import { preguntar } from "../../../ui/mensajes/advertencia.js";
import { borrarCarta } from "../../../api/cartas.js";
import { accion } from "../accion.js";

export function botonBorrarCarta({ id, firma }, repintar) {
  const borrar = async () => {
    if (!(await preguntar("¿Borrar este mensaje?", `De ${firma}. No se puede recuperar.`, "Borrar"))) return;
    accion(() => borrarCarta(id), repintar, "Mensaje borrado");
  };
  return elemento("button", { class: "texto-rojo", type: "button", "aria-label": `Borrar el mensaje de ${firma}`, onClick: borrar }, "Borrar");
}
