// Detecta un dedo que se desliza en horizontal: 1 hacia la izquierda, -1 hacia la derecha.
const MINIMO = 50;

export function alDeslizar(zona, funcion) {
  let inicio = null;
  zona.addEventListener(
    "touchstart",
    (e) => (inicio = e.touches.length === 1 ? e.touches[0] : null),
    { passive: true },
  );
  zona.addEventListener("touchcancel", () => (inicio = null));
  zona.addEventListener("touchend", (e) => {
    if (!inicio) return;
    const dx = e.changedTouches[0].clientX - inicio.clientX;
    const dy = e.changedTouches[0].clientY - inicio.clientY;
    inicio = null;
    if (Math.abs(dx) >= MINIMO && Math.abs(dx) > Math.abs(dy) * 1.5) funcion(dx < 0 ? 1 : -1);
  });
}
