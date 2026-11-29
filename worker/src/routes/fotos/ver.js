// Entrega la imagen de una foto o de su miniatura.
import { HttpError } from "../../http/errors.js";
import { leerArchivo } from "../../storage/index.js";
import { exigirVer } from "../../fotos/permiso.js";
import * as tabla from "../../db/fotos.js";

const entregar = (campo) => async ({ env, db, rol, id }) => {
  await exigirVer(db, rol);
  const foto = await tabla.una(db, id);
  if (!foto) throw new HttpError("No existe", 404);
  return new Response(await leerArchivo(env, db, foto[campo]), {
    // Una foto no cambia nunca: el móvil puede guardarla.
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, max-age=31536000, immutable" },
  });
};

export const verFoto = entregar("ref");
export const verMiniatura = entregar("miniRef");
