// Botón de borrar (solo novios). Pide confirmación.
import { elemento } from "../../ui/dom.js";
import { borrarFoto } from "../../api/fotos.js";

export function botonBorrar(id, alBorrar) {
  const boton = elemento("button", { type: "button", class: "borrar" }, "Borrar");
  boton.addEventListener("click", async () => {
    if (!confirm("¿Borrar esta foto del álbum?")) return;
    boton.disabled = true;
    try {
      await borrarFoto(id);
      alBorrar();
    } catch (e) {
      // El aviso normal quedaría debajo de la foto: se muestra en el botón.
      boton.textContent = "No se pudo. Reintentar";
      boton.disabled = false;
      console.warn(e.message);
    }
  });
  return boton;
}
