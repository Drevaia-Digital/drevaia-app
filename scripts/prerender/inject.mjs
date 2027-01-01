// Post-build: escribe HTML estático por ruta a partir de dist/index.html + las
// instantáneas de prerender/snapshots/*.json (ver scripts/prerender/snapshot.py).
// Sin dependencias: solo Node. Si falta algo, el build NO falla: la web sigue
// funcionando como SPA normal.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const dist = path.join(root, "dist");
const snapDir = path.join(root, "prerender", "snapshots");
const SITE = "https://drevaia.com";

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

if (!fs.existsSync(path.join(dist, "index.html")) || !fs.existsSync(snapDir)) {
  console.log("[prerender] sin dist/index.html o sin snapshots: se omite");
  process.exit(0);
}
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

// hreflang por URL, tomado del sitemap (fuente única de verdad)
const sitemap = fs.readFileSync(path.join(root, "public", "sitemap.xml"), "utf8");
const alternates = new Map();
for (const block of sitemap.split("<url>").slice(1)) {
  const loc = (block.match(/<loc>([^<]+)<\/loc>/) || [])[1];
  if (!loc) continue;
  const links = [...block.matchAll(/<xhtml:link[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"/g)].map((m) => [m[1], m[2]]);
  alternates.set(loc.replace(SITE, ""), links);
}

// Páginas con la misma ruta en los 4 idiomas (biblioteca, índice del blog, legales): hreflang por sustitución
for (const p of [...alternates.keys()]) {
  if (alternates.get(p).length) continue;
  const m = p.match(/^\/(es|en|fr|pt)(\/(library|blog|legal\/[a-z]+))$/);
  if (!m) continue;
  const links = ["es", "en", "fr", "pt"].map((l) => [l, `${SITE}/${l}${m[2]}`]);
  alternates.set(p, [...links, ["x-default", `${SITE}/es${m[2]}`]]);
}

const stripTags = (html) =>
  html
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\b[^>]*?>/gis, (t) =>
      /(name|property)\s*=\s*["'](description|robots|og:[^"']*|twitter:[^"']*)["']/i.test(t) ? "" : t)
    .replace(/<link\b[^>]*rel\s*=\s*["']canonical["'][^>]*>/gi, "");

let count = 0;
for (const file of fs.readdirSync(snapDir).filter((f) => f.endsWith(".json"))) {
  const snap = JSON.parse(fs.readFileSync(path.join(snapDir, file), "utf8"));
  if (!snap.h1 || /introuvable|not found|no encontrad/i.test(snap.h1) || snap.textLen < 150) {
    console.warn(`[prerender] ${snap.path}: contenido insuficiente, se omite`);
    continue;
  }
  const url = SITE + snap.path;
  // última definición gana: la de la página sustituye a la de la plantilla
  const metas = new Map();
  for (const m of snap.metas) metas.set(m.n, m);
  if (!metas.has("robots")) metas.set("robots", { k: "name", n: "robots", c: "index,follow,max-image-preview:large" });
  const og = metas.get("og:url");
  if (!og || og.c === SITE || og.c === SITE + "/") metas.set("og:url", { k: "property", n: "og:url", c: url });

  const canonical = (snap.canonical || url).replace(/\/$/, "");
  const lang = snap.path.split("/")[1] || "es";
  // imagen al compartir: la propia de la página; si es genérica, la del idioma
  const img = metas.get("og:image")?.c;
  if (!img || /\/(logo\.png|images\/(hero-bg|og-[a-z]+)\.jpg)$/.test(img)) {
    const c = `${SITE}/images/compartir-${lang}.jpg`;
    for (const n of ["og:image", "og:image:secure_url"]) metas.set(n, { k: "property", n, c });
    metas.set("og:image:type", { k: "property", n: "og:image:type", c: "image/jpeg" });
    metas.set("twitter:image", { k: "name", n: "twitter:image", c });
  }
  const head = [
    `<title data-rh="true">${esc(snap.title)}</title>`,
    `<link data-rh="true" rel="canonical" href="${esc(canonical)}" />`,
    ...[...metas.values()].map((m) => `<meta data-rh="true" ${m.k}="${esc(m.n)}" content="${esc(m.c)}" />`),
    // si la página ya declara sus hreflang (los gestiona Helmet) se usan esos; si no, los del sitemap
    ...(snap.hreflang?.length
      ? snap.hreflang.map(([l, h]) => `<link data-rh="true" rel="alternate" hreflang="${esc(l)}" href="${esc(h)}" />`)
      : (alternates.get(snap.path) || []).map(([l, h]) => `<link rel="alternate" hreflang="${esc(l)}" href="${esc(h)}" />`)),
    ...snap.jsonld
      .filter((j) => !(/"@type"\s*:\s*"Organization"/.test(j) && j.length < 400))
      .map((j) => j.replaceAll(`${SITE}/images/hero-bg.jpg`, `${SITE}/images/compartir-${lang}.jpg`))
      .map((j) => `<script type="application/ld+json">${j.trim().replace(/<\/script/gi, "<\\/script")}</script>`),
  ].join("\n  ");

  let html = stripTags(template)
    .replace(/<html lang="[^"]*"/, `<html lang="${esc(lang)}"`)
    .replace("</head>", () => `  ${head}\n</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${snap.body}</div>`);

  // /es -> dist/es.html ; /es/blog/x -> dist/es/blog/x.html (sin barra final, igual que el sitemap)
  const out = path.join(dist, snap.path.replace(/^\//, "") + ".html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  count++;
}
console.log(`[prerender] ${count} páginas estáticas escritas en dist/`);
