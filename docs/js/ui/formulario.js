// Formulario que evita envíos dobles y muestra los errores.
import { elemento } from "./dom.js";
import { mostrarError } from "./mensajes/error.js";

export function formulario(textoBoton, alEnviar, ...campos) {
  const boton = elemento("button", { type: "submit" }, textoBoton);
  const enviar = async (evento) => {
    evento.preventDefault();
    const form = evento.target;
    boton.disabled = true;
    try {
      await alEnviar(Object.fromEntries(new FormData(form)), form);
    } catch (e) {
      mostrarError(e.message);
    } finally {
      boton.disabled = false;
    }
  };
  return elemento("form", { onSubmit: enviar }, ...campos, boton);
}
