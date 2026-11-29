// Abre la foto elegida (el navegador la pone ya del derecho).
export async function leerImagen(archivo) {
  const direccion = URL.createObjectURL(archivo);
  const imagen = new Image();
  imagen.src = direccion;
  try {
    await imagen.decode();
    return imagen;
  } catch {
    throw new Error("Este móvil no puede leer esa foto");
  } finally {
    URL.revokeObjectURL(direccion);
  }
}
