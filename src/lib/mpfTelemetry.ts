export interface DrevaiaTelemetryPayload {
  event: string;
  language?: string;
  path?: string;
  meta?: Record<string, unknown>;
}

const MPF_TELEMETRY_ENDPOINT = "https://mpf.drevaia.com/api/telemetry/drevaia";

export function trackSilentEvent(payload: DrevaiaTelemetryPayload): void {
  try {
    const body = JSON.stringify({
      event: payload.event,
      language: payload.language || "es",
      path: payload.path || (typeof window !== "undefined" ? window.location.pathname : "/"),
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
