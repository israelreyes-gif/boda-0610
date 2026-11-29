// Botón de borrar (solo novios). Pregunta antes.
import { elemento } from "../../ui/dom.js";
import { borrarFoto } from "../../api/fotos.js";
import { preguntar } from "../../ui/mensajes/advertencia.js";
import { mostrarError } from "../../ui/mensajes/error.js";

export function botonBorrar(id, alBorrar) {
  const boton = elemento("button", { type: "button", class: "borrar" }, "Borrar");
  boton.addEventListener("click", async () => {
    if (!(await preguntar("¿Borrar esta foto?", "Dejará de verse en el álbum.", "Borrar"))) return;
    boton.disabled = true;
    try {
      await borrarFoto(id);
      alBorrar();
    } catch (e) {
      boton.disabled = false;
      mostrarError(e.message, "No se ha podido borrar");
    }
  });
  return boton;
}
