// Canciones y corazones.
import { pedir } from "./cliente.js";
import { idMovil } from "../lib/movil.js";

export const verCanciones = () => pedir(`/canciones/de/${idMovil()}`);
export const pedirCancion = (datos) => pedir("/canciones", { metodo: "POST", datos: { ...datos, movil: idMovil() } });
export const borrarCancion = (id) => pedir(`/canciones/${id}`, { metodo: "DELETE" });
export const abrirCanciones = (abiertas) => pedir("/canciones/abiertas", { metodo: "PUT", datos: { abiertas } });
export const darCorazon = (id, si) =>
  pedir(`/canciones/${id}/votos/${idMovil()}`, { metodo: si ? "PUT" : "DELETE" });
