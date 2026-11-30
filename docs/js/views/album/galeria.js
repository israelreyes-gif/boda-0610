// Las fotos en polaroids, de dos en dos y por páginas.
import { elemento } from "../../ui/dom.js";
import { mostrarError } from "../../ui/mensajes/error.js";
import { crearCarrete } from "./carrete.js";
import { miniatura } from "./miniatura.js";
import { abrirVisor } from "./visor.js";

export function galeria(primera) {
  if (!primera.fotos.length) return [elemento("p", { class: "suave centro" }, "Todavía no hay fotos.")];

  const carrete = crearCarrete(primera);
  const rejilla = elemento("div", { class: "polaroids rejilla" });
  const mas = elemento("button", { class: "secundario", type: "button" }, "Ver más fotos");
  const cuadros = new Map();

  const poner = (ids) => {
    for (const id of ids) {
      cuadros.set(id, miniatura(id, carrete.reto(id), () => abrirVisor(carrete, id)));
      rejilla.append(cuadros.get(id));
    }
    mas.hidden = !carrete.hayMas;
  };
  carrete.alAnadir = poner;
  carrete.alQuitar = (id) => cuadros.get(id)?.remove();
  mas.addEventListener("click", async () => {
    mas.disabled = true;
    try {
      await carrete.cargarMas();
    } catch (e) {
      mostrarError(e.message);
    }
    mas.disabled = false;
  });
  poner(carrete.ids);
  return [rejilla, mas];
}
