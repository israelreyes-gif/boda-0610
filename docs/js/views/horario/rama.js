// La rama con los momentos a un lado y a otro. El día de la boda marca el actual.
import { elemento } from "../../ui/dom.js";
import { momentoActual } from "../../lib/horario.js";
import { paso } from "./paso.js";

const REPASO = 20_000;

export function rama(momentos, fecha) {
  const pasos = momentos.map(paso);
  const marcar = () => {
    const actual = momentoActual(momentos, fecha);
    momentos.forEach((m, n) => {
      pasos[n].classList.toggle("ahora", m === actual);
      if (m === actual) pasos[n].setAttribute("aria-current", "time");
      else pasos[n].removeAttribute("aria-current");
    });
  };
  const lista = elemento("ol", { class: "camino" }, pasos);
  marcar();
  const reloj = setInterval(() => {
    // Al cambiar de pantalla la lista desaparece y el reloj se para.
    if (!lista.isConnected) return clearInterval(reloj);
    marcar();
  }, REPASO);
  return lista;
}
