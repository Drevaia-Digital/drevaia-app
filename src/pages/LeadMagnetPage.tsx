import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { trackSilentEvent } from "@/lib/mpfTelemetry";

type Lang = "es" | "en" | "fr" | "pt";

const PAYHIP_URL = "https://payhip.com/b/Bzn24";
// Solo recuerda en este dispositivo que ya hubo alta; nunca guarda el correo.
const SUBSCRIBED_KEY = "drevaia_lead_subscribed";

const texts = {
  es: {
    title1: "No estás perdido.",
    title2: "Solo estás desconectado de ti.",
    subtitle: "Empieza con un libro breve y gratuito, para leer a tu ritmo.",
    label: "¿A qué correo te lo enviamos?",
    placeholder: "tu@correo.com",
    button: "Recibir el libro gratuito",
    loading: "Enviando…",
    promise:
      "Recibirás el libro y unos pocos correos durante dos semanas, cada uno con un ejercicio corto. Después, alguna novedad de Drevaia. Te das de baja cuando quieras.",
    privacy: "Privacidad",
    error: "No pudimos guardar tu correo. Inténtalo de nuevo o descarga el libro con el enlace de abajo.",
    direct: "¿Ya te suscribiste o prefieres no dejar tu correo?",
    directLink: "Descarga el libro aquí",
    success: "Ya está. Tu libro te espera.",
    successNote: "También te lo enviamos por correo. Si no lo ves en unos minutos, revisa la carpeta de spam.",
    download: "Descargar el libro",
    payhip: "En Payhip puedes elegir tu idioma.",
    next: "Ver la biblioteca",
    notice: "Contenido informativo, no sustituye la atención de un profesional.",
    seoTitle: "Libro gratuito para volver a ti | Drevaia",
    seoDesc: "Recibe un libro breve y gratuito de Drevaia para escucharte y volver a ti, a tu ritmo.",
  },
  en: {
    title1: "You are not lost.",
    title2: "You are just disconnected from yourself.",
    subtitle: "Start with a short, free book you can read at your own pace.",
    label: "Where should we send it?",
    placeholder: "you@email.com",
    button: "Send me the free book",
    loading: "Sending…",
    promise:
      "You'll get the book and a few emails over two weeks, each with a short exercise. After that, occasional news from Drevaia. Unsubscribe anytime.",
    privacy: "Privacy",
    error: "We couldn't save your email. Try again, or download the book with the link below.",
    direct: "Already subscribed, or rather not share your email?",
    directLink: "Download the book here",
    success: "All set. Your book is waiting.",
    successNote: "We're emailing it to you too. If it doesn't arrive in a few minutes, check your spam folder.",
    download: "Download the book",
    payhip: "You can choose your language on Payhip.",
    next: "See the library",
    notice: "Informational content; it does not replace professional care.",
    seoTitle: "A free book to return to yourself | Drevaia",
    seoDesc: "Get a short, free book from Drevaia to listen to yourself again, at your own pace.",
  },
  pt: {
    title1: "Você não está perdido.",
    title2: "Você só está desconectado de si.",
    subtitle: "Comece com um livro breve e gratuito, para ler no seu ritmo.",
    label: "Para qual e-mail enviamos?",
    placeholder: "voce@email.com",
    button: "Receber o livro gratuito",
    loading: "Enviando…",
    promise:
      "Você vai receber o livro e alguns e-mails durante duas semanas, cada um com um exercício curto. Depois, uma ou outra novidade da Drevaia. Cancele quando quiser.",
    privacy: "Privacidade",
    error: "Não conseguimos salvar seu e-mail. Tente de novo ou baixe o livro pelo link abaixo.",
    direct: "Já se inscreveu ou prefere não deixar seu e-mail?",
    directLink: "Baixe o livro aqui",
    success: "Pronto. Seu livro está esperando você.",
    successNote: "Também enviamos por e-mail. Se não chegar em alguns minutos, confira a pasta de spam.",
    download: "Baixar o livro",
    payhip: "No Payhip você pode escolher seu idioma.",
    next: "Ver a biblioteca",
    notice: "Conteúdo informativo, não substitui o atendimento de um profissional.",
    seoTitle: "Livro gratuito para voltar a você | Drevaia",
    seoDesc: "Receba um livro breve e gratuito da Drevaia para se escutar e voltar a você, no seu ritmo.",
  },
  fr: {
    title1: "Tu n'es pas perdu.",
    title2: "Tu es juste déconnecté de toi-même.",
    subtitle: "Commence par un livre court et gratuit, à lire à ton rythme.",
    label: "À quelle adresse te l’envoyer ?",
    placeholder: "toi@email.com",
    button: "Recevoir le livre gratuit",
    loading: "Envoi…",
    promise:
      "Tu recevras le livre et quelques e-mails pendant deux semaines, chacun avec un exercice court. Ensuite, quelques nouvelles de Drevaia. Désinscription à tout moment.",
    privacy: "Confidentialité",
    error: "Nous n’avons pas pu enregistrer ton e-mail. Réessaie ou télécharge le livre avec le lien ci-dessous.",
    direct: "Déjà inscrit, ou tu préfères ne pas laisser ton e-mail ?",
    directLink: "Télécharge le livre ici",
    success: "C’est fait. Ton livre t’attend.",
    successNote: "Nous te l’envoyons aussi par e-mail. S’il n’arrive pas dans quelques minutes, regarde tes spams.",
    download: "Télécharger le livre",
    payhip: "Sur Payhip, tu peux choisir ta langue.",
    next: "Voir la bibliothèque",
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

  // Los clics hacia Payhip (Bzn24) ya los registra el listener global como "freebie_clicked".
  const markFreebieClaimed = () => {
    try {
      sessionStorage.setItem("drevaia_freebie_claimed", "1");
    } catch {
      // Ignorar restricciones de almacenamiento
    }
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
        body: JSON.stringify({ email: email.trim(), lang: language }),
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

  const primary =
    "block w-full p-4 rounded-2xl bg-[#d6a45c] text-black font-semibold hover:bg-[#e3b878] transition disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
  const inline = "underline underline-offset-4 text-gray-200 hover:text-white";

  return (
    <>
      <Helmet>
        <title>{t.seoTitle}</title>
        <meta name="description" content={t.seoDesc} />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black text-white px-6 py-16">
        <div aria-hidden="true" className="drevaia-warm-halo pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0b0908]">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[28rem] w-[42rem] rounded-full bg-[#d6a45c]/10 blur-3xl" />
          <div className="absolute top-1/3 right-[-10%] h-[24rem] w-[28rem] rounded-full bg-[#9a6328]/10 blur-3xl" />
        </div>

        <div className="max-w-xl w-full text-center">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
            {t.title1}
            <br />
            <span className="text-gray-300">{t.title2}</span>
          </h1>

          {!sent ? (
            <>
              <p className="text-gray-300 mb-8 text-lg">{t.subtitle}</p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
                <label htmlFor="lead-email" className="text-gray-200">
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
                  className="p-4 rounded-2xl bg-white/10 border border-white/40 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button type="submit" disabled={loading} className={primary}>
                  {loading ? t.loading : t.button}
                </button>
                {failed && (
                  <p role="alert" className="text-red-300">
                    {t.error}
                  </p>
                )}
                <p id="lead-promise" className="text-gray-400 text-sm leading-relaxed">
                  {t.promise}{" "}
                  <a href={`/${language}/legal/privacy`} className={inline}>
                    {t.privacy}
                  </a>
                </p>
              </form>

              {/* Salida sin correo: el libro sigue siendo gratuito, y el correo de bienvenida
                  de Brevo enlaza a esta página, así que quien ya se suscribió la necesita. */}
              <p className="text-gray-400 text-sm mt-8 border-t border-white/15 pt-6">
                {t.direct}{" "}
                <a
                  href={PAYHIP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={markFreebieClaimed}
                  className={inline}
                >
                  {t.directLink}
                </a>
              </p>
            </>
          ) : (
            <div className="flex flex-col gap-4">
              <h2 ref={doneRef} tabIndex={-1} className="text-xl text-[#e3b878] focus:outline-none">
                {t.success}
              </h2>
              {justSent && <p className="text-gray-300">{t.successNote}</p>}
              <a
                href={PAYHIP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={markFreebieClaimed}
                className={primary}
              >
                {t.download}
              </a>
              <p className="text-gray-400 text-sm">{t.payhip}</p>
              <a href={`/${language}/library`} onClick={markFreebieClaimed} className={inline}>
                {t.next}
              </a>
            </div>
          )}

          <p className="text-xs text-gray-400 mt-10 leading-relaxed">{t.notice}</p>
        </div>
      </div>
    </>
  );
}
