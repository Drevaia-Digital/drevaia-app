import './sentry';
import { openedFromRecoveryLink } from './lib/recovery';
import { getConsent, loadAnalytics } from './lib/consent';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { LanguageProvider } from './context/LanguageContext';
import { HelmetProvider } from 'react-helmet-async';
import { initGlobalPurchaseTelemetry } from './lib/mpfTelemetry';

// 🔥 LIMPIEZA DE SERVICE WORKERS (CRÍTICO)
if (typeof window !== "undefined" && "serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => {
    regs.forEach((r) => r.unregister());
  });
}

// 📊 ANALÍTICA (Google Analytics + PostHog): solo con consentimiento previo.
// No se carga al llegar desde el correo de recuperación: esa URL contiene una clave temporal.
if (typeof window !== "undefined" && !openedFromRecoveryLink && getConsent() === "granted") {
  loadAnalytics();
}

initGlobalPurchaseTelemetry();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </HelmetProvider>
  </StrictMode>
);
