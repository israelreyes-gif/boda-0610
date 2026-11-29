// Borrar una canción pedida.
import { elemento } from "../../../ui/dom.js";
import { preguntar } from "../../../ui/mensajes/advertencia.js";
import { borrarCancion } from "../../../api/canciones.js";
import { accion } from "../accion.js";

export function botonBorrarCancion({ id, titulo }, repintar) {
  const borrar = async () => {
    if (!(await preguntar("¿Borrar esta canción?", `«${titulo}»`, "Borrar"))) return;
    accion(() => borrarCancion(id), repintar, "Canción borrada");
  };
  return elemento("button", { class: "secundario", type: "button", "aria-label": `Borrar «${titulo}»`, onClick: borrar }, "Borrar");
}
