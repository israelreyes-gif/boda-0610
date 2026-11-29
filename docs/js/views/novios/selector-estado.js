// Tres botones: viene, no viene o pendiente.
import { elemento } from "../../ui/dom.js";
import { ESTADOS } from "../../lib/estados.js";

export function selectorEstado(inicial) {
  let actual = inicial;
  const botones = Object.entries(ESTADOS).map(([valor, texto]) =>
    elemento("button", { type: "button", "data-valor": valor, onClick: () => marcar(valor) }, texto),
  );
  function marcar(valor) {
    actual = valor;
    botones.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.valor === valor)));
  }
  marcar(inicial);
  const nodo = elemento(
    "fieldset",
    { class: "estado" },
    elemento("legend", {}, "¿Viene?"),
    elemento("div", { class: "opciones tres" }, botones),
  );
  return { nodo, valor: () => actual };
}
