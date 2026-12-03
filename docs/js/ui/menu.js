// Menú inferior (lateral en pantallas anchas), con la línea fija "Ayuda · Privacidad".
import { elemento } from "./dom.js";
import { icono } from "./iconos.js";
import { pieEnlaces } from "./pie-enlaces.js";
import { submenuNovios } from "./menu-novios.js";

const SECCIONES = [["inicio", "Inicio"], ["album", "Álbum"], ["novios", "Novios"]];

// subActiva: pestaña de novios abierta (null: no se enseña el submenú, p. ej. sin PIN).
export function pintarMenu(activa, subActiva = null) {
  const menu = document.getElementById("menu");
  if (!menu.querySelector(".menu-titulo")) menu.append(elemento("p", { class: "menu-titulo" }, document.title));
  let items = menu.querySelector(".items");
  if (!items) {
    items = elemento("div", { class: "items" });
    menu.append(items); // los enlaces de arriba se ponen aparte y se conservan al cambiar de pantalla
  }
  const conSub = (id) => id === "novios" && activa === "novios" && subActiva;
  items.replaceChildren(
    ...SECCIONES.flatMap(([id, texto]) => [
      elemento("a", { href: `#/${id}`, class: conSub(id) && "con-sub", "aria-current": id === activa && "page" }, icono(id), elemento("span", {}, texto)),
      ...(conSub(id) ? [submenuNovios(subActiva)] : []),
    ]),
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
