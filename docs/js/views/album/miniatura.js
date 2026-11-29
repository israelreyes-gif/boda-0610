// Una foto pequeña. Se descarga cuando está a punto de verse.
import { elemento } from "../../ui/dom.js";
import { direccionMiniatura } from "../../fotos/miniaturas.js";
import { alAsomar } from "../../ui/asomar.js";
import { abrirVisor } from "./visor.js";

export function miniatura(id) {
  const imagen = elemento("img", { alt: "" });
  const boton = elemento("button", { class: "mini", type: "button", "aria-label": "Ver foto" }, imagen);
  boton.addEventListener("click", () => abrirVisor(id, () => boton.remove()));
  alAsomar(boton, async () => {
    try {
      imagen.src = await direccionMiniatura(id);
    } catch {
      boton.classList.add("rota");
    }
  });
  return boton;
}
