// Cuántos están sentados y cuántas plazas quedan.
import { elemento } from "../../../ui/dom.js";

export function resumenMesas(mesas, invitados) {
  const sentados = invitados.filter((i) => i.mesa).length;
  const plazas = mesas.reduce((suma, m) => suma + m.plazas, 0);
  const relleno = elemento("div");
  relleno.style.width = `${invitados.length ? (sentados / invitados.length) * 100 : 0}%`;
  return elemento(
    "div",
    { class: "tarjeta marcador" },
    elemento("div", { class: "cifra" }, elemento("span", { class: "fuerte" }, "Sentados"), elemento("strong", {}, `${sentados} de ${invitados.length}`)),
    elemento("div", { class: "barra" }, relleno),
    elemento("p", { class: "suave" }, `Sin mesa: ${invitados.length - sentados} · Plazas libres: ${plazas - sentados}`),
  );
}
