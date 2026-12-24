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
