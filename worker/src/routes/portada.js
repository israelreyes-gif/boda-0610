// Lo único que se ve sin código: nombres y fecha, para la pantalla de entrada.
import { json } from "../http/response.js";
import { detallesActuales } from "./detalles.js";

export async function verPortada({ db }) {
  const { nombre1, nombre2, fecha } = await detallesActuales(db);
  return json({ nombre1, nombre2, fecha });
}
