// Mesas y quién se sienta en ellas.
import { pedir } from "./cliente.js";

export const listarMesas = () => pedir("/mesas");
export const crearMesa = (datos) => pedir("/mesas", { metodo: "POST", datos });
export const guardarMesa = (id, datos) => pedir(`/mesas/${id}`, { metodo: "PUT", datos });
export const borrarMesa = (id) => pedir(`/mesas/${id}`, { metodo: "DELETE" });
export const sentar = (mesa, invitado) => pedir(`/mesas/${mesa}/invitados/${invitado}`, { metodo: "PUT" });
export const levantar = (mesa, invitado) => pedir(`/mesas/${mesa}/invitados/${invitado}`, { metodo: "DELETE" });
