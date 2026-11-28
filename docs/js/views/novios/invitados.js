// Apartado de invitados: resumen, alta y lista.
import { elemento } from "../../ui/dom.js";
import { campo } from "../../ui/campo.js";
import { formulario } from "../../ui/formulario.js";
import { listarInvitados, crearInvitado } from "../../api/invitados.js";
import { resumen } from "./resumen.js";
import { filaInvitado } from "./fila-invitado.js";

export async function apartadoInvitados({ repintar }) {
  const lista = await listarInvitados();
  const alta = async ({ nombre }) => {
    await crearInvitado(nombre);
    repintar();
  };
  return [
    resumen(lista),
    formulario("Añadir invitado", alta, campo("Nombre y apellidos", { name: "nombre", required: true, minlength: 2, maxlength: 80 })),
    lista.length
      ? elemento("ul", { class: "lista" }, lista.map((i) => filaInvitado(i, repintar)))
      : elemento("p", { class: "suave centro" }, "Todavía no hay nadie en la lista."),
  ];
}
