// Recibe una foto con su miniatura y la guarda.
import { json } from "../../http/response.js";
import { HttpError } from "../../http/errors.js";
import { estaConectado, guardarFoto, tirarArchivo } from "../../storage/index.js";
import { comprobarFoto } from "../../fotos/validar.js";
import { leerReto } from "../../fotos/reto.js";
import { MAXIMO_FOTO, MAXIMO_MINIATURA, TOPE_TOTAL } from "../../fotos/limites.js";
import * as tabla from "../../db/fotos.js";

async function leerEnvio(request) {
  const peso = Number(request.headers.get("Content-Length"));
  if (peso > MAXIMO_FOTO + MAXIMO_MINIATURA + 10000) throw new HttpError("La foto pesa demasiado", 413);
  try {
    return await request.formData();
  } catch {
    throw new HttpError("Datos no válidos");
  }
}

export async function subirFoto({ request, env, db, rol }) {
  if (!(await estaConectado(db))) throw new HttpError("Todavía no se pueden subir fotos", 503);
  const envio = await leerEnvio(request);
  const foto = envio.get("foto");
  const mini = envio.get("mini");
  await comprobarFoto(foto, MAXIMO_FOTO);
  await comprobarFoto(mini, MAXIMO_MINIATURA);
  const reto = await leerReto(envio, db, rol); // antes de guardar nada en Drive

  const bytes = foto.size + mini.size;
  if ((await tabla.totales(db)).bytes + bytes > TOPE_TOTAL) throw new HttpError("El álbum está lleno", 507);

  const referencias = await guardarFoto(env, db, { foto, mini });
  let id;
  try {
    id = await tabla.insertar(db, { ...referencias, ...reto, bytes });
  } catch (e) {
    await tirarArchivo(env, db, referencias.ref);
    await tirarArchivo(env, db, referencias.miniRef);
    throw e;
  }
  return json({ ok: true, id }, 201);
}
