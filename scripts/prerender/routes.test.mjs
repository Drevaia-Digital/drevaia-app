import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { PUBLIC_ROUTES, PRIVATE_ROUTES, MOVED, buildRedirects, withNoindex, withRootCanonical } from "./routes.mjs";

const read = (p) => fs.readFileSync(new URL(`../../${p}`, import.meta.url), "utf8");

test("cada ruta de la app está cubierta (si no, daría 404 al entrar directamente)", () => {
  const app = [...read("src/app/router/routes.tsx").matchAll(/path="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(app.length > 30);
  const prerendered = ["/es", "/en", "/fr", "/pt", "/:lang/library", "/:lang/blog", "/:lang/blog/:slug",
    "/:lang/books/:slug", "/:lang/legal/:section", "/:lang/empieza"];
  const known = new Set([...PUBLIC_ROUTES, ...PRIVATE_ROUTES, ...MOVED.map((m) => m[0]), ...prerendered,
    "/", "*", "/ebook" /* functions/ebook.ts */]);
  assert.deepEqual(app.filter((r) => !known.has(r)), []);
});

test("cada URL del sitemap tiene su instantánea", () => {
  const locs = [...read("public/sitemap.xml").matchAll(/<loc>https:\/\/drevaia\.com\/([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.length > 0);
  for (const l of locs) {
    assert.ok(fs.existsSync(new URL(`../../prerender/snapshots/${l.replaceAll("/", "__")}.json`, import.meta.url)), l);
  }
});

test("ninguna regla captura todo ni pisa páginas del sitemap", () => {
  const out = buildRedirects({ booksPrerendered: true });
  assert.doesNotMatch(out, /\*/);
  assert.doesNotMatch(out, /^\/es\/books/m);
  const locs = [...read("public/sitemap.xml").matchAll(/<loc>https:\/\/drevaia\.com([^<]+)<\/loc>/g)].map((m) => m[1]);
  const rules = out.split("\n").filter((l) => l.startsWith("/")).map((l) => new RegExp(`^${l.split(" ")[0].replace(/:\w+/g, "[^/]+")}$`));
  for (const l of locs) assert.ok(!rules.some((r) => r.test(l)), l);
});

test("sin datos de libros, sus fichas siguen respondiendo", () => {
  assert.match(buildRedirects({ booksPrerendered: false }), /^\/es\/books\/:slug \/spa 200$/m);
});

test("noindex sustituye al index y la raíz apunta a /es", () => {
  const html = `<head><meta data-rh="true" name="robots" content="index,follow" /></head>`;
  const n = withNoindex(html);
  assert.equal((n.match(/name="robots"/g) || []).length, 1);
  assert.match(n, /noindex/);
  assert.match(withRootCanonical(html), /rel="canonical" href="https:\/\/drevaia\.com\/es"/);
});

test("las fichas en otros idiomas responden solo para libros que existen", () => {
  const out = buildRedirects({ booksPrerendered: true, bookSlugs: ["susurros"] });
  const own = buildRedirects({ booksPrerendered: true, bookSlugs: ["susurros"], editions: ["en/susurros"] });
  assert.doesNotMatch(own, /^\/en\/books\/susurros/m); // edición con HTML propio
  assert.match(own, /^\/fr\/books\/susurros \/spa 200$/m);
  for (const l of ["en", "fr", "pt"]) assert.match(out, new RegExp(`^/${l}/books/susurros /spa 200$`, "m"));
  assert.doesNotMatch(out, /^\/es\/books/m);
  assert.doesNotMatch(out, /books\/:slug \/spa/);
});

test("las reglas fijas van antes que las de comodín y caben en los límites de Cloudflare", () => {
  const bookSlugs = Array.from({ length: 200 }, (_, i) => `libro-${i}`);
  const dyn = buildRedirects({ booksPrerendered: true, bookSlugs }).split("\n").filter((l) => l.startsWith("/")).map((l) => /[:*]/.test(l.split(" ")[0]));
  const first = dyn.indexOf(true);
  assert.ok(first > 600 && dyn.slice(first).every(Boolean));
  assert.ok(dyn.length - first <= 100 && first <= 2000);
});
