// Unir una respuesta con una ficha de la lista.
import * as invitados from "../db/invitados.js";
import * as respuestas from "../db/respuestas.js";

export async function unir(db, respuesta, invitadoId) {
  await respuestas.vincular(db, respuesta.id, invitadoId);
  await invitados.sumar(db, invitadoId, respuesta);
}

// Se unen solas si el nombre coincide (sin mirar mayúsculas ni tildes) y la ficha aún no tiene respuesta.
export async function unirSiCoincide(db, clave) {
  const respuesta = await respuestas.porClave(db, clave);
  if (!respuesta || respuesta.invitadoId || respuesta.separada) return;
  const invitado = await invitados.porClave(db, clave);
  // Si la ficha ya tiene otra respuesta unida, esta se queda por unir hasta que los novios decidan.
  if (invitado && !(await respuestas.ultimaDe(db, invitado.id))) await unir(db, respuesta, invitado.id);
}
