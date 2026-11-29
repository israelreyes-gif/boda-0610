// Página sencilla para mostrar un mensaje en el navegador.
// Los textos son siempre fijos (nunca vienen de quien llama).
const APP = "https://israelreyes-gif.github.io/boda-0610/#/novios/fotos";

export function pagina(titulo, texto, status = 200) {
  const html = `<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${titulo}</title>
<body style="margin:0;padding:48px 24px;background:#fbfbf8;color:#1f2a20;font:16px/1.5 system-ui,sans-serif;text-align:center">
<h1 style="font:600 32px Georgia,serif">${titulo}</h1><p>${texto}</p>
<p><a href="${APP}" style="display:inline-block;margin-top:12px;padding:14px 22px;border-radius:6px;background:#47603f;color:#fff;text-decoration:none;font-weight:600">Volver a la app</a></p>`;
  return new Response(html, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  });
}
