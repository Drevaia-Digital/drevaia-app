import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Navigation } from '@/sections/Navigation';
import { Footer } from '@/sections/Footer';
import { SEO } from '@/partials/SEO';
import { supabase } from '@/lib/supabase';
import { trackEvent } from '@/lib/analytics';
import { addToHistory } from '@/lib/userHistory';
import { getBookCover, getBookPrice, getBookTitle, publicSlug } from '@/lib/bookTitles';
import { getFicha, type Momento } from '@/content/fichas';
import type { Language } from '@/i18n';

type Row = Record<string, unknown> & { id: string; title: string; slug: string; language?: string };
type Grupo = Momento | 'otros';

const ORDEN: Grupo[] = ['lejos', 'duele', 'limites', 'camino', 'trabajo', 'otros'];

const TXT: Record<Language, {
  title: string; description: string; h1: string; intro: string; nav: string; loading: string; failed: string; retry: string;
  free: string; freeTitle: string; freeText: string; freeCta: string; groups: Record<Grupo, string>;
}> = {
  es: {
    title: 'Biblioteca', description: 'Libros de Drevaia para poner palabras a lo que estás viviendo: vacío, límites, duelos, dirección y trabajo propio. Elige por lo que te pasa.',
    h1: 'Un libro para lo que estás viviendo', intro: 'No hace falta saber qué título buscas. Empieza por lo que más se parece a tu momento.',
    nav: 'Elegir por momento', loading: 'Cargando los libros…', failed: 'No pudimos cargar los libros.', retry: 'Intentar de nuevo', free: 'Gratis',
    freeTitle: '¿Prefieres conocernos antes?', freeText: 'Empieza por la lectura gratuita, a tu ritmo.', freeCta: 'Leer gratis primero',
    groups: { lejos: 'Me siento lejos de mí', duele: 'Algo todavía me duele', limites: 'Sostener todo me agota', camino: 'No veo el siguiente paso', trabajo: 'Quiero que mi trabajo se vea', otros: 'Más lecturas' },
  },
  en: {
    title: 'Library', description: 'Drevaia books that put words to what you are living: emptiness, limits, grief, direction and your own work. Choose by what is happening to you.',
    h1: 'A book for what you are living', intro: 'You don’t need to know which title you want. Start with whatever feels closest to this moment.',
    nav: 'Choose by moment', loading: 'Loading the books…', failed: 'We couldn’t load the books.', retry: 'Try again', free: 'Free',
    freeTitle: 'Would you rather get to know us first?', freeText: 'Start with the free reading, at your own pace.', freeCta: 'Read for free first',
    groups: { lejos: 'I feel far from myself', duele: 'Something still hurts', limites: 'I’m worn out from holding on', camino: 'I can’t see the next step', trabajo: 'I want my work to be seen', otros: 'More to read' },
  },
  fr: {
    title: 'Bibliothèque', description: 'Des livres Drevaia pour mettre des mots sur ce que tu vis : vide, limites, deuil, direction et travail personnel. Choisis selon ce que tu traverses.',
    h1: 'Un livre pour ce que tu vis', intro: 'Pas besoin de savoir quel titre tu cherches. Commence par ce qui ressemble le plus à ton moment.',
    nav: 'Choisir selon le moment', loading: 'Chargement des livres…', failed: 'Impossible de charger les livres.', retry: 'Réessayer', free: 'Gratuit',
    freeTitle: 'Tu préfères nous découvrir d’abord ?', freeText: 'Commence par la lecture gratuite, à ton rythme.', freeCta: 'Lire d’abord gratuitement',
    groups: { lejos: 'Je me sens loin de moi', duele: 'Quelque chose me fait encore mal', limites: 'Je n’en peux plus de tout porter', camino: 'Je ne vois pas le prochain pas', trabajo: 'Je veux que mon travail soit vu', otros: 'Autres lectures' },
  },
  pt: {
    title: 'Biblioteca', description: 'Livros da Drevaia para dar palavras ao que você está vivendo: vazio, limites, luto, direção e trabalho próprio. Escolha pelo que acontece com você.',
    h1: 'Um livro para o que você está vivendo', intro: 'Não é preciso saber qual título você procura. Comece pelo que mais se parece com o seu momento.',
    nav: 'Escolher por momento', loading: 'Carregando os livros…', failed: 'Não foi possível carregar os livros.', retry: 'Tentar de novo', free: 'Grátis',
    freeTitle: 'Prefere nos conhecer antes?', freeText: 'Comece pela leitura gratuita, no seu ritmo.', freeCta: 'Ler grátis primeiro',
    groups: { lejos: 'Eu me sinto longe de mim', duele: 'Algo ainda me dói', limites: 'Sustentar tudo me esgota', camino: 'Não vejo o próximo passo', trabajo: 'Quero que meu trabalho seja visto', otros: 'Mais leituras' },
  },
};

export default function LibraryPage() {
  const { language } = useLanguage();
  const lang = (language in TXT ? language : 'es') as Language;
  const t = TXT[lang];
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => { trackEvent({ type: 'open_library' }); }, []);

  useEffect(() => {
    let alive = true;
    supabase.from('books').select('*').then(({ data, error }) => {
      if (!alive) return;
      if (error) setFailed(true);
      else setRows(((data ?? []) as Row[]).filter((b) => b.slug).map((b) => ({ ...b, slug: publicSlug(b.slug) })));
    });
    return () => { alive = false; };
  }, [attempt]);

  // Entrada desde el portal con ?book=<id>: abre la ficha de ese libro.
  const target = searchParams.get('book');
  useEffect(() => {
    const found = target && rows?.find((b) => String(b.id) === target);
    if (!found) return;
    trackEvent({ type: 'open_book_from_portal', meta: { id: found.id } });
    navigate(`/${lang}/books/${found.slug}`, { replace: true });
  }, [rows, target, lang, navigate]);

  const groups = useMemo(() => {
    const by = new Map<Grupo, Row[]>();
    for (const b of rows ?? []) {
      const g = getFicha(b.slug).momento ?? 'otros';
      by.set(g, [...(by.get(g) ?? []), b]);
    }
    return ORDEN.filter((g) => by.has(g)).map((g) => [g, by.get(g)!] as const);
  }, [rows]);

  // Enlace directo a una situación (/library#duele): las secciones aparecen después de cargar los libros.
  useEffect(() => {
    if (rows && window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [rows]);

  const priceOf = (b: Row) => {
    const p = getBookPrice(b as Parameters<typeof getBookPrice>[0], lang);
    if (p === undefined || p === null || p === '' || !Number.isFinite(Number(p))) return '';
    return Number(p) === 0 ? t.free : `$${p} ${String(b.currency ?? '').trim() || 'USD'}`;
  };

  return (
    <div className="min-h-screen bg-[#f6efe0] text-[#3c2f2f]">
      <SEO title={`${t.title} | Drevaia Digital`} description={t.description} language={lang} canonicalUrl={`https://drevaia.com/${lang}/library`} />
      <Navigation />
      <main className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8 md:pt-36">
        <h1 className="max-w-3xl text-balance font-serif text-4xl font-semibold leading-[1.1] md:text-6xl">{t.h1}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#6b5a52]">{t.intro}</p>

        {groups.length > 0 && (
          <nav aria-label={t.nav} className="mt-9 flex flex-wrap gap-x-3 gap-y-3">
            {groups.filter(([g]) => g !== 'otros').map(([g]) => (
              <a key={g} href={`#${g}`} className="inline-flex min-h-[48px] items-center rounded-md border-2 border-[#3c2f2f] px-4 font-semibold transition-colors hover:bg-[#3c2f2f] hover:text-[#fffaf0]">{t.groups[g]}</a>
            ))}
          </nav>
        )}

        {!rows && (
          <div className="mt-14 min-h-[50vh]">
            <p role="status" className="text-lg">{failed ? t.failed : t.loading}</p>
            {failed && (
              <button type="button" onClick={() => { setFailed(false); setAttempt((n) => n + 1); }}
                className="mt-5 min-h-[48px] rounded-md border-2 border-[#3c2f2f] px-6 font-semibold">{t.retry}</button>
            )}
          </div>
        )}

        {groups.map(([g, books], gi) => (
          <section key={g} id={g} aria-labelledby={`${g}-t`} className="mt-16 scroll-mt-28 md:mt-20">
            <h2 id={`${g}-t`} className="font-serif text-2xl font-semibold md:text-3xl">{t.groups[g]}</h2>
            <ul className="mt-7 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 md:gap-x-8">
              {books.map((b, i) => {
                const title = getBookTitle(b, lang);
                return (
                  <li key={b.id}>
                    <Link to={`/${lang}/books/${b.slug}`} onClick={() => addToHistory({ id: b.id, title })} className="group block">
                      <img src={getBookCover(b, lang)} alt="" width={400} height={600} loading={gi === 0 && i < 4 ? 'eager' : 'lazy'} decoding="async"
                        className="aspect-[2/3] w-full rounded-sm bg-[#eadfca] object-contain shadow-[0_14px_28px_-14px_rgba(90,60,30,.55)] transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none" />
                      <h3 className="mt-4 line-clamp-3 font-serif text-lg font-semibold leading-snug group-hover:underline">{title}</h3>
                      <p className="mt-1.5 text-[15px] leading-snug text-[#6b5a52]">{getFicha(b.slug).vive?.[lang] ?? ''}</p>
                      <p className="mt-2 font-semibold">{priceOf(b)}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <section className="mt-20 flex flex-col gap-5 bg-[#fffaf0] p-7 sm:flex-row sm:items-center sm:justify-between md:p-9">
          <div>
            <h2 className="font-serif text-2xl font-semibold">{t.freeTitle}</h2>
            <p className="mt-2 text-[#6b5a52]">{t.freeText}</p>
          </div>
          <Link to={`/${lang}/empieza`} className="inline-flex min-h-[48px] shrink-0 items-center gap-2 self-start rounded-md border-2 border-[#3c2f2f] px-5 font-semibold sm:self-auto">
            {t.freeCta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
