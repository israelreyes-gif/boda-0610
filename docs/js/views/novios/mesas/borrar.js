// Borrar una mesa.
import { elemento } from "../../../ui/dom.js";
import { preguntar } from "../../../ui/mensajes/advertencia.js";
import { mostrarError } from "../../../ui/mensajes/error.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { borrarMesa } from "../../../api/mesas.js";

export function botonBorrarMesa({ id, nombre }, volverA) {
  const borrar = async () => {
    if (!(await preguntar(`¿Borrar «${nombre}»?`, "Quien esté sentado se quedará sin mesa.", "Borrar"))) return;
    try {
      await borrarMesa(id);
      notificar("Mesa borrada");
      location.hash = volverA;
    } catch (e) {
      mostrarError(e.message);
    }
  };
  return elemento("button", { class: "texto-rojo", type: "button", onClick: borrar }, "Borrar mesa");
}
