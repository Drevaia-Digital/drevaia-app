import { Link } from 'react-router-dom';
import type { Language } from '@/i18n';
import { MOMENTOS, ORDEN } from '@/content/momentos';

const TITULO: Record<Language, { title: string; text: string }> = {
  es: { title: '¿Qué estás viviendo?', text: 'Elige la frase que más se parezca y te llevamos a sus lecturas.' },
  en: { title: 'What are you living through?', text: 'Pick the sentence that sounds closest and we’ll take you to its books.' },
  fr: { title: 'Que vis-tu en ce moment ?', text: 'Choisis la phrase qui te ressemble le plus : elle te mène à ses lectures.' },
  pt: { title: 'O que você está vivendo?', text: 'Escolha a frase que mais se parece com você e veja as leituras dela.' },
};

export function Momentos({ language }: { language: Language }) {
  const lang = language in TITULO ? language : 'es';
  return (
    <section aria-labelledby="momentos-t" className="bg-[#eadcc0]">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div>
          <h2 id="momentos-t" className="text-balance font-serif text-3xl font-semibold leading-tight md:text-5xl">{TITULO[lang].title}</h2>
          <p className="mt-4 max-w-sm text-lg leading-relaxed text-[#5a4a40]">{TITULO[lang].text}</p>
        </div>
        <ul className="divide-y divide-[#3c2f2f]/25">
          {ORDEN.filter((g) => g !== 'otros').map((g) => (
            <li key={g}>
              <Link to={`/${lang}/library#${g}`} className="flex min-h-[64px] items-center py-3 font-serif text-2xl leading-snug underline-offset-[6px] hover:underline md:text-3xl">{MOMENTOS[lang][g]}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
