// Sube una foto y su miniatura.
import { leerPrivado } from "../../db/privado.js";
import { direcciones } from "./direcciones.js";
import { llamarDrive } from "./llamar.js";
import { tirarArchivo } from "./archivo.js";

async function subirArchivo(env, db, archivo, nombre, carpeta) {
  const marca = `foto-${crypto.randomUUID()}`;
  const ficha = JSON.stringify({ name: nombre, parents: [carpeta] });
  const cuerpo = new Blob([
    `--${marca}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${ficha}\r\n`,
    `--${marca}\r\nContent-Type: image/jpeg\r\n\r\n`,
    archivo,
    `\r\n--${marca}--`,
  ]);
  const url = `${direcciones(env).subida}/files?uploadType=multipart&fields=id`;
  const r = await llamarDrive(env, db, url, {
    method: "POST",
    headers: { "Content-Type": `multipart/related; boundary=${marca}` },
    body: cuerpo,
  });
  return (await r.json()).id;
}

// Devuelve las referencias con las que luego se leen o se borran.
export async function guardarFoto(env, db, { foto, mini }) {
  const carpeta = await leerPrivado(db, "drive_carpeta");
  const miniaturas = await leerPrivado(db, "drive_miniaturas");
  const nombre = `${new Date().toISOString().replace(/[:.]/g, "-")}.jpg`;
  const ref = await subirArchivo(env, db, foto, nombre, carpeta);
  try {
    return { ref, miniRef: await subirArchivo(env, db, mini, nombre, miniaturas) };
  } catch (e) {
    await tirarArchivo(env, db, ref).catch(() => {});
    throw e;
  }
}
