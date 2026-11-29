// Cuenta atrás: se actualiza cada segundo mientras está en pantalla.
import { elemento } from "../../ui/dom.js";
import { diasHasta } from "../../lib/fechas.js";
import { restante } from "../../lib/restante.js";
import { contador } from "./contador.js";

function contenido(fecha, hora) {
  const falta = restante(fecha, hora);
  if (falta.total > 0) return contador(falta);
  if (diasHasta(fecha) < 0) return ["Gracias por acompañarnos"];
  return [elemento("div", { class: "dias" }, elemento("strong", {}, "¡Hoy!"), "Ha llegado el gran día")];
}

export function cuentaAtras(fecha, hora) {
  const caja = elemento("div", { class: "cuenta" }, ...contenido(fecha, hora));
  const reloj = setInterval(() => {
    // Al cambiar de pantalla la caja desaparece y el reloj se para.
    if (!caja.isConnected) return clearInterval(reloj);
    caja.replaceChildren(...contenido(fecha, hora));
  }, 1000);
  return caja;
}
