// Preparar los retos: abrirlos, añadirlos y ver cuántas fotos llevan.
import { elemento } from "../../../ui/dom.js";
import { verRetos, abrirRetos } from "../../../api/retos.js";
import { casillaPublicar } from "../publicar.js";
import { filaReto } from "./fila.js";
import { botonIdeas } from "./ideas.js";
import { avisoAlbum } from "./aviso-album.js";

export async function listaRetos({ repintar }) {
  const { abiertos, album, retos } = await verRetos();
  const casilla = casillaPublicar(
    {
      titulo: "Abrir a los invitados",
      activo: abiertos,
      siActivo: "Ya pueden hacerlos desde el inicio",
      siNo: "Todavía no pueden verlos",
      cambiar: abrirRetos,
    },
    repintar,
  );
  return [
    !album && avisoAlbum(),
    casilla,
    elemento("a", { class: "boton", href: "#/novios/detalles/reto-nuevo" }, "+ Nuevo reto"),
    retos.length
      ? elemento("ul", { class: "lista" }, retos.map((r) => filaReto(r, repintar)))
      : elemento("p", { class: "suave centro" }, "Todavía no hay retos."),
    retos.length
      ? elemento("a", { class: "boton secundario", href: "#/retos" }, "Ver cómo queda")
      : botonIdeas(repintar),
  ].filter(Boolean);
}
