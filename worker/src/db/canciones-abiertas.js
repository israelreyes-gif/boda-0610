// ¿Pueden ya los invitados pedir canciones? Los novios lo deciden.
import { leerPrivado, escribirPrivado } from "./privado.js";

export const estanAbiertas = async (db) => (await leerPrivado(db, "canciones_abiertas")) === "1";

export const abrirCanciones = (db, abiertas) => escribirPrivado(db, "canciones_abiertas", abiertas ? "1" : "0");
