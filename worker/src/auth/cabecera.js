// Lee una clave enviada en una cabecera.
export function leerCabecera(request, nombre) {
  const valor = request.headers.get(nombre) || "";
  try {
    return decodeURIComponent(valor.replace(/^Bearer\s+/i, "")).trim();
  } catch {
    return "";
  }
}
