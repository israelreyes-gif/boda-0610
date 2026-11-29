// Lee una cantidad en euros ("6000", "6.000", "1.250,50") y la devuelve en céntimos.
import { HttpError } from "../http/errors.js";

const FORMA = /^(\d{1,3}(?:\.\d{3})+|\d+)(?:[,.](\d{1,2}))?$/;
const MAXIMO = 10_000_000_00;

export function leerDinero(valor) {
  const texto = typeof valor === "string" ? valor.replace(/[\s€]/g, "") : "";
  if (!texto) return 0;
  const partes = FORMA.exec(texto);
  if (!partes) throw new HttpError("Escribe la cantidad solo con números, por ejemplo 1500 o 1500,50");
  const centimos = Number(partes[1].replaceAll(".", "")) * 100 + Number((partes[2] || "").padEnd(2, "0"));
  if (centimos > MAXIMO) throw new HttpError("La cantidad es demasiado grande");
  return centimos;
}
