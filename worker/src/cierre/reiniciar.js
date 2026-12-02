// Si la boda se pone en un día que aún no ha pasado, se empieza de cero:
// no hay copia hecha, datos borrados ni código cambiado.
import { borrarPrivado } from "../db/privado.js";
import { hoy } from "../cartas/fecha.js";

export async function reiniciarSiNoHaPasado(db, fecha) {
  if (fecha < hoy()) return;
  await borrarPrivado(db, "copia_hecha");
  await borrarPrivado(db, "datos_borrados");
  await borrarPrivado(db, "codigo_cambiado");
}
