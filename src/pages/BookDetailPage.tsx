import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Navigation } from '@/sections/Navigation';
import { Footer } from '@/sections/Footer';
import { SEO } from '@/partials/SEO';
import { watchBooks, isOwnBook, type BookRow as Row } from '@/lib/books';
import { trackEvent } from '@/lib/analytics';
import { FavoriteButtonSupabase } from '@/components/FavoriteButtonSupabase';
import { usePageTracking } from '@/hooks/useAnalytics';
import { getBookCover, getBookPrice, getBookTitle, getBuyUrl, hasOwnEdition, publicSlug } from '@/lib/bookTitles';
import { getFicha } from '@/content/fichas';
import type { Language } from '@/i18n';

const SERIF = { fontFamily: '"Playfair Display", Georgia, "Times New Roman", serif' };

const TXT = {
  es: {
    back: 'Biblioteca', by: 'por', buy: 'Comprar el ebook', sample: 'Leer el comienzo gratis', get: 'Recibir el ebook', free: 'Gratis', price: 'Precio',
    pages: 'páginas', how: 'La compra se completa en Payhip.',
    edition: 'Esta edición está en', only: 'Por ahora, este libro solo está en', next: 'Para seguir leyendo', more: 'Ver la lectura', loading: 'Abriendo el libro…',
    missing: 'No encontramos este libro.', failed: 'No pudimos abrir este libro. Revisa tu conexión e inténtalo de nuevo.', retry: 'Reintentar',
    doubt: '¿Prefieres conocernos antes?', doubtText: 'Empieza por la lectura gratuita. Si te acompaña, este libro seguirá aquí.', doubtCta: 'Leer gratis primero',
    care: 'Contenido informativo, no sustituye la atención de un profesional.',
    langs: { es: 'español', en: 'inglés', fr: 'francés', pt: 'portugués' },
  },
  en: {
    back: 'Library', by: 'by', buy: 'Buy the ebook', sample: 'Read the opening for free', get: 'Get the ebook', free: 'Free', price: 'Price',
    pages: 'pages', how: 'Checkout takes place on Payhip.',
    edition: 'This edition is in', only: 'For now, this book is only available in', next: 'Keep reading', more: 'See this book', loading: 'Opening the book…',
    missing: 'We could not find this book.', failed: 'We could not open this book. Check your connection and try again.', retry: 'Try again',
    doubt: 'Would you rather get to know us first?', doubtText: 'Start with the free reading. If it speaks to you, this book will still be here.', doubtCta: 'Read for free first',
    care: 'Informational content; it does not replace professional care.',
    langs: { es: 'Spanish', en: 'English', fr: 'French', pt: 'Portuguese' },
  },
  fr: {
    back: 'Bibliothèque', by: 'par', buy: 'Acheter l’ebook', sample: 'Lire le début gratuitement', get: 'Recevoir l’ebook', free: 'Gratuit', price: 'Prix',
    pages: 'pages', how: 'Le paiement se fait sur Payhip.',
    edition: 'Cette édition est en', only: 'Pour l’instant, ce livre existe seulement en', next: 'Pour continuer à lire', more: 'Voir ce livre', loading: 'Ouverture du livre…',
    missing: 'Nous n’avons pas trouvé ce livre.', failed: 'Impossible d’ouvrir ce livre. Vérifie ta connexion et réessaie.', retry: 'Réessayer',
    doubt: 'Tu préfères nous découvrir d’abord ?', doubtText: 'Commence par la lecture gratuite. Si elle te parle, ce livre sera toujours là.', doubtCta: 'Lire d’abord gratuitement',
    care: 'Contenu informatif, ne remplace pas l’accompagnement d’un professionnel.',
    langs: { es: 'espagnol', en: 'anglais', fr: 'français', pt: 'portugais' },
  },
  pt: {
    back: 'Biblioteca', by: 'por', buy: 'Comprar o ebook', sample: 'Ler o começo grátis', get: 'Receber o ebook', free: 'Grátis', price: 'Preço',
    pages: 'páginas', how: 'A compra é concluída no Payhip.',
    edition: 'Esta edição está em', only: 'Por enquanto, este livro só está em', next: 'Para continuar lendo', more: 'Ver a leitura', loading: 'Abrindo o livro…',
    missing: 'Não encontramos este livro.', failed: 'Não conseguimos abrir este livro. Verifique sua conexão e tente de novo.', retry: 'Tentar de novo',
    doubt: 'Prefere nos conhecer antes?', doubtText: 'Comece pela leitura gratuita. Se ela te acompanhar, este livro continuará aqui.', doubtCta: 'Ler grátis primeiro',
    care: 'Conteúdo informativo, não substitui o atendimento de um profissional.',
    langs: { es: 'espanhol', en: 'inglês', fr: 'francês', pt: 'português' },
  },
} as const;

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
const absolute = (src: string) => (src.startsWith('/') ? `https://drevaia.com${encodeURI(src)}` : src);

export function BookDetailPage() {
  const { language } = useLanguage();
  const lang = (language in TXT ? language : 'es') as Language;
  const t = TXT[lang];
  const { slug } = useParams<{ slug: string }>();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  usePageTracking(`/books/${slug}`);

  useEffect(() => {
    return watchBooks(({ books, done, failed }) => {
      // Un libro del repositorio se puede abrir aunque la tabla no responda.
      if (failed && !isOwnBook(slug)) setFailed(true);
      else { setRows(books); setDone(done); }
    });
  }, [attempt, slug]);

  // Cada libro es una sola fila (en español) con un enlace de compra por idioma.
  // Si algún día hay una fila propia del idioma, tiene prioridad.
  const find = useMemo(() => {
    const key = (s: unknown) => publicSlug(s).toLowerCase();
    return (wanted?: string) => {
      const same = (rows ?? []).filter((r) => key(r.slug) === key(wanted));
      return same.find((r) => r.language === lang) ?? same.find((r) => r.language === 'es') ?? same[0];
    };
  }, [rows, lang]);

  const book = find(slug);
  const shell = 'min-h-screen bg-[#f6efe0] text-[#3c2f2f]';

  if (!book) {
    return (
      <div className={shell}>
        <Navigation />
        <main className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-6 text-center">
          <p role="status" className="max-w-md text-lg">{failed ? t.failed : done ? t.missing : t.loading}</p>
          {failed && (
            <button type="button" onClick={() => { setFailed(false); setAttempt((n) => n + 1); }}
              className="min-h-[48px] rounded-md border-2 border-[#3c2f2f] px-6 font-semibold">{t.retry}</button>
          )}
          {(done || failed) && <Link to={`/${lang}/library`} className="font-semibold underline underline-offset-4">{t.back}</Link>}
        </main>
      </div>
    );
  }

  const rowLang = (text(book.language) || 'es') as Language;
  const title = getBookTitle(book, lang);
  const ficha = getFicha(book.slug);
  const hook = ficha.vive?.[lang] ?? '';
  // La descripción de la tabla está en el idioma de la fila: no se muestra en español a quien lee en otro.
  const description = ficha.descripcion?.[lang] || text(book[`description_${lang}`]) || (rowLang === lang ? text(book.description) : '');
  const subtitle = rowLang === lang ? text(book.subtitle) : '';
  const cover = getBookCover(book, lang);
  const pages = ficha.paginas ?? (Number(book.pages) > 0 ? Number(book.pages) : 0);
  const buy = getBuyUrl(book, lang);
  const price = getBookPrice(book as Parameters<typeof getBookPrice>[0], lang);
  const hasPrice = price !== undefined && price !== '' && Number.isFinite(Number(price));
  const isFree = hasPrice && Number(price) === 0;
  const priceLabel = !hasPrice ? '' : isFree ? t.free : `$${price} ${text(book.currency) || 'USD'}`;

  const next = (ficha.sigue ?? []).filter((s) => !isOwnBook(s) || find(s)?.language === lang).map((s) => find(s)).filter((b): b is Row => !!b && b.id !== book.id).slice(0, 3);
  // Cada edición con título, descripción y enlace propios es una página propia; si no, apunta a la de su fila.
  const editions = [...new Set([
    ...(rows ?? []).filter((r) => publicSlug(r.slug).toLowerCase() === publicSlug(book.slug).toLowerCase()).map((r) => text(r.language) || 'es'),
    ...(['en', 'fr', 'pt'] as const).filter((l) => hasOwnEdition(book, l, ficha.descripcion?.[l])),
  ])];
  const canonical = `https://drevaia.com/${editions.includes(lang) ? lang : rowLang}/books/${book.slug}`;

  const sample = ficha.muestra?.[lang] ?? text(book.sample_url);

  const buyButton = (extra = '') =>
    buy && (
      <a
        href={buy.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent({ type: 'open_book', meta: { id: book.id } })}
        className={`inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md bg-[#3c2f2f] px-7 py-3 text-center text-lg font-semibold text-[#fffaf0] transition-colors hover:bg-[#57433c] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#a67c1e] ${extra}`}
      >
        {isFree ? t.get : t.buy}
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
    );

  return (
    <div className={`${shell} pb-24 md:pb-0`}>
      <SEO
        title={`${title} | Drevaia Digital`}
        description={description || hook || title}
        ogImage={cover ? absolute(cover) : undefined}
        language={lang}
        canonicalUrl={canonical}
        alternateLanguages={editions}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Book',
          name: title,
          ...(description || hook ? { description: description || hook } : {}),
          inLanguage: buy?.edition ?? rowLang,
          author: { '@type': 'Person', name: text(book.author) || 'Noa Drevaia' },
          ...(cover ? { image: absolute(cover) } : {}),
          url: canonical,
          publisher: { '@type': 'Organization', name: 'Drevaia Digital' },
        }}
      />
      <Navigation />

      <main className="mx-auto max-w-6xl px-5 pb-16 pt-24 md:px-8">
        <Link to={`/${lang}/library`} className="inline-flex min-h-[44px] items-center gap-2 text-[#6b5a52] hover:text-[#3c2f2f]">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t.back}
        </Link>

        <article className="mt-4 grid items-start gap-10 md:grid-cols-[minmax(0,380px)_minmax(0,1fr)] md:gap-16">
          {cover && (
            <img
              src={cover}
              alt={title}
              className="mx-auto w-full max-w-[250px] rounded shadow-[0_24px_48px_-16px_rgba(90,60,30,.45)] md:max-w-none"
            />
          )}

          <div>
            {hook && <p className="mb-5 text-xl leading-snug text-[#8a5c1c] md:text-2xl" style={SERIF}>{hook}</p>}
            <h1 className="text-4xl font-semibold leading-[1.08] md:text-6xl" style={{ ...SERIF, textWrap: 'balance' }}>{title}</h1>
            {subtitle && <p className="mt-4 text-xl leading-relaxed">{subtitle}</p>}
            <p className="mt-4 text-[#6b5a52]">
              {t.by} {text(book.author) || 'Noa Drevaia'}
              {pages > 0 && ` · ${pages} ${t.pages}`}
            </p>
            {description && description !== subtitle && (
              <div className="mt-7 max-w-[62ch] space-y-4 text-lg leading-relaxed">
                {description.split(/\n+/).filter(Boolean).map((p) => <p key={p}>{p}</p>)}
              </div>
            )}

            <div className="mt-9 border-t border-[#d8cbb4] pt-7">
              {priceLabel && (
                <p className="mb-5 text-4xl font-semibold" style={SERIF}>
                  <span className="sr-only">{t.price}: </span>{priceLabel}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-4">
                {buyButton('w-full sm:w-auto')}
                {sample && (
                  <a href={sample} target="_blank" rel="noopener" className="inline-flex min-h-[52px] w-full items-center justify-center rounded-md border-2 border-[#3c2f2f] px-6 py-3 text-center text-lg font-semibold hover:bg-[#fffaf0] sm:w-auto">
                    {t.sample}
                  </a>
                )}
                <FavoriteButtonSupabase id={book.id} type="book" title={title} url={`/${lang}/books/${book.slug}`} image={cover} language={lang} variant="outline" size="lg" />
              </div>
              {!buy && editions.length > 1 && (
                <p className="mt-4 text-lg">
                  {t.only}{' '}
                  {editions.filter((l) => l !== lang).map((l, i) => (
                    <span key={l}>{i > 0 && ', '}<Link to={`/${l}/books/${book.slug}`} className="font-semibold underline underline-offset-4">{t.langs[l as Language]}</Link></span>
                  ))}.
                </p>
              )}
              {buy && (
                <p className="mt-4 max-w-[52ch] text-[#6b5a52]">
                  {buy.edition !== lang && <strong className="text-[#3c2f2f]">{t.edition} {t.langs[buy.edition]}. </strong>}
                  {t.how}
                </p>
              )}
              <p className="mt-2 text-sm text-[#6b5a52]">{t.care}</p>
            </div>
          </div>
        </article>

        <section className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-lg bg-[#fffaf0] p-7 md:p-10">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold md:text-3xl" style={SERIF}>{t.doubt}</h2>
            <p className="mt-2 text-lg">{t.doubtText}</p>
          </div>
          <Link to={`/${lang}/empieza`} className="inline-flex min-h-[48px] items-center gap-2 rounded-md border-2 border-[#3c2f2f] px-6 py-2 font-semibold hover:bg-[#f6efe0]">
            {t.doubtCta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        {next.length > 0 && (
          <section className="mt-16">
            <h2 className="text-3xl font-semibold" style={SERIF}>{t.next}</h2>
            <ul className="mt-7 grid gap-8 md:grid-cols-3">
              {next.map((b) => (
                <li key={b.id}>
                  <Link to={`/${lang}/books/${b.slug}`} className="group grid grid-cols-[104px_minmax(0,1fr)] items-start gap-5">
                    {getBookCover(b, lang)
                      ? <img src={getBookCover(b, lang)} alt="" loading="lazy" className="aspect-[2/3] w-full rounded object-cover shadow-md" />
                      : <span className="aspect-[2/3] rounded bg-[#e6d8bd]" />}
                    <span>
                      <span className="block text-xl font-semibold leading-tight group-hover:underline" style={SERIF}>{getBookTitle(b, lang)}</span>
                      <span className="mt-2 block text-[#6b5a52]">{getFicha(b.slug).vive?.[lang] ?? ''}</span>
                      <span className="mt-2 block font-semibold text-[#8a5c1c]">{t.more}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      {buy && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-[#d8cbb4] bg-[#fffaf0] px-5 py-3 md:hidden">
          {priceLabel && <span className="text-xl font-semibold" style={SERIF} aria-hidden="true">{priceLabel}</span>}
          {buyButton('!min-h-[46px] !px-5 !text-base')}
        </div>
      )}

      <Footer />
    </div>
  );
}
