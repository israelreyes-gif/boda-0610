// Llamadas a la API.
import { API_URL } from "../config.js";
import { leer } from "../store.js";

export class ErrorApi extends Error {
  constructor(mensaje, status) {
    super(mensaje);
    this.status = status;
  }
}

const sinRespuesta = (status) => new ErrorApi("El servidor no responde", status);

// Hace la petición y devuelve la respuesta tal cual (sirve también para imágenes).
// credenciales: permite probar una clave antes de guardarla.
export async function llamar(ruta, { metodo = "GET", datos, formulario, credenciales } = {}) {
  const { codigo, pin } = credenciales || { codigo: leer("codigo"), pin: leer("pin") };
  const headers = {};
  const testigo = leer("dispositivo");
  if (pin) {
    headers["X-Api-Key"] = encodeURIComponent(pin);
    if (testigo) headers["X-Session"] = testigo; // el proxy ya deja pasar esta cabecera
  }
  else if (codigo) headers.Authorization = `Bearer ${encodeURIComponent(codigo)}`;
  if (datos) headers["Content-Type"] = "application/json";

  let respuesta;
  try {
    const body = formulario || (datos && JSON.stringify(datos));
    respuesta = await fetch(API_URL + ruta, { method: metodo, headers, body });
  } catch {
    throw new ErrorApi("No hay conexión. Inténtalo de nuevo.", 0);
  }
  if (respuesta.ok) return respuesta;
  const cuerpo = await respuesta.json().catch(() => null);
  if (!cuerpo?.error) throw sinRespuesta(respuesta.status);
  throw new ErrorApi(cuerpo.error, respuesta.status);
}

// Igual, para las respuestas con datos.
export async function pedir(ruta, opciones) {
  const respuesta = await llamar(ruta, opciones);
  const cuerpo = await respuesta.json().catch(() => null);
  if (cuerpo === null) throw sinRespuesta(respuesta.status);
  return cuerpo;
}
