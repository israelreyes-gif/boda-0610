// Apartado de invitados: resumen, respuestas por unir y mi lista.
import { elemento } from "../../ui/dom.js";
import { campo } from "../../ui/campo.js";
import { formulario } from "../../ui/formulario.js";
import { listarInvitados, crearInvitado } from "../../api/invitados.js";
import { resumen } from "./resumen.js";
import { filaInvitado } from "./fila-invitado.js";
import { filaRespuesta } from "./fila-respuesta.js";

export async function apartadoInvitados({ repintar }) {
  const { invitados, porUnir } = await listarInvitados();
  const alta = async ({ nombre }) => {
    await crearInvitado(nombre);
    repintar();
  };
  return [
    resumen(invitados, porUnir.length),
    porUnir.length > 0 && elemento("h2", {}, `Por unir (${porUnir.length})`),
    porUnir.length > 0 && elemento("ul", { class: "lista" }, porUnir.map((r) => filaRespuesta(r, invitados, repintar))),
    elemento("h2", {}, "Mi lista"),
    formulario("Añadir invitado", alta, campo("Nombre y apellidos", { name: "nombre", required: true, minlength: 2, maxlength: 80 })),
    invitados.length
      ? elemento("ul", { class: "lista" }, invitados.map(filaInvitado))
      : elemento("p", { class: "suave centro" }, "Todavía no hay nadie en la lista."),
  ].filter(Boolean);
}
