// Llamadas a la API.
import { API_URL } from "../config.js";
import { leer } from "../store.js";

export class ErrorApi extends Error {
  constructor(mensaje, status) {
    super(mensaje);
    this.status = status;
  }
}

// credenciales: permite probar una clave antes de guardarla.
export async function pedir(ruta, { metodo = "GET", datos, credenciales } = {}) {
  const { codigo, pin } = credenciales || { codigo: leer("codigo"), pin: leer("pin") };
  const headers = {};
  if (pin) headers["X-Api-Key"] = encodeURIComponent(pin);
  else if (codigo) headers.Authorization = `Bearer ${encodeURIComponent(codigo)}`;
  if (datos) headers["Content-Type"] = "application/json";

  let respuesta;
  try {
    respuesta = await fetch(API_URL + ruta, { method: metodo, headers, body: datos && JSON.stringify(datos) });
  } catch {
    throw new ErrorApi("No hay conexión. Inténtalo de nuevo.", 0);
  }
  const cuerpo = await respuesta.json().catch(() => null);
  if (!respuesta.ok || cuerpo === null) {
    throw new ErrorApi(cuerpo?.error || "El servidor no responde", respuesta.status);
  }
  return cuerpo;
}
