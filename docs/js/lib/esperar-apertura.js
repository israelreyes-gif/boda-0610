// Espera a que termine la animación de apertura (hasta unos 20 s).
export async function esperarApertura() {
  for (let i = 0; i < 70 && document.getElementById("carga"); i++) {
    await new Promise((listo) => setTimeout(listo, 300));
  }
}
