// Ayuda para los novios: no hace falta pedir nada, así que sirve también con la app cerrada.
import { TEMAS_NOVIOS } from "../ayuda/temas-novios.js";
import { paginaAyuda } from "../ayuda/pagina.js";

export const ayudaNovios = ({ detalle }) =>
  paginaAyuda({ temas: TEMAS_NOVIOS, id: detalle, base: "#/novios/ayuda", volver: { href: "#/novios", texto: "Volver" } });
