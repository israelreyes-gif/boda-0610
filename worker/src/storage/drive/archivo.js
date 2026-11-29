// Leer o tirar a la papelera un archivo de Drive.
import { HttpError } from "../../http/errors.js";
import { direcciones } from "./direcciones.js";
import { llamarDrive } from "./llamar.js";

export async function leerArchivo(env, db, ref) {
  const r = await llamarDrive(env, db, `${direcciones(env).api}/files/${ref}?alt=media`, {}, [404]);
  if (r.status === 404) throw new HttpError("La foto ya no está en Drive", 404);
  return r.body;
}

// A la papelera (Drive la conserva 30 días), no se borra del todo.
export async function tirarArchivo(env, db, ref) {
  await llamarDrive(
    env,
    db,
    `${direcciones(env).api}/files/${ref}`,
    { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ trashed: true }) },
    [404],
  );
}
