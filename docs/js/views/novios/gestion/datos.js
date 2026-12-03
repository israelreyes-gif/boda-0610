// Copia y borrado de los datos de los invitados, para después de la boda.
import { elemento } from "../../../ui/dom.js";
import { preguntar } from "../../../ui/mensajes/advertencia.js";
import { mostrarError } from "../../../ui/mensajes/error.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { verCierre, copiaDeDatos, borrarDatos } from "../../../api/cierre.js";
import { fechaDia } from "../../../lib/fechas.js";
import { descargar } from "../../../lib/descargar.js";
import { accion } from "../accion.js";

export async function datosInvitados(repintar) {
  const { fecha, cerrada, copia, borrado } = await verCierre();
  const bajar = async () => {
    try {
      descargar("datos-boda.json", await copiaDeDatos());
      notificar("Copia descargada");
      repintar(); // ahora ya se puede borrar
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
    : !cerrada
      ? `La copia y el borrado se activan cuando la app se cierra a los invitados (el ${fechaDia(fecha)}).`
      : copia
        ? "Copia descargada. Ya podéis borrar los datos cuando queráis."
        : "Primero descargad la copia. Después se activa el borrado.";
  return [
    elemento("h2", {}, "Después de la boda"),
    elemento(
      "div",
      { class: "tarjeta" },
      elemento("p", { class: "suave" }, estado),
      !borrado &&
        elemento(
          "div",
          { class: "acciones" },
          elemento("button", { type: "button", class: "secundario", disabled: !cerrada, onClick: bajar }, copia ? "Descargar otra vez" : "Descargar copia"),
          elemento("button", { type: "button", class: "texto-rojo", disabled: !cerrada || !copia, onClick: borrar }, "Borrar datos de invitados"),
        ),
    ),
  ];
}
