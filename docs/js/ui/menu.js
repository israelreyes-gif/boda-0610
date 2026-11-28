// Menú inferior.
import { elemento } from "./dom.js";
import { icono } from "./iconos.js";

const SECCIONES = [["inicio", "Inicio"], ["album", "Álbum"], ["novios", "Novios"]];

export function pintarMenu(activa) {
  const menu = document.getElementById("menu");
  menu.replaceChildren(
    ...SECCIONES.map(([id, texto]) =>
      elemento("a", { href: `#/${id}`, "aria-current": id === activa && "page" }, icono(id), elemento("span", {}, texto)),
    ),
  );
  menu.hidden = false;
}

export function ocultarMenu() {
  document.getElementById("menu").hidden = true;
}
