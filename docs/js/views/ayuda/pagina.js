// Índice de la ayuda o un tema con sus pasos. "base" es la dirección de la ayuda (#/ayuda).
import { elemento } from "../../ui/dom.js";
import { cabecera } from "../../ui/cabecera.js";
import { dibujo } from "../../ui/dibujos.js";
import { conNegritas } from "./negritas.js";

const imagen = (nombre, alt) =>
  elemento("img", { class: "captura", src: `img/ayuda/${nombre}.webp`, alt });

const paso = ([texto, nombre, alt]) =>
  elemento("li", { class: "paso" }, elemento("div", {}, elemento("p", {}, conNegritas(texto)), nombre && imagen(nombre, alt)));

function indice(temas, base, volver) {
  return [
    cabecera(elemento("h1", {}, "Ayuda")),
    elemento("p", { class: "suave" }, "Elige lo que quieres hacer."),
    elemento(
      "ul",
      { class: "ayuda-indice" },
      temas.map((t) =>
        elemento(
          "li",
          {},
          elemento(
            "a",
            { class: "tarjeta ayuda-fila", href: `${base}/${t.id}` },
            elemento("span", { class: "momento-dibujo" }, dibujo(t.dibujo)),
            elemento("span", { class: "fuerte" }, t.titulo),
            elemento("span", { class: "ayuda-flecha", "aria-hidden": "true" }, "›"),
          ),
        ),
      ),
    ),
    elemento("a", { class: "boton secundario", href: volver.href }, volver.texto),
  ];
}

function tema(temas, actual, base) {
  const siguiente = temas[temas.indexOf(actual) + 1];
  return [
    cabecera(elemento("h1", {}, actual.titulo)),
    elemento("ol", { class: "pasos" }, actual.pasos.map(paso)),
    actual.nota && elemento("p", { class: "tarjeta suave" }, actual.nota),
    siguiente && elemento("a", { class: "boton", href: `${base}/${siguiente.id}` }, `Siguiente: ${siguiente.titulo}`),
    elemento("a", { class: "boton secundario", href: base }, "Volver a la ayuda"),
  ].filter(Boolean);
}

// temas: los que se pueden ver ahora; id: el tema pedido (si no existe, el índice).
export function paginaAyuda({ temas, id, base, volver }) {
  const actual = temas.find((t) => t.id === id);
  return actual ? tema(temas, actual, base) : indice(temas, base, volver);
}
