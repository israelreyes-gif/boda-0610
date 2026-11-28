// Respuestas JSON.
export function json(datos, status = 200) {
  return new Response(JSON.stringify(datos), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export function error(mensaje, status = 400) {
  return json({ error: mensaje }, status);
}
