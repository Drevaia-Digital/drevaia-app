import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Lang = "es" | "en" | "fr" | "pt";

type TocItem = { id: string; text: string };

const LABELS: Record<
  Lang,
  { read: (min: number) => string; toc: string; progress: string }
> = {
  es: {
    read: (m) => `Lectura de ${m} min`,
    toc: "En este artículo",
    progress: "Progreso de lectura",
  },
  en: {
    read: (m) => `${m} min read`,
    toc: "In this article",
    progress: "Reading progress",
  },
  fr: {
    read: (m) => `Lecture de ${m} min`,
    toc: "Dans cet article",
    progress: "Progression de la lecture",
  },
  pt: {
    read: (m) => `Leitura de ${m} min`,
    toc: "Neste artigo",
    progress: "Progresso da leitura",
  },
};

const WORDS_PER_MINUTE = 200;

function slugify(text: string, index: number): string {
  const base = text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `s${index + 1}${base ? `-${base}` : ""}`;
}

/**
 * Envuelve el contenido de un artículo y añade, sin tocar el texto:
 * tiempo de lectura, índice de secciones (si hay 4 o más) y una barra
 * fina de progreso. Todo se calcula en el cliente a partir del DOM ya
 * renderizado, de modo que funciona con cualquier artículo existente.
 */
export default function ArticleBody({
  children,
  language,
}: {
  children: ReactNode;
  language: Lang;
}) {
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const [minutes, setMinutes] = useState<number | null>(null);
  const [toc, setToc] = useState<TocItem[]>([]);
  const [progress, setProgress] = useState(0);
  const labels = LABELS[language];

  // Tiempo de lectura + ids de los H2 para el índice. Se calcula en el
  // callback ref (fase de commit, antes de pintar) para no provocar
  // desplazamientos de diseño (CLS). El componente se remonta por artículo
  // gracias a la `key` que le pasa BlogPost.
  const setBodyEl = useCallback((el: HTMLDivElement | null) => {
    bodyRef.current = el;
    if (!el) return;

    const words = (el.textContent || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    setMinutes(Math.max(1, Math.round(words / WORDS_PER_MINUTE)));

    const items: TocItem[] = [];
    el.querySelectorAll("h2").forEach((h, i) => {
      const text = (h.textContent || "").trim();
      if (!text) return;
      if (!h.id) h.id = slugify(text, i);
      h.classList.add("scroll-mt-24");
      items.push({ id: h.id, text });
    });
    setToc(items);
  }, []);

  // Barra de progreso (pasiva, throttled con rAF).
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = bodyRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.5;
      const done = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      setProgress(total > 0 ? done / total : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [children]);

  const goTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    target.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <>
      <div
        className="fixed top-0 left-0 right-0 h-0.5 z-[60] bg-transparent pointer-events-none"
        role="progressbar"
        aria-label={labels.progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <div
          className="h-full bg-gradient-to-r from-purple-500 to-amber-400"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {minutes !== null && (
        <p className="text-sm text-gray-400 mb-8">{labels.read(minutes)}</p>
      )}

      {toc.length >= 4 && (
        <details className="mb-10 rounded-xl border border-white/10 bg-white/5 px-5 py-4 group">
          <summary className="cursor-pointer text-sm font-semibold tracking-wide text-gray-200 list-none flex items-center justify-between">
            {labels.toc}
            <span
              aria-hidden="true"
              className="text-gray-400 transition-transform group-open:rotate-180"
            >
              ▾
            </span>
          </summary>
          <nav aria-label={labels.toc} className="mt-3">
            <ol className="space-y-2 text-sm">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(item.id);
                    }}
                    className="text-gray-300 hover:text-white underline-offset-4 hover:underline"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </details>
      )}

      <div
        ref={setBodyEl}
        className="text-gray-300 leading-relaxed whitespace-pre-line"
      >
        {children}
      </div>
    </>
  );
}
