// La polaroid de un reto. Tocarla abre la cámara o las fotos del móvil.
import { elemento } from "../../ui/dom.js";
import { imagenReto } from "./imagen.js";
import { subiendo } from "./subida.js";
import { alElegir } from "./elegir.js";

export function carta(reto, repintar) {
  const ocupada = subiendo(reto.id);
  const hecho = Boolean(reto.mia);
  const selector = elemento("input", {
    type: "file",
    accept: "image/*",
    class: "selector",
    "aria-label": `${hecho ? "Hecho. Hacer otra foto" : "Hacer la foto"}: ${reto.texto}`,
  });
  selector.disabled = ocupada;
  const marco = elemento("span", { class: "marco" });
  if (ocupada) marco.append(elemento("span", { class: "hueco" }, "Subiendo…"));
  else marco.append(...imagenReto(reto));
  const li = elemento(
    "li",
    { class: `polaroid reto${hecho ? " hecho" : ""}` },
    elemento("label", {}, selector, marco, elemento("span", { class: "pie" }, reto.texto)),
  );
  selector.addEventListener("change", () => alElegir({ reto, selector, marco, li, repintar }));
  return li;
}
