// Imagen que se ve al compartir el sitio (1200×630), una por idioma. Deja public/images/compartir-<idioma>.jpg
// Uso: FUENTES=<carpeta node_modules con @fontsource> node scripts/portadas/compartir.cjs
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const F = process.env.FUENTES;
const face = (n, w, f) => `@font-face{font-family:"${n}";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(F, f)).toString('base64')})}`;
const css = face('Playfair Display', 600, '@fontsource/playfair-display/files/playfair-display-latin-600-normal.woff2') + face('Montserrat', 500, '@fontsource/montserrat/files/montserrat-latin-500-normal.woff2');
const T = {
  es: ['Libros que<br>acompañan', 'Para leer con calma, a tu ritmo'],
  en: ['Books that<br>stay with you', 'To read calmly, at your own pace'],
  fr: ['Des livres qui<br>accompagnent', 'À lire en douceur, à son rythme'],
  pt: ['Livros que<br>acompanham', 'Para ler com calma, no seu ritmo'],
};
const html = ([t, s]) => `<style>${css}*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;background:linear-gradient(155deg,#fffaf0,#f6ead4 55%,#e6d2b1);color:#3c2f2f;font-family:Montserrat,sans-serif;font-weight:500}
.luz{position:absolute;inset:-20%;background:linear-gradient(112deg,transparent 30%,#fff9 31%,#fffc 43%,transparent 44%,transparent 47%,#fff9 48%,#fffb 60%,transparent 61%);filter:blur(16px)}
main{position:absolute;left:84px;top:0;height:630px;display:flex;flex-direction:column;justify-content:center;gap:28px}h1{font:600 84px/1.08 "Playfair Display",serif}p{font-size:28px}b{font-weight:500;font-size:24px;margin-top:26px}
svg{position:absolute;right:56px;top:105px;width:430px;height:430px}</style><div class="luz"></div>
<main><h1>${t}</h1><p>${s}</p><b>drevaia.com</b></main>
<svg viewBox="0 0 430 430" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="o" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e2bd62"/><stop offset=".5" stop-color="#b07d1f"/><stop offset="1" stop-color="#e8c878"/></linearGradient></defs>
<circle cx="215" cy="150" r="88" fill="url(#o)"/><path d="M215 250C165 212 90 204 24 222V372C90 354 165 362 215 400C265 362 340 354 406 372V222C340 204 265 212 215 250Z" fill="#fffaf0" stroke="#5a4438" stroke-width="5"/><path d="M215 250V400M60 262C100 254 142 260 178 278M60 304C100 296 142 302 178 320M370 262C330 254 288 260 252 278M370 304C330 296 288 302 252 320" stroke="#5a4438" stroke-width="4"/></svg>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const l of Object.keys(T)) {
    await p.setContent(html(T[l])); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.resolve(__dirname, `../../public/images/compartir-${l}.jpg`), type: 'jpeg', quality: 88 });
  }
  await b.close();
})();
