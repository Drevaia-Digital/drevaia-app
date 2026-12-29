#!/usr/bin/env python3
"""
Genera las "instantáneas" de prerenderizado de drevaia.com.

Para cada URL del sitemap abre la web ya compilada en un navegador, espera a que
React la pinte y guarda: las etiquetas del <head> (título, descripción, canonical,
Open Graph...) y el HTML del contenido. El build (scripts/prerender/inject.mjs)
las escribe luego como HTML estático en dist/<ruta>/index.html, de modo que Google
recibe la página completa sin depender de ejecutar JavaScript.

Uso (en local, requiere Python + playwright + chromium):
    npx vite build --outDir /tmp/dv-dist --emptyOutDir
    python3 scripts/prerender/snapshot.py /tmp/dv-dist

Regenerar solo cuando cambie contenido (artículos, biblioteca, textos de portada).
"""
import json, re, subprocess, sys, time, os, signal
from pathlib import Path
from urllib.request import urlopen
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "prerender" / "snapshots"
DIST = sys.argv[1] if len(sys.argv) > 1 else "/tmp/dv-dist"
PORT = 4199
BASE = f"http://127.0.0.1:{PORT}"

urls = re.findall(r"<loc>https://drevaia\.com([^<]*)</loc>", (ROOT / "public" / "sitemap.xml").read_text(encoding="utf-8"))

EXTRACT = r"""
() => {
  const q = (s) => document.querySelector(s);
  const metas = [...document.head.querySelectorAll('meta[name], meta[property]')]
    .map(m => ({ k: m.getAttribute('name') ? 'name' : 'property', n: m.getAttribute('name') || m.getAttribute('property'), c: m.getAttribute('content') }))
    .filter(m => /^(description|robots|og:|twitter:)/.test(m.n));
  const root = document.getElementById('root').cloneNode(true);
  root.querySelectorAll('script, noscript, [data-cookie-consent], [aria-label*="ookie" i], [aria-label*="onsentimiento" i]').forEach(e => e.remove());
  return {
    title: document.title,
    canonical: (q('link[rel="canonical"]') || {}).href || null,
    hreflang: [...document.head.querySelectorAll('link[rel="alternate"][hreflang]')].map(l => [l.getAttribute('hreflang'), l.href]),
    metas,
    jsonld: [...document.head.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent),
    h1: (q('h1') || {}).textContent || '',
    textLen: (document.getElementById('root').innerText || '').length,
    body: root.innerHTML,
  };
}
"""

srv = subprocess.Popen(["npx", "vite", "preview", "--outDir", DIST, "--port", str(PORT), "--strictPort", "--host", "127.0.0.1"],
                       cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, preexec_fn=os.setsid)
try:
    for _ in range(60):
        try: urlopen(BASE + "/es", timeout=1); break
        except Exception: time.sleep(0.5)
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("*.json"): old.unlink()  # evita instantáneas de rutas que ya no existen
    report = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={"width": 1280, "height": 900}, locale="es-CO")
        # sin red externa (analítica, Supabase, fuentes): el contenido no debe depender de ellas
        ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith(BASE) else r.abort())
        # tabla de libros vacía: si la petición fallase, la biblioteca guardaría su aviso de error
        ctx.route("**/rest/v1/books*", lambda r: r.fulfill(json=[], headers={"access-control-allow-origin": "*", "access-control-allow-headers": "*"}))
        ctx.add_init_script("try{localStorage.setItem('cookie-consent','denied')}catch(e){}")
        for u in urls:
            pg = ctx.new_page()
            pg.goto(BASE + u, wait_until="networkidle", timeout=45000)
            try: pg.wait_for_selector("h1", timeout=15000)
            except Exception: pass
            pg.wait_for_timeout(1500)
            d = pg.evaluate(EXTRACT)
            pg.close()
            f = OUT / (("index" if u in ("", "/") else u.strip("/").replace("/", "__")) + ".json")
            f.write_text(json.dumps({"path": u, **d}, ensure_ascii=False), encoding="utf-8")
            report.append((u, d["title"][:60], len(d["h1"]) > 0, d["textLen"], len(d["body"])))
        b.close()
    for r in report: print(r)
finally:
    os.killpg(os.getpgid(srv.pid), signal.SIGTERM)
