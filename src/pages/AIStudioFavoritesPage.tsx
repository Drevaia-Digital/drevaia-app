import {
  useNavigate,
} from "react-router-dom";

import {
  ArrowLeft,
  Loader2,
  Plus,
  Star,
} from "lucide-react";

import {
  Navigation,
} from "@/sections/Navigation";

import {
  Footer,
} from "@/sections/Footer";

import {
  SEO,
} from "@/partials/SEO";

import {
  useLanguage,
} from "@/context/LanguageContext";

import {
  aiProjectsRepository,
} from "@/application/ai/workspace/AIProjectsRepository";

import {
  useEffect,
  useState,
} from "react";

import type {
  AIProjectSummary,
} from "@/types/ai/AIProject";

export default function AIStudioFavoritesPage() {
  const navigate = useNavigate();

  const {

    language,

    t,

  } = useLanguage();

  const [
    projects,
    setProjects,
  ] = useState<AIProjectSummary[]>([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState<string | null>(null);

  const studioPath =
    `/${language}/studio`;

  const loadFavorites = async () => {
    try {
      setLoading(true);
      setError(null);

      const data =
        await aiProjectsRepository.listFavorites();

      setProjects(data);
    } catch (error) {
      console.error(
        "[DREVAIA FAVORITES] Failed to load favorites:",
        error,
      );

      setError(
        error instanceof Error
          ? error.message
          : t.aiStudio.favoritesPage.loadError,
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadFavorites();
  }, []);

  const handleOpenProject = (
    id: string,
  ) => {
    navigate(
      `${studioPath}?project=${encodeURIComponent(id)}`,
    );
  };

  return (
    <div className="min-h-screen bg-[#090611] text-white">
      <SEO
        title={t.aiStudio.favoritesPage.seoTitle}
        description={t.aiStudio.favoritesPage.seoDescription}
        language={language} noIndex
      />

      <Navigation />

      <main className="mx-auto max-w-6xl px-6 py-20">
        <button
          type="button"
          onClick={() =>
            navigate(studioPath)
          }
          className="
            mb-8
            inline-flex
            items-center
            gap-2
            rounded-xl
            border
            border-white/10
            bg-white/5
            px-4
            py-2
            text-sm
            text-zinc-300
            transition
            hover:bg-white/10
            hover:text-white
          "
        >
          <ArrowLeft size={16} />
          {t.aiStudio.favoritesPage.backToStudio}
        </button>

        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
          {t.aiStudio.favoritesPage.workspace}
        </p>

        <div className="mt-4 flex items-center gap-4">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            {t.aiStudio.favoritesPage.title}
          </h1>

          <Star
            size={28}
            className="fill-violet-400 text-violet-400"
          />
        </div>

        <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-400">
          {t.aiStudio.favoritesPage.description}
        </p>

        <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl md:p-8">
          {loading ? (
            <div className="flex min-h-48 items-center justify-center">
              <div className="flex items-center gap-3 text-zinc-400">
                <Loader2
                  size={20}
                  className="animate-spin"
                />
                <span>
                  {t.aiStudio.favoritesPage.loadingFavorites}
                </span>
              </div>
            </div>
          ) : error ? (
            <div className="py-12 text-center">
              <p className="text-sm text-red-300">
                {error}
              </p>

              <button
                type="button"
                onClick={() =>
                  void loadFavorites()
                }
                className="
                  mt-5
                  rounded-xl
                  border
                  border-white/10
                  bg-white/5
                  px-4
                  py-2
                  text-sm
                  text-white
                  transition
                  hover:bg-white/10
                "
              >
                {t.aiStudio.favoritesPage.retry}
              </button>
            </div>
          ) : projects.length === 0 ? (
            <div className="py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5">
                <Star
                  size={24}
                  className="text-zinc-500"
                />
              </div>

              <h2 className="mt-5 text-xl font-semibold">
                {t.aiStudio.favoritesPage.emptyTitle}
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-zinc-500">
                {t.aiStudio.favoritesPage.emptyDescription}
              </p>

              <button
                type="button"
                onClick={() =>
                  navigate(studioPath)
                }
                className="
                  mx-auto
                  mt-6
                  inline-flex
                  items-center
                  gap-2
                  rounded-xl
                  bg-gradient-to-r
                  from-violet-600
                  to-indigo-600
                  px-5
                  py-3
                  text-sm
                  font-semibold
                  transition
                  hover:scale-[1.02]
                "
              >
                <Plus size={18} />
                {t.aiStudio.favoritesPage.newEditorial}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {projects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() =>
                    handleOpenProject(project.id)
                  }
                  className="
                    group
                    w-full
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    p-5
                    text-left
                    transition
                    hover:border-violet-400/30
                    hover:bg-white/[0.06]
                  "
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h2 className="truncate text-base font-semibold text-white">
                        {project.title ||
                          t.aiStudio.favoritesPage.untitledEditorial}
                      </h2>

                      <p className="mt-2 text-sm text-zinc-500">
                        {project.workflow}
                      </p>
                    </div>

                    <Star
                      size={20}
                      className="
                        shrink-0
                        fill-violet-400
                        text-violet-400
                      "
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-500">
                    <span>
                      {project.language.toUpperCase()}
                    </span>

                    {project.createdAt && (
                      <span>
                        {new Date(
                          project.createdAt,
                        ).toLocaleString(
                          language === "es"
                            ? "es-ES"
                            : language === "fr"
                              ? "fr-FR"
                              : language === "pt"
                                ? "pt-BR"
                                : "en-US",
                          {
                            dateStyle: "medium",
                            timeStyle: "short",
                          },
                        )}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}