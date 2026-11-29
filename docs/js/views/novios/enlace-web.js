// Abre fuera de la app la web guardada en una tarea.
import { elemento } from "../../ui/dom.js";

export function enlaceWeb(direccion, clase, texto = "Abrir enlace ↗") {
  if (!/^https?:\/\//i.test(direccion)) return null;
  return elemento("a", { class: clase, href: direccion, target: "_blank", rel: "noopener noreferrer" }, texto);
}
