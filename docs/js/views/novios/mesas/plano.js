// El plano: cada mesa con sus sillas, y quién queda por sentar.
import { elemento } from "../../../ui/dom.js";
import { listarMesas } from "../../../api/mesas.js";
import { resumenMesas } from "./resumen.js";
import { botonMesa, botonNueva } from "./boton-mesa.js";
import { sinMesa } from "./sin-mesa.js";

export async function planoMesas() {
  const { mesas, invitados } = await listarMesas();
  const sueltos = invitados.filter((i) => !i.mesa);
  return [
    resumenMesas(mesas, invitados),
    elemento(
      "div",
      { class: "plano" },
      mesas.map((m) => botonMesa(m, invitados.filter((i) => i.mesa === m.id).length)),
      botonNueva(),
    ),
    !invitados.length &&
      elemento("p", { class: "suave centro" }, "Todavía no ha confirmado nadie. Podéis crear las mesas y sentarlos cuando confirmen."),
    ...sinMesa(sueltos),
  ].filter(Boolean);
}
