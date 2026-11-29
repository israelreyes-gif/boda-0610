// Ejecuta algo una sola vez, cuando el elemento está cerca de verse.
const tareas = new WeakMap();

const vigilante = new IntersectionObserver(
  (cambios) => {
    for (const { target, isIntersecting } of cambios) {
      if (!isIntersecting) continue;
      vigilante.unobserve(target);
      tareas.get(target)?.();
    }
  },
  { rootMargin: "300px" },
);

export function alAsomar(nodo, tarea) {
  tareas.set(nodo, tarea);
  vigilante.observe(nodo);
}
