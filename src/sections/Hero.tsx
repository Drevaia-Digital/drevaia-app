import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Language } from '@/i18n';
import COMIENZOS from '@/content/comienzos.json';

// La portada se abre como un libro: se toca una cubierta y se lee cómo empieza.
// comienzos.json copia literalmente el principio de cada muestra (public/muestras); si cambia un libro, cambiar los dos.
const TXT: Record<Language, { h1: string; intro: string; pick: string; read: string; see: string }> = {
  es: { h1: 'Donde la palabra te acompaña', intro: 'Libros breves para ponerle nombre a lo que sientes y volver a ti, a tu ritmo.', pick: 'Toca un libro y lee cómo empieza', read: 'Seguir leyendo gratis', see: 'Ver el libro' },
  en: { h1: 'Where words keep you company', intro: 'Short books to put a name to what you feel and come back to yourself, at your own pace.', pick: 'Tap a book and read how it begins', read: 'Keep reading for free', see: 'See the book' },
  fr: { h1: 'Là où les mots t’accompagnent', intro: 'Des livres courts pour mettre un nom sur ce que tu ressens et revenir à toi, à ton rythme.', pick: 'Touche un livre et lis comment il commence', read: 'Continuer à lire gratuitement', see: 'Voir le livre' },
  pt: { h1: 'Onde a palavra acompanha você', intro: 'Livros breves para dar nome ao que você sente e voltar a você, no seu ritmo.', pick: 'Toque em um livro e leia como ele começa', read: 'Continuar lendo grátis', see: 'Ver o livro' },
};

// La fila admite cinco cubiertas; los demás comienzos se leen en la biblioteca.
const PORTADA = COMIENZOS.slice(0, 5);

export function Hero({ language }: { language: Language }) {
  const lang = language in TXT ? language : 'es';
  const t = TXT[lang];
  const [actual, setActual] = useState(COMIENZOS[0].slug);
  const libro = COMIENZOS.find((c) => c.slug === actual) ?? COMIENZOS[0];
  const ed = libro.ediciones[lang];

  return (
    <section className="mx-auto grid max-w-6xl gap-x-16 gap-y-9 px-5 pb-16 pt-10 sm:px-8 md:pb-24 md:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
      <div>
        <h1 className="max-w-xl text-balance font-serif text-[2.6rem] font-semibold leading-[1.05] md:text-6xl">{t.h1}</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-[#6b5a52]">{t.intro}</p>

        <p id="hero-elige" className="mt-8 font-semibold md:mt-12">{t.pick}</p>
        <ul aria-labelledby="hero-elige" className="mt-4 grid max-w-lg grid-cols-5 gap-2.5 sm:gap-4">
          {PORTADA.map((c) => {
            const e = c.ediciones[lang];
            const on = c.slug === libro.slug;
            return (
              <li key={c.slug}>
                <button type="button" aria-pressed={on} aria-controls="hero-pagina" onClick={() => setActual(c.slug)}
                  className={`block w-full rounded-sm outline-offset-4 transition-transform duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3c2f2f] motion-reduce:transition-none ${on ? '-translate-y-2' : 'hover:-translate-y-1'}`}>
                  <img src={e.portada} alt={e.titulo} width={400} height={600} decoding="async"
                    className="aspect-[2/3] w-full rounded-sm bg-[#eadfca] object-cover shadow-[0_12px_22px_-12px_rgba(90,60,30,.6)]" />
                  <span aria-hidden="true" className={`mt-3 block h-[3px] rounded-full ${on ? 'bg-[#3c2f2f]' : 'bg-transparent'}`} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div id="hero-pagina" aria-live="polite" className="[perspective:1600px]">
        <article key={`${lang}-${libro.slug}`} className="hero-pagina flex flex-col rounded-r-lg rounded-l-sm bg-[#fffaf0] px-6 py-8 shadow-[inset_22px_0_26px_-22px_rgba(90,60,30,.35),0_24px_48px_-24px_rgba(90,60,30,.5)] sm:px-11 sm:py-12 lg:min-h-[37rem]">
          <h2 className="text-balance font-serif text-xl font-semibold leading-snug sm:text-2xl">{ed.titulo}</h2>
          <div className="mt-5 max-w-[34rem] space-y-3 font-serif text-[1.075rem] leading-[1.7] sm:mt-7 sm:text-[1.15rem]">
            {ed.texto.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-auto lg:pt-8">
            <a href={ed.muestra} target="_blank" rel="noopener" className="inline-flex min-h-[52px] items-center rounded-md bg-[#3c2f2f] px-6 text-lg font-semibold text-[#fffaf0] transition-colors hover:bg-[#5a4438]">{t.read}</a>
            <Link to={`/${lang}/books/${libro.slug}`} className="inline-flex min-h-[48px] items-center font-semibold underline underline-offset-4">{t.see}</Link>
          </div>
        </article>
      </div>
    </section>
  );
}
