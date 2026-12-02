// Borra lo que tiene que ver con los invitados. Se queda lo de los novios
// (detalles, tareas, presupuesto, horario, retos, mesas) y las fotos del álbum.
import { escribirPrivado, borrarPrivado } from "../db/privado.js";
import { hoy } from "../cartas/fecha.js";

export async function borrarDatosInvitados(db) {
  await db.batch([
    db.prepare("DELETE FROM invitados"),
    db.prepare("DELETE FROM respuestas"),
    db.prepare("DELETE FROM cartas"),
    db.prepare("DELETE FROM votos"),
    db.prepare("DELETE FROM canciones"),
    // Las fotos se quedan, pero ya no se sabe de qué móvil eran.
    db.prepare("UPDATE fotos SET movil = ''"),
  ]);
  await escribirPrivado(db, "datos_borrados", hoy());
  await borrarPrivado(db, "codigo_cambiado"); // ahora toca cambiarlo, aunque ya se hubiera hecho antes
}
