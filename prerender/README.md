# Prerenderizado para buscadores

Drevaia es una SPA (React + Vite): sin esto, cada URL devuelve el mismo `index.html` casi vacío y Google
tiene que ejecutar JavaScript para ver el contenido. Eso suele acabar en «Rastreada: actualmente sin indexar».

**Qué hace ahora el build** (`npm run build`):
1. `vite build` genera la app.
2. `scripts/prerender/inject.mjs` escribe, por cada URL del `public/sitemap.xml`, un HTML estático
   (`dist/es.html`, `dist/es/blog/<slug>.html`, …) con título, descripción, canonical, hreflang, Open Graph,
   JSON-LD y el contenido de la página ya dentro de `#root`. React sigue montando encima como siempre.

**Las instantáneas** (`prerender/snapshots/*.json`) se generan en local con un navegador y se guardan en el repositorio,
así el build en Cloudflare no necesita navegador. Regenerarlas cuando cambien artículos, biblioteca o textos de portada:

```bash
npx vite build --outDir /tmp/dv-dist --emptyOutDir
python3 scripts/prerender/snapshot.py /tmp/dv-dist     # requiere python3 + playwright + chromium
git add prerender && git commit
```

**Reglas:**
- Una URL nueva (artículo, idioma) debe añadirse al `public/sitemap.xml` y regenerarse las instantáneas.
- Si una ruta no existe en la app, el script la omite (no escribe páginas «no encontrado»).
- Las rutas con barra final no se generan: el sitemap y los canonical usan URLs sin barra final.

## Páginas de libros (`/{lang}/books/{slug}`)

Las fichas de los ebooks salen de la tabla `books` de Supabase, no de instantáneas. Tras `inject.mjs`, el build ejecuta
`scripts/prerender/books.mjs`, que:

1. Lee `books` en solo lectura con la misma URL y clave **pública** de `src/lib/supabase.ts` (si falla, usa `prerender/books.json`
   si existe; si no hay datos, el build sigue y las fichas funcionan como SPA, igual que antes).
2. Escribe `dist/{lang}/books/{slug}.html` con título, descripción, canonical, hreflang, Open Graph, JSON-LD (`Book` y
   `BreadcrumbList`) y el contenido ya dentro de `#root`. React monta encima como en el resto de páginas.
3. Añade esas URL a `dist/sitemap.xml` (bloque `BOOKS:START/END`; `public/sitemap.xml` no se modifica).

**Reglas:** solo entran libros con idioma publicado (es/en/fr/pt), slug seguro, descripción útil (≥ 40 caracteres) y sin marca de
borrador/no publicado (`published`, `visible`, `active`, `status`…). hreflang solo para los idiomas en los que ese slug existe
de verdad. `lastmod` solo si la fila trae `updated_at`; si no, se omite. Los productos nuevos o cambiados aparecen en cada
despliegue (no hace falta tocar código).

```bash
npm run test:seo        # pruebas del generador (datos de ejemplo en scripts/prerender/__fixtures__)
npm run books:refresh   # (opcional) guarda una copia local en prerender/books.json
BOOKS_JSON=scripts/prerender/__fixtures__/books.sample.json npm run build   # prueba local con datos de ejemplo
```

## Direcciones inexistentes (404 real)

`scripts/prerender/routes.mjs` es el último paso del build. Genera `dist/404.html` y `dist/_redirects`, de modo que una URL
que no existe devuelve código 404 en lugar de la portada con código 200.

- **Ruta nueva sin prerender:** añadirla a `PUBLIC_ROUTES` o `PRIVATE_ROUTES` (`noindex`). `npm run test:seo` falla si falta.
- **Libros:** si el build no puede leer Supabase, sus fichas siguen respondiendo como SPA, pero no entran en el sitemap.
  Aparece un AVISO en el registro del despliegue: hay que volver a desplegar.
- **Libro nuevo:** hace falta un despliegue para que su dirección directa responda 200.
