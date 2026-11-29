// Ventana centrada. Devuelve true solo si se pulsa el botón principal.
import { elemento } from "../dom.js";
import { dibujo } from "./dibujo.js";

export function ventana({ tipo, titulo, texto, principal, cancelar }) {
  return new Promise((responder) => {
    const caja = elemento("dialog", { class: "ventana", "data-tipo": tipo, "aria-labelledby": "ventana-titulo" });
    const boton = (rotulo, valor, clase) =>
      elemento("button", { type: "button", class: clase, onClick: () => caja.close(valor) }, rotulo);
    caja.append(
      elemento("div", { class: "redondel" }, dibujo(tipo)),
      elemento("h2", { id: "ventana-titulo" }, titulo),
      elemento("p", { class: "suave" }, texto),
      elemento(
        "div",
        { class: "ventana-botones" },
        cancelar && boton(cancelar, "no", "cancelar"),
        boton(principal, "si", "principal"),
      ),
    );
    // Si se cambia de pantalla, se cierra sin hacer nada.
    const abandonar = () => caja.close("no");
    window.addEventListener("hashchange", abandonar, { once: true });
    caja.addEventListener("close", () => {
      window.removeEventListener("hashchange", abandonar);
      caja.remove();
      responder(caja.returnValue === "si");
    });
    document.body.append(caja);
    caja.showModal();
  });
}
