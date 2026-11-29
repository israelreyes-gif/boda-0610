// Nombres y fecha para la entrada (no necesita código).
import { pedir } from "./cliente.js";

export const verPortada = () => pedir("/portada", { credenciales: {} });
