import { useEffect, useState } from "react";
import { CONSENT_EVENT, getConsent, setConsent } from "@/lib/consent";

const TEXTS = {
  es: {
    body: "Usamos cookies de analítica para mejorar Drevaia, solo si aceptas.",
    accept: "Aceptar",
    reject: "Rechazar",
    more: "Más información",
  },
  en: {
    body: "We use analytics cookies to improve Drevaia, only if you accept.",
    accept: "Accept",
    reject: "Decline",
    more: "Learn more",
  },
  fr: {
    body: "Cookies d’analyse pour améliorer Drevaia, seulement si tu acceptes.",
    accept: "Accepter",
    reject: "Refuser",
    more: "En savoir plus",
  },
  pt: {
    body: "Usamos cookies de análise para melhorar a Drevaia, só se você aceitar.",
    accept: "Aceitar",
    reject: "Recusar",
    more: "Saiba mais",
  },
} as const;

type Lang = keyof typeof TEXTS;

function langFromPath(): Lang {
  const seg = window.location.pathname.split("/")[1]?.toLowerCase();
  return seg === "en" || seg === "fr" || seg === "pt" ? seg : "es";
}

export function CookieConsent() {
  const [visible, setVisible] = useState(() => getConsent() === null);

  useEffect(() => {
    const onChange = () => setVisible(getConsent() === null);
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  if (!visible) return null;

  const lang = langFromPath();
  const t = TEXTS[lang];

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookies"
      className="fixed inset-x-0 bottom-0 z-[100] p-2 sm:p-6"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-2 rounded-2xl border border-[#e8dcc4] bg-[#fbf7ef]/95 p-3 text-[#3d3428] sm:gap-4 sm:p-5 shadow-xl backdrop-blur sm:flex-row sm:items-center">
        <p className="flex-1 text-sm leading-snug sm:leading-relaxed">
          {t.body}{" "}
          <a href={`/${lang}/legal/cookies`} className="underline underline-offset-2 hover:text-[#a07c3b]">
            {t.more}
          </a>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setConsent("denied")}
            className="min-h-[44px] flex-1 rounded-full border border-[#8a6a31] px-5 text-sm hover:bg-[#f1e8d6]"
          >
            {t.reject}
          </button>
          <button
            type="button"
            onClick={() => setConsent("granted")}
            className="min-h-[44px] flex-1 rounded-full bg-[#8a6a31] px-5 text-sm text-white hover:bg-[#7d5f2c]"
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
