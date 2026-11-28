// Confirmación de asistencia.
import { pedir } from "./cliente.js";

export const enviarConfirmacion = (datos) => pedir("/confirmacion", { metodo: "POST", datos });
