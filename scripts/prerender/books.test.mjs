// Pruebas del prerenderizado de libros. Sin dependencias: `node --test scripts/prerender/books.test.mjs`
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { copiaPublica, conEdiciones, withOwn, TYPO_COVERS, buyUrlOf, coverOf, catalogHtml, relatedHtml, selectBooks, renderBookPage, injectIntoSitemap, metaDescription, alternatesFor, lastmodOf } from "./books.mjs";

const dir = path.dirname(fileURLToPath(import.meta.url));
const rows = JSON.parse(fs.readFileSync(path.join(dir, "__fixtures__/books.sample.json"), "utf8"));
const template = `<!doctype html><html lang="es"><head><title>x</title><meta name="description" content="viejo"/><link rel="canonical" href="https://drevaia.com/"/></head><body><div id="root"></div></body></html>`;

test("filtra libros no públicos, duplicados, slugs peligrosos e idiomas no publicados", () => {
  const ids = selectBooks(rows).map((b) => b.id);
  assert.deepEqual(ids, ["t1", "t2", "t3"]);
});

test("hreflang solo para los idiomas donde el libro existe", () => {
  const books = selectBooks(rows);
  const both = alternatesFor(books[0], books).map(([l]) => l);
  assert.deepEqual(both, ["es", "en", "x-default"]);
  const single = alternatesFor(books[2], books);
  assert.deepEqual(single, [["fr", "https://drevaia.com/fr/books/seulement-en-francais"], ["x-default", "https://drevaia.com/fr/books/seulement-en-francais"]]);
});

test("la página tiene título, descripción, canonical, hreflang, JSON-LD y contenido", () => {
  const books = selectBooks(rows);
  const html = renderBookPage(template, books[0], books);
  assert.match(html, /<html lang="es"/);
  assert.match(html, /<title data-rh="true">Libro de prueba &quot;A&amp;B&quot; \| Drevaia Digital<\/title>/);
  assert.match(html, /rel="canonical" href="https:\/\/drevaia\.com\/es\/books\/libro-de-prueba"/);
  assert.match(html, /hreflang="en" href="https:\/\/drevaia\.com\/en\/books\/libro-de-prueba"/);
  assert.match(html, /hreflang="x-default" href="https:\/\/drevaia\.com\/es\/books\/libro-de-prueba"/);
  assert.match(html, /"@type":"Book"/);
  assert.match(html, /"@type":"BreadcrumbList"/);
  assert.match(html, /<h1>Libro de prueba &quot;A&amp;B&quot;<\/h1>/);
  assert.doesNotMatch(html, /<b>HTML<\/b>/); // el HTML de los datos no se inyecta
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
  assert.equal((html.match(/<title/g) || []).length, 1);
  assert.doesNotMatch(html, /viejo/);
});

test("un enlace de compra que no es https no se publica", () => {
  const books = selectBooks(rows);
  const html = renderBookPage(template, books[1], books);
  assert.doesNotMatch(html, /javascript:/);
  assert.match(html, /<html lang="en"/);
});

test("el sitemap añade los libros, es idempotente y no inventa lastmod", () => {
  const books = selectBooks(rows);
  const base = `<?xml version="1.0"?>\n<urlset>\n<url><loc>https://drevaia.com/es</loc></url>\n</urlset>`;
  const once = injectIntoSitemap(base, books);
  const twice = injectIntoSitemap(once, books);
  assert.equal(once, twice);
  assert.equal((once.match(/<url>/g) || []).length, 1 + books.length);
  assert.match(once, /<lastmod>2026-12-20<\/lastmod>/); // solo t1 tiene updated_at
  assert.equal((once.match(/<lastmod>/g) || []).length, 1);
  assert.equal(lastmodOf(books[1]), "");
  assert.equal(injectIntoSitemap(once, []), base.replace("</urlset>", "</urlset>"));
});

test("la meta descripción se recorta sin cortar palabras", () => {
  const d = metaDescription("palabra ".repeat(60));
  assert.ok(d.length <= 160 && d.endsWith("…"));
});

test("enlazado interno: relacionados y catálogo con <a href> reales, solo del mismo idioma", () => {
  const books = selectBooks(rows);
  assert.equal(relatedHtml(books[0], books), ""); // solo hay un libro en español
  const cat = catalogHtml("es", books);
  assert.match(cat, /<a href="\/es\/books\/libro-de-prueba">/);
  assert.doesNotMatch(cat, /\/en\/books/);
  assert.equal(catalogHtml("pt", books), "");
  const two = [books[0], { ...books[0], id: "x", slug: "otro-libro", title: "Otro" }];
  assert.match(relatedHtml(two[0], two), /\/es\/books\/otro-libro/);
});

test("el enlace de compra sale de buy_url_<idioma> aunque `link` esté vacío", () => {
  const b = { language: "es", link: null, buy_url_es: "https://payhip.com/b/AAA", buy_url_en: "https://payhip.com/b/BBB" };
  assert.equal(buyUrlOf(b), "https://payhip.com/b/AAA");
  assert.equal(buyUrlOf({ language: "fr", link: "https://payhip.com/b/CCC" }), "https://payhip.com/b/CCC");
  assert.equal(buyUrlOf({ language: "es", buy_url_es: "javascript:alert(1)" }), "");
});

test("la portada relativa se publica con URL absoluta y las que tienen erratas usan la provisional", () => {
  assert.equal(coverOf({ language: "es", slug: "x", image: "/images/books/a-ñ.webp" }), "https://drevaia.com/images/books/a-%C3%B1.webp");
  assert.equal(coverOf({ language: "es", slug: "x", image: "//otro.com/a.webp" }), "");
  const lib = fs.readFileSync(path.join(dir, "../../src/lib/bookTitles.ts"), "utf8").split("TYPO_COVERS")[1];
  for (const s of TYPO_COVERS) {
    assert.ok(lib.includes(`"${s}"`));
    for (const l of ["es", "en", "fr", "pt"]) assert.ok(fs.existsSync(path.join(dir, `../../public/images/books/tipo/${s}-${l}.webp`)));
  }
});

test("un salto de línea o una ñ en el identificador no dejan al libro sin página", () => {
  const base = { language: "es", title: "T", description: "Una descripción suficientemente larga para publicarse." };
  const out = selectBooks([{ ...base, id: 1, slug: "lidiar-contra-la-derrota\n" }, { ...base, id: 2, slug: "nunca-pares-de-soñar" }, { ...base, id: 3, slug: "con espacios/../x" }]);
  assert.deepEqual(out.map((b) => b.slug), ["lidiar-contra-la-derrota", "nunca-pares-de-sonar"]);
  assert.equal(out[0].title, "Liderar contra la derrota");
});

test("los textos editoriales están en los cuatro idiomas y sin promesas", () => {
  const T = JSON.parse(fs.readFileSync(new URL("../../src/content/fichas.json", import.meta.url), "utf8"));
  assert.ok(Object.keys(T).length >= 21);
  for (const [slug, f] of Object.entries(T)) {
    for (const l of ["es", "en", "fr", "pt"]) assert.ok(f.descripcion[l]?.length >= 40, `${slug}/${l}`);
    assert.doesNotMatch(JSON.stringify(f), /sanar|sanaci|heal|guéri|curar|cura |garanti|guarant|diagn|transform|bestseller/i, slug);
  }
});

test("las etiquetas y categorías que prometen sanar no se publican", () => {
  const [b] = selectBooks([{ language: "es", slug: "susurros", title: "Susurros", description: "Texto de la tabla.", category: "Sanación", tags: ["calma", "sanación interior"] }]);
  assert.deepEqual([b.category, b.tags], ["", ["calma"]]);
  assert.match(b.description, /días difíciles/);
});

test("los libros del repositorio se suman a la tabla, sin duplicar y nunca solos", () => {
  assert.deepEqual(withOwn([]), []);
  const all = selectBooks(withOwn(rows));
  const own = all.find((b) => b.slug === "porque-lo-escribi");
  const propios = all.filter((b) => !rows.some((r) => r.slug === b.slug));
  assert.equal(all.length, 3 + propios.length);
  assert.ok(propios.length >= 2);
  const html = renderBookPage(template, own, all);
  assert.match(html, /href="https:\/\/payhip\.com\/b\/7Tfiu"/);
  assert.match(html, /href="\/muestras\/porque-lo-escribi\.pdf"/);
  for (const f of propios.flatMap((b) => [b.image, b.sample_url])) assert.ok(fs.existsSync(path.join(dir, "../../public", f)), f);
  const row = { ...own, id: "tabla" };
  assert.equal(withOwn([row]).filter((b) => b.slug === row.slug).length, 1);
  assert.ok(withOwn([row]).includes(row));
});

test("un libro de la tabla con edición nueva enseña su muestra y sus páginas", () => {
  const all = selectBooks(["es", "fr"].map((language) => ({ language, slug: "heridas-invisibles", title: "Heridas invisibles", description: "Texto de la tabla.", pages: 35 })));
  assert.deepEqual(all.map((b) => [b.pages, b.sample_url]), [[55, "/muestras/heridas-invisibles.pdf"], [55, "/muestras/heridas-invisibles-fr.pdf"]]);
  for (const b of all) assert.ok(fs.existsSync(path.join(dir, "../../public", b.sample_url)));
  assert.match(renderBookPage(template, all[0], all), /href="\/muestras\/heridas-invisibles\.pdf"/);
});

test("cada edición de un libro del repositorio tiene página propia en su idioma", () => {
  const all = selectBooks(withOwn(rows));
  const eds = all.filter((b) => b.slug === "la-verdadera-pregunta-debajo-de-las-palabras");
  assert.deepEqual(eds.map((b) => b.language).sort(), ["en", "es", "fr", "pt"]);
  assert.equal(new Set(eds.map(buyUrlOf)).size, 4);
  const html = renderBookPage(template, eds.find((b) => b.language === "en"), all);
  assert.match(html, /<h1>The Real Question Beneath the Words<\/h1>/);
  assert.match(html, /hreflang="fr"/);
  assert.match(html, /payhip\.com\/b\/ozdqY/);
  assert.doesNotMatch(html, /lgBkR/);
});

test("un libro de la tabla tiene página en cada idioma con título, descripción y enlace propios", () => {
  const fila = { id: "ff640d97-3130-4220-9178-966a83f1a1e2", language: "es", slug: "heridas-invisibles", title: "Heridas invisibles", subtitle: "Solo en español", category: "Emociones", tags: ["calma"],
    description: "Texto de la tabla.", buy_url_es: "https://payhip.com/b/Wz0IG", buy_url_en: "https://payhip.com/b/BYviE", buy_url_fr: "https://payhip.com/b/6xTwV" };
  const all = selectBooks(conEdiciones([fila]));
  assert.deepEqual(all.map((b) => b.language), ["es", "en", "fr"]); // sin enlace en portugués no hay página
  const html = renderBookPage(template, all[1], all);
  assert.match(html, /<h1>Invisible Wounds<\/h1>/);
  assert.match(html, /canonical" href="https:\/\/drevaia\.com\/en\/books\/heridas-invisibles"/);
  assert.match(html, /payhip\.com\/b\/BYviE/);
  assert.match(html, /heridas-invisibles-en\.pdf/);
  assert.doesNotMatch(html, /Solo en español|calma|Emociones|Wz0IG/);
  const en = { ...fila, language: "en", title: "Fila propia" };
  assert.deepEqual(conEdiciones([fila, en]).filter((b) => b.language === "en"), [en]);
});

test("la copia pública no lleva filas ocultas ni campos que la web no usa", () => {
  const out = copiaPublica([
    { id: "1", slug: "a", title: "A", language: "es", buy_url_en: "https://payhip.com/b/x", nota_interna: "no", subtitle: null },
    { id: "2", slug: "b", title: "B", status: "draft" },
    { id: "3", slug: "c", title: "C", is_public: false },
    { id: "4", title: "sin slug" },
  ]);
  assert.deepEqual(out, [{ id: "1", slug: "a", title: "A", language: "es", buy_url_en: "https://payhip.com/b/x" }]);
});

test("los enlaces corregidos mandan sobre la tabla y una edición que no existe no se vende", () => {
  const rows = withOwn([
    { id: "9aed5a44-fb49-4553-92c1-f19eb440b292", language: "es", slug: "el-tiempo-no-pudo-borrar", buy_url_es: "https://payhip.com/b/ES", buy_url_fr: "https://payhip.com/b/VIEJO" },
    { id: "b27147af-22fd-4a85-bb55-f66722e8287d", language: "es", slug: "lidiar-contra-la-derrota", buy_url_es: "https://payhip.com/b/PT", buy_url_pt: "https://payhip.com/b/PT" },
  ]);
  const de = (slug) => rows.find((r) => r.slug === slug);
  assert.equal(buyUrlOf({ ...de("el-tiempo-no-pudo-borrar"), language: "fr" }), "https://payhip.com/b/KJ7I1");
  assert.equal(buyUrlOf(de("lidiar-contra-la-derrota")), "");
  assert.equal(buyUrlOf({ ...de("lidiar-contra-la-derrota"), language: "pt" }), "https://payhip.com/b/PT");
});
