import { Link } from 'react-router-dom';
import type { Language } from '@/i18n';
import { useLanguage } from '@/context/LanguageContext';

// Cierre editorial de la portada: solo hechos comprobables (cuatro idiomas, primer libro gratuito, pago único en Payhip).
const TEXT: Record<Language, { title: string; body: string; facts: string; gift: string; signature: string }> = {
  es: { title: 'Empieza con un libro gratuito', body: 'Un libro breve, para conocernos sin compromiso. Si te acompaña, en la biblioteca hay más.', facts: 'Todos los libros se compran con un solo pago y se leen en privado, en español, inglés, francés o portugués.', gift: 'Recibir el libro gratuito', signature: 'Noa Drevaia, autora' },
  en: { title: 'Start with a free book', body: 'A short book, so you can get to know us with no strings attached. If it keeps you company, there are more in the library.', facts: 'Every book is a single payment and a private read, in Spanish, English, French or Portuguese.', gift: 'Get the free book', signature: 'Noa Drevaia, author' },
  fr: { title: 'Commence par un livre gratuit', body: 'Un livre court, pour faire connaissance sans engagement. S’il t’accompagne, il y en a d’autres dans la bibliothèque.', facts: 'Chaque livre s’achète en une seule fois et se lit en privé, en espagnol, anglais, français ou portugais.', gift: 'Recevoir le livre gratuit', signature: 'Noa Drevaia, autrice' },
  pt: { title: 'Comece com um livro gratuito', body: 'Um livro breve, para nos conhecer sem compromisso. Se ele fizer companhia a você, há mais na biblioteca.', facts: 'Cada livro é um pagamento único e uma leitura privada, em espanhol, inglês, francês ou português.', gift: 'Receber o livro gratuito', signature: 'Noa Drevaia, autora' },
};

export function EditorialPromise() {
  const { language } = useLanguage();
  const lang = (language in TEXT ? language : 'es') as Language;
  const t = TEXT[lang];
  return (
    <section className="bg-[#fffaf0] text-[#3c2f2f]">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
        <div>
          <h2 className="max-w-xl text-balance font-serif text-3xl font-semibold leading-tight md:text-5xl">{t.title}</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#6b5a52]">{t.body}</p>
          <Link to={`/${lang}/empieza`} className="mt-8 inline-flex min-h-[52px] items-center rounded-md bg-[#3c2f2f] px-6 text-lg font-semibold text-[#fffaf0] transition-colors hover:bg-[#5a4438]">{t.gift}</Link>
        </div>
        <div className="max-w-md leading-relaxed text-[#6b5a52]">
          <p>{t.facts}</p>
          <p className="mt-4 font-serif text-lg text-[#3c2f2f]">{t.signature}</p>
        </div>
      </div>
    </section>
  );
}
