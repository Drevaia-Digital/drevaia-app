import { trackSilentEvent } from "@/lib/mpfTelemetry";
import { EbookCard } from '@/components/EbookCard';
import { withLocalizedTitles, getBookPrice } from '@/lib/bookTitles';
import { Helmet } from 'react-helmet-async';
import { supabase } from '@/lib/supabase';
import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { searchBooks } from "@/engines/searchEngine";
import { useDebounce } from "@/hooks/useDebounce";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";
import { addToHistory } from "@/lib/userHistory";
import { ArrowLeft, ArrowUp } from 'lucide-react';
import type { Book } from "@/types/book";
import { getAIRecommendations } from "@/lib/aiBackend";
import { pickModalByAiContext } from "@/utils/aiGentleModal";

function getLocalizedCoverCandidates(src: string, lang: string): string[] {
  const clean = (src || "").trim();
  if (!clean) return [];
  const normalizedLang = (lang || "es").toLowerCase();
  if (normalizedLang === "es") return [clean];

  const match = clean.match(/^(.*?)(\.(?:webp|jpg|jpeg|png))(\?.*)?$/i);
  if (!match) return [clean];

  const [, basePath, ext, query = ""] = match;
  if (basePath.toLowerCase().endsWith(`-${normalizedLang}`)) {
    return [clean];
  }
  const localizedCandidate = `${basePath}-${normalizedLang}${ext}${query}`;
  return [localizedCandidate, clean];
}

function LocalizedBookImg({
  src,
  lang,
  alt,
  className,
}: {
  src: string;
  lang: string;
  alt: string;
  className?: string;
}) {
  const candidates = getLocalizedCoverCandidates(src, lang);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
  }, [src, lang]);

  const activeSrc = candidates[Math.min(idx, Math.max(0, candidates.length - 1))] || "";

  return (
    <img
      src={activeSrc}
      alt={alt}
      className={className}
      onError={() => {
        setIdx((prev) => (prev + 1 < candidates.length ? prev + 1 : prev));
      }}
    />
  );
}

const LIBRARY_DESCRIPTIONS = {
  es: "Biblioteca de ebooks de Drevaia: guías prácticas de sanación emocional, autoestima, relaciones y crecimiento personal.",
  en: "Drevaia ebook library: practical guides on emotional healing, self-esteem, relationships and personal growth.",
  fr: "Bibliothèque d'ebooks Drevaia : guides pratiques de guérison émotionnelle, d'estime de soi, de relations et de développement personnel.",
  pt: "Biblioteca de ebooks da Drevaia: guias práticos de cura emocional, autoestima, relacionamentos e crescimento pessoal.",
} as const;

export default function LibraryPage() {
  const [showTop, setShowTop] = useState(false);
  const [showOffer, setShowOffer] = useState(false);
  const [gentlePick, setGentlePick] = useState<any>(null);

  const navigate = useNavigate();
  const { language } = useLanguage();
  const [searchParams] = useSearchParams();

  const [books, setBooks] = useState<Book[]>([]);
  const [aiBooks, setAiBooks] = useState<any[]>([]);
  const [aiCache, setAiCache] = useState<Record<string, any[]>>({});

  const [searchQuery] = useState('');
  const debouncedQuery = useDebounce(searchQuery, 200);

  // 🌍 MULTI IDIOMA PREMIUM
  const translations = {
    es: {
      back: "Volver",
      recommended: "✨ Recomendado para ti",
      based: "IA basada en tu comportamiento",
      all: "📚 Todos los ebooks",

      heroBadge: "Nuevo ebook",
      heroTitle: "No sé qué hacer con mi vida",
      heroDesc:
        "Una guía profunda para salir del bloqueo interno, recuperar claridad emocional y encontrar dirección real.",
      buyNow: "Comprar Ahora — $9",
      viewLibrary: "Ver Biblioteca",

      popupTitle: "¿Te sientes perdido?",
      popupDesc:
        "Descubre la guía creada para recuperar claridad, dirección y calma interior.",
      popupBuy: "Comprar Ahora — $9",
    },

    en: {
      back: "Back",
      recommended: "✨ Recommended for you",
      based: "AI based on your behavior",
      all: "📚 All ebooks",

      heroBadge: "New ebook",
      heroTitle: "I Don't Know What To Do With My Life",
      heroDesc:
        "A deep guide to overcome inner blocks, regain clarity, and find real direction.",
      buyNow: "Buy Now — $9",
      viewLibrary: "View Library",

      popupTitle: "Feeling Lost?",
      popupDesc:
        "Discover the guide created to restore clarity, direction, and inner calm.",
      popupBuy: "Buy Now — $9",
    },

    fr: {
      back: "Retour",
      recommended: "✨ Recommandé pour toi",
      based: "IA basée sur ton comportement",
      all: "📚 Tous les ebooks",

      heroBadge: "Nouvel ebook",
      heroTitle: "Je ne sais pas quoi faire de ma vie",
      heroDesc:
        "Un guide profond pour sortir du blocage intérieur, retrouver de la clarté et une vraie direction.",
      buyNow: "Acheter — $9",
      viewLibrary: "Voir Bibliothèque",

      popupTitle: "Tu te sens perdu ?",
      popupDesc:
        "Découvre le guide créé pour retrouver clarté, direction et paix intérieure.",
      popupBuy: "Acheter — $9",
    },

    pt: {
      back: "Voltar",
      recommended: "✨ Recomendado para você",
      based: "IA baseada no seu comportamento",
      all: "📚 Todos os ebooks",

      heroBadge: "Novo ebook",
      heroTitle: "Não sei o que fazer com a minha vida",
      heroDesc:
        "Um guia profundo para sair do bloqueio interno, recuperar clareza e encontrar direção real.",
      buyNow: "Comprar Agora — $9",
      viewLibrary: "Ver Biblioteca",

      popupTitle: "Sentindo-se perdido?",
      popupDesc:
        "Descubra o guia criado para recuperar clareza, direção e paz interior.",
      popupBuy: "Comprar Agora — $9",
    },
  };

  const lang =
    (language in translations ? language : "es") as keyof typeof translations;

  const t = translations[lang];

  // 🧠 PERFIL USUARIO
  const getUserProfile = () => {
    const raw = localStorage.getItem("drevaia_history");
    const history = raw ? JSON.parse(raw) : {};

    return Object.entries(history)
      .map(([id, data]: any) => ({
        id,
        score: data.views * 2 + data.clicks * 5,
      }))
      .sort((a, b) => b.score - a.score);
  };
  // 🌿 MODAL SUAVE POR IA (ENFOCADO EN DESCARGA GRATUITA Y NO INVASIVO)
  useEffect(() => {
    const dismissed = sessionStorage.getItem("drevaia_gentle_modal_dismissed") === "1";
    const claimed = sessionStorage.getItem("drevaia_freebie_claimed") === "1";

    if (dismissed || claimed) return;

    const timer = setTimeout(() => {
      const sourceParam =
        searchParams.get("utm_source") ||
        searchParams.get("source") ||
        "";
      const pick = pickModalByAiContext({
        intent: searchParams.get("intent") || language || "",
        source: sourceParam,
        dismissedInSession: false,
        alreadyClaimedFreebie: false,
      });

      if (pick) {
        setGentlePick(pick);
        setShowOffer(true);
      }
    }, 25000);

    return () => clearTimeout(timer);
  }, [language, searchParams]);

  // 🔥 CARGAR LIBROS
  useEffect(() => {
    
    const loadBooks = async () => {
      const { data: booksData, error } = await supabase
        .from("books")
        .select("*");

      if (error) {
        console.error("Library books error:", error.message);
        setBooks([]);
        return;
      }

      const mapped = withLocalizedTitles(booksData || []).map((book: Book) => ({
        ...book,
        coverImage: book.image || "",
        score: 0,
      }));

      
      setBooks(mapped);
    };

    loadBooks();
    trackEvent({ type: "open_library" });
  }, []);

  // 🎯 ABRIR DESDE URL

  useEffect(() => {
    if (!books.length) return;

    const targetId = searchParams.get("book");
    if (!targetId) return;

    const found = books.find(
      (b: any) => String(b.id) === String(targetId)
    );

    if (found) {
      openBookDirect(found, "open_book_from_portal");
    }
  }, [books, searchParams]);

  // 🔝 BOTÓN TOP
  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🤖 IA PROACTIVA
  useEffect(() => {
    if (!books.length) return;

    const profile = getUserProfile();

    const baseBook = profile.length
      ? books.find((b) => b.id === profile[0].id)
      : books[0];

    if (!baseBook) return;

    if (aiCache[baseBook.id]) {
      setAiBooks(aiCache[baseBook.id]);
      return;
    }

    getAIRecommendations(baseBook)
      .then((data) => {
        const mapped = data
          .map((b) => {
            const original = books.find(
              (bk) => bk.id === b.id
            );

            return original ? { ...original } : null;
          })
          .filter(Boolean);

        setAiBooks(mapped);

        setAiCache((prev) => ({
          ...prev,
          [baseBook.id]: mapped,
        }));
      })
      .catch(() => setAiBooks([]));
  }, [books]);

    const resolvePayhipUrl = (book: any) => {
    const langKey = String(language || "es").toLowerCase();
    return (
      book?.[`buy_url_${langKey}`] ||
      book?.[`payhip_${langKey}`] ||
      book?.[`payhip_url_${langKey}`] ||
      book?.[`url_${langKey}`] ||
      book?.link ||
      book?.buy_url_es ||
      book?.buy_url_en ||
      book?.payhip_url ||
      ""
    );
  };

  const openBookDirect = (book: any, eventType = "open_book") => {
    if (!book) return;
    addToHistory({
      id: book.id,
      title: book.title,
    });
    trackEvent({
      type: eventType,
      meta: { id: book.id },
    });
    const payhipUrl = resolvePayhipUrl(book);
    if (payhipUrl) {
      window.open(payhipUrl, "_blank", "noopener,noreferrer");
    } else if (book.slug) {
      const langKey = String(language || "es").toLowerCase();
      navigate(`/${langKey}/books/${book.slug}`);
    }
  };
  const openPreview = (book: any) => openBookDirect(book, "open_book");

  const goTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const computedBooks = useMemo(() => {
    return searchBooks(books || [], {
      query: debouncedQuery,
      category: "all",
    });
  }, [books, debouncedQuery]);

  const getTitle = (book: any) =>
    book[`title_${language}`] || book.title;

  const pageTitle =
    ({
      es: "Biblioteca | Drevaia Digital",
      en: "Library | Drevaia Digital",
      fr: "Bibliothèque | Drevaia Digital",
      pt: "Biblioteca | Drevaia Digital",
    } as Record<string, string>)[language] || "Biblioteca | Drevaia Digital";

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white">
      <Helmet>
        <html lang={language} />
        <title>{pageTitle}</title>
        <meta
          name="description"
          content={LIBRARY_DESCRIPTIONS[language as keyof typeof LIBRARY_DESCRIPTIONS] ?? LIBRARY_DESCRIPTIONS.es}
        />
        <link rel="canonical" href={`https://drevaia.com/${language}/library`} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Drevaia Digital" />
        <meta property="og:title" content={pageTitle} />
        <meta
          property="og:description"
          content={LIBRARY_DESCRIPTIONS[language as keyof typeof LIBRARY_DESCRIPTIONS] ?? LIBRARY_DESCRIPTIONS.es}
        />
        <meta property="og:url" content={`https://drevaia.com/${language}/library`} />
        <meta property="og:image" content="https://drevaia.com/logo.png" />
      </Helmet>

      {/* TOP */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <button
          onClick={() => navigate(`/${language}`)}
          className="text-gray-400 hover:text-white flex items-center gap-2 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.back}
        </button>
      </div>

      {/* HERO VENTAS PREMIUM */}
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <div className="grid md:grid-cols-2 gap-10 items-center bg-gradient-to-br from-[#151526] to-[#0f0f1a] rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">

          {/* TEXTO */}
          <div>
            <p className="text-purple-400 text-sm mb-3 uppercase tracking-[0.25em]">
              {t.heroBadge}
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">
              {t.heroTitle}
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
              {t.heroDesc}
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://payhip.com/b/EkKRT"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl font-semibold transition shadow-lg"
              >
                {t.buyNow}
              </a>

              <a
                href="#catalogo"
                className="border border-white/20 hover:border-white/40 px-6 py-3 rounded-xl font-semibold transition"
              >
                {t.viewLibrary}
              </a>
            </div>
          </div>

          {/* MOCKUP */}
          <div className="flex justify-center">
            <LocalizedBookImg src="/images/books/no-se-que-hacer-con-mi-vida.webp" lang={language} alt={t.heroTitle} className="w-full max-w-md rounded-2xl shadow-2xl hover:scale-[1.02] transition duration-500" />
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div
        id="catalogo"
        className="max-w-7xl mx-auto px-6 py-10"
      >

        {/* IA */}
        {aiBooks.length > 0 && (
          <div className="mb-12">
            <h3 className="mb-2 text-xl font-semibold">
              {t.recommended}
            </h3>

            <p className="text-xs text-gray-400 mb-5">
              {t.based}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {aiBooks.map((book: any) => (
                <EbookCard
                  key={book.id}
                  id={book.id}
                  title={getTitle(book)}
                  cover={getLocalizedCoverCandidates(book.coverImage || "", language)[0] || ""}
                  price={getBookPrice(book, language)}
                  onClick={() => openPreview(book)}
                />
              ))}
            </div>
          </div>
        )}

        {/* CATÁLOGO */}
        <div>
          <h3 className="mb-6 text-xl font-semibold">
            {t.all}
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {computedBooks.map((book: any) => (
              <EbookCard
                key={book.id}
                id={book.id}
                title={getTitle(book)}
                cover={getLocalizedCoverCandidates(book.coverImage || "", language)[0] || ""}
                price={getBookPrice(book, language)}
                onClick={() => openPreview(book)}
              />
            ))}
          </div>
        </div>
      </div>
      {/* MODAL SUAVE DE DESCARGA GRATUITA */}
      {showOffer && gentlePick && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4"
          onClick={() => {
            sessionStorage.setItem("drevaia_gentle_modal_dismissed", "1");
            setShowOffer(false);
          }}
        >
          <div
            className="bg-[#141424] rounded-3xl p-8 max-w-md w-full border border-white/10 shadow-2xl text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => {
                sessionStorage.setItem("drevaia_gentle_modal_dismissed", "1");
                setShowOffer(false);
              }}
              aria-label="Cerrar"
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
            >
              ✕
            </button>

            <LocalizedBookImg src={gentlePick.image || ""} lang={language} alt={gentlePick.question} className="w-40 mx-auto mb-5 rounded-xl" />

            <h3 className="text-2xl font-bold mb-3">
              {gentlePick.question}
            </h3>

            <p className="text-gray-300 mb-6">
              {gentlePick.description}
            </p>

            <button
              type="button"
              onClick={() => {
                setShowOffer(false);
                trackSilentEvent({
                  event: "gentle_offer_accepted",
                  language,
                  path: `/${language}/library`,
                  meta: { target: "lead_magnet_bzn24" },
                });
                navigate(`/${language}/lead-magnet`);
              }}
              className="w-full block bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold transition"
            >
              {gentlePick.ctaLabel}
            </button>
          </div>
        </div>
      )}

      {/* BOTÓN TOP */}
      {showTop && (
        <button
          onClick={goTop}
          className="fixed bottom-6 right-6 z-40 bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-full shadow-2xl transition"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}




