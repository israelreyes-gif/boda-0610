// Quitar a alguien de la lista.
import { elemento } from "../../ui/dom.js";
import { preguntar } from "../../ui/mensajes/advertencia.js";
import { mostrarError } from "../../ui/mensajes/error.js";
import { notificar } from "../../ui/mensajes/nota.js";
import { borrarInvitado } from "../../api/invitados.js";

export function botonQuitar({ id, nombre, respuestas }, volverA) {
  const quitar = async () => {
    const texto = respuestas.length
      ? "Saldrá de la lista y se borrará su respuesta."
      : "Saldrá de la lista de invitados.";
    if (!(await preguntar(`¿Quitar a ${nombre}?`, texto, "Quitar"))) return;
    try {
      await borrarInvitado(id);
      notificar("Invitado quitado");
      location.hash = volverA;
    } catch (e) {
      mostrarError(e.message);
    }
  };
  return elemento("button", { class: "texto-rojo", type: "button", onClick: quitar }, "Quitar de la lista");
}
