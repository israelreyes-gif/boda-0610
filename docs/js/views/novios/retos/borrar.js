// Borrar un reto. Sus fotos se quedan en el álbum.
import { elemento } from "../../../ui/dom.js";
import { preguntar } from "../../../ui/mensajes/advertencia.js";
import { borrarReto } from "../../../api/retos.js";
import { accion } from "../accion.js";

export function botonBorrarReto({ id, texto, fotos }, repintar) {
  const borrar = async () => {
    const detalle = fotos ? "Sus fotos seguirán en el álbum, sin el nombre del reto." : `«${texto}»`;
    if (!(await preguntar("¿Borrar este reto?", detalle, "Borrar"))) return;
    accion(() => borrarReto(id), repintar, "Reto borrado");
  };
  return elemento("button", { class: "secundario", type: "button", "aria-label": `Borrar «${texto}»`, onClick: borrar }, "Borrar");
}
