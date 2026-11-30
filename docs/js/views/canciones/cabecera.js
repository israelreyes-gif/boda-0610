// El tocadiscos y el título.
import { elemento } from "../../ui/dom.js";
import { disco } from "../../ui/disco.js";

export function cabecera() {
  const nota = (clase, signo) => elemento("span", { class: clase, "aria-hidden": "true" }, signo);
  return [
    elemento("div", { class: "tocadiscos" }, disco(0, { clase: "disco grande" }), nota("nota-1", "♪"), nota("nota-2", "♫")),
    elemento("h1", { class: "centro" }, "Que no pare la música"),
  ];
}
