// Carpetas de Drive: una para las fotos y, dentro, otra para las miniaturas.
import { leerPrivado, escribirPrivado } from "../../db/privado.js";
import { direcciones } from "./direcciones.js";
import { llamarDrive } from "./llamar.js";

const TIPO = "application/vnd.google-apps.folder";

async function asegurar(env, db, clave, nombre, dentroDe) {
  const base = `${direcciones(env).api}/files`;
  const actual = await leerPrivado(db, clave);
  if (actual) {
    const r = await llamarDrive(env, db, `${base}/${actual}?fields=id,trashed`, {}, [404]);
    if (r.ok && !(await r.json()).trashed) return actual;
  }
  const r = await llamarDrive(env, db, `${base}?fields=id`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: nombre, mimeType: TIPO, parents: dentroDe ? [dentroDe] : undefined }),
  });
  const { id } = await r.json();
  await escribirPrivado(db, clave, id);
  return id;
}

export async function prepararCarpetas(env, db) {
  const fotos = await asegurar(env, db, "drive_carpeta", "Fotos de la boda");
  await asegurar(env, db, "drive_miniaturas", "miniaturas", fotos);
}
