// Los mensajes: abrirlos, elegir la fecha de lectura y leerlos cuando toque.
import { elemento } from "../../../ui/dom.js";
import { verCartas, abrirCartas } from "../../../api/cartas.js";
import { verDetalles } from "../../../api/detalles.js";
import { casillaPublicar } from "../publicar.js";
import { fechaLectura } from "./fecha.js";
import { cerradas } from "./cerradas.js";
import { leidas } from "./leidas.js";

export async function gestionCartas({ repintar }) {
  const [estado, detalles] = await Promise.all([verCartas(), verDetalles()]);
  const casilla = casillaPublicar(
    {
      titulo: "Abrir a los invitados",
      activo: estado.abiertas,
      siActivo: "Ya pueden escribir desde el inicio",
      siNo: "Todavía no pueden escribir",
      cambiar: abrirCartas,
    },
    repintar,
  );
  return [
    casilla,
    fechaLectura(estado, repintar),
    ...(estado.legible ? leidas(estado.cartas, repintar) : [cerradas(estado, detalles)]),
    elemento("a", { class: "boton secundario", href: "#/carta" }, "Ver cómo queda"),
  ];
}
