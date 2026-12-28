import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { useLanguage } from "@/context/LanguageContext";

const TEXT = {
  es: { title: "No hemos podido iniciar tu sesión", body: "El enlace puede haber caducado. Vuelve a intentarlo.", back: "Volver a iniciar sesión", wait: "Iniciando sesión..." },
  en: { title: "We couldn’t sign you in", body: "The link may have expired. Please try again.", back: "Back to sign in", wait: "Signing you in..." },
  fr: { title: "La connexion n’a pas abouti", body: "Le lien a peut-être expiré. Réessayez.", back: "Retour à la connexion", wait: "Connexion en cours..." },
  pt: { title: "Não foi possível entrar", body: "O link pode ter expirado. Tente novamente.", back: "Voltar para entrar", wait: "Entrando..." },
};

export default function AuthCallbackPage() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const T = TEXT[language];

  const [error, setError] =
    useState(false);

  useEffect(() => {
    let mounted = true;

    const handleCallback = async () => {
      try {
        const code =
          new URLSearchParams(
            window.location.search,
          ).get("code");

        if (code) {
          const { error } =
            await supabase.auth.exchangeCodeForSession(
              code,
            );

          if (error) {
            throw error;
          }
        }

        const {
          data: { session },
          error: sessionError,
        } =
          await supabase.auth.getSession();

        if (sessionError) {
          throw sessionError;
        }

        if (!session) {
          throw new Error(
            "No se pudo establecer la sesión de autenticación.",
          );
        }

        if (mounted) {
          navigate(`/${language}`, {
            replace: true,
          });
        }
      } catch (err) {
        console.error(
          "[DREVAIA AUTH CALLBACK]",
          err,
        );

        if (mounted) {
          setError(true);
        }
      }
    };

    handleCallback();

    return () => {
      mounted = false;
    };
  }, [navigate, language]);

  if (error) {
    return (
      <main className="min-h-screen bg-[#090611] text-white flex items-center justify-center px-6">
        <div className="max-w-lg text-center">
          <h1 className="text-2xl font-bold">
            {T.title}
          </h1>

          <p className="mt-4 text-zinc-400">
            {T.body}
          </p>

          <button
            type="button"
            onClick={() =>
              navigate(`/${language}/auth/login`)
            }
            className="mt-8 rounded-xl px-6 py-3 font-semibold bg-violet-600 hover:bg-violet-500"
          >
            {T.back}
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#090611] text-white flex items-center justify-center">
      <p className="text-zinc-400">
        {T.wait}
      </p>
    </main>
  );
}
