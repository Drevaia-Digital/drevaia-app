// De dónde llega quien se suscribe (tiktok, instagram…), para saber qué canal trae lectores.
// Se lee una vez al abrir el sitio; no se guarda nada en el dispositivo ni identifica a nadie.
// La lista de valores admitidos está también en functions/api/subscribe.ts.
const POR_DOMINIO: [RegExp, string][] = [
  [/(^|\.)tiktok\.com$/, "tiktok"],
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)(facebook\.com|fb\.com)$/, "facebook"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "youtube"],
  [/(^|\.)(threads\.net|threads\.com)$/, "threads"],
  [/(^|\.)pinterest\./, "pinterest"],
  [/(^|\.)(google|bing|duckduckgo)\./, "buscador"],
  [/(^|\.)payhip\.com$/, "payhip"],
  [/(^|\.)hotmart\.com$/, "hotmart"],
];

export function leerOrigen(search: string, referrer: string): string {
  const marcado = new URLSearchParams(search).get("utm_source")?.trim().toLowerCase();
  if (marcado) return marcado;
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    return POR_DOMINIO.find(([re]) => re.test(host))?.[1] ?? "directo";
  } catch {
    return "directo";
  }
}

export const ORIGEN = typeof window === "undefined" ? "directo" : leerOrigen(window.location.search, document.referrer);
