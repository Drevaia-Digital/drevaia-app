// Sentry se carga solo si existe VITE_SENTRY_DSN. Sin DSN no hace nada,
// así que no se descarga en el navegador (ahorra ~100 KB en el JS inicial).
const dsn = import.meta.env.VITE_SENTRY_DSN;

if (dsn) {
  import("@sentry/react").then((Sentry) => {
    Sentry.init({
      dsn,
      integrations: [Sentry.browserTracingIntegration()],

      // Muestreo moderado de transacciones (antes 100%)
      tracesSampleRate: 0.1,

      environment: import.meta.env.MODE || "development",
    });
  });
}
