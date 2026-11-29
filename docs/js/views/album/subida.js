// Botón para elegir fotos y seguimiento de la subida.
import { elemento } from "../../ui/dom.js";
import { anadir, escuchar } from "../../fotos/cola.js";
import { estadoSubida } from "./estado.js";

// alTerminar: se llama cuando acaba una tanda (para refrescar la galería).
export function subida(alTerminar) {
  const selector = elemento("input", {
    type: "file",
    accept: "image/*",
    multiple: true,
    hidden: true,
    onChange: (e) => {
      anadir([...e.target.files]);
      e.target.value = "";
    },
  });
  const boton = elemento("button", { type: "button", onClick: () => selector.click() }, "Subir fotos");
  const marcha = elemento("div", { "aria-live": "polite" });
  const caja = elemento("div", { class: "subida" }, selector, boton, marcha);

  let estabaActiva = false;
  escuchar((estado) => {
    marcha.replaceChildren(...estadoSubida(estado));
    const acabada = estabaActiva && !estado.activa;
    estabaActiva = estado.activa;
    if (acabada && estado.subidas && caja.isConnected) alTerminar?.();
  });
  return caja;
}
