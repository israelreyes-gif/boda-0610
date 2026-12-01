// Seguridad de la zona de novios.
import { pedir } from "./cliente.js";

export const verSeguridad = () => pedir("/seguridad");
export const pedirTestigo = () => pedir("/dispositivo", { metodo: "POST" });
