// A quién se puede sentar. Sin buscar salen los que no tienen mesa; buscando, todos.
import { elemento } from "../../../ui/dom.js";
import { sentar } from "../../../api/mesas.js";
import { sencillo } from "../../../lib/parecido.js";
import { accion } from "../accion.js";
import { filaAsiento } from "./fila-asiento.js";

export function sentarAqui(mesa, mesas, invitados, repintar) {
  const titulo = elemento("h2", {}, "Sentar aquí");
  const aviso = (texto) => elemento("p", { class: "suave centro" }, texto);
  const fuera = invitados.filter((i) => i.mesa !== mesa.id);
  if (invitados.length - fuera.length >= mesa.plazas) return [titulo, aviso("La mesa está completa.")];
  if (!fuera.length) return [titulo, aviso("No queda nadie confirmado por sentar aquí.")];

  const fila = (i) => {
    const otra = mesas.find((m) => m.id === i.mesa);
    return filaAsiento(i, {
      texto: otra ? "Cambiar" : "Añadir",
      clase: "asiento",
      aviso: otra && `Ahora en ${otra.nombre}`,
      alTocar: () => accion(() => sentar(mesa.id, i.id), repintar),
    });
  };
  const lista = elemento("ul", { class: "lista" });
  const nada = aviso("");
  const filtrar = (texto) => {
    const buscado = sencillo(texto);
    const salen = fuera.filter((i) => (buscado ? sencillo(i.nombre).includes(buscado) : !i.mesa));
    lista.replaceChildren(...salen.map(fila));
    nada.textContent = salen.length ? "" : buscado ? "Nadie con ese nombre." : "Todos tienen mesa. Busca un nombre para cambiarlo aquí.";
    nada.hidden = salen.length > 0;
  };
  filtrar("");
  const buscador = elemento("input", {
    type: "search",
    placeholder: "Buscar por nombre",
    "aria-label": "Buscar por nombre",
    onInput: (e) => filtrar(e.target.value),
  });
  return [titulo, buscador, lista, nada];
}
