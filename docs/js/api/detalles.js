// Detalles de la boda.
import { pedir } from "./cliente.js";

export const verDetalles = () => pedir("/detalles");
export const guardarDetalles = (datos) => pedir("/detalles", { metodo: "PUT", datos });
