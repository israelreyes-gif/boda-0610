// Corazón de una canción. Cambia al momento, sin reordenar la lista bajo el dedo.
import { elemento } from "../../ui/dom.js";
import { pieza } from "../../ui/svg.js";
import { mostrarError } from "../../ui/mensajes/error.js";
import { darCorazon } from "../../api/canciones.js";
import { DIBUJOS } from "../../ui/dibujos.js";

export function corazon({ id, titulo, votos, mia }, repintar) {
  let puesto = mia;
  let total = votos;
  const cifra = elemento("span", {});
  const dibujo = pieza("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" }, pieza("path", { d: DIBUJOS.corazon.trazos[0] }));
  const boton = elemento("button", { type: "button", class: "corazon" }, dibujo, cifra);
  const pintar = () => {
    cifra.textContent = String(total);
    boton.setAttribute("aria-pressed", String(puesto));
    boton.setAttribute("aria-label", `Me gusta «${titulo}»: ${total}`);
  };
  boton.addEventListener("click", async () => {
    boton.disabled = true; // un toque cada vez
    try {
      await darCorazon(id, !puesto);
      puesto = !puesto;
      total += puesto ? 1 : -1;
      pintar();
    } catch (e) {
      mostrarError(e.message);
      repintar();
    }
    boton.disabled = false;
  });
  pintar();
  return boton;
}
