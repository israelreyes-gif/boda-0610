// Cierre de la app, copia y borrado de los datos.
import { pedir, llamar } from "./cliente.js";

export const verCierre = () => pedir("/cierre");
export const cambiarCierre = (fecha) => pedir("/cierre", { metodo: "PUT", datos: { fecha } });
export const borrarDatos = () => pedir("/datos", { metodo: "DELETE", datos: { confirmar: true } });

// La copia llega como texto, lista para guardar como fichero.
export async function copiaDeDatos() {
  return (await llamar("/datos")).text();
}
