// Consentimiento de cookies y carga de analítica (Google Analytics + PostHog).
// Nada de analítica se carga hasta que la persona acepta (RGPD / LSSI).

export type ConsentValue = "granted" | "denied";

const STORAGE_KEY = "drevaia_consent_v1";
export const CONSENT_EVENT = "drevaia:consent";

const GA_ID = "G-4SZZ386T00";
const POSTHOG_KEY = "phc_mzCpnNat2hWi3syZRPCqnN3EWvem8tbUKsVSPuj3QhKK";
const POSTHOG_HOST = "https://us.i.posthog.com";

export function getConsent(): ConsentValue | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: ConsentValue): void {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Almacenamiento bloqueado: se aplica solo a esta visita
  }
  if (value === "granted") loadAnalytics();
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  posthog?: {
    init: (key: string, config: Record<string, unknown>) => void;
    capture?: (event: string, props?: Record<string, unknown>) => void;
  };
};

let analyticsLoaded = false;

export function loadAnalytics(): void {
  if (typeof window === "undefined" || analyticsLoaded) return;
  analyticsLoaded = true;
  loadGoogleAnalytics();
  loadPostHog();
}

function loadGoogleAnalytics(): void {
  const w = window as AnalyticsWindow;
  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  script.async = true;
  document.head.appendChild(script);

  // gtag.js solo procesa el objeto `arguments`, no un array:
  // la versión anterior con (...args) hacía que GA ignorara todos los comandos.
  const dataLayer = (w.dataLayer = w.dataLayer || []);
  const gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  } as (...args: unknown[]) => void;
  w.gtag = gtag;
  gtag("js", new Date());
  // page_view inicial; los cambios de página de la SPA los registra la
  // "medición mejorada" de GA4 (eventos del historial del navegador).
  gtag("config", GA_ID);
}

function loadPostHog(): void {
  const w = window as AnalyticsWindow;
  const script = document.createElement("script");
  script.async = true;
  script.src = POSTHOG_HOST.replace(".i.posthog.com", "-assets.i.posthog.com") + "/static/array.js";
  script.onload = () => {
    w.posthog?.init(POSTHOG_KEY, {
      api_host: POSTHOG_HOST,
      // Registra también las navegaciones internas de la SPA
      capture_pageview: "history_change",
      capture_pageleave: true,
      session_recording: { recordCrossOriginIframes: true },
    });
  };
  document.head.appendChild(script);
}

// Envía un evento a PostHog y GA si están cargados (es decir, con consentimiento).
export function trackAnalyticsEvent(event: string, props: Record<string, unknown> = {}): void {
  try {
    const w = window as AnalyticsWindow;
    w.posthog?.capture?.(event, props);
    w.gtag?.("event", event, props);
  } catch {
    // Nunca interrumpir la navegación
  }
}
