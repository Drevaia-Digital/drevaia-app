import { useLanguage } from "@/context/LanguageContext";

import { Link } from "react-router-dom";

import {
  Heart,
  Instagram,
  Mail,
  Sparkles,
  BookOpen,
  FileText,
  Users,
  Shield,
} from "lucide-react";

type FooterProps = {
  t?: unknown;
};

// TikTok
const TikTokIcon = () => (
  <svg
    className="w-5 h-5"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

// YouTube
const YouTubeIcon = () => (
  <svg
    className="w-5 h-5"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

// Facebook
const FacebookIcon = () => (
  <svg
    className="w-5 h-5"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const footerTranslations = {
  es: {
    description:
      "Una biblioteca emocional para entender lo que sientes y volver a ti, a tu ritmo.",
    explore: "Explorar",
    ebooks: "Ebooks",
    blog: "Blog",
    portal: "Portal",
    legal: "Legal",
    privacy: "Privacidad",
    cookies: "Cookies",
    refunds: "Reembolsos",
    store: "Tienda Payhip",
    connect: "Conecta con Drevaia",
    cta: "Descargar ebook gratis",
    made: "Hecho con ♥ por Noa Drevaia",
  },

  en: {
    description:
      "An emotional library to understand what you feel and return to yourself, at your own pace.",
    explore: "Explore",
    ebooks: "Ebooks",
    blog: "Blog",
    portal: "Portal",
    legal: "Legal",
    privacy: "Privacy",
    cookies: "Cookies",
    refunds: "Refunds",
    store: "Payhip Store",
    connect: "Connect with Drevaia",
    cta: "Download free ebook",
    made: "Made with ♥ by Noa Drevaia",
  },

  fr: {
    description:
      "Une bibliothèque émotionnelle pour comprendre ce que tu ressens et revenir à toi, à ton rythme.",
    explore: "Explorer",
    ebooks: "Ebooks",
    blog: "Blog",
    portal: "Portail",
    legal: "Mentions légales",
    privacy: "Confidentialité",
    cookies: "Cookies",
    refunds: "Remboursements",
    store: "Boutique Payhip",
    connect: "Suis Drevaia",
    cta: "Télécharger l'ebook gratuit",
    made: "Fait avec ♥ par Noa Drevaia",
  },

  pt: {
    description:
      "Uma biblioteca emocional para entender o que você sente e voltar a você, no seu ritmo.",
    explore: "Explorar",
    ebooks: "Ebooks",
    blog: "Blog",
    portal: "Portal",
    legal: "Legal",
    privacy: "Privacidade",
    cookies: "Cookies",
    refunds: "Reembolsos",
    store: "Loja Payhip",
    connect: "Conecte-se com Drevaia",
    cta: "Baixar ebook grátis",
    made: "Feito com ♥ por Noa Drevaia",
  },
} as const;

export function Footer({ t: _t }: FooterProps) {
  const { language } = useLanguage();

  const t = footerTranslations[language];

  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="
        relative
        bg-[#2b221d]
        text-[#fffaf0]
        overflow-hidden
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-4
          sm:px-6
          lg:px-8
          py-16
        "
      >
        <div
          className="
            grid
            md:grid-cols-3
            gap-12
          "
        >
          {/* BRAND */}

          <div className="space-y-4">
            <div
              className="
                flex
                items-center
                gap-2
              "
            >
              <Sparkles
                className="
                  w-6
                  h-6
                  text-[#e2b872]
                "
              />

              <span
                className="
                  text-2xl
                  font-bold
                "
              >
                Drevaia Digital
              </span>
            </div>

            <p
              className="
                text-[#e6d8c3]
                text-sm
              "
            >
              {t.description}
            </p>

            <div className="flex flex-wrap">
              <a
                href="https://www.tiktok.com/@drevaia.digital"
                target="_blank"
                rel="noopener noreferrer"
                className="-ml-2.5 inline-flex h-11 w-11 items-center justify-center rounded-md hover:bg-white/10"
                aria-label="TikTok"
              >
                <TikTokIcon />
              </a>

              <a
                href="https://www.instagram.com/drevaia.digital/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md hover:bg-white/10"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a
                href="https://www.youtube.com/@Drevaia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md hover:bg-white/10"
                aria-label="YouTube"
              >
                <YouTubeIcon />
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61578074633618"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md hover:bg-white/10"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>

              <a
                href="mailto:noadrevaia@gmail.com"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md hover:bg-white/10"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* LINKS */}

          <div>
            <h3
              className="
                text-lg
                font-semibold
                mb-4
              "
            >
              {t.explore}
            </h3>

            <ul
              className="
                space-y-2
                text-[#e6d8c3]
                text-sm
              "
            >
              <li>
                <Link
                  to={`/${language}/library`}
                  className="inline-flex min-h-[36px] items-center gap-2 hover:underline"
                >
                  <BookOpen className="w-4 h-4" />
                  {t.ebooks}
                </Link>
              </li>

              <li>
                <Link
                  to={`/${language}/blog`}
                  className="inline-flex min-h-[36px] items-center gap-2 hover:underline"
                >
                  <FileText className="w-4 h-4" />
                  {t.blog}
                </Link>
              </li>

              <li>
                <Link
                  to={`/${language}/portal`}
                  className="inline-flex min-h-[36px] items-center gap-2 hover:underline"
                >
                  <Users className="w-4 h-4" />
                  {t.portal}
                </Link>
              </li>

              <li
                className="
                  mt-4
                  text-white
                  font-semibold
                "
              >
                {t.legal}
              </li>

              <li>
                <Link
                  to={`/${language}/legal/privacy`}
                  className="inline-flex min-h-[36px] items-center gap-2 hover:underline"
                >
                  <Shield className="w-4 h-4" />
                  {t.privacy}
                </Link>
              </li>

              <li>
                <Link
                  to={`/${language}/legal/cookies`}
                  className="inline-flex min-h-[36px] items-center gap-2 hover:underline"
                >
                  <Shield className="w-4 h-4" />
                  {t.cookies}
                </Link>
              </li>

              <li>
                <Link
                  to={`/${language}/legal/refunds`}
                  className="inline-flex min-h-[36px] items-center gap-2 hover:underline"
                >
                  <Shield className="w-4 h-4" />
                  {t.refunds}
                </Link>
              </li>

              <li>
                <a
                  href="https://payhip.com/DrevaiaDigital"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-2 hover:underline"
                >
                  {t.store}
                </a>
              </li>
            </ul>
          </div>

          {/* CTA */}

          <div>
            <h3
              className="
                text-lg
                font-semibold
                mb-4
              "
            >
              {t.connect}
            </h3>


            <a
  href={`/${language}/empieza`}
  className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                min-h-[48px]
                rounded-md
                bg-[#e2b872]
                font-semibold
                text-[#2b221d]
                hover:bg-[#ecc98d]
              "
            >
              <Heart className="w-4 h-4" />

              {t.cta}
            </a>
          </div>
        </div>

        {/* BOTTOM */}

        <div
          className="
            mt-12
            pt-8
            border-t
            border-white/10
            flex
            flex-wrap
            justify-between
            gap-x-6
            gap-y-2
            text-sm
            text-[#cdbba2]
          "
        >
          <p>© {currentYear} Drevaia Digital</p>

          <p>{t.made}</p>
        </div>
      </div>
    </footer>
  );
}