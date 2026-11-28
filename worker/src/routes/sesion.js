// Sirve para comprobar el código o el PIN.
import { json } from "../http/response.js";

export function verSesion({ rol }) {
  return json({ rol });
}
