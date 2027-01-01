// Post-build: prerenderiza la página de cada ebook (/{lang}/books/{slug}) y las añade
// al sitemap publicado (dist/sitemap.xml). Corre DESPUÉS de inject.mjs.
//
// Fuente de datos, en este orden:
//   1. BOOKS_JSON=/ruta/archivo.json   (pruebas locales; nunca en producción)
//   2. Supabase en vivo (misma URL y clave PÚBLICA que usa la web: src/lib/supabase.ts),
//      tabla `books`, solo lectura, como cualquier visitante.
//   3. prerender/books.json (copia guardada con `node scripts/prerender/books.mjs --refresh`)
// Si ninguna fuente responde el build NO falla: las páginas de libros siguen funcionando
// como SPA normal, igual que antes. No se toca ningún dato ni ninguna ruta de pago.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const SITE = "https://drevaia.com";
export const LANGS = ["es", "en", "fr", "pt"];
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SLUG_RE = /^[a-z0-9][a-z0-9_-]{0,119}$/i;
const HIDDEN_STATUS = /^(draft|hidden|archived|unpublished|inactive|private|deleted|borrador|oculto)$/i;

const LABELS = {
  es: { library: "Biblioteca", by: "Por", pages: "páginas", category: "Categoría", buy: "Ver el ebook", sample: "Leer el comienzo gratis", back: "Volver a la biblioteca", related: "También te puede interesar", catalog: "Todos los ebooks" },
  en: { library: "Library", by: "By", pages: "pages", category: "Category", buy: "View the ebook", sample: "Read the opening for free", back: "Back to the library", related: "You may also like", catalog: "All ebooks" },
  fr: { library: "Bibliothèque", by: "Par", pages: "pages", category: "Catégorie", buy: "Voir l'ebook", sample: "Lire le début gratuitement", back: "Retour à la bibliothèque", related: "Vous aimerez aussi", catalog: "Tous les ebooks" },
  pt: { library: "Biblioteca", by: "Por", pages: "páginas", category: "Categoria", buy: "Ver o ebook", sample: "Ler o começo grátis", back: "Voltar à biblioteca", related: "Também pode gostar", catalog: "Todos os ebooks" },
};
const LOCALE = { es: "es_ES", en: "en_US", fr: "fr_FR", pt: "pt_BR" };

export const esc = (s) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const plain = (s) => String(s ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
// Mantener igual que TYPO_COVERS y getBookCover en src/lib/bookTitles.ts (hay una prueba que lo comprueba).
export const TYPO_COVERS = ["lidiar-contra-la-derrota", "tu-marca-no-puede-serlo", "pesa-mas-la-simpatia", "heridas-invisibles",
  "no-se-que-hacer-con-mi-vida", "cuando-el-miedo-te-encerro", "sensacion-de-ir-en-automatico", "mi-amigo-fiel",
  "nunca-pares-de-sonar", "reflexiones-para-reconectar-contigo-mismo", "de-invisible-a-referente", "sabia-a-donde-queria-llegar", "el-tiempo-no-pudo-borrar", "como-decir-no-sin-culpa", "espejos",
  "brainrot", "cuidar-tu-mente", "mas-alla-de-la-pantalla", "susurros", "abrazos", "guia-seo-ia"];
const TEXTOS = JSON.parse(fs.readFileSync(new URL("../../src/content/fichas.json", import.meta.url), "utf8"));
const PROPIOS = JSON.parse(fs.readFileSync(new URL("../../src/content/libros-propios.json", import.meta.url), "utf8"));
const ENLACES = JSON.parse(fs.readFileSync(new URL("../../src/content/enlaces.json", import.meta.url), "utf8"));
const OWN = PROPIOS.flatMap(({ editions = {}, ...b }) => [b, ...Object.entries(editions).map(([language, e]) => ({ ...b, buy_url_es: undefined, ...e, language }))]);
/** Suma los libros del repositorio, como src/lib/books.ts. Sin tabla no se suman: publicar solo esos dejaría en 404 al resto. */
export const withOwn = (rows) => rows.length
  ? [...OWN.filter((p) => !rows.some((b) => publicSlug(b?.slug).toLowerCase() === p.slug)), ...rows.map((b) => (ENLACES[b?.id] ? { ...b, ...ENLACES[b.id] } : b))]
  : rows;
const TITULOS = JSON.parse(fs.readFileSync(new URL("../../src/content/titulos.json", import.meta.url), "utf8"));
/** La tabla tiene una fila por libro, en español. Suma sus ediciones en otros idiomas si tienen título, descripción y enlace de compra propios (igual que hasOwnEdition en src/lib/bookTitles.ts). Lo que la tabla solo tiene en español no se copia. */
export const conEdiciones = (rows) => rows.flatMap((b) => {
  if (b?.language !== "es") return [b];
  const slug = publicSlug(b.slug).toLowerCase();
  const nuevas = LANGS.filter((l) => l !== "es"
    && TITULOS[b.id]?.[l] && TEXTOS[slug]?.descripcion?.[l] && httpsUrl(b[`buy_url_${l}`])
    && !rows.some((r) => r?.language === l && publicSlug(r.slug).toLowerCase() === slug));
  return [b, ...nuevas.map((language) => ({ ...b, language, title: TITULOS[b.id][language], subtitle: "", category: "", tags: [], sample_url: "" }))];
});
/** Dirección pública: igual que publicSlug en src/lib/bookTitles.ts. */
export const publicSlug = (s) => String(s ?? "").trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const TITLE_FIX = { "lidiar-contra-la-derrota": "Liderar contra la derrota", "sensacion-de-ir-en-automatico": "Sensación de ir en automático", "heridas-invisibles": "Heridas invisibles", "tu-marca-no-puede-serlo": "La vida está llena de errores, tu marca no puede serlo", "cuidar-tu-mente": "Cuidar tu mente no es un lujo", "brainrot": "Qué es el brainrot y cómo recuperar tu mente", "abrazos": "Abrazos para tu camino", "espejos": "Espejos para tu herida", "el-tiempo-no-pudo-borrar": "Las cosas que el tiempo no pudo borrar" };
const httpsUrl = (s) => (/^https:\/\/[^\s"<>]+$/i.test(String(s ?? "").trim()) ? String(s).trim() : "");

/** Portada con URL absoluta: la provisional si la original tiene erratas; si no, la de la tabla (que suele ser relativa). */
export function coverOf(b) {
  const slug = String(b.slug ?? "").toLowerCase();
  if (TYPO_COVERS.includes(slug)) return `${SITE}/images/books/tipo/${slug}-${b.language}.webp?v=3`;
  const raw = String(b.image ?? "").trim();
  if (/^\/(?!\/)[^\s"<>]+$/.test(raw)) return SITE + encodeURI(raw);
  return httpsUrl(raw);
}

/** Enlace de compra: el del idioma de la página; `link` es el campo antiguo. */
export function buyUrlOf(b) {
  for (const k of [`buy_url_${b.language}`, `payhip_${b.language}`, `payhip_url_${b.language}`, `url_${b.language}`, "link", "payhip_url"]) {
    const u = httpsUrl(b[k]);
    if (u) return u;
  }
  return "";
}

export function metaDescription(text, max = 160) {
  const t = plain(text);
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), 80)).replace(/[\s,.;:–-]+$/, "") + "…";
}

/** Un libro entra solo si es público, tiene idioma y slug válidos y contenido útil. */
export function isEligible(b) {
  if (!b || typeof b !== "object") return false;
  if (!LANGS.includes(b.language)) return false;
  if (!SLUG_RE.test(String(b.slug ?? ""))) return false;
  if (!plain(b.title)) return false;
  if (plain(b.description).length < 40) return false; // páginas casi vacías no se ofrecen a Google
  for (const k of ["published", "is_published", "is_public", "visible", "active", "is_active", "available"]) {
    if (b[k] === false) return false;
  }
  for (const k of ["status", "visibility"]) {
    if (typeof b[k] === "string" && (HIDDEN_STATUS.test(b[k].trim()))) return false;
  }
  return true;
}

/** Motivo por el que una fila no se prerenderiza (solo para el registro del build; no cambia qué entra). */
export function discardReason(b) {
  if (!b || typeof b !== "object") return "fila no válida";
  if (!LANGS.includes(b.language)) return `idioma no soportado (${b.language ?? "vacío"})`;
  if (!SLUG_RE.test(String(b.slug ?? ""))) return "slug no válido";
  if (!plain(b.title)) return "sin título";
  if (plain(b.description).length < 40) return `descripción corta (${plain(b.description).length} caracteres)`;
  if (!isEligible(b)) return "oculto o no publicado";
  return "slug duplicado en ese idioma";
}

/** El Canon no promete sanar ni curar: esas etiquetas y categorías de la tabla no se publican. */
const PROMESA = /sanar|sanaci|curaci|heal|gu[ée]ri|cura\b/i;
/** La descripción editorial del repositorio sustituye a la de la tabla. */
const conTexto = (b) => ({
  ...b,
  description: TEXTOS[b.slug.toLowerCase()]?.descripcion?.[b.language] ?? b.description,
  pages: TEXTOS[b.slug.toLowerCase()]?.paginas ?? b.pages,
  sample_url: TEXTOS[b.slug.toLowerCase()]?.muestra?.[b.language] ?? b.sample_url,
  tags: Array.isArray(b.tags) ? b.tags.filter((t) => !PROMESA.test(String(t))) : b.tags,
  category: PROMESA.test(String(b.category ?? "")) ? "" : b.category,
});

export function selectBooks(rows) {
  const seen = new Set();
  const out = [];
  for (const row of rows || []) {
    const b = row && typeof row === "object" ? conTexto({ ...row, slug: publicSlug(row.slug) }) : row;
    if (!isEligible(b)) continue;
    const key = `${b.language}/${b.slug}`;
    if (seen.has(key)) continue; // una sola página canónica por idioma+slug
    seen.add(key);
    out.push(TITLE_FIX[b.slug] && b.language === "es" ? { ...b, title: TITLE_FIX[b.slug] } : b);
  }
  return out;
}

/** hreflang reales: solo los idiomas en los que ese libro existe. */
export function alternatesFor(book, all) {
  const langs = LANGS.filter((l) => all.some((x) => x.slug === book.slug && x.language === l));
  const links = langs.map((l) => [l, `${SITE}/${l}/books/${book.slug}`]);
  const def = langs.includes("es") ? "es" : langs[0];
  links.push(["x-default", `${SITE}/${def}/books/${book.slug}`]);
  return links;
}

export function lastmodOf(b) {
  const raw = b.updated_at || b.updatedAt || b.modified_at;
  if (!raw) return ""; // sin modificación real registrada: no se inventa fecha
  const d = new Date(raw);
  return Number.isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10);
}

const stripTags = (html) =>
  html
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\b[^>]*?>/gis, (t) =>
      /(name|property)\s*=\s*["'](description|robots|keywords|og:[^"']*|twitter:[^"']*)["']/i.test(t) ? "" : t)
    .replace(/<link\b[^>]*rel\s*=\s*["']canonical["'][^>]*>/gi, "");

/** Enlaces rastreables a otras fichas del mismo idioma (enlazado interno). */
export function relatedHtml(book, all, max = 6) {
  const L = LABELS[book.language];
  const others = all
    .filter((x) => x.language === book.language && x.slug !== book.slug)
    .sort((a, b) => plain(a.title).localeCompare(plain(b.title), book.language))
    .slice(0, max);
  if (!others.length) return "";
  const items = others.map((x) => `<li><a href="/${x.language}/books/${esc(x.slug)}">${esc(plain(x.title))}</a></li>`);
  return `<section aria-label="${esc(L.related)}"><h2>${esc(L.related)}</h2><ul>${items.join("")}</ul></section>`;
}

/** Catálogo con enlaces <a href> reales para la biblioteca prerenderizada (la web navega por JS, Google necesita enlaces). */
export function catalogHtml(lang, all) {
  const L = LABELS[lang];
  const list = all
    .filter((x) => x.language === lang)
    .sort((a, b) => plain(a.title).localeCompare(plain(b.title), lang));
  if (!list.length) return "";
  const items = list.map((x) => `<li><a href="/${lang}/books/${esc(x.slug)}">${esc(plain(x.title))}</a></li>`);
  return `<section data-prerender="catalog" aria-label="${esc(L.catalog)}"><h2>${esc(L.catalog)}</h2><ul>${items.join("")}</ul></section>`;
}

export function renderBookPage(template, b, all) {
  const lang = b.language;
  const L = LABELS[lang];
  const url = `${SITE}/${lang}/books/${b.slug}`;
  const title = `${plain(b.title)} | Drevaia Digital`;
  const description = metaDescription(b.description);
  const image = coverOf(b);
  const tags = Array.isArray(b.tags) ? b.tags.map(plain).filter(Boolean) : [];
  const author = plain(b.author) || "Noa Drevaia";

  const schema = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: plain(b.title),
    description: plain(b.description),
    inLanguage: lang,
    author: { "@type": "Person", name: author },
    ...(image ? { image } : {}),
    url,
    publisher: { "@type": "Organization", name: "Drevaia Digital" },
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: L.library, item: `${SITE}/${lang}/library` },
      { "@type": "ListItem", position: 2, name: plain(b.title), item: url },
    ],
  };
  const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

  const metas = [
    ["name", "description", description],
    ...(tags.length ? [["name", "keywords", tags.join(", ")]] : []),
    ["name", "author", author],
    ["name", "robots", "index,follow,max-image-preview:large"],
    ["property", "og:title", title],
    ["property", "og:description", description],
    ["property", "og:type", "book"],
    ["property", "og:url", url],
    ["property", "og:locale", LOCALE[lang]],
    ...(image ? [["property", "og:image", image], ["name", "twitter:image", image]] : []),
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", title],
    ["name", "twitter:description", description],
  ];
  const head = [
    `<title data-rh="true">${esc(title)}</title>`,
    `<link data-rh="true" rel="canonical" href="${esc(url)}" />`,
    ...metas.map(([k, n, c]) => `<meta data-rh="true" ${k}="${esc(n)}" content="${esc(c)}" />`),
    ...alternatesFor(b, all).map(([l, h]) => `<link rel="alternate" hreflang="${esc(l)}" href="${esc(h)}" />`),
    ld(schema),
    ld(crumbs),
  ].join("\n  ");

  const paragraphs = String(b.description).split(/\n{1,}/).map(plain).filter(Boolean);
  const buy = buyUrlOf(b);
  const facts = [
    Number(b.pages) > 0 ? `<li>${esc(b.pages)} ${esc(L.pages)}</li>` : "",
    plain(b.category) ? `<li>${esc(L.category)}: ${esc(plain(b.category))}</li>` : "",
  ].join("");
  const body = [
    `<main data-prerender="book">`,
    `<nav aria-label="breadcrumb"><a href="/${lang}/library">${esc(L.library)}</a></nav>`,
    `<article>`,
    `<h1>${esc(plain(b.title))}</h1>`,
    plain(b.subtitle) ? `<p>${esc(plain(b.subtitle))}</p>` : "",
    `<p>${esc(L.by)} ${esc(author)}</p>`,
    image ? `<img src="${esc(image)}" alt="${esc(plain(b.title))}" width="400" height="600" />` : "",
    ...paragraphs.map((p) => `<p>${esc(p)}</p>`),
    facts ? `<ul>${facts}</ul>` : "",
    tags.length ? `<p>${tags.map(esc).join(" · ")}</p>` : "",
    buy ? `<p><a href="${esc(buy)}" rel="noopener">${esc(L.buy)}</a></p>` : "",
    /^\/muestras\/[\w-]+\.pdf$/.test(String(b.sample_url ?? "")) ? `<p><a href="${b.sample_url}">${esc(L.sample)}</a></p>` : "",
    `<p><a href="/${lang}/library">${esc(L.back)}</a></p>`,
    `</article>`,
    relatedHtml(b, all),
    `</main>`,
  ].filter(Boolean).join("\n");

  return stripTags(template)
    .replace(/<html lang="[^"]*"/, `<html lang="${esc(lang)}"`)
    .replace("</head>", () => `  ${head}\n</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

export function sitemapBlock(books) {
  const entries = books.map((b) => {
    const lm = lastmodOf(b);
    return [
      `<url>`,
      `<loc>${esc(`${SITE}/${b.language}/books/${b.slug}`)}</loc>`,
      lm ? `<lastmod>${lm}</lastmod>` : "",
      `<changefreq>monthly</changefreq>`,
      `<priority>0.7</priority>`,
      ...alternatesFor(b, books).map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${esc(l)}" href="${esc(h)}"/>`),
      `</url>`,
    ].filter(Boolean).join("\n");
  });
  return `<!-- BOOKS:START (generado en el build desde la tabla books) -->\n${entries.join("\n\n")}\n<!-- BOOKS:END -->`;
}

export function injectIntoSitemap(xml, books) {
  const clean = xml.replace(/<!-- BOOKS:START[\s\S]*?<!-- BOOKS:END -->\s*/g, "");
  if (!books.length) return clean;
  return clean.replace("</urlset>", () => `${sitemapBlock(books)}\n\n</urlset>`);
}

function supabaseConfig() {
  const env = process.env;
  let url = env.SUPABASE_URL || env.VITE_SUPABASE_URL || "";
  let key = env.SUPABASE_ANON_KEY || env.VITE_SUPABASE_ANON_KEY || "";
  if (!url || !key) {
    const src = fs.readFileSync(path.join(root, "src/lib/supabase.ts"), "utf8");
    url ||= (src.match(/supabaseUrl\s*=\s*["']([^"']+)["']/) || [])[1] || "";
    key ||= (src.match(/supabaseAnonKey\s*=\s*["']([^"']+)["']/) || [])[1] || "";
  }
  return { url: url.replace(/\/$/, ""), key };
}

async function fetchLive() {
  const { url, key } = supabaseConfig();
  if (!url || !key || typeof fetch !== "function") throw new Error("sin configuración de Supabase");
  const rows = [];
  for (let from = 0; from < 20000; from += 1000) {
    const res = await fetch(`${url}/rest/v1/books?select=*&order=id.asc`, {
      headers: { apikey: key, Authorization: `Bearer ${key}`, Range: `${from}-${from + 999}`, "Range-Unit": "items" },
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const page = await res.json();
    if (!Array.isArray(page)) throw new Error("respuesta inesperada");
    rows.push(...page);
    if (page.length < 1000) break;
  }
  return rows;
}

export async function loadBooks() {
  if (process.env.BOOKS_JSON) {
    return { rows: JSON.parse(fs.readFileSync(process.env.BOOKS_JSON, "utf8")), source: `archivo ${process.env.BOOKS_JSON}` };
  }
  try {
    const rows = await fetchLive();
    return { rows, source: "Supabase (en vivo)" };
  } catch (e) {
    console.warn(`[books] lectura en vivo no disponible (${e.message}); se intenta la copia guardada`);
  }
  const saved = path.join(root, "prerender", "books.json");
  if (fs.existsSync(saved)) return { rows: JSON.parse(fs.readFileSync(saved, "utf8")), source: "prerender/books.json" };
  return { rows: [], source: "ninguna" };
}

/** Copia pública de la tabla para src/lib/books.ts: solo los campos que la web usa y sin filas ocultas. */
const CAMPO = /^(id|slug|language|title|subtitle|description|author|image|pages|price|currency|category|tags|sample_url|link|payhip|payhip_url|buy_url|url|created_at)(_(es|en|fr|pt))?$/;
export const copiaPublica = (rows) => rows
  .filter((b) => b?.slug && !["published", "is_published", "is_public", "visible", "active", "is_active", "available"].some((k) => b[k] === false)
    && !["status", "visibility"].some((k) => HIDDEN_STATUS.test(String(b[k] ?? "").trim())))
  .map((b) => Object.fromEntries(Object.entries(b).filter(([k, v]) => CAMPO.test(k) && v !== null && v !== "")));
const PRECARGA = '<link rel="preload" href="/libros.json" as="fetch" crossorigin="anonymous" />';

async function main() {
  if (process.argv.includes("--refresh")) {
    const rows = await fetchLive();
    fs.writeFileSync(path.join(root, "prerender", "books.json"), JSON.stringify(rows, null, 1) + "\n");
    console.log(`[books] prerender/books.json actualizado: ${rows.length} filas`);
    return;
  }
  const dist = path.join(root, "dist");
  if (!fs.existsSync(path.join(dist, "index.html"))) {
    console.log("[books] sin dist/index.html: se omite");
    return;
  }
  const { rows: table, source } = await loadBooks();
  const rows = conEdiciones(withOwn(table));
  const books = selectBooks(rows);
  if (!books.length) {
    console.warn(`[books] 0 libros publicables (fuente: ${source}): no se genera nada, la web sigue como SPA`);
    return;
  }
  fs.writeFileSync(path.join(dist, "libros.json"), JSON.stringify(copiaPublica(table)));
  const template = fs.readFileSync(path.join(dist, "index.html"), "utf8").replace("</head>", `  ${PRECARGA}\n</head>`);
  for (const b of books) {
    const out = path.join(dist, b.language, "books", `${b.slug}.html`);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, renderBookPage(template, b, books));
  }
  let linked = 0;
  for (const lang of LANGS) {
    const lib = path.join(dist, lang, "library.html");
    const block = catalogHtml(lang, books);
    if (!block || !fs.existsSync(lib)) continue;
    const snapFile = path.join(root, "prerender", "snapshots", `${lang}__library.json`);
    if (!fs.existsSync(snapFile)) continue;
    const snapBody = JSON.parse(fs.readFileSync(snapFile, "utf8")).body;
    const html = fs.readFileSync(lib, "utf8");
    const needle = `<div id="root">${snapBody}</div>`;
    if (!snapBody || !html.includes(needle) || html.includes('data-prerender="catalog"')) continue;
    fs.writeFileSync(lib, html.replace("</head>", `  ${PRECARGA}\n</head>`).replace(needle, () => `<div id="root">${snapBody}${block}</div>`));
    linked++;
  }
  const smPath = path.join(dist, "sitemap.xml");
  if (fs.existsSync(smPath)) fs.writeFileSync(smPath, injectIntoSitemap(fs.readFileSync(smPath, "utf8"), books));
  const kept = new Set(books.map((b) => b.id ?? b));
  for (const r of rows) if (!kept.has(r?.id ?? r)) console.log(`[books] descartado: ${r?.language ?? "?"}/${JSON.stringify(r?.slug ?? "?")} — ${discardReason(r)}`);
  const per = Object.fromEntries(LANGS.map((l) => [l, books.filter((b) => b.language === l).length]));
  console.log(`[books] ${books.length} páginas de libros prerenderizadas y añadidas al sitemap (fuente: ${source}; ${JSON.stringify(per)}; descartadas: ${rows.length - books.length}; bibliotecas con enlaces: ${linked})`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    // Nunca romper el build por esto: la web funciona igual que antes.
    console.warn(`[books] omitido por error: ${e.message}`);
  });
}
