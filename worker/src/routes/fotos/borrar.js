// Quita una foto (en Drive va a la papelera).
import { json } from "../../http/response.js";
import { tirarArchivo } from "../../storage/index.js";
import * as tabla from "../../db/fotos.js";

export async function borrarFoto({ env, db, id }) {
  const foto = await tabla.una(db, id);
  if (foto) {
    await tirarArchivo(env, db, foto.ref);
    await tirarArchivo(env, db, foto.miniRef);
    await tabla.eliminar(db, id);
  }
  return json({ ok: true });
}
