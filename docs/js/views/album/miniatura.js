// Una foto en pequeño, con su reto debajo. Se descarga cuando está a punto de verse.
import { elemento } from "../../ui/dom.js";
import { direccionMiniatura } from "../../fotos/miniaturas.js";
import { alAsomar } from "../../ui/asomar.js";

export function miniatura(id, reto, alPulsar) {
  const imagen = elemento("img", { alt: "" });
  const boton = elemento(
    "button",
    { class: "mini polaroid", type: "button", "aria-label": reto ? `Ver foto: ${reto}` : "Ver foto", onClick: alPulsar },
    elemento("span", { class: "marco" }, imagen),
    elemento("span", { class: "pie" }, reto),
  );
  alAsomar(boton, async () => {
    try {
      imagen.src = await direccionMiniatura(id);
    } catch {
      boton.classList.add("rota");
    }
  });
  return boton;
}
