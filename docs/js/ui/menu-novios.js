// Las pestañas de la zona de novios como submenú de "Novios" (solo se ve en pantallas anchas).
import { elemento } from "./dom.js";
import { PESTANAS } from "../views/novios/pestanas.js";

export const submenuNovios = (activa) =>
  elemento(
    "div",
    { class: "sub-menu" },
    PESTANAS.map(([id, texto]) => elemento("a", { href: `#/novios/${id}`, "aria-current": id === activa && "page" }, texto)),
  );
