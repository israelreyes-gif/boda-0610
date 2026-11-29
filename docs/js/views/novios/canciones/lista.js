// Gestionar las canciones: abrirlas, copiarlas para el DJ y borrar.
import { elemento } from "../../../ui/dom.js";
import { verCanciones, abrirCanciones } from "../../../api/canciones.js";
import { casillaPublicar } from "../publicar.js";
import { botonCopiar } from "./copiar.js";
import { pedida } from "./pedida.js";

export async function gestionCanciones({ repintar }) {
  const { abiertas, canciones } = await verCanciones();
  const casilla = casillaPublicar(
    {
      titulo: "Abrir a los invitados",
      activo: abiertas,
      siActivo: "Ya pueden pedir canciones",
      siNo: "Todavía no pueden pedir canciones",
      cambiar: abrirCanciones,
    },
    repintar,
  );
  return [
    casilla,
    canciones.length > 0 && botonCopiar(canciones),
    canciones.length
      ? elemento("ul", { class: "lista" }, canciones.map((c) => pedida(c, repintar)))
      : elemento("p", { class: "suave centro" }, "Todavía no hay canciones pedidas."),
    elemento("a", { class: "boton secundario", href: "#/canciones" }, "Ver cómo queda"),
  ].filter(Boolean);
}
