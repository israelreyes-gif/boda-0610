// Intentos fallidos con el PIN en el último día.
import { json } from "../http/response.js";
import { fallosDelDia } from "../auth/throttle.js";

export async function verSeguridad({ db }) {
  return json({ fallosPin: await fallosDelDia(db, "pin") });
}
