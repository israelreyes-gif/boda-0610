// Texto de la animación: "Nuestra boda" hasta que haya nombres.
import { verPortada } from "../api/portada.js";
import { fechaLarga } from "../lib/fechas.js";
import { leer, guardar } from "../store.js";
import { portada } from "../views/inicio/portada.js";

const PACIENCIA = 2000; // espera a la API la primera vez

// Los nombres de la última apertura, para enseñarlos al momento.
function recordados() {
  try {
    return JSON.parse(leer("portada"));
  } catch {
    return null;
  }
}

export async function pintarNombres(caja, letras) {
  const pintar = (d) => caja.replaceChildren(portada(d, d.fecha ? fechaLarga(d.fecha) : " "));
  const pedido = verPortada()
    .then((d) => {
      guardar("portada", JSON.stringify(d));
      return d;
    })
    .catch(() => null); // Sin conexión se usa lo recordado.
  const paciencia = new Promise((listo) => setTimeout(listo, PACIENCIA));
  const primero = recordados() || (await Promise.race([pedido, paciencia])) || {};

  // No se enseña hasta tener la letra buena.
  await letras;
  pintar(primero);
  caja.classList.add("visible");

  const nuevo = await pedido;
  if (nuevo) pintar(nuevo);
}
