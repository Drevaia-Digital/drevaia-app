const MODAL_CANDIDATES = {
  giftStart: {
    id: "tres-pasos-volver-a-ti",
    topic: "healing-start",
    question: "¿Quieres un primer paso tranquilo para reconectar contigo?",
    description:
      "Accede a esta lectura de regalo y recórrela a tu ritmo, sin presiones ni compras forzadas.",
    ctaLabel: "Descargar gratis",
    image: "/images/3-pasos-para-volver-a-ti.webp",
    href: "#descarga-gratuita",
  },
  calmSupport: {
    id: "abrazos",
    topic: "calm-support",
    question: "¿Buscas palabras que acompañen y den calma hoy?",
    description:
      "Explora lecturas y ejercicios suaves pensados para respirar y volver a tu centro.",
    ctaLabel: "Ver descarga gratuita",
    image: "/images/abrazos.webp",
    href: "#descarga-gratuita-abrazos",
  },
  mindClarity: {
    id: "cuidar-tu-mente",
    topic: "mental-clarity",
    question: "¿Sientes la mente saturada por el ruido diario?",
    description:
      "Cuidar tu enfoque y tu calma también sostiene tu día a día. Empieza con el material gratuito.",
    ctaLabel: "Obtener acceso gratuito",
    image: "/images/cuidar-tu-mente.webp",
    href: "#descarga-gratuita-mente",
  },
  brandAuthority: {
    id: "de-invisible-a-referente",
    topic: "brand-clarity",
    question: "¿Estás construyendo tu marca y buscas mayor claridad?",
    description:
      "Conoce el enfoque de autoridad digital sin rodeos, empezando por el recurso gratuito.",
    ctaLabel: "Explorar recurso gratuito",
    image: "/images/de-invisible-a-referente.webp",
    href: "#recurso-marca-gratuito",
  },
};

export function pickModalByAiContext({
  intent = "",
  source = "",
  dismissedInSession = false,
  alreadyClaimedFreebie = false,
}) {
  if (dismissedInSession || alreadyClaimedFreebie) return null;

  const signal = `${intent} ${source}`.toLowerCase();
  if (signal.includes("marca") || signal.includes("brand") || signal.includes("estrategia")) {
    return MODAL_CANDIDATES.brandAuthority;
  }
  if (signal.includes("mente") || signal.includes("saturacion") || signal.includes("tiktok") || signal.includes("brainrot")) {
    return MODAL_CANDIDATES.mindClarity;
  }
  if (signal.includes("calma") || signal.includes("abrazos") || signal.includes("cansancio")) {
    return MODAL_CANDIDATES.calmSupport;
  }
  return MODAL_CANDIDATES.giftStart;
}
