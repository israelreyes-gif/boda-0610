// Aviso de intentos fallidos con el PIN, para que los novios se enteren.
import { elemento } from "../../../ui/dom.js";
import { verSeguridad } from "../../../api/seguridad.js";

export async function intentosPin() {
  const { fallosPin } = await verSeguridad();
  if (!fallosPin) return [elemento("p", { class: "suave centro" }, "Sin intentos fallidos con el PIN en las últimas 24 horas.")];
  const cuantos = fallosPin === 1 ? "1 intento fallido" : `${fallosPin} intentos fallidos`;
  return [
    elemento(
      "p",
      { class: "tarjeta centro" },
      `${cuantos} con el PIN en las últimas 24 horas. Si no habéis sido vosotros, cambiad el PIN.`,
    ),
  ];
}
