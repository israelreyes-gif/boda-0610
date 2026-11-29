// Quita una respuesta de una ficha: la ficha queda como diga la que le reste.
import * as invitados from "../db/invitados.js";
import * as respuestas from "../db/respuestas.js";

const SIN_RESPUESTA = { estado: "pendiente", menu: "", mensaje: "" };

export async function separar(db, respuesta) {
  await respuestas.desvincular(db, respuesta.id);
  const otra = await respuestas.ultimaDe(db, respuesta.invitadoId);
  await invitados.reponer(db, respuesta.invitadoId, otra || SIN_RESPUESTA);
}
