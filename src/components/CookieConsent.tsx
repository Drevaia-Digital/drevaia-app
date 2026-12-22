import { useEffect, useState } from "react";
import { CONSENT_EVENT, getConsent, setConsent } from "@/lib/consent";

const TEXTS = {
  es: {
    body: "Usamos cookies de analítica para entender qué lecturas te ayudan y mejorar Drevaia. Solo se activan si aceptas.",
    accept: "Aceptar",
    reject: "Rechazar",
    more: "Más información sobre las cookies",
  },
  en: {
    body: "We use analytics cookies to understand which readings help you and to improve Drevaia. They only turn on if you accept.",
    accept: "Accept",
    reject: "Decline",
    more: "Learn more about cookies",
  },
  fr: {
    body: "Nous utilisons des cookies d’analyse pour comprendre quelles lectures vous aident et améliorer Drevaia. Ils ne s’activent que si vous acceptez.",
    accept: "Accepter",
    reject: "Refuser",
    more: "En savoir plus sur les cookies",
  },
  pt: {
    body: "Usamos cookies de análise para entender quais leituras ajudam você e melhorar a Drevaia. Eles só são ativados se você aceitar.",
    accept: "Aceitar",
    reject: "Recusar",
    more: "Saiba mais sobre os cookies",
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
      className="fixed inset-x-0 bottom-0 z-[100] p-4 sm:p-6"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-[#e8dcc4] bg-[#fbf7ef]/95 p-5 text-[#3d3428] shadow-xl backdrop-blur sm:flex-row sm:items-center">
        <p className="flex-1 text-sm leading-relaxed">
          {t.body}{" "}
          <a href={`/${lang}/legal/cookies`} className="underline underline-offset-2 hover:text-[#a07c3b]">
            {t.more}
          </a>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setConsent("denied")}
            className="rounded-full border border-[#c9b48a] px-4 py-2 text-sm hover:bg-[#f1e8d6]"
          >
            {t.reject}
          </button>
          <button
            type="button"
            onClick={() => setConsent("granted")}
            className="rounded-full bg-[#8a6a31] px-4 py-2 text-sm text-white hover:bg-[#7d5f2c]"
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
