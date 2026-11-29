// Ajustes del álbum (zona de novios).
import { json } from "../../http/response.js";
import { leerJson } from "../../http/body.js";
import { HttpError } from "../../http/errors.js";
import { estaConectado } from "../../storage/index.js";
import { visibilidad, cambiarVisibilidad, OPCIONES } from "../../fotos/permiso.js";
import { TOPE_TOTAL } from "../../fotos/limites.js";
import { totales } from "../../db/fotos.js";

export async function verAjustes({ db }) {
  return json({
    conectado: await estaConectado(db),
    visibilidad: await visibilidad(db),
    tope: TOPE_TOTAL,
    ...(await totales(db)),
  });
}

export async function guardarAjustes({ request, db }) {
  const { visibilidad: valor } = await leerJson(request);
  if (!OPCIONES.includes(valor)) throw new HttpError("Opción no válida");
  await cambiarVisibilidad(db, valor);
  return json({ ok: true });
}
