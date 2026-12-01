// Desde qué día se pueden leer.
import { campo } from "../../../ui/campo.js";
import { elemento } from "../../../ui/dom.js";
import { formulario } from "../../../ui/formulario.js";
import { notificar } from "../../../ui/mensajes/nota.js";
import { cambiarFechaCartas } from "../../../api/cartas.js";

export function fechaLectura({ fecha, minima }, repintar) {
  const guardar = async (datos) => {
    await cambiarFechaCartas(datos.fecha);
    notificar("Fecha guardada");
    repintar();
  };
  const form = formulario(
    "Guardar fecha",
    guardar,
    campo("Se pueden leer a partir del", { type: "date", name: "fecha", value: fecha, min: minima, required: true }),
    elemento("p", { class: "suave" }, "Como pronto, el día siguiente a la boda."),
  );
  form.noValidate = true; // el aviso lo da la app, con su estilo
  form.classList.add("tarjeta", "fecha-lectura");
  return form;
}
