// Buscador de la lista, con los nombres parecidos arriba.
import { elemento } from "../../ui/dom.js";
import { sencillo, seParecen } from "../../lib/parecido.js";

export function buscador(nombre, invitados, alElegir) {
  const ordenados = invitados
    .map((i) => ({ ...i, parecido: seParecen(nombre, i.nombre) }))
    .sort((a, b) => b.parecido - a.parecido);
  const opciones = ordenados.map((i) =>
    elemento(
      "button",
      { type: "button", class: i.parecido ? "opcion parecida" : "opcion", onClick: () => alElegir(i.id) },
      elemento("span", {}, i.nombre),
      i.parecido && elemento("small", {}, "Se parece"),
    ),
  );
  const filtrar = (e) => {
    const buscado = sencillo(e.target.value);
    ordenados.forEach((i, n) => (opciones[n].hidden = !sencillo(i.nombre).includes(buscado)));
  };
  return [
    elemento("input", { type: "search", placeholder: "Buscar en mi lista", "aria-label": "Buscar en mi lista", onInput: filtrar }),
    elemento("div", { class: "opciones-lista" }, opciones),
  ];
}
