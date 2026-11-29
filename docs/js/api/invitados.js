// Lista de invitados y respuestas.
import { pedir } from "./cliente.js";

export const listarInvitados = () => pedir("/invitados");
export const crearInvitado = (nombre) => pedir("/invitados", { metodo: "POST", datos: { nombre } });
export const guardarInvitado = (id, datos) => pedir(`/invitados/${id}`, { metodo: "PATCH", datos });
export const borrarInvitado = (id) => pedir(`/invitados/${id}`, { metodo: "DELETE" });

// destino: { invitadoId } o { nuevo: true }
export const unirRespuesta = (id, destino) => pedir(`/respuestas/${id}/unir`, { metodo: "POST", datos: destino });
export const separarRespuesta = (id) => pedir(`/respuestas/${id}/separar`, { metodo: "POST" });
export const descartarRespuesta = (id) => pedir(`/respuestas/${id}`, { metodo: "DELETE" });
