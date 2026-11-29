// Ajustes del álbum (zona de novios).
import { pedir } from "./cliente.js";

export const verAjustesAlbum = () => pedir("/fotos/ajustes");
export const guardarVisibilidad = (visibilidad) =>
  pedir("/fotos/ajustes", { metodo: "PUT", datos: { visibilidad } });
export const conectarDrive = () => pedir("/drive/conectar", { metodo: "POST" });
