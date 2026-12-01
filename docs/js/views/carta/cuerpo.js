// El texto de la carta: la hoja crece según se escribe y cuenta los caracteres.
import { elemento } from "../../ui/dom.js";

const LARGO = 600;

export function cuerpo(inicial) {
  const texto = elemento("textarea", {
    name: "texto", required: true, maxlength: LARGO, rows: 6,
    "aria-label": "Tu mensaje", placeholder: "Escribe aquí…",
  });
  texto.value = inicial;
  const hoja = elemento("div", { class: "renglones" }, texto);
  const cuenta = elemento("p", { class: "suave cuenta-letras" });
  const ajustar = () => {
    hoja.dataset.texto = texto.value;
    cuenta.textContent = `${texto.value.length} / ${LARGO}`;
  };
  texto.addEventListener("input", ajustar);
  ajustar();
  return [hoja, cuenta];
}
