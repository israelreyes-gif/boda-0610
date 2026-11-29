// Error: se queda hasta que se cierra.
import { ventana } from "./ventana.js";

export const mostrarError = (texto, titulo = "Algo ha fallado") =>
  ventana({ tipo: "error", titulo, texto, principal: "Cerrar" });
