// Almacén de fotos. Las rutas solo usan este fichero: para cambiar de servicio
// (o añadir otro) basta con cambiar lo que se exporta aquí.
export { estaConectado } from "./drive/token.js";
export { urlConexion, conectar } from "./drive/oauth.js";
export { guardarFoto } from "./drive/subir.js";
export { leerArchivo, tirarArchivo } from "./drive/archivo.js";
