import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { trackSilentEvent } from "@/lib/mpfTelemetry";

export default function LeadMagnetPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🌍 Idioma REAL por URL
  const path = window.location.pathname.toLowerCase();

  const language =
    path.startsWith("/en")
      ? "en"
      : path.startsWith("/fr")
      ? "fr"
      : path.startsWith("/pt")
      ? "pt"
      : "es";

  const texts = {
    es: {
      title1: "No estás perdido.",
      title2: "Solo estás desconectado de ti.",
      subtitle:
        "Nadie te enseñó a escucharte. Pero puedes empezar ahora.",
      placeholder: "Tu email aquí...",
      button: "Quiero empezar",
      loading: "Enviando...",
      success: "¡Ya estás dentro! ✨",
      error: "No se pudo enviar. Intenta de nuevo.",
      footer:
        "No puedes sanar lo que no escuchas. Tu cuerpo es el diario en el que tu alma escribe.",
      seoTitle: "Empieza contigo | Drevaia",
      seoDesc:
        "No estás perdido. Aprende a escucharte y reconectar contigo desde hoy.",
    },

    en: {
      title1: "You are not lost.",
      title2: "You are just disconnected from yourself.",
      subtitle:
        "No one taught you how to listen to yourself. But you can start now.",
      placeholder: "Your email here...",
      button: "I want to begin",
      loading: "Sending...",
      success: "You are in! ✨",
      error: "Something went wrong. Try again.",
      footer:
        "You cannot heal what you do not listen to. Your body is the diary where your soul writes.",
      seoTitle: "Start with yourself | Drevaia",
      seoDesc:
        "You are not lost. Learn to reconnect with yourself starting today.",
    },

    pt: {
      title1: "Você não está perdido.",
      title2: "Você só está desconectado de si.",
      subtitle:
        "Ninguém te ensinou a se ouvir. Mas você pode começar agora.",
      placeholder: "Seu email aqui...",
      button: "Quero começar",
      loading: "Enviando...",
      success: "Você já está dentro! ✨",
      error: "Algo deu errado.",
      footer:
        "Você não pode curar o que não escuta. Seu corpo é o diário onde sua alma escreve.",
      seoTitle: "Comece com você | Drevaia",
      seoDesc:
        "Você não está perdido. Reconecte-se consigo mesmo.",
    },

    fr: {
      title1: "Tu n'es pas perdu.",
      title2: "Tu es juste déconnecté de toi-même.",
      subtitle:
        "Personne ne t’a appris à t’écouter. Mais tu peux commencer maintenant.",
      placeholder: "Ton email ici...",
      button: "Je commence",
      loading: "Envoi...",
      success: "Vous êtes inscrit(e) ! ✨",
      error: "Une erreur est survenue.",
      footer:
        "Tu ne peux pas guérir ce que tu n’écoutes pas. Ton corps est le journal où ton âme écrit.",
      seoTitle: "Commence avec toi | Drevaia",
      seoDesc:
        "Reconnecte-toi à toi-même dès aujourd’hui.",
    },
  };

  const t = texts[language as keyof typeof texts];


  const downloadLabels = {
    es: {
      download: "Descargar ebook gratis",
      existing: "Ya lo he descargado",
      continue: "Continuar a la descarga",
      success: "¡Ya estás dentro! ✨",
      note: "Elige tu idioma en Payhip y descarga el regalo gratuito.",
    },
    en: {
      download: "Download the free ebook",
      existing: "I've already downloaded it",
      continue: "Continue to download",
      success: "You're in! ✨",
      note: "Choose your language on Payhip and download your free gift.",
    },
    fr: {
      download: "Télécharger l'ebook gratuit",
      existing: "Je l'ai déjà téléchargé",
      continue: "Continuer vers le téléchargement",
      success: "C'est fait ! ✨",
      note: "Choisis ta langue sur Payhip et télécharge ton cadeau gratuit.",
    },
    pt: {
      download: "Baixar ebook grátis",
      existing: "Já fiz o download",
      continue: "Continuar para o download",
      success: "Tudo pronto! ✨",
      note: "Escolha seu idioma no Payhip e baixe seu presente gratuito.",
    },
  }[language as keyof typeof texts];

  const payhipUrl = "https://payhip.com/b/Bzn24";
  // Los clics hacia Payhip (Bzn24) ya los registra el listener global como
  // "freebie_clicked"; aquí solo se registra "ya lo tengo" para no duplicar.
  const markFreebieClaimed = (alreadyHave = false) => {
    try {
      sessionStorage.setItem("drevaia_freebie_claimed", "1");
      if (alreadyHave) {
        trackSilentEvent({ event: "freebie_already_have_clicked", language });
      }
    } catch {
      // Ignorar restricciones de almacenamiento en sesión
    }
  };


  // 🔌 Envío
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) return;

    setLoading(true);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          lang: language,
        }),
      });

      const data = await res.json();
      console.log("Brevo:", data);

      if (!res.ok) throw new Error();
      trackSilentEvent({ event: "lead_magnet_subscribed", language });

      setSent(true);
      setEmail("");
    } catch {
      alert(t.error);
    } finally {
      setLoading(false);
    }
  };

  const canonical =
    language === "en"
      ? "https://drevaia.com/en/empieza"
      : language === "fr"
      ? "https://drevaia.com/fr/empieza"
      : language === "pt"
      ? "https://drevaia.com/pt/empieza"
      : "https://drevaia.com/es/empieza";

  return (
    <>
      {/* SEO PREMIUM */}
      <Helmet>
        <title>{t.seoTitle}</title>
        <meta name="description" content={t.seoDesc} />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black text-white px-6">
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

          <p className="text-gray-400 mb-8 text-base md:text-lg">
            {t.subtitle}
          </p>

          
          <div className="flex flex-col gap-4">
            {!sent ? (
              <>
                <a
                  href={payhipUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                    onClick={() => markFreebieClaimed()}
                  className="block p-4 rounded-2xl bg-white text-black font-semibold hover:bg-gray-200 transition"
                >
                  {downloadLabels.download}
                </a>

                <a href={`/${language}#ebooks`}
                    onClick={() => markFreebieClaimed(true)}
                  className="block p-4 rounded-2xl border border-white/25 bg-white/10 text-white font-medium hover:bg-white/15 transition"
                >
                  {downloadLabels.existing}
                </a>

                <p className="text-gray-400 text-sm">
                  {downloadLabels.note}
                </p>

                <div className="border-t border-white/15 pt-5 mt-2">
  <p className="text-gray-300 text-sm mb-4">
    {language === "es"
      ? "¿Quieres recibir reflexiones de Drevaia por correo?"
      : language === "en"
      ? "Would you like to receive Drevaia reflections by email?"
      : language === "fr"
      ? "Souhaites-tu recevoir les réflexions de Drevaia par e-mail ?"
      : "Quer receber reflexões da Drevaia por e-mail?"}
  </p>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                      type="email"
                      required
                      placeholder={t.placeholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="p-4 rounded-2xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white"
                    />

                    <button
                      type="submit"
                      disabled={loading}
                      className="p-4 rounded-2xl bg-white text-black font-semibold hover:bg-gray-200 transition disabled:opacity-50"
                    >
                      {loading ? t.loading : t.button}
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-4">
                <p className="text-green-400 text-lg">
                  {downloadLabels.success}
                </p>

                <a
                  href={payhipUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                    onClick={() => markFreebieClaimed()}
                  className="block p-4 rounded-2xl bg-white text-black font-semibold hover:bg-gray-200 transition"
                >
                  {downloadLabels.continue}
                </a>
              </div>
            )}
          </div>

          <p className="text-xs text-gray-500 mt-10 leading-relaxed">
            {t.footer}
          </p>

        </div>
      </div>
    </>
  );
}


