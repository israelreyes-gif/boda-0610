// Retos de fotos.
import { pedir } from "./cliente.js";
import { idMovil } from "../lib/movil.js";

export const verRetos = () => pedir(`/retos/de/${idMovil()}`);
export const crearReto = (datos) => pedir("/retos", { metodo: "POST", datos });
export const cargarIdeas = () => pedir("/retos/ideas", { metodo: "POST" });
export const guardarReto = (id, datos) => pedir(`/retos/${id}`, { metodo: "PUT", datos });
export const borrarReto = (id) => pedir(`/retos/${id}`, { metodo: "DELETE" });
export const abrirRetos = (abiertos) => pedir("/retos/abiertos", { metodo: "PUT", datos: { abiertos } });
