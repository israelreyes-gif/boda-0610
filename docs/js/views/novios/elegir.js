// Ventana para decir a quién corresponde una respuesta.
// Devuelve { invitadoId }, { nuevo: true }, { descartar: true } o null.
import { elemento } from "../../ui/dom.js";
import { buscador } from "./buscador.js";

export function elegirInvitado(nombre, invitados) {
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
      elemento("p", { class: "suave" }, invitados.length ? "Elígelo en vuestra lista." : "Vuestra lista está vacía."),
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
