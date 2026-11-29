// ¿El elemento, o alguno que lo contiene, puede desplazarse en esa dirección?
// dy > 0: el dedo baja (se va hacia arriba). dy < 0: el dedo sube.
export function puedeDesplazar(origen, dy) {
  for (let n = origen; n && n !== document.body; n = n.parentElement) {
    if (n.scrollHeight <= n.clientHeight) continue;
    if (!/(auto|scroll)/.test(getComputedStyle(n).overflowY)) continue;
    if (dy > 0 && n.scrollTop > 0) return true;
    if (dy < 0 && n.scrollTop + n.clientHeight < n.scrollHeight - 1) return true;
  }
  return false;
}
