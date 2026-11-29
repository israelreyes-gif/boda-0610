// Pregunta antes de hacer algo. Devuelve true si se acepta.
import { ventana } from "./ventana.js";

export const preguntar = (titulo, texto, accion) =>
  ventana({ tipo: "advertencia", titulo, texto, principal: accion, cancelar: "Cancelar" });

// Aviso de que falta algo, con un solo botón.
export const advertir = (titulo, texto) =>
  ventana({ tipo: "advertencia", titulo, texto, principal: "Entendido" });
