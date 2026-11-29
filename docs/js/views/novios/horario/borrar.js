// Borrar un momento.
import { elemento } from "../../../ui/dom.js";
import { preguntar } from "../../../ui/mensajes/advertencia.js";
import { mostrarError } from "../../../ui/mensajes/error.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { borrarMomento } from "../../../api/horario.js";

export function botonBorrarMomento({ id, titulo }, volverA) {
  const borrar = async () => {
    if (!(await preguntar("¿Borrar este momento?", `«${titulo}»`, "Borrar"))) return;
    try {
      await borrarMomento(id);
      notificar("Momento borrado");
      location.hash = volverA;
    } catch (e) {
      mostrarError(e.message);
    }
  };
  return elemento("button", { class: "texto-rojo", type: "button", onClick: borrar }, "Borrar momento");
}
