// Dibujo del contador: días en grande y debajo horas, minutos y segundos.
import { elemento } from "../../ui/dom.js";

const palabra = (n, singular) => (n === 1 ? singular : `${singular}s`);
const dosCifras = (n) => String(n).padStart(2, "0");

function cifra(numero, texto, clase) {
  return elemento("div", { class: clase }, elemento("strong", {}, numero), elemento("span", { class: "suave" }, texto));
}

export function contador({ dias, horas, minutos, segundos }) {
  return [
    cifra(String(dias), palabra(dias, "día"), "dias"),
    elemento(
      "div",
      { class: "reloj" },
      cifra(dosCifras(horas), palabra(horas, "hora"), "horas"),
      cifra(dosCifras(minutos), palabra(minutos, "minuto"), "minutos"),
      cifra(dosCifras(segundos), palabra(segundos, "segundo"), "segundos"),
    ),
  ];
}
