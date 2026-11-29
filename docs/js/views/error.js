// Pantalla de error, con salida si la clave ya no vale.
import { elemento } from "../ui/dom.js";
import { leer, borrar } from "../store.js";

export function vistaError(e, repintar) {
  const caducada = e.status === 401;
  const conPin = Boolean(leer("pin"));
  const reintentar = () => {
    if (caducada && conPin) {
      borrar("pin");
      if (location.hash !== "#/novios") {
        location.hash = "#/novios"; // al cambiar de dirección se vuelve a pintar
        return;
      }
    } else if (caducada) {
      borrar("codigo");
    }
    repintar();
  };
  const rotulo = !caducada ? "Reintentar" : conPin ? "Escribir el PIN" : "Escribir el código";
  return [
    elemento("h1", {}, "Vaya…"),
    elemento("p", {}, e.message),
    elemento("button", { type: "button", onClick: reintentar }, rotulo),
  ];
}
