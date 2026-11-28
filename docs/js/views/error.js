// Pantalla de error, con salida si la clave ya no vale.
import { elemento } from "../ui/dom.js";
import { borrar } from "../store.js";

export function vistaError(e, repintar) {
  const reintentar = () => {
    if (e.status === 401) {
      borrar("pin");
      borrar("codigo");
    }
    repintar();
  };
  return [
    elemento("h1", {}, "Vaya…"),
    elemento("p", {}, e.message),
    elemento("button", { type: "button", onClick: reintentar }, e.status === 401 ? "Escribir el código" : "Reintentar"),
  ];
}
