// Una respuesta que falta por unir.
import { elemento } from "../../ui/dom.js";
import { ESTADOS } from "../../lib/estados.js";
import { elegirInvitado } from "./elegir.js";
import { resolverRespuesta } from "./resolver.js";

export function filaRespuesta(respuesta, invitados, repintar) {
  const { nombre, estado, menu, mensaje } = respuesta;
  const abrir = async () => {
    // Una persona, una respuesta: los que ya tienen una unida no se pueden elegir (hay que separarla antes).
    const libres = invitados.filter((i) => !i.respuestas.length);
    const eleccion = await elegirInvitado(nombre, libres, invitados.length - libres.length);
    if (eleccion) resolverRespuesta(respuesta, eleccion, repintar);
  };
  return elemento(
    "li",
    { class: "tarjeta fila por-unir" },
    elemento(
      "div",
      { class: "crece" },
      elemento("p", { class: "fuerte" }, nombre),
      elemento("p", { class: "suave" }, [ESTADOS[estado], menu && `Menú: ${menu}`].filter(Boolean).join(" · ")),
      mensaje && elemento("p", { class: "suave" }, `«${mensaje}»`),
    ),
    elemento("button", { type: "button", "aria-label": `Unir la respuesta de ${nombre}`, onClick: abrir }, "Unir"),
  );
}
