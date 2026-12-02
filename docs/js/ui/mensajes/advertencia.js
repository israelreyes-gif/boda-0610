// Pregunta antes de hacer algo. Devuelve true si se acepta.
import { ventana } from "./ventana.js";

export const preguntar = (titulo, texto, accion) =>
  ventana({ tipo: "advertencia", titulo, texto, principal: accion, cancelar: "Cancelar" });

// Aviso de que falta algo. Con "cancelar", ofrece también dejarlo para luego.
export const advertir = (titulo, texto, principal = "Entendido", cancelar) =>
  ventana({ tipo: "advertencia", titulo, texto, principal, cancelar });
