// Un momento en la lista de los novios. Al tocarlo se abre su ficha.
import { elemento } from "../../../ui/dom.js";
import { dibujo } from "../../../ui/dibujos.js";

export function filaMomento({ id, hora, titulo, lugar, dibujo: clave }) {
  return elemento(
    "li",
    {},
    elemento(
      "a",
      { class: "tarjeta fila enlace", href: `#/novios/detalles/momento-${id}` },
      elemento("span", { class: "momento-dibujo" }, dibujo(clave)),
      elemento(
        "div",
        { class: "crece" },
        elemento("p", { class: "fuerte" }, titulo),
        elemento("p", { class: "suave" }, [hora, lugar].filter(Boolean).join(" · ")),
      ),
      elemento("span", { class: "entrar", "aria-hidden": "true" }, "›"),
    ),
  );
}
