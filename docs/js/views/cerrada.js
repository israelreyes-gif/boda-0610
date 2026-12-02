// Pantalla para los invitados cuando la app ya se ha cerrado.
import { elemento } from "../ui/dom.js";

export function vistaCerrada() {
  return [
    elemento(
      "div",
      { class: "despedida" },
      elemento("img", { class: "escena", src: "img/novios-quietos.svg", alt: "" }),
      elemento("h1", { class: "centro" }, "Gracias por ser parte de este día"),
      elemento(
        "p",
        { class: "suave centro" },
        "Gracias por vuestras fotos, canciones y palabras. Todo lo que habéis dejado aquí lo guardan ahora los novios.",
      ),
    ),
    elemento("a", { class: "pie-enlace", href: "#/privacidad" }, "Privacidad"),
  ];
}
