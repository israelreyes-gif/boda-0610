// Comparación de claves sin filtrar información por el tiempo de respuesta.
async function huella(texto) {
  const datos = new TextEncoder().encode(texto);
  return new Uint8Array(await crypto.subtle.digest("SHA-256", datos));
}

export async function iguales(a, b) {
  const [ha, hb] = await Promise.all([huella(a), huella(b)]);
  return ha.reduce((diferencia, byte, i) => diferencia | (byte ^ hb[i]), 0) === 0;
}
