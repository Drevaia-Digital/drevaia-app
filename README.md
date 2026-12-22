# Drevaia Digital — aplicación web

Sitio y plataforma de Drevaia Digital: biblioteca de ebooks, blog, portal de lectores, AI Studio y automatizaciones de ventas.

## Tecnología

- **Frontend:** React 18 + TypeScript + Vite + Tailwind + Radix UI. Rutas con `react-router-dom`; idiomas es / en / fr / pt (`src/i18n`).
- **Backend:** Supabase (base de datos con RLS, autenticación y Edge Functions en `supabase/functions`).
- **Hosting:** Cloudflare Pages. Las Pages Functions viven en `functions/` (`/api/subscribe`, `/ebook`) y `public/_routes.json` limita qué rutas ejecutan funciones.
- **Servicios:** Brevo (newsletter), Stripe, Payhip / Hotmart / Mercado Pago (ventas, vía webhooks), PostHog, Sentry, OpenAI.

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `src/` | Aplicación (páginas, secciones, componentes, servicios, motores, i18n) |
| `src/data/posts.tsx`, `src/pages/blog/` | Artículos del blog |
| `ai-runtime/` | Runtime de IA (workflows y proveedores) |
| `functions/` | Cloudflare Pages Functions |
| `supabase/` | Migraciones, configuración y Edge Functions |
| `docs/` | Documentación operativa y evidencias de seguridad |
| `drevaia-os/` | Proyecto aparte; no forma parte de esta aplicación |

## Comandos

```bash
npm ci               # instalar dependencias
npm run dev          # servidor local
npm run typecheck    # TypeScript
npm run lint         # ESLint (hoy hay errores heredados pendientes de depurar)
npm run build        # typecheck + build de producción
npm run check        # typecheck + build rápido
```

## Variables de entorno

Copie `.env.example` a `.env` solo en local. Las variables con prefijo `VITE_` **se publican en el navegador**: nunca ponga ahí claves privadas.

Secretos (solo en el servidor):

- `BREVO_API_KEY` — Cloudflare Pages (`functions/api/subscribe.ts`)
- `STRIPE_SECRET_KEY`, `OPENAI_API_KEY` — Supabase → Edge Functions → Secrets

## Seguridad: reglas del proyecto

- Los precios de pago se calculan en el servidor a partir de la tabla `books`; el cliente solo envía identificadores (`create-payment-intent`).
- Las Edge Functions con `verify_jwt = true` deben llamarse con el cliente de Supabase (`supabase.functions.invoke`), que añade la cabecera de autorización.
- Los webhooks de pago (`payhip`, `hotmart`, `mercado-pago`) no usan JWT; deben validar la firma o el token del proveedor.
