import { useLanguage } from "@/context/LanguageContext";

// Cierre editorial de la portada. Sustituye a los testimonios y a las
// estadísticas, que no tenían respaldo verificable: aquí solo hay hechos
// comprobables (cuatro idiomas, regalo gratuito, pago único en Payhip).

type Lang = "es" | "en" | "fr" | "pt";

const TEXT: Record<
  Lang,
  {
    eyebrow: string;
    title: string;
    body: string;
    points: string[];
    gift: string;
    library: string;
    signature: string;
  }
> = {
  es: {
    eyebrow: "Nuestra promesa editorial",
    title: "Lecturas escritas para acompañarte",
    body: "Cada libro de Drevaia nace de la escucha: historias y reflexiones para entender lo que sientes y volver a ti, sin prisas y sin fórmulas vacías.",
    points: ["Disponibles en español, inglés, francés y portugués", "Un primer libro gratuito para empezar", "Acceso inmediato y lectura privada"],
    gift: "Recibir el libro gratuito",
    library: "Ver la biblioteca",
    signature: "Noa Drevaia, autora",
  },
  en: {
    eyebrow: "Our editorial promise",
    title: "Readings written to keep you company",
    body: "Every Drevaia book is born from listening: stories and reflections to help you understand what you feel and come back to yourself, gently and without empty formulas.",
    points: ["Available in Spanish, English, French and Portuguese", "A first book, free, to begin", "Instant access and private reading"],
    gift: "Get the free book",
    library: "Browse the library",
    signature: "Noa Drevaia, author",
  },
  fr: {
    eyebrow: "Notre promesse éditoriale",
    title: "Des lectures écrites pour vous accompagner",
    body: "Chaque livre Drevaia naît de l’écoute : des histoires et des réflexions pour comprendre ce que vous ressentez et revenir à vous, en douceur et sans formules creuses.",
    points: ["Disponibles en espagnol, anglais, français et portugais", "Un premier livre offert pour commencer", "Accès immédiat et lecture privée"],
    gift: "Recevoir le livre offert",
    library: "Voir la bibliothèque",
    signature: "Noa Drevaia, autrice",
  },
  pt: {
    eyebrow: "Nossa promessa editorial",
    title: "Leituras escritas para acompanhar você",
    body: "Cada livro da Drevaia nasce da escuta: histórias e reflexões para entender o que você sente e voltar para si, com calma e sem fórmulas vazias.",
    points: ["Disponíveis em espanhol, inglês, francês e português", "Um primeiro livro gratuito para começar", "Acesso imediato e leitura privada"],
    gift: "Receber o livro gratuito",
    library: "Ver a biblioteca",
    signature: "Noa Drevaia, autora",
  },
};

export function EditorialPromise() {
  const { language } = useLanguage();
  const lang = (["es", "en", "fr", "pt"].includes(language) ? language : "es") as Lang;
  const t = TEXT[lang];

  return (
    <section className="px-6 py-24 md:py-32 bg-gradient-to-b from-gray-800 to-gray-900 text-white">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-[#e2b872]">{t.eyebrow}</p>
        <h2 className="mt-4 text-3xl md:text-4xl font-semibold leading-tight">{t.title}</h2>
        <p className="mt-6 text-base md:text-lg leading-relaxed text-gray-300">{t.body}</p>

        <ul className="mt-10 grid gap-3 text-sm md:text-base text-gray-200 sm:grid-cols-3">
          {t.points.map((point) => (
            <li key={point} className="rounded-2xl border border-[#d6a45c]/20 bg-white/5 px-4 py-4">
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={`/${lang}/empieza`}
            className="rounded-full bg-[#d6a45c] px-6 py-3 text-sm font-semibold text-[#1a140d] transition hover:bg-[#e2b872]"
          >
            {t.gift}
          </a>
          <a
            href={`/${lang}/library`}
            className="rounded-full border border-[#d6a45c]/40 px-6 py-3 text-sm text-white/90 transition hover:bg-white/10"
          >
            {t.library}
          </a>
        </div>

        <p className="mt-10 text-sm italic text-gray-400">— {t.signature}</p>
      </div>
    </section>
  );
}
