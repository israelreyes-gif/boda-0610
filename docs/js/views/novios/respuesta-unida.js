// Una respuesta unida a la ficha, con la opción de separarla.
import { elemento } from "../../ui/dom.js";
import { preguntar } from "../../ui/mensajes/advertencia.js";
import { separarRespuesta } from "../../api/invitados.js";
import { accion } from "./accion.js";

export function respuestaUnida({ id, nombre }, repintar) {
  const separar = async () => {
    const si = await preguntar(
      "¿Separar la respuesta?",
      `La de «${nombre}» volverá a «Por unir» y la ficha dejará de tenerla en cuenta.`,
      "Separar",
    );
    if (si) accion(() => separarRespuesta(id), repintar, "Respuesta separada");
  };
  return elemento(
    "div",
    { class: "tarjeta fila" },
    elemento("div", { class: "crece" }, elemento("p", { class: "suave" }, "Unida la respuesta de"), elemento("p", { class: "fuerte" }, nombre)),
    elemento("button", { class: "secundario", type: "button", onClick: separar }, "Separar"),
  );
}
