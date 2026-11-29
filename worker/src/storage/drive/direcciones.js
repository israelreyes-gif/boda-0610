// Direcciones de Google. GOOGLE_PRUEBAS solo se usa en las pruebas locales.
export function direcciones(env) {
  const prueba = env.GOOGLE_PRUEBAS;
  return {
    permiso: "https://accounts.google.com/o/oauth2/v2/auth",
    token: prueba ? `${prueba}/token` : "https://oauth2.googleapis.com/token",
    api: `${prueba || "https://www.googleapis.com"}/drive/v3`,
    subida: `${prueba || "https://www.googleapis.com"}/upload/drive/v3`,
  };
}
