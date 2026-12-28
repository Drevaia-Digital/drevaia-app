import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

const OnboardingPage = lazy(() => import('@/pages/OnboardingPage'));
const PortalPage = lazy(() => import('@/pages/PortalPage').then((m) => ({ default: m.PortalPage })));
import HomePage from '@/pages/HomePage';
const EbookPage = lazy(() => import('@/pages/EbookPage').then((m) => ({ default: m.EbookPage })));
const BookDetailPage = lazy(() => import('@/pages/BookDetailPage').then((m) => ({ default: m.BookDetailPage })));
const AuthPage = lazy(() => import('@/pages/AuthPage').then((m) => ({ default: m.AuthPage })));
const LegalPage = lazy(() => import('@/pages/LegalPage').then((m) => ({ default: m.LegalPage })));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const BlogPost = lazy(() => import('@/pages/BlogPost'));
const LeadMagnetPage = lazy(() => import('@/pages/LeadMagnetPage'));
const BlogIndexPage = lazy(() => import('@/pages/BlogIndexPage'));
const GalleryPage = lazy(() => import('@/pages/gallery/GalleryPage'));
const GalleryDetailPage = lazy(() => import('@/pages/gallery/GalleryDetailPage'));
const AIStudioPage = lazy(() => import("@/pages/AIStudioPage"));
const AIStudioHistoryPage = lazy(
  () => import("@/pages/AIStudioHistoryPage"),
);

const AIStudioFavoritesPage = lazy(
  () => import("@/pages/AIStudioFavoritesPage"),
);

const AIStudioTemplatesPage = lazy(
  () => import("@/pages/AIStudioTemplatesPage"),
);

import { useLanguage } from "@/context/LanguageContext";
import { PageLoader } from '@/components/motion/PageLoader';
const ResetPasswordPage = lazy(() => import('@/pages/ResetPasswordPage'));
const AuthCallbackPage = lazy(() => import('@/pages/AuthCallbackPage'));
const CheckoutSuccessPage = lazy(() => import('@/pages/CheckoutSuccessPage').then((m) => ({ default: m.CheckoutSuccessPage })));

const LibraryPage = lazy(() => import('@/pages/LibraryPage'));

export function AppRoutes() {
  const { language, t, setLanguage } = useLanguage();

  return (
    <Suspense fallback={<PageLoader />}>
    <Routes>

      {/* 🏠 HOME */}

      <Route
        path="/checkout/success"
        element={<CheckoutSuccessPage t={t} language={language} changeLanguage={setLanguage} />}
      />

  <Route
  path="/auth/callback"
  element={<AuthCallbackPage />}
/>

<Route
  path="/:lang/auth/callback"
  element={<AuthCallbackPage />}
/>

  <Route
  path="/"
  element={
    <Navigate
      to={`/${language}`}
      replace
    />
  }
/>

      <Route path="/es" element={<HomePage />} />
      <Route path="/en" element={<HomePage />} />
      <Route path="/fr" element={<HomePage />} />
      <Route path="/pt" element={<HomePage />} />

      {/* 🌟 LANDING */}
      <Route path="/landing" element={<Navigate to="/" />} />

      {/* 📘 EBOOK */}
      <Route
        path="/no-se-que-hacer-con-mi-vida"
        element={<EbookPage />}
      />

      <Route
        path="/ebook"
        element={<EbookPage />}
      />

      {/* 📚 LIBRARY */}
      <Route
        path="/library"
        element={
          <Suspense fallback={<PageLoader />}>
            <LibraryPage />
          </Suspense>
        }
      />

<Route
  path="/:lang/library"
  element={
    <Suspense fallback={<PageLoader />}>
      <LibraryPage />
    </Suspense>
  }
/>

<Route
  path="/:lang/books/:slug"
  element={<BookDetailPage />}
/>

      {/* 🖼️ GALLERY */}
<Route
  path="/gallery"
  element={<GalleryPage />}
/>

<Route
  path="/gallery/:id"
  element={<GalleryDetailPage />}
/>

      {/* 🔥 BLOG */}
      <Route path="/:lang/blog/:slug" element={<BlogPost />} />
      <Route path="/blog" element={<BlogIndexPage />} />
      <Route path="/:lang/blog" element={<BlogIndexPage />} />

      {/* 🧠 ONBOARDING */}
      <Route path="/:lang/onboarding" element={<OnboardingPage />} />

      {/* ⚖️ LEGAL */}
      <Route path="/legal" element={<LegalPage />} />
      <Route path="/legal/:section" element={<LegalPage />} />
      <Route path="/:lang/legal" element={<LegalPage />} />
      <Route path="/:lang/legal/:section" element={<LegalPage />} />

            {/* 🌐 PORTAL */}
      <Route path="/portal" element={<PortalPage />} />
      <Route path="/:lang/portal" element={<PortalPage />} />

      {/* 🤖 AI STUDIO */}
      <Route
  path="/studio"
  element={
    <Suspense fallback={<PageLoader />}>
      <AIStudioPage />
    </Suspense>
  }
/>

<Route
  path="/:lang/studio"
  element={
    <Suspense fallback={<PageLoader />}>
      <AIStudioPage />
    </Suspense>
  }
/>

<Route
  path="/studio/history"
  element={
    <Suspense fallback={<PageLoader />}>
      <AIStudioHistoryPage />
    </Suspense>
  }
/>

<Route
  path="/:lang/studio/history"
  element={
    <Suspense fallback={<PageLoader />}>
      <AIStudioHistoryPage />
    </Suspense>
  }
/>

<Route
  path="/studio/favorites"
  element={
    <Suspense fallback={<PageLoader />}>
      <AIStudioFavoritesPage />
    </Suspense>
  }
/>

<Route
  path="/:lang/studio/favorites"
  element={
    <Suspense fallback={<PageLoader />}>
      <AIStudioFavoritesPage />
    </Suspense>
  }
/>

<Route
  path="/studio/templates"
  element={
    <Suspense fallback={<PageLoader />}>
      <AIStudioTemplatesPage />
    </Suspense>
  }
/>

<Route
  path="/:lang/studio/templates"
  element={
    <Suspense fallback={<PageLoader />}>
      <AIStudioTemplatesPage />
    </Suspense>
  }
/>

   {/* 🔐 AUTH */}
      <Route path="/auth/login" element={<AuthPage mode="login" />} />
      <Route path="/auth/register" element={<AuthPage mode="register" />} />
      <Route path="/auth/reset-password" element={<ResetPasswordPage />} />
      <Route path="/auth/forgot-password" element={<AuthPage mode="forgot-password" />} />
      <Route path="/:lang/auth/login" element={<AuthPage mode="login" />} />
      <Route path="/:lang/auth/register" element={<AuthPage mode="register" />} />
      <Route path="/:lang/auth/forgot-password" element={<AuthPage mode="forgot-password" />} />

      {/* 🎯 LEAD */}
      <Route path="/empieza" element={<LeadMagnetPage />} />
      <Route path="/:lang/empieza" element={<LeadMagnetPage />} />

      {/* 🚫 404 */}
      <Route path="*" element={<NotFoundPage />} />

    </Routes>
    </Suspense>
  );
}
