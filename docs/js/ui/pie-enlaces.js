// Enlaces pequeños fijos sobre el menú: Ayuda · Privacidad.
import { elemento } from "./dom.js";

export const pieEnlaces = (hrefAyuda) =>
  elemento(
    "p",
    { class: "pie-enlaces" },
    elemento("a", { class: "pie-enlace", href: hrefAyuda }, "Ayuda"),
    "·",
    elemento("a", { class: "pie-enlace", href: "#/privacidad" }, "Privacidad"),
  );
