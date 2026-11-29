// Código de invitados y PIN.
import { pedir } from "./cliente.js";

export const verClaves = () => pedir("/claves");
export const cambiarCodigo = (codigo) => pedir("/claves/codigo", { metodo: "PUT", datos: { codigo } });
export const cambiarPin = (pin) => pedir("/claves/pin", { metodo: "PUT", datos: { pin } });
