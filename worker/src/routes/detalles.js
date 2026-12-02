// Detalles de la boda: nombres, fecha, hora, lugar y mapa.
import { json } from "../http/response.js";
import { leerJson } from "../http/body.js";
import { HttpError } from "../http/errors.js";
import { limpiar, esFecha } from "../lib/texto.js";
import { leerAjustes, escribirAjustes } from "../db/ajustes.js";
import { hayHorario } from "../db/horario-visible.js";
import { estanAbiertas } from "../db/canciones-abiertas.js";
import { hayRetos } from "../db/retos-abiertos.js";
import { admitenCartas } from "../db/cartas-abiertas.js";
import { estadoCierre } from "../cierre/estado.js";
import { reiniciarSiNoHaPasado } from "../cierre/reiniciar.js";

const POR_DEFECTO = { nombre1: "", nombre2: "", fecha: "2028-10-06", hora: "", lugar: "", mapa: "" };

export async function detallesActuales(db) {
  return { ...POR_DEFECTO, ...(await leerAjustes(db)) };
}

export async function verDetalles({ db }) {
  // "horario", "canciones", "retos" y "cartas" dicen qué accesos enseñar en el inicio.
  return json({
    ...(await detallesActuales(db)),
    horario: await hayHorario(db),
    canciones: await estanAbiertas(db),
    retos: await hayRetos(db),
    cartas: await admitenCartas(db),
    cierre: (await estadoCierre(db)).fecha, // la página de privacidad lo cuenta
  });
}

export async function guardarDetalles({ request, db }) {
  const datos = await leerJson(request);
  const nuevos = Object.fromEntries(
    Object.keys(POR_DEFECTO).map((k) => [k, limpiar(datos[k], k === "mapa" ? 500 : 120)]),
  );
  if (!esFecha(nuevos.fecha)) throw new HttpError("La fecha no es válida");
  if (nuevos.mapa && !nuevos.mapa.startsWith("https://")) {
    throw new HttpError("El enlace del mapa debe empezar por https://");
  }
  await escribirAjustes(db, nuevos);
  await reiniciarSiNoHaPasado(db, nuevos.fecha);
  return json(nuevos);
}
