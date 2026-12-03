// Ventana para decir a quién corresponde una respuesta.
// Devuelve { invitadoId }, { nuevo: true }, { descartar: true } o null.
import { elemento } from "../../ui/dom.js";
import { buscador } from "./buscador.js";

function textoLista(libres, ocupados) {
  if (!libres) return ocupados ? "Todos tienen ya una respuesta unida. Para cambiarla, separadla antes en su ficha." : "Vuestra lista está vacía.";
  return ocupados ? "Elígelo en vuestra lista. Los que ya tienen respuesta no salen: separadla antes en su ficha." : "Elígelo en vuestra lista.";
}

// "ocupados": cuántos de la lista no salen porque ya tienen una respuesta unida.
export function elegirInvitado(nombre, invitados, ocupados = 0) {
  return new Promise((responder) => {
    let eleccion = null;
    const caja = elemento("dialog", { class: "ventana elegir", "aria-labelledby": "elegir-titulo" });
    const elegir = (valor) => {
      eleccion = valor;
      caja.close();
    };
    const boton = (rotulo, clase, valor) => elemento("button", { type: "button", class: clase, onClick: () => elegir(valor) }, rotulo);
    caja.append(
      elemento("h2", { id: "elegir-titulo" }, `¿Quién es «${nombre}»?`),
      elemento("p", { class: "suave" }, textoLista(invitados.length, ocupados)),
      ...(invitados.length ? buscador(nombre, invitados, (invitadoId) => elegir({ invitadoId })) : []),
      elemento(
        "div",
        { class: "ventana-botones vertical" },
        boton("Añadir como invitado nuevo", "principal", { nuevo: true }),
        boton("Cancelar", "cancelar", null),
        boton("Descartar respuesta", "texto-rojo", { descartar: true }),
      ),
    );
    const abandonar = () => elegir(null);
    window.addEventListener("hashchange", abandonar, { once: true });
    caja.addEventListener("close", () => {
      window.removeEventListener("hashchange", abandonar);
      caja.remove();
      responder(eleccion);
    });
    document.body.append(caja);
    caja.showModal();
    document.activeElement.blur(); // que no salte el teclado
  });
}
