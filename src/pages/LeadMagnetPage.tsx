import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import COMIENZOS from "@/content/comienzos.json";
import { trackSilentEvent } from "@/lib/mpfTelemetry";
import { ORIGEN } from "@/lib/origen";

type Lang = "es" | "en" | "fr" | "pt";

// Reserva por si el archivo no se abre en el navegador interno de una red social.
const PAYHIP_URL = "https://payhip.com/b/Bzn24";
// El libro se entrega aquí mismo, sin pasar por la tienda.
const ARCHIVO: Record<Lang, string> = {
  es: "/libro-gratuito/3-pasos-para-volver-a-ti-Noa-Drevaia",
  en: "/libro-gratuito/3-Steps-to-Return-to-Yourself-Noa-Drevaia",
  pt: "/libro-gratuito/3-passos-para-voltar-a-voce-Noa-Drevaia",
  fr: "/libro-gratuito/3-pas-pour-revenir-a-toi-Noa-Drevaia",
};
// Solo recuerda en este dispositivo que ya hubo alta; nunca guarda el correo.
const SUBSCRIBED_KEY = "drevaia_lead_subscribed";

const texts = {
  es: {
    title1: "No te has perdido.",
    title2: "Solo te has alejado de ti.",
    book: "3 pasos para volver a ti",
    subtitle: "Un libro breve y gratuito de Noa Drevaia, para leer a tu ritmo.",
    label: "¿A qué correo te lo enviamos?",
    placeholder: "tu@correo.com",
    button: "Recibir el libro gratuito",
    loading: "Enviando…",
    promise:
      "Recibirás el libro y unos pocos correos durante dos semanas, cada uno con un ejercicio corto. Después, alguna novedad de Drevaia. Te das de baja cuando quieras.",
    privacy: "Privacidad",
    error: "No pudimos guardar tu correo. Inténtalo de nuevo o abre el libro con el enlace de abajo.",
    direct: "¿Ya te suscribiste o prefieres no dejar tu correo?",
    directLink: "Abre el libro aquí",
    success: "Ya está. Tu libro te espera.",
    successNote: "También te lo enviamos por correo. Si no lo ves en unos minutos, revisa la carpeta de spam.",
    download: "Abrir el libro",
    epub: "Descargar en EPUB, para lector electrónico",
    payhip: "¿No se abre? Está también en Payhip",
    next: "Ver la biblioteca",
    also: "Mientras tanto, lee cómo empieza este otro",
    alsoRead: "Leer el comienzo gratis",
    notice: "Contenido informativo, no sustituye la atención de un profesional.",
    seoTitle: "Libro gratuito para volver a ti | Drevaia",
    seoDesc: "Recibe un libro breve y gratuito de Drevaia para escucharte y volver a ti, a tu ritmo.",
  },
  en: {
    title1: "You are not lost.",
    title2: "You have only drifted from yourself.",
    book: "3 Steps to Return to Yourself",
    subtitle: "A short, free book by Noa Drevaia, to read at your own pace.",
    label: "Where should we send it?",
    placeholder: "you@email.com",
    button: "Send me the free book",
    loading: "Sending…",
    promise:
      "You'll get the book and a few emails over two weeks, each with a short exercise. After that, occasional news from Drevaia. Unsubscribe anytime.",
    privacy: "Privacy",
    error: "We couldn't save your email. Try again, or open the book with the link below.",
    direct: "Already subscribed, or rather not share your email?",
    directLink: "Open the book here",
    success: "All set. Your book is waiting.",
    successNote: "We're emailing it to you too. If it doesn't arrive in a few minutes, check your spam folder.",
    download: "Open the book",
    epub: "Download as EPUB, for e-readers",
    payhip: "Won’t open? It’s on Payhip too",
    next: "See the library",
    also: "In the meantime, read how this one begins",
    alsoRead: "Read the opening for free",
    notice: "Informational content; it does not replace professional care.",
    seoTitle: "A free book to return to yourself | Drevaia",
    seoDesc: "Get a short, free book from Drevaia to listen to yourself again, at your own pace.",
  },
  pt: {
    title1: "Você não se perdeu.",
    title2: "Só se afastou de si.",
    book: "3 passos para voltar a você",
    subtitle: "Um livro breve e gratuito de Noa Drevaia, para ler no seu ritmo.",
    label: "Para qual e-mail enviamos?",
    placeholder: "voce@email.com",
    button: "Receber o livro gratuito",
    loading: "Enviando…",
    promise:
      "Você vai receber o livro e alguns e-mails durante duas semanas, cada um com um exercício curto. Depois, uma ou outra novidade da Drevaia. Cancele quando quiser.",
    privacy: "Privacidade",
    error: "Não conseguimos salvar seu e-mail. Tente de novo ou abra o livro pelo link abaixo.",
    direct: "Já se inscreveu ou prefere não deixar seu e-mail?",
    directLink: "Abra o livro aqui",
    success: "Pronto. Seu livro está esperando você.",
    successNote: "Também enviamos por e-mail. Se não chegar em alguns minutos, confira a pasta de spam.",
    download: "Abrir o livro",
    epub: "Baixar em EPUB, para leitor digital",
    payhip: "Não abre? Também está no Payhip",
    next: "Ver a biblioteca",
    also: "Enquanto isso, leia como este outro começa",
    alsoRead: "Ler o começo grátis",
    notice: "Conteúdo informativo, não substitui o atendimento de um profissional.",
    seoTitle: "Livro gratuito para voltar a você | Drevaia",
    seoDesc: "Receba um livro breve e gratuito da Drevaia para se escutar e voltar a você, no seu ritmo.",
  },
  fr: {
    title1: "Rien n’est perdu.",
    title2: "Tu as juste cessé de t’écouter.",
    book: "3 pas pour revenir à toi",
    subtitle: "Un livre court et gratuit de Noa Drevaia, à lire à ton rythme.",
    label: "À quelle adresse te l’envoyer ?",
    placeholder: "toi@email.com",
    button: "Recevoir le livre gratuit",
    loading: "Envoi…",
    promise:
      "Tu recevras le livre et quelques e-mails pendant deux semaines, chacun avec un exercice court. Ensuite, quelques nouvelles de Drevaia. Désinscription à tout moment.",
    privacy: "Confidentialité",
    error: "Nous n’avons pas pu enregistrer ton e-mail. Réessaie ou ouvre le livre avec le lien ci-dessous.",
    direct: "Déjà inscrit, ou tu préfères ne pas laisser ton e-mail ?",
    directLink: "Ouvre le livre ici",
    success: "C’est fait. Ton livre t’attend.",
    successNote: "Nous te l’envoyons aussi par e-mail. S’il n’arrive pas dans quelques minutes, regarde tes spams.",
    download: "Ouvrir le livre",
    epub: "Télécharger en EPUB, pour liseuse",
    payhip: "Il ne s’ouvre pas ? Il est aussi sur Payhip",
    next: "Voir la bibliothèque",
    also: "En attendant, lis comment commence celui-ci",
    alsoRead: "Lire le début gratuitement",
    notice: "Contenu informatif, ne remplace pas l’accompagnement d’un professionnel.",
    seoTitle: "Un livre gratuit pour te retrouver | Drevaia",
    seoDesc: "Reçois un livre court et gratuit de Drevaia pour t’écouter et te retrouver, à ton rythme.",
  },
} satisfies Record<Lang, Record<string, string>>;

const readSubscribed = () => {
  try {
    return localStorage.getItem(SUBSCRIBED_KEY) === "1";
  } catch {
    return false;
  }
};

export default function LeadMagnetPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(readSubscribed);
  const [justSent, setJustSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const doneRef = useRef<HTMLHeadingElement>(null);

  // Idioma real por URL
  const match = window.location.pathname.toLowerCase().match(/^\/(en|fr|pt)(\/|$)/);
  const language = (match?.[1] ?? "es") as Lang;
  const t = texts[language];
  const canonical = `https://drevaia.com/${language}/empieza`;

  useEffect(() => {
    if (justSent) doneRef.current?.focus();
  }, [justSent]);

  // Los clics hacia Payhip (Bzn24) los registra el listener global; los del archivo propio, abrirLibro.
  const markFreebieClaimed = () => {
    try {
      sessionStorage.setItem("drevaia_freebie_claimed", "1");
    } catch {
      // Ignorar restricciones de almacenamiento
    }
  };

  const abrirLibro = (formato: "pdf" | "epub") => {
    trackSilentEvent({ event: "freebie_clicked", language, meta: { targetUrl: ARCHIVO[language], label: formato } });
    markFreebieClaimed();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setFailed(false);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), lang: language, source: ORIGEN, page: "empieza" }),
      });
      const data = await res.json();
      if (!res.ok || data?.success !== true) throw new Error();

      trackSilentEvent({ event: "lead_magnet_subscribed", language });
      try {
        localStorage.setItem(SUBSCRIBED_KEY, "1");
      } catch {
        // Ignorar restricciones de almacenamiento
      }
      markFreebieClaimed(); // no volver a ofrecerle el libro en la biblioteca
      setEmail("");
      setSent(true);
      setJustSent(true);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  const otro = COMIENZOS[0].ediciones[language];

  const primary =
    "block min-h-[56px] w-full rounded-md bg-[#3c2f2f] px-6 py-4 text-center text-lg font-semibold text-[#fffaf0] transition-colors hover:bg-[#5a4438] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3c2f2f]";
  const inline = "font-semibold underline underline-offset-4 hover:text-[#8a6a31]";

  return (
    <>
      <Helmet>
        <title>{t.seoTitle}</title>
        <meta name="description" content={t.seoDesc} />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <div className="min-h-screen bg-[#f5eddc] px-5 pb-44 pt-3 text-[#3c2f2f] md:flex md:items-center md:justify-center md:py-20">
        <main className="mx-auto w-full max-w-xl">
          <a href={`/${language}`} className="inline-flex min-h-[44px] items-center text-sm font-semibold tracking-[0.3em]">
            DREVAIA
          </a>
          <h1 className="mt-1 text-balance font-serif text-[1.85rem] font-semibold leading-[1.12] md:text-5xl">
            {t.title1} <span className="block">{t.title2}</span>
          </h1>

          <section className="mt-4 rounded-md bg-[#fffaf0] p-5 shadow-[0_18px_40px_-24px_rgba(60,47,47,0.45)] md:mt-10 md:p-9">
            <div className="flex items-center gap-4 md:gap-6">
              <img
                src={`/images/books/3-pasos-para-volver-a-ti-${language}.webp?v=2`}
                alt=""
                width={800}
                height={1200}
                className="w-[76px] shrink-0 shadow-[0_10px_20px_-10px_rgba(60,47,47,0.55)] md:w-[120px]"
              />
              <div>
                <h2 className="text-balance font-serif text-xl font-semibold leading-snug md:text-2xl">{t.book}</h2>
                <p className="mt-1 leading-snug text-[#5f4d42]">{t.subtitle}</p>
              </div>
            </div>

            {!sent ? (
              <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
                <label htmlFor="lead-email" className="font-semibold">
                  {t.label}
                </label>
                <input
                  id="lead-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder={t.placeholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-describedby="lead-promise"
                  className="min-h-[56px] rounded-md border border-[#8f7a63] bg-white px-4 text-lg text-[#3c2f2f] placeholder:text-[#7a6757] focus:outline-none focus:ring-2 focus:ring-[#3c2f2f]"
                />
                <button type="submit" disabled={loading} className={primary}>
                  {loading ? t.loading : t.button}
                </button>
                {failed && (
                  <p role="alert" className="font-semibold text-[#9b2c1f]">
                    {t.error}
                  </p>
                )}
                <p id="lead-promise" className="text-sm leading-relaxed text-[#5f4d42]">
                  {t.promise}{" "}
                  <a href={`/${language}/legal/privacy`} className={inline}>
                    {t.privacy}
                  </a>
                </p>
              </form>
            ) : (
              <div className="mt-6 flex flex-col gap-4">
                <h3 ref={doneRef} tabIndex={-1} className="font-serif text-xl font-semibold focus:outline-none">
                  {t.success}
                </h3>
                {justSent && <p className="leading-relaxed">{t.successNote}</p>}
                <a
                  href={`${ARCHIVO[language]}.pdf`}
                  target="_blank"
                  rel="noopener"
                  onClick={() => abrirLibro("pdf")}
                  className={primary}
                >
                  {t.download}
                </a>
                <div className="flex flex-col text-sm text-[#5f4d42]">
                  <a
                    href={`${ARCHIVO[language]}.epub`}
                    download
                    onClick={() => abrirLibro("epub")}
                    className="inline-flex min-h-[44px] items-center self-start underline underline-offset-4 hover:text-[#8a6a31]"
                  >
                    {t.epub}
                  </a>
                  <a
                    href={PAYHIP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={markFreebieClaimed}
                    className="inline-flex min-h-[44px] items-center self-start underline underline-offset-4 hover:text-[#8a6a31]"
                  >
                    {t.payhip}
                  </a>
                </div>
                <div className="mt-2 border-t border-[#d8cbb4] pt-5">
                  <p className="font-semibold">{t.also}</p>
                  <div className="mt-4 flex items-center gap-4">
                    <img src={otro.portada} alt="" width={400} height={600} className="w-[76px] shrink-0 shadow-md" />
                    <div>
                      <p className="font-serif text-lg font-semibold leading-snug">{otro.titulo}</p>
                      <a href={otro.muestra} target="_blank" rel="noopener" className={`${inline} inline-flex min-h-[44px] items-center`}>
                        {t.alsoRead}
                      </a>
                    </div>
                  </div>
                </div>
                <a href={`/${language}/library`} onClick={markFreebieClaimed} className={inline}>
                  {t.next}
                </a>
              </div>
            )}
          </section>

          {/* Salida sin correo: el libro sigue siendo gratuito, y el correo de bienvenida
              de Brevo enlaza a esta página, así que quien ya se suscribió la necesita. */}
          {!sent && (
            <p className="mt-6 text-sm leading-relaxed text-[#5f4d42]">
              {t.direct}{" "}
              <a
                href={`${ARCHIVO[language]}.pdf`}
                target="_blank"
                rel="noopener"
                onClick={() => abrirLibro("pdf")}
                className={inline}
              >
                {t.directLink}
              </a>
            </p>
          )}

          <p className="mt-6 text-sm leading-relaxed text-[#5f4d42]">{t.notice}</p>
        </main>
      </div>
    </>
  );
}
