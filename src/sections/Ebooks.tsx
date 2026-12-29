import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Language } from '@/i18n';
import { getBookCover } from '@/lib/bookTitles';
import { getFicha } from '@/content/fichas';

// Una lectura por momento de la biblioteca. Cada portada abre su ficha, no Payhip.
const LIBROS: { slug: string; image?: string; title: Record<Language, string> }[] = [
  { slug: 'sensacion-de-ir-en-automatico', title: { es: 'Sensación de ir en automático', en: 'Feeling on Autopilot', fr: 'La sensation de vivre en pilote automatique', pt: 'Sensação de viver no automático' } },
  { slug: 'heridas-invisibles', title: { es: 'Heridas invisibles', en: 'Invisible Wounds', fr: 'Blessures invisibles', pt: 'Feridas invisíveis' } },
  { slug: 'Como-decir-no-sin-culpa', image: '/images/books/how-to-say-no.webp', title: { es: 'Cómo decir «no» sin culpa', en: 'How to Say “No” Without Guilt', fr: 'Comment dire « non » sans culpabilité', pt: 'Como dizer “não” sem culpa' } },
  { slug: 'cuando-el-miedo-te-encerro', title: { es: 'Cuando el miedo te encerró', en: 'Locked In by Fear', fr: 'Quand la peur t’a enfermé', pt: 'Quando o medo te aprisionou' } },
  { slug: 'no-se-que-hacer-con-mi-vida', title: { es: 'No sé qué hacer con mi vida', en: 'I Don’t Know What to Do with My Life', fr: 'Je ne sais pas quoi faire de ma vie', pt: 'Não sei o que fazer com a minha vida' } },
  { slug: 'pesa-mas-la-simpatia', title: { es: 'Pesa más la simpatía', en: 'Sympathy Weighs More', fr: 'La sympathie pèse davantage', pt: 'A simpatia pesa mais' } },
];

const TXT: Record<Language, { title: string; subtitle: string; all: string }> = {
  es: { title: 'Lecturas que parecen hablar de ti.', subtitle: 'Elige la que se parezca a lo que estás viviendo y empieza por ahí.', all: 'Ver toda la biblioteca' },
  en: { title: 'Books that seem to know your story.', subtitle: 'Pick the one that sounds like what you’re living, and start there.', all: 'See the whole library' },
  fr: { title: 'Des lectures qui semblent parler de toi.', subtitle: 'Choisis celle qui ressemble à ce que tu vis, et commence par là.', all: 'Voir toute la bibliothèque' },
  pt: { title: 'Leituras que parecem falar de você.', subtitle: 'Escolha a que mais se parece com o que você está vivendo e comece por ela.', all: 'Ver toda a biblioteca' },
};

export function Ebooks({ language }: { language: Language }) {
  const lang = language in TXT ? language : 'es';
  const t = TXT[lang];
  return (
    <section id="ebooks" className="bg-[#f6efe0] py-20 text-[#3c2f2f] md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="max-w-2xl text-balance font-serif text-3xl font-semibold leading-tight md:text-5xl">{t.title}</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#6b5a52]">{t.subtitle}</p>
        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-11 md:grid-cols-3 md:gap-x-10">
          {LIBROS.map((b) => (
            <li key={b.slug}>
              <Link to={`/${lang}/books/${b.slug}`} className="group block">
                <img src={getBookCover(b, lang)} alt="" width={400} height={600} loading="lazy" decoding="async"
                  className="aspect-[2/3] w-full rounded-sm bg-[#eadfca] object-contain shadow-[0_14px_28px_-14px_rgba(90,60,30,.55)] transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none" />
                <h3 className="mt-4 font-serif text-lg font-semibold leading-snug group-hover:underline md:text-xl">{b.title[lang]}</h3>
                <p className="mt-1.5 text-[15px] leading-snug text-[#6b5a52]">{getFicha(b.slug).vive?.[lang] ?? ''}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Link to={`/${lang}/library`} className="mt-14 inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#3c2f2f] px-6 font-semibold text-[#fffaf0] transition-colors hover:bg-[#5a4438]">
          {t.all} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
