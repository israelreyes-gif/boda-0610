// Cuadrícula de fotos, por páginas.
import { elemento } from "../../ui/dom.js";
import { avisar } from "../../ui/aviso.js";
import { listarFotos } from "../../api/fotos.js";
import { miniatura } from "./miniatura.js";

export function galeria(primera) {
  if (!primera.fotos.length) return [elemento("p", { class: "suave centro" }, "Todavía no hay fotos.")];

  const rejilla = elemento("div", { class: "rejilla" });
  const mas = elemento("button", { class: "secundario", type: "button" }, "Ver más fotos");
  let ultima = 0;

  const poner = ({ fotos, hayMas }) => {
    rejilla.append(...fotos.map((f) => miniatura(f.id)));
    ultima = fotos.at(-1)?.id || ultima;
    mas.hidden = !hayMas;
  };
  mas.addEventListener("click", async () => {
    mas.disabled = true;
    try {
      poner(await listarFotos(ultima));
    } catch (e) {
      avisar(e.message);
    }
    mas.disabled = false;
  });
  poner(primera);
  return [rejilla, mas];
}
