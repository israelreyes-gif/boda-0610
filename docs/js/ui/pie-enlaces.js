// Enlaces pequeños del pie de cada pantalla: Ayuda · Privacidad.
import { elemento } from "./dom.js";

// "empuja" lo baja hasta el fondo cuando la pantalla es corta.
export const pieEnlaces = (hrefAyuda, empuja) =>
  elemento(
    "p",
    { class: empuja ? "pie-enlaces empuja" : "pie-enlaces" },
    elemento("a", { class: "pie-enlace", href: hrefAyuda }, "Ayuda"),
    "·",
    elemento("a", { class: "pie-enlace", href: "#/privacidad" }, "Privacidad"),
  );
