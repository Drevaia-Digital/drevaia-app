// Títulos de los libros por idioma.
// La tabla `books` de Supabase solo tiene el título en español; estos títulos
// siguen los productos oficiales de Payhip de cada idioma (buy_url_en/fr/pt),
// con la ortografía y la tipografía revisadas.
// Si algún día la tabla tiene columnas title_en / title_fr / title_pt,
// tienen prioridad sobre este mapa.

type Lang = "es" | "en" | "fr" | "pt";
type Titles = Partial<Record<Lang, string>>;

const TITLES: Record<string, Titles> = {
  // heridas-invisibles
  "ff640d97-3130-4220-9178-966a83f1a1e2": {
    es: "Heridas invisibles",
    en: "Invisible Wounds",
    fr: "Blessures invisibles",
    pt: "Feridas invisíveis",
  },
  // sabia-a-donde-queria-llegar
  "756dd666-0e7e-4df4-85c1-54fea5b4722e": {
    en: "I Knew Where I Wanted to Go… But There Were No Paths",
    fr: "Je savais où je voulais aller… mais il n’y avait aucun chemin",
    pt: "Eu sabia onde queria chegar… mas não havia caminhos",
  },
  // como-decir-no-sin-culpa
  "d691e538-6d64-42d2-b0a7-645f03fbc349": {
    en: "How to Say “No” Without Guilt",
    fr: "Comment dire « non » sans culpabilité",
    pt: "Como dizer “não” sem culpa",
  },
  // cuidar-tu-mente
  "6cf8b39e-34f3-4a01-9e66-5036b75b6f9f": {
    en: "Taking Care of Your Mind Is Not a Luxury",
    fr: "Prendre soin de son esprit n’est pas un luxe",
    pt: "Cuidar da sua mente não é um luxo",
  },
  // pesa-mas-la-simpatia
  "e9773917-254f-41b9-84cf-7bda5de2c28b": {
    en: "Sympathy Weighs More",
    fr: "La sympathie pèse davantage",
    pt: "A simpatia pesa mais",
  },
  // reflexiones-para-reconectar-contigo-mismo
  "6181bebc-c42b-43cb-a877-536266677880": {
    en: "Reflections to Reconnect with Yourself",
    fr: "Réflexions pour se reconnecter à soi-même",
    pt: "Reflexões para se reconectar consigo mesmo",
  },
  // nunca-pares-de-soñar
  "6d96fbf2-dc0c-4479-9f17-6f397f391e79": {
    en: "Never Stop Dreaming",
    fr: "N’arrêtez jamais de rêver",
    pt: "Nunca pare de sonhar",
  },
  // sensacion-de-ir-en-automatico
  "a852b2c0-0224-4e61-96be-6ce8f1f8c58f": {
    es: "Sensación de ir en automático",
    en: "Feeling on Autopilot",
    fr: "La sensation de vivre en pilote automatique",
    pt: "Sensação de viver no automático",
  },
  // brainrot
  "26cd6b28-0060-4b6d-b715-c41e4449cd38": {
    en: "What Is Brainrot and How to Reclaim Your Mind",
    fr: "Qu’est-ce que le brainrot et comment retrouver votre esprit",
    pt: "O que é o brainrot e como recuperar sua mente",
  },
  // cuando-el-miedo-te-encerro
  "e55046af-7640-45d9-86c3-b993affd8256": {
    en: "Locked In by Fear",
    fr: "Quand la peur t’a enfermé",
    pt: "Quando o medo te aprisionou",
  },
  // abrazos (colección ABRAZOS / HUGS)
  "cdd33254-67da-4fa4-a5f2-3a1c886906cf": {
    en: "Hugs for Your Path",
    fr: "Des étreintes pour ton chemin",
    pt: "Abraços para o seu caminho",
  },
  // no-se-que-hacer-con-mi-vida
  "09c7882c-14aa-4ed6-9c63-da98b6cf24be": {
    en: "I Don’t Know What to Do with My Life",
    fr: "Je ne sais pas quoi faire de ma vie",
    pt: "Não sei o que fazer com a minha vida",
  },
  // espejos (colección ESPEJOS / MIRRORS)
  "d11d8057-cea1-4a08-9fde-00ec51d896e6": {
    en: "Mirrors for Your Wound",
    fr: "Miroirs de l’âme",
    pt: "Espelhos: quando sua ferida fala com você",
  },
  // mas-alla-de-la-pantalla
  "ad29a87b-b579-460e-b2c0-de537202ad5b": {
    en: "Beyond the Screen",
    fr: "Au-delà de l’écran",
    pt: "Além da tela",
  },
  // guia-seo-ia
  "137a8ed5-f986-4a34-a7bc-00091219fb4d": {
    en: "SEO + AI Guide",
    fr: "Guide SEO + IA",
    pt: "Guia de SEO + IA",
  },
  // el-tiempo-no-pudo-borrar
  "9aed5a44-fb49-4553-92c1-f19eb440b292": {
    en: "The Things That Time Could Not Erase",
    fr: "Les choses que le temps n’a pas pu effacer",
    pt: "Coisas que o tempo não pôde apagar",
  },
  // de-invisible-a-referente
  "5cd08410-a425-45f5-8f0d-164e08f54746": {
    en: "From Invisible to Authority",
    fr: "De l’invisible à la référence",
    pt: "De invisível a referência",
  },
  // lidiar-contra-la-derrota
  "b27147af-22fd-4a85-bb55-f66722e8287d": {
    es: "Liderar contra la derrota",
    en: "Leading Against Defeat",
    fr: "Leader contre la défaite",
    pt: "Liderar contra a derrota",
  },
  // tu-marca-no-puede-serlo
  "d9cbe218-a4e2-462f-9e0b-6634974fe00b": {
    en: "Your Brand Cannot Be",
    fr: "Votre marque ne peut pas l’être",
    pt: "Sua marca não pode ser",
  },
  // susurros (colección SUSURROS / WHISPERS)
  "044379b7-9d6c-41c3-9139-8f18313f1bb9": {
    en: "Whispers",
    fr: "Murmures de l’âme",
    pt: "Sussurros",
  },
  // mi-amigo-fiel
  "c761e94e-da5c-429e-90b1-1297a035870f": {
    en: "My Faithful Friend",
    fr: "Mon ami fidèle",
    pt: "Meu amigo fiel",
  },
};

function normalizeLang(language: string | undefined): Lang {
  const l = String(language || "es").toLowerCase().slice(0, 2);
  return l === "en" || l === "fr" || l === "pt" ? l : "es";
}

// Devuelve el título del libro en el idioma pedido (con respaldo en español).
export function getBookTitle(
  book: { id?: string | number; title?: string; [key: string]: unknown } | null | undefined,
  language?: string
): string {
  if (!book) return "";
  const lang = normalizeLang(language);
  const fromDb = book[`title_${lang}`];
  if (typeof fromDb === "string" && fromDb.trim()) return fromDb;
  const mapped = TITLES[String(book.id ?? "")]?.[lang];
  return mapped || String(book.title ?? "");
}

// Añade title_en / title_fr / title_pt (y corrige el es si hace falta) a cada libro,
// para que todo el código que ya usa book[`title_${language}`] muestre el idioma correcto.
export function withLocalizedTitles<T extends { id?: string | number; title?: string }>(books: T[]): T[] {
  return books.map((book) => {
    const out: Record<string, unknown> = { ...book };
    for (const lang of ["en", "fr", "pt"] as const) {
      if (!out[`title_${lang}`]) out[`title_${lang}`] = getBookTitle(book, lang);
    }
    out.title = getBookTitle(book, "es");
    return out as T;
  });
}

// Precio de cada edición en Payhip, revisado en el panel el 30-12-2026. Tiene prioridad sobre el de la tabla.
// Si cambia un precio en Payhip, hay que cambiarlo aquí. Sin valor = se muestra el de la tabla: falta ver
// "Cuando el miedo te encerró" y "Liderar contra la derrota" en español, y "Las cosas que el tiempo no pudo
// borrar" tiene dos productos con precios distintos en francés y en portugués.
const PRICE_OVERRIDES: Record<string, Partial<Record<Lang, number>>> = {
  // heridas-invisibles
  "ff640d97-3130-4220-9178-966a83f1a1e2": { es: 7, en: 5, fr: 5, pt: 5 },
  // sabia-a-donde-queria-llegar
  "756dd666-0e7e-4df4-85c1-54fea5b4722e": { es: 9, en: 9, fr: 9, pt: 5 },
  // como-decir-no-sin-culpa
  "d691e538-6d64-42d2-b0a7-645f03fbc349": { es: 9, en: 5, fr: 5, pt: 5 },
  // cuidar-tu-mente
  "6cf8b39e-34f3-4a01-9e66-5036b75b6f9f": { es: 7, en: 5, fr: 5, pt: 5 },
  // pesa-mas-la-simpatia
  "e9773917-254f-41b9-84cf-7bda5de2c28b": { es: 7, en: 5, fr: 5, pt: 5 },
  // reflexiones-para-reconectar-contigo-mismo
  "6181bebc-c42b-43cb-a877-536266677880": { es: 0, en: 0, fr: 0, pt: 0 },
  // nunca-pares-de-soñar
  "6d96fbf2-dc0c-4479-9f17-6f397f391e79": { es: 10.99, en: 0, fr: 10.99, pt: 10.99 },
  // sensacion-de-ir-en-automatico
  "a852b2c0-0224-4e61-96be-6ce8f1f8c58f": { es: 9, en: 9, fr: 9, pt: 9 },
  // brainrot
  "26cd6b28-0060-4b6d-b715-c41e4449cd38": { es: 7, en: 5, fr: 5, pt: 5 },
  // cuando-el-miedo-te-encerro
  "e55046af-7640-45d9-86c3-b993affd8256": { en: 9, fr: 9, pt: 9 },
  // abrazos
  "cdd33254-67da-4fa4-a5f2-3a1c886906cf": { es: 7, en: 7, fr: 5, pt: 5 },
  // no-se-que-hacer-con-mi-vida
  "09c7882c-14aa-4ed6-9c63-da98b6cf24be": { es: 9, en: 9, fr: 9, pt: 9 },
  // espejos
  "d11d8057-cea1-4a08-9fde-00ec51d896e6": { es: 7, en: 7, fr: 5, pt: 5 },
  // mas-alla-de-la-pantalla
  "ad29a87b-b579-460e-b2c0-de537202ad5b": { es: 9, en: 5, fr: 5, pt: 5 },
  // guia-seo-ia
  "137a8ed5-f986-4a34-a7bc-00091219fb4d": { es: 12, en: 5, fr: 5, pt: 5 },
  // el-tiempo-no-pudo-borrar
  "9aed5a44-fb49-4553-92c1-f19eb440b292": { es: 7, en: 5 },
  // de-invisible-a-referente
  "5cd08410-a425-45f5-8f0d-164e08f54746": { es: 20, en: 20, fr: 20, pt: 20 },
  // lidiar-contra-la-derrota
  "b27147af-22fd-4a85-bb55-f66722e8287d": { en: 29, fr: 29, pt: 29 },
  // tu-marca-no-puede-serlo
  "d9cbe218-a4e2-462f-9e0b-6634974fe00b": { es: 9, en: 5, fr: 5, pt: 5 },
  // susurros
  "044379b7-9d6c-41c3-9139-8f18313f1bb9": { es: 7, en: 7, fr: 5, pt: 5 },
  // mi-amigo-fiel
  "c761e94e-da5c-429e-90b1-1297a035870f": { es: 5, en: 5, fr: 5, pt: 5 },
};

// Devuelve el precio del libro en el idioma pedido (con respaldo en el de la BD).
export function getBookPrice(
  book: { id?: string | number; price?: number | string | null } | null | undefined,
  language?: string
): number | string | undefined {
  if (!book) return undefined;
  const override = PRICE_OVERRIDES[String(book.id ?? "")]?.[normalizeLang(language)];
  return override !== undefined ? override : (book.price ?? undefined);
}

const HTTPS = /^https:\/\/[^\s"<>]+$/i;

// Enlace de compra del libro en el idioma pedido. La tabla `books` guarda un enlace por idioma
// (buy_url_es, buy_url_en…); `link` es el campo antiguo y suele estar vacío.
// `edition` dice a qué idioma pertenece el enlace, para avisar cuando no es el de la página.
export function getBuyUrl(
  book: Record<string, unknown> | null | undefined,
  language?: string
): { url: string; edition: Lang } | null {
  if (!book) return null;
  const lang = normalizeLang(language);
  const first = (keys: string[]) =>
    keys.map((k) => String(book[k] ?? "").trim()).find((u) => HTTPS.test(u));
  const own = first([`buy_url_${lang}`, `payhip_${lang}`, `payhip_url_${lang}`, `url_${lang}`]);
  if (own) return { url: own, edition: lang };
  const base = normalizeLang(typeof book.language === "string" ? book.language : "es");
  const general = first(["link", "payhip_url", `buy_url_${base}`]);
  return general ? { url: general, edition: base } : null;
}

// Libros cuya portada original tiene erratas visibles o está en otro idioma: se muestra la versión tipográfica provisional
// (scripts/portadas/portadas.cjs) hasta que exista la definitiva. Al sustituirla, quitar el slug.
const TYPO_COVERS = new Set([
  "lidiar-contra-la-derrota",
  "tu-marca-no-puede-serlo",
  "pesa-mas-la-simpatia",
  "heridas-invisibles",
  "no-se-que-hacer-con-mi-vida",
  "cuando-el-miedo-te-encerro",
  "sensacion-de-ir-en-automatico",
  "mi-amigo-fiel",
  "nunca-pares-de-sonar",
  "reflexiones-para-reconectar-contigo-mismo",
  "de-invisible-a-referente",
  "sabia-a-donde-queria-llegar",
  "el-tiempo-no-pudo-borrar",
  "como-decir-no-sin-culpa",
]);

/** Dirección pública del libro: sin espacios ni saltos de línea sobrantes y sin tildes (ñ → n). Igual en scripts/prerender/books.mjs. */
export const publicSlug = (slug: unknown): string =>
  String(slug ?? "").trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function getBookCover(book: Record<string, unknown> | null | undefined, language?: string): string {
  if (!book) return "";
  const slug = publicSlug(book.slug).toLowerCase();
  if (TYPO_COVERS.has(slug)) return `/images/books/tipo/${slug}-${normalizeLang(language)}.webp`;
  return String(book.image ?? "").trim();
}
