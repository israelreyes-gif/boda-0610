// Menú inferior, con la línea fija "Ayuda · Privacidad" encima.
import { elemento } from "./dom.js";
import { icono } from "./iconos.js";
import { pieEnlaces } from "./pie-enlaces.js";

const SECCIONES = [["inicio", "Inicio"], ["album", "Álbum"], ["novios", "Novios"]];

export function pintarMenu(activa) {
  const menu = document.getElementById("menu");
  let items = menu.querySelector(".items");
  if (!items) {
    items = elemento("div", { class: "items" });
    menu.append(items); // los enlaces de arriba se ponen aparte y se conservan al cambiar de pantalla
  }
  items.replaceChildren(
    ...SECCIONES.map(([id, texto]) =>
      elemento("a", { href: `#/${id}`, "aria-current": id === activa && "page" }, icono(id), elemento("span", {}, texto)),
    ),
  );
  menu.hidden = false;
}

// href: la ayuda de la pantalla; null la quita (y deja solo el menú).
export function enlacesDelMenu(href) {
  const menu = document.getElementById("menu");
  const actual = menu.querySelector(".pie-enlaces");
  if (!href) return actual?.remove();
  const nuevo = pieEnlaces(href);
  if (actual) actual.replaceWith(nuevo);
  else menu.prepend(nuevo);
}

export function ocultarMenu() {
  document.getElementById("menu").hidden = true;
}
