// Comprobar código de invitado o PIN de novios.
import { pedir } from "./cliente.js";

export const probarCodigo = (codigo) => pedir("/sesion", { credenciales: { codigo } });
export const probarPin = (pin) => pedir("/sesion", { credenciales: { pin } });
