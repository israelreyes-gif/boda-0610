// Mensajes de cómo va la subida.
import { elemento } from "../../ui/dom.js";
import { reintentar } from "../../fotos/cola.js";

const fotos = (n) => (n === 1 ? "1 foto" : `${n} fotos`);
const sinVideos = (n) =>
  n > 0 && elemento("p", {}, `Los vídeos no se pueden subir (${n === 1 ? "1 apartado" : `${n} apartados`}).`);

export function estadoSubida({ activa, total, subidas, fallidas, motivo, videos }) {
  if (!total && !videos) return [];
  if (activa) {
    const actual = Math.min(subidas + fallidas.length + 1, total);
    const relleno = elemento("div");
    relleno.style.width = `${Math.round(((actual - 1) / total) * 100)}%`;
    return [
      elemento(
        "div",
        { class: "tarjeta" },
        elemento("p", { class: "fuerte" }, `Subiendo ${actual} de ${total}…`),
        elemento("div", { class: "barra" }, relleno),
        elemento("p", { class: "suave" }, "No cierres la app hasta que terminen."),
      ),
    ];
  }
  return [
    elemento(
      "div",
      { class: "tarjeta" },
      subidas > 0 && elemento("p", { class: "fuerte" }, `¡Gracias! ${fotos(subidas)} en el álbum.`),
      fallidas.length > 0 && elemento("p", {}, `${fotos(fallidas.length)} sin subir. ${motivo}.`.replace("..", ".")),
      fallidas.length > 0 && elemento("button", { class: "secundario", type: "button", onClick: reintentar }, "Reintentar"),
      sinVideos(videos),
    ),
  ];
}
