// Cabeceras CORS (el proxy de Netlify pone las suyas encima).
const CABECERAS = {
  "Access-Control-Allow-Origin": "https://israelreyes-gif.github.io",
  "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Api-Key, X-Session",
};

export function preflight() {
  return new Response(null, { headers: CABECERAS });
}

export function conCors(respuesta) {
  Object.entries(CABECERAS).forEach(([k, v]) => respuesta.headers.set(k, v));
  return respuesta;
}
