// Mensajes sorpresa para los novios.
import { pedir } from "./cliente.js";
import { idMovil } from "../lib/movil.js";

export const miCarta = () => pedir(`/cartas/de/${idMovil()}`);
export const enviarCarta = ({ texto, firma }) =>
  pedir("/cartas", { metodo: "POST", datos: { texto, firma, movil: idMovil() } });
export const verCartas = () => pedir("/cartas");
export const abrirCartas = (abiertas) => pedir("/cartas/abiertas", { metodo: "PUT", datos: { abiertas } });
export const cambiarFechaCartas = (fecha) => pedir("/cartas/fecha", { metodo: "PUT", datos: { fecha } });
export const borrarCarta = (id) => pedir(`/cartas/${id}`, { metodo: "DELETE" });
