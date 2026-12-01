// ¿Pueden escribir ya los invitados? Los novios lo deciden.
import { leerPrivado, escribirPrivado } from "./privado.js";

export const admitenCartas = async (db) => (await leerPrivado(db, "cartas_abiertas")) === "1";

export const abrirCartas = (db, abiertas) => escribirPrivado(db, "cartas_abiertas", abiertas ? "1" : "0");
