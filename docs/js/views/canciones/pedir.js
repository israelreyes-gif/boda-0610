// Formulario para pedir una canción.
import { elemento } from "../../ui/dom.js";
import { formulario } from "../../ui/formulario.js";
import { notificar } from "../../ui/mensajes/nota.js";
import { pedirCancion } from "../../api/canciones.js";
import { leer, guardar } from "../../store.js";
import { campos } from "./campos.js";
import { ayudaBuscar } from "./buscar.js";
import { leerBorrador, guardarBorrador, olvidarBorrador } from "./borrador.js";

const LISTA = "#/canciones";

export function pedirUna() {
  const enviar = async (datos) => {
    const { repetida } = await pedirCancion(datos);
    guardar("quien", datos.quien.trim()); // para no volver a escribirlo
    olvidarBorrador();
    notificar(repetida ? "Ya estaba pedida: le has dado tu corazón" : "¡Apuntada!");
    location.replace(LISTA); // "atrás" no vuelve al formulario ya enviado
  };
  const inicial = { quien: leer("quien"), ...leerBorrador() };
  const ayuda = ayudaBuscar();
  ayuda.actualizar(inicial);
  const form = formulario("Pedir canción", enviar, ...campos(inicial), ayuda.nodo);
  form.addEventListener("input", () => {
    const datos = Object.fromEntries(new FormData(form));
    guardarBorrador(datos);
    ayuda.actualizar(datos);
  });
  return [
    elemento("h1", {}, "Pedir canción"),
    form,
    elemento("a", { class: "boton secundario", href: LISTA }, "Volver a las canciones"),
  ];
}
