// Cuántas tareas están hechas, pendientes, atrasadas o a punto de vencer.
import { elemento } from "../../../ui/dom.js";
import { vencimiento } from "../../../lib/vencimiento.js";

export function marcador(tareas) {
  const hechas = tareas.filter((t) => t.hecha).length;
  const cuenta = (estado) => tareas.filter((t) => vencimiento(t).estado === estado).length;
  const atrasadas = cuenta("atrasada");
  const proximas = cuenta("pronto");
  const relleno = elemento("div");
  relleno.style.width = `${(hechas / tareas.length) * 100}%`;
  return elemento(
    "div",
    { class: "tarjeta marcador" },
    elemento("div", { class: "cifra" }, elemento("span", { class: "fuerte" }, "Hechas"), elemento("strong", {}, `${hechas} de ${tareas.length}`)),
    elemento("div", { class: "barra" }, relleno),
    elemento(
      "p",
      { class: "suave" },
      `Pendientes: ${tareas.length - hechas} · `,
      elemento("span", { class: atrasadas ? "rojo" : false }, `Atrasadas: ${atrasadas}`),
      " · ",
      elemento("span", { class: proximas ? "tierra" : false }, `Próximas: ${proximas}`),
    ),
  );
}
