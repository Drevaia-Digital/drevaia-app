import { dailyReadings } from '@/content/blog/dailyReadings';
import type { Language } from '@/i18n';
import { useLanguage } from '@/context/LanguageContext';

const TITULO: Record<Language, string> = { es: 'Palabra del día', en: 'Word of the day', fr: 'Mot du jour', pt: 'Palavra do dia' };

export function DailyReading() {
  const { language } = useLanguage();
  const lang = (language in TITULO ? language : 'es') as Language;
  const readings = dailyReadings[lang];
  return (
    <section id="daily" className="scroll-mt-20 px-5 py-16 text-[#3c2f2f] sm:px-8 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-semibold">{TITULO[lang]}</h2>
        <p className="mt-5 text-balance font-serif text-2xl leading-snug md:text-4xl">{readings[new Date().getDate() % readings.length]}</p>
      </div>
    </section>
  );
}
