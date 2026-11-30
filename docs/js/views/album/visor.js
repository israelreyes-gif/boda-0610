// Foto en grande, a pantalla completa, para pasar de una a otra.
import { elemento } from "../../ui/dom.js";
import { leer } from "../../store.js";
import { fotosGrandes } from "../../fotos/grandes.js";
import { alDeslizar } from "../../ui/deslizar.js";
import { flechas } from "./flechas.js";
import { botonBorrar } from "./borrar.js";
import { notificar } from "../../ui/mensajes/nota.js";

export function abrirVisor(carrete, primera) {
  const grandes = fotosGrandes();
  const mensaje = elemento("p", {});
  const imagen = elemento("img", { alt: "Foto de la boda" });
  const botones = elemento("div", { class: "visor-botones" });
  const [anterior, siguiente] = flechas(mover);
  const pie = elemento("figcaption", {});
  const polaroid = elemento("figure", { class: "polaroid-grande" }, imagen, pie);
  const marco = elemento("div", { class: "visor-foto" }, mensaje, polaroid, anterior, siguiente);
  const visor = elemento("dialog", { class: "visor" }, marco, botones);
  const cerrar = () => visor.close();
  let actual = primera;

  async function mostrar(id) {
    actual = id;
    const sitio = carrete.ids.indexOf(id);
    anterior.hidden = sitio <= 0;
    siguiente.hidden = sitio === carrete.ids.length - 1 && !carrete.hayMas;
    botones.replaceChildren(
      elemento("button", { type: "button", onClick: cerrar }, "Cerrar"),
      ...(leer("pin") ? [botonBorrar(id, () => borrada(id))] : []),
    );
    polaroid.hidden = true;
    mensaje.textContent = "Cargando…";
    try {
      const direccion = await grandes.pedir(id);
      if (actual !== id || !visor.open) return;
      imagen.src = direccion;
      pie.textContent = carrete.reto(id);
      polaroid.hidden = false;
      mensaje.textContent = "";
      // La de al lado se va descargando para que salga antes.
      const proxima = carrete.ids[carrete.ids.indexOf(id) + 1];
      if (proxima) grandes.pedir(proxima).catch(() => {});
    } catch (e) {
      if (actual === id) mensaje.textContent = e.message;
    }
  }

  // paso: 1 la siguiente, -1 la anterior.
  async function mover(paso) {
    const desde = actual;
    const destino = carrete.ids.indexOf(desde) + paso;
    if (destino === carrete.ids.length && carrete.hayMas) {
      try {
        await carrete.cargarMas();
      } catch (e) {
        mensaje.textContent = e.message;
        polaroid.hidden = true;
        return;
      }
    }
    if (actual === desde && visor.open && carrete.ids[destino]) mostrar(carrete.ids[destino]);
  }

  // Al borrar se pasa a la siguiente; si no quedan detrás, a la anterior.
  async function borrada(id) {
    const sitio = carrete.ids.indexOf(id);
    carrete.quitar(id);
    notificar("Foto borrada");
    if (actual !== id) return;
    if (sitio === carrete.ids.length && carrete.hayMas) await carrete.cargarMas().catch(() => {});
    const otra = carrete.ids[sitio] || carrete.ids[sitio - 1];
    otra ? mostrar(otra) : cerrar();
  }

  alDeslizar(marco, mover);
  // En la web también valen las flechas del teclado.
  const teclas = (e) => {
    if (document.querySelector("dialog.ventana[open]")) return; // hay un mensaje delante
    if (e.key === "ArrowRight") mover(1);
    if (e.key === "ArrowLeft") mover(-1);
  };
  document.addEventListener("keydown", teclas);
  window.addEventListener("hashchange", cerrar, { once: true });
  visor.addEventListener("close", () => {
    window.removeEventListener("hashchange", cerrar);
    document.removeEventListener("keydown", teclas);
    grandes.soltar();
    visor.remove();
  });
  document.body.append(visor);
  visor.showModal();
  mostrar(primera);
}
