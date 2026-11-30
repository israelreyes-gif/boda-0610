// Las fotos cargadas, en orden. Lo comparten la cuadrícula y la foto en grande.
import { listarFotos } from "../../api/fotos.js";

export function crearCarrete({ fotos, hayMas }) {
  const ids = fotos.map((f) => f.id);
  const retos = new Map(fotos.map((f) => [f.id, f.reto])); // el reto de cada foto, si es de uno
  let ultima = ids.at(-1);
  let quedan = hayMas;
  let pendiente = null;

  const carrete = {
    ids,
    reto: (id) => retos.get(id) || "",
    alAnadir: () => {},
    alQuitar: () => {},
    get hayMas() {
      return quedan;
    },
    // Pide la página siguiente (si ya se está pidiendo, espera a esa).
    cargarMas() {
      pendiente ||= listarFotos(ultima)
        .then((pagina) => {
          pagina.fotos.forEach((f) => retos.set(f.id, f.reto));
          const nuevas = pagina.fotos.map((f) => f.id);
          ids.push(...nuevas);
          ultima = nuevas.at(-1) || ultima;
          quedan = pagina.hayMas;
          carrete.alAnadir(nuevas);
        })
        .finally(() => (pendiente = null));
      return pendiente;
    },
    quitar(id) {
      const sitio = ids.indexOf(id);
      if (sitio < 0) return;
      ids.splice(sitio, 1);
      carrete.alQuitar(id);
    },
  };
  return carrete;
}
