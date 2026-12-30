// Post-build (después de inject.mjs y books.mjs): hace que una URL inexistente devuelva
// un 404 REAL. Sin dist/404.html, Cloudflare Pages entrega la portada con código 200 en
// cualquier dirección y Google acumula páginas falsas.
//
// Genera en dist/:
//   404.html   app con noindex; Cloudflare la sirve con código 404 si la URL no existe.
//              React monta igual: el visitante ve la página «no encontrada» con el menú.
//   spa.html   app para rutas públicas sin prerender (galería, portal…), código 200.
//   app.html   app con noindex para rutas privadas (acceso, registro, pago…), código 200.
//   _redirects rutas de la app que existen pero no tienen HTML propio.
//   index.html la raíz, con canonical a /es (React sigue llevando a cada visitante a su idioma).
//
// REGLA: una ruta nueva en src/app/router/routes.tsx sin página prerenderizada debe
// añadirse aquí, o la entrada directa devolverá 404. routes.test.mjs lo comprueba.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const LANGS = ["es", "en", "fr", "pt"];
const SITE = "https://drevaia.com";

/** Públicas, sin HTML propio. */
export const PUBLIC_ROUTES = [
  "/landing", "/no-se-que-hacer-con-mi-vida", "/library", "/gallery", "/gallery/:id",
  "/blog", "/legal", "/legal/:section", "/portal", "/:lang/portal", "/studio", "/:lang/studio",
  "/studio/templates", "/:lang/studio/templates", "/empieza",
];
/** Privadas o transaccionales: nunca deben aparecer en Google. */
export const PRIVATE_ROUTES = [
  "/checkout/success", "/auth/callback", "/:lang/auth/callback",
  "/auth/login", "/auth/register", "/auth/forgot-password", "/auth/reset-password",
  "/:lang/auth/login", "/:lang/auth/register", "/:lang/auth/forgot-password", "/:lang/onboarding",
  "/studio/history", "/:lang/studio/history", "/studio/favorites", "/:lang/studio/favorites",
];
/** Direcciones equivalentes a otra página: 301 a la definitiva. */
export const MOVED = [
  ["/:lang/legal", "/:lang/legal/privacy"],
  ["/blog/:slug", "/es/blog/:slug"],
  ["/books/:slug", "/es/books/:slug"],
];

// Solo los 4 idiomas reales: /xx/portal debe ser 404.
const expand = (r) => (r.startsWith("/:lang/") ? LANGS.map((l) => r.replace("/:lang", `/${l}`)) : [r]);

export function buildRedirects({ booksPrerendered, bookSlugs = [], editions = [] }) {
  const lines = ["# Generado por scripts/prerender/routes.mjs: no editar a mano"];
  for (const [from, to] of MOVED) {
    const targets = to.startsWith("/:lang/") ? expand(to) : [to];
    expand(from).forEach((f, i) => lines.push(`${f} ${targets[i]} 301`));
  }
  for (const r of PUBLIC_ROUTES.flatMap(expand)) lines.push(`${r} /spa 200`);
  for (const r of PRIVATE_ROUTES.flatMap(expand)) lines.push(`${r} /app 200`);
  // Si el build no pudo leer los libros, sus fichas no tienen HTML: se sirven como SPA
  // para no devolver 404 en libros que sí existen.
  if (!booksPrerendered) for (const r of expand("/:lang/books/:slug")) lines.push(`${r} /spa 200`);
  // La ficha en en/fr/pt sale de la misma fila que la española (título y compra por idioma) y su
  // canonical apunta a ella: se sirve como SPA, solo para los libros que existen.
  else for (const s of bookSlugs) for (const l of LANGS) if (l !== "es" && !editions.includes(`${l}/${s}`)) lines.push(`/${l}/books/${encodeURI(s)} /spa 200`);
  // Cloudflare admite 2000 reglas fijas y 100 con comodín, y desde la primera con comodín cuenta
  // todas como tales: las fijas van delante o las últimas se ignoran en silencio.
  const [head, ...rules] = lines;
  const dynamic = (l) => /[:*]/.test(l.split(" ")[0]);
  return [head, ...rules.filter((l) => !dynamic(l)), ...rules.filter(dynamic)].join("\n") + "\n";
}

export function withNoindex(html) {
  // sin data-rh, para que react-helmet-async no la retire al montar
  return html
    .replace(/<meta\b[^>]*name="robots"[^>]*>/gi, "")
    .replace("</head>", () => `  <meta name="robots" content="noindex,follow" />\n</head>`);
}

export function withRootCanonical(html) {
  if (/rel="canonical"/.test(html)) return html;
  return html.replace("</head>", () => `  <link data-rh="true" rel="canonical" href="${SITE}/es" />\n</head>`);
}

function main() {
  const dist = path.join(root, "dist");
  const shell = fs.readFileSync(path.join(dist, "index.html"), "utf8");
  const booksPrerendered = LANGS.some((l) => fs.existsSync(path.join(dist, l, "books")));
  const esBooks = path.join(dist, "es", "books");
  const bookSlugs = (fs.existsSync(esBooks) ? fs.readdirSync(esBooks) : [])
    .filter((f) => f.endsWith(".html")).map((f) => f.slice(0, -5)).sort();
  // Ediciones con página propia: sin regla, para que Cloudflare sirva su HTML y no la SPA.
  const editions = LANGS.filter((l) => l !== "es").flatMap((l) => bookSlugs.filter((s) => fs.existsSync(path.join(dist, l, "books", `${s}.html`))).map((s) => `${l}/${s}`));
  const write = (f, s) => fs.writeFileSync(path.join(dist, f), s);
  write("spa.html", shell);
  write("app.html", withNoindex(shell));
  write("404.html", withNoindex(shell));
  write("_redirects", buildRedirects({ booksPrerendered, bookSlugs, editions }));
  write("index.html", withRootCanonical(shell));
  if (!booksPrerendered) {
    console.warn("[routes] AVISO: sin fichas de libros; el sitemap se publica sin ellas. Revisa la conexión con Supabase y vuelve a desplegar.");
  }
  console.log(`[routes] 404 real activo (libros prerenderizados: ${booksPrerendered ? "sí" : "no"})`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
