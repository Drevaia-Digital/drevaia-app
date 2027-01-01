import { Helmet } from 'react-helmet-async';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';


import { Navigation } from '@/sections/Navigation';
import { Hero } from '@/sections/Hero';
import { Momentos } from '@/sections/Momentos';
import { Ebooks } from '@/sections/Ebooks';
import { DailyReading } from '@/sections/DailyReading';
import { Footer } from '@/sections/Footer';
import { EditorialPromise } from '@/sections/EditorialPromise';

import { useLanguage } from '@/context/LanguageContext';
import { prefetchBooks } from '@/lib/prefetchBooks';

export default function HomePage() {
  const { language } = useLanguage();

const location = useLocation();

useEffect(() => {
  if (location.hash === '#ebooks' || location.hash === '#daily') {
    const timer = window.setTimeout(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({
        behavior: 'instant',
        block: 'start',
      });
    }, 100);

    return () => window.clearTimeout(timer);
  }
}, [location.hash]);

  useEffect(() => {
    const timer = setTimeout(() => {
      prefetchBooks();
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const handlePrefetch = () => {
    prefetchBooks();
  };

  const seo = {
    es: {
      title: 'Drevaia Digital | Libros para entender lo que sientes',
      desc: 'Libros breves sobre heridas emocionales, vacío, límites y vínculos, para entender lo que sientes y volver a ti a tu ritmo.',
    },

    en: {
      title: 'Drevaia Digital | Books to understand what you feel',
      desc: 'Short books on emotional wounds, emptiness, boundaries and relationships, to understand what you feel at your own pace.',
    },

    fr: {
      title: 'Drevaia Digital | Des livres pour comprendre ce que tu ressens',
      desc: 'Des livres courts sur les blessures émotionnelles, le vide, les limites et les liens, pour comprendre ce que tu ressens à ton rythme.',
    },

    pt: {
      title: 'Drevaia Digital | Livros para entender o que você sente',
      desc: 'Livros breves sobre feridas emocionais, vazio, limites e vínculos, para entender o que você sente no seu ritmo.',
    },

  }[language];

  return (
    <>
      <Helmet>

        <html lang={language} />

        <title>{seo.title}</title>

        <meta
          name="description"
          content={seo.desc}
        />

        <meta
          name="robots"
          content="index,follow,max-image-preview:large"
        />

        {/* Canonical */}
        <link
          rel="canonical"
          href={`https://drevaia.com/${language}`}
        />

        {/* Hreflang */}
        <link
          rel="alternate"
          hrefLang="es"
          href="https://drevaia.com/es"
        />

        <link
          rel="alternate"
          hrefLang="en"
          href="https://drevaia.com/en"
        />

        <link
          rel="alternate"
          hrefLang="fr"
          href="https://drevaia.com/fr"
        />

        <link
          rel="alternate"
          hrefLang="pt"
          href="https://drevaia.com/pt"
        />

        <link
          rel="alternate"
          hrefLang="x-default"
          href="https://drevaia.com/es"
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />

        <meta
          property="og:site_name"
          content="Drevaia Digital"
        />

        <meta
          property="og:title"
          content={seo.title}
        />

        <meta
          property="og:description"
          content={seo.desc}
        />

        <meta
          property="og:url"
          content={`https://drevaia.com/${language}`}
        />

        <meta
          property="og:image"
          content={`https://drevaia.com/images/compartir-${language}.jpg`}
        />

        {/* Twitter */}
        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content={seo.title}
        />

        <meta
          name="twitter:description"
          content={seo.desc}
        />

        <meta
          name="twitter:image"
          content={`https://drevaia.com/images/compartir-${language}.jpg`}
        />

      </Helmet>

      <div
        id="top"
        className="
          min-h-screen
          bg-[#f6efe0]
          text-[#3c2f2f]
          pt-20
        "
        onMouseEnter={handlePrefetch}
        onTouchStart={handlePrefetch}
      >
        <Navigation />

        <Hero language={language} />

        <Momentos language={language} />

        <div onMouseEnter={handlePrefetch}>
          <Ebooks language={language} />
        </div>

        <EditorialPromise />

        <DailyReading />

        <Footer />

      </div>
    </>
  );
}
