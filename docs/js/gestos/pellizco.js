// Impide el zoom con dos dedos (Safari ignora la etiqueta viewport).
export function quitarPellizco() {
  const anular = (e) => e.preventDefault();
  for (const tipo of ["gesturestart", "gesturechange", "gestureend"]) {
    document.addEventListener(tipo, anular, { passive: false });
  }
  document.addEventListener("touchmove", (e) => e.touches.length > 1 && e.preventDefault(), { passive: false });
}
