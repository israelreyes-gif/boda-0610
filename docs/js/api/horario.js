// Horario del día de la boda.
import { pedir } from "./cliente.js";

export const verHorario = () => pedir("/horario");
export const crearMomento = (datos) => pedir("/horario", { metodo: "POST", datos });
export const guardarMomento = (id, datos) => pedir(`/horario/${id}`, { metodo: "PUT", datos });
export const borrarMomento = (id) => pedir(`/horario/${id}`, { metodo: "DELETE" });
export const publicarHorario = (visible) => pedir("/horario/visible", { metodo: "PUT", datos: { visible } });
export const cargarEjemplo = () => pedir("/horario/ejemplo", { metodo: "POST" });
