// Canciones: la lista de los invitados o el formulario para pedir una.
import { listaCanciones } from "./canciones/lista.js";
import { pedirUna } from "./canciones/pedir.js";

export const vistaCanciones = ({ apartado, repintar }) =>
  apartado === "pedir" ? pedirUna() : listaCanciones(repintar);
