export interface DrevaiaTelemetryPayload {
  event: string;
  language?: string;
  path?: string;
  meta?: Record<string, unknown>;
}

const MPF_TELEMETRY_ENDPOINT = "https://mpf.drevaia.com/api/telemetry/drevaia";

function detectLanguageFromPath(pathname: string): string {
  const lower = pathname.toLowerCase();
  if (lower.startsWith("/en")) return "en";
  if (lower.startsWith("/fr")) return "fr";
  if (lower.startsWith("/pt")) return "pt";
  return "es";
}

export function trackSilentEvent(payload: DrevaiaTelemetryPayload): void {
  try {
    const currentPath =
      payload.path || (typeof window !== "undefined" ? window.location.pathname : "/");
    const body = JSON.stringify({
      event: payload.event,
      language: payload.language || detectLanguageFromPath(currentPath),
      path: currentPath,
      meta: payload.meta || {},
    });

    void fetch(MPF_TELEMETRY_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {
      // Silencio total ante fallos de red o bloqueo del navegador
    });
  } catch {
    // Nunca interrumpir el flujo del usuario
  }
}

let purchaseListenerInstalled = false;

export function initGlobalPurchaseTelemetry(): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (purchaseListenerInstalled) return;
  purchaseListenerInstalled = true;

  document.addEventListener(
    "click",
    (ev) => {
      try {
        const target = ev.target as HTMLElement | null;
        const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
        if (!anchor) return;

        const href = anchor.href || "";
        const isStoreLink = /payhip\.com|hotmart\.com|beacons\.ai/i.test(href);
        if (!isStoreLink) return;

        // El regalo gratuito Bzn24 ya tiene su propio evento dedicado
        if (/Bzn24/i.test(href)) return;

        const cleanUrl = href.split("?")[0];
        trackSilentEvent({
          event: "purchase_clicked",
          meta: {
            provider: /hotmart/i.test(href)
              ? "hotmart"
              : /beacons/i.test(href)
              ? "beacons"
              : "payhip",
            targetUrl: cleanUrl,
          },
        });
      } catch {
        // Silencio absoluto
      }
    },
    { capture: true, passive: true }
  );
}
