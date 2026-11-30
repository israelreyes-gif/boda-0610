// Cuántos retos se llevan hechos desde este móvil.
import { elemento } from "../../ui/dom.js";

export function avance(retos) {
  const hechos = retos.filter((r) => r.mia).length;
  const relleno = elemento("div");
  relleno.style.width = `${Math.round((hechos / retos.length) * 100)}%`;
  const texto =
    hechos === retos.length ? "¡Los has completado todos!" : `Llevas ${hechos} de ${retos.length}`;
  return [elemento("p", { class: "suave centro" }, texto), elemento("div", { class: "barra" }, relleno)];
}
