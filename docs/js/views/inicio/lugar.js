// Tarjeta de ceremonia y fiesta.
import { elemento } from "../../ui/dom.js";

export function lugar({ lugar: sitio, hora, mapa }) {
  const datos = [sitio, hora].filter(Boolean).join(" · ") || "Pronto os contamos dónde y cuándo";
  return elemento(
    "div",
    { class: "tarjeta lugar" },
    elemento("p", { class: "fuerte" }, "Ceremonia y fiesta"),
    elemento("p", { class: "suave" }, datos),
    mapa.startsWith("https://") && elemento("a", { class: "suave", href: mapa, target: "_blank", rel: "noopener" }, "Cómo llegar"),
  );
}
