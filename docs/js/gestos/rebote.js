// Impide el rebote: solo deja arrastrar si hay algo que desplazar en esa dirección.
import { puedeDesplazar } from "./desplazable.js";

export function quitarRebote() {
  let x = 0;
  let y = 0;
  const anotar = (e) => ({ clientX: x, clientY: y } = e.touches[0]);

  document.addEventListener("touchstart", anotar, { passive: true });
  document.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length > 1) return;
      const dx = e.touches[0].clientX - x;
      const dy = e.touches[0].clientY - y;
      anotar(e);
      // En un campo de texto se permite mover el cursor en horizontal.
      const escribiendo = e.target === document.activeElement && e.target.matches("input, textarea");
      if (escribiendo && Math.abs(dx) > Math.abs(dy)) return;
      if (e.cancelable && !puedeDesplazar(e.target, dy)) e.preventDefault();
    },
    { passive: false },
  );
}
