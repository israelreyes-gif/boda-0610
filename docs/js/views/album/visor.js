// Foto en grande, a pantalla completa.
import { elemento } from "../../ui/dom.js";
import { leer } from "../../store.js";
import { descargarFoto } from "../../api/fotos.js";
import { botonBorrar } from "./borrar.js";

export async function abrirVisor(id, alBorrar) {
  const mensaje = elemento("p", {}, "Cargando…");
  const imagen = elemento("img", { alt: "Foto de la boda", hidden: true });
  const visor = elemento("dialog", { class: "visor" });
  const cerrar = () => visor.close();
  const borrada = () => {
    alBorrar();
    cerrar();
  };

  visor.append(
    mensaje,
    imagen,
    elemento(
      "div",
      { class: "visor-botones" },
      elemento("button", { type: "button", onClick: cerrar }, "Cerrar"),
      leer("pin") && botonBorrar(id, borrada),
    ),
  );
  window.addEventListener("hashchange", cerrar, { once: true });
  visor.addEventListener("close", () => {
    window.removeEventListener("hashchange", cerrar);
    if (imagen.src) URL.revokeObjectURL(imagen.src);
    visor.remove();
  });
  document.body.append(visor);
  visor.showModal();

  try {
    const foto = await descargarFoto(id);
    if (!visor.open) return;
    imagen.src = URL.createObjectURL(foto);
    imagen.hidden = false;
    mensaje.remove();
  } catch (e) {
    mensaje.textContent = e.message;
  }
}
