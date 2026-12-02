// Copia y borrado de los datos de los invitados, para después de la boda.
import { elemento } from "../../../ui/dom.js";
import { preguntar } from "../../../ui/mensajes/advertencia.js";
import { mostrarError } from "../../../ui/mensajes/error.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { verCierre, copiaDeDatos, borrarDatos } from "../../../api/cierre.js";
import { descargar } from "../../../lib/descargar.js";
import { accion } from "../accion.js";

export async function datosInvitados(repintar) {
  const { pasada, borrado } = await verCierre();
  const bajar = async () => {
    try {
      descargar("datos-boda.json", await copiaDeDatos());
      notificar("Copia descargada");
    } catch (e) {
      mostrarError(e.message);
    }
  };
  const borrar = async () => {
    const si = await preguntar(
      "¿Borrar los datos de los invitados?",
      "Se borran la lista de invitados, las respuestas, las canciones y los mensajes sorpresa. Las fotos se quedan. No se puede recuperar: descargad antes la copia.",
      "Borrar",
    );
    if (si) accion(borrarDatos, repintar, "Datos borrados");
  };
  const estado = borrado
    ? "Los datos de los invitados ya están borrados."
    : pasada
      ? "La boda ya pasó: podéis descargar la copia y borrar los datos."
      : "El borrado solo se puede hacer después de la boda.";
  return [
    elemento("h2", {}, "Después de la boda"),
    elemento(
      "div",
      { class: "tarjeta" },
      elemento("p", { class: "suave" }, estado),
      elemento("button", { type: "button", class: "secundario", onClick: bajar }, "Descargar copia"),
      !borrado && elemento("button", { type: "button", class: "texto-rojo", disabled: !pasada, onClick: borrar }, "Borrar datos de invitados"),
    ),
  ];
}
