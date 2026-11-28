// Lista de invitados.
import { pedir } from "./cliente.js";

export const listarInvitados = () => pedir("/invitados");
export const crearInvitado = (nombre) => pedir("/invitados", { metodo: "POST", datos: { nombre } });
export const cambiarEstado = (id, estado) => pedir(`/invitados/${id}`, { metodo: "PATCH", datos: { estado } });
export const borrarInvitado = (id) => pedir(`/invitados/${id}`, { metodo: "DELETE" });
