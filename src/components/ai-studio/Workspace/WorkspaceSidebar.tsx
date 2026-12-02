import {
  FileText,
  History,
  Star,
  BookOpen,
  Plus,
} from "lucide-react";

import {
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  useProjects,
} from "@/application/ai/workspace/useProjects";

import {
  aiProjectsRepository,
} from "@/application/ai/workspace/AIProjectsRepository";

import {
  useLanguage,
} from "@/context/LanguageContext";

export function WorkspaceSidebar() {
  const {
    projects,
    loading,
    reload,
  } = useProjects();

  const {
    language,
  } = useLanguage();

  const navigate = useNavigate();

  const [
    favoriteLoadingId,
    setFavoriteLoadingId,
  ] = useState<string | null>(null);

  const sidebarText = {
    description:
      "Tu espacio editorial inteligente.",

    newEditorial:
      "Nueva Editorial",

    history:
      "Historial",

    favorites:
      "Favoritos",

    library:
      "Biblioteca",

    templates:
      "Plantillas",

    recentProjects:
      "Proyectos recientes",

    loadingProjects:
      "Cargando proyectos...",

    noProjects:
      "No hay proyectos todavía.",

    untitledEditorial:
      "Editorial sin título",
  };

  const studioPath =
    `/${language}/studio`;

  const historyPath =
    `/${language}/studio/history`;

  const favoritesPath =
    `/${language}/studio/favorites`;

  const handleNewEditorial = () => {
    navigate(studioPath);
  };

  const handleHistory = () => {
    navigate(historyPath);
  };

  const handleFavorites = () => {
    navigate(favoritesPath);
  };

  const handleProject = (
    id: string,
  ) => {
    navigate(
      `${studioPath}?project=${encodeURIComponent(id)}`,
    );
  };

  const handleToggleFavorite = async (
    id: string,
  ) => {
    if (favoriteLoadingId) {
      return;
    }

    try {
      setFavoriteLoadingId(id);

      await aiProjectsRepository.toggleFavorite(
        id,
      );

      await reload();
    } catch (error) {
      console.error(
        "[DREVAIA FAVORITES] Failed to toggle favorite:",
        error,
      );
    } finally {
      setFavoriteLoadingId(null);
    }
  };

  return (
    <aside
      className="
        sticky
        top-24
        rounded-2xl
        border
        border-white/10
        bg-white/5
        p-6
        backdrop-blur-xl
      "
    >
      <div className="mb-8">
        <h2 className="text-lg font-semibold">
          Workspace
        </h2>

        <p className="mt-2 text-sm text-zinc-400">
          {sidebarText.description}
        </p>
      </div>

      <button
        type="button"
        onClick={
          handleNewEditorial
        }
        className="
          mb-8
          flex
          w-full
          items-center
          justify-center
          gap-2
          rounded-xl
          bg-gradient-to-r
          from-violet-600
          to-indigo-600
          px-4
          py-3
          text-sm
          font-semibold
          transition
          hover:scale-[1.02]
        "
      >
        <Plus size={18} />

        {sidebarText.newEditorial}
      </button>

      <nav className="space-y-2">
        <SidebarItem
          icon={
            <History size={18} />
          }
          label={
            sidebarText.history
          }
          onClick={
            handleHistory
          }
        />

        <SidebarItem
          icon={
            <Star size={18} />
          }
          label={
            sidebarText.favorites
          }
          onClick={
            handleFavorites
          }
        />

        <SidebarItem
  icon={
    <BookOpen size={18} />
  }
  label={
    sidebarText.library
  }
  onClick={() =>
    navigate(`/${language}/library`)
  }
/>

        <SidebarItem
  icon={
    <FileText size={18} />
  }
  label={
    sidebarText.templates
  }
  onClick={() =>
    navigate(
      `/${language}/studio/templates`,
    )
  }
/>
      </nav>

      <div className="mt-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
          {
            sidebarText.recentProjects
          }
        </p>

        {loading ? (
          <p className="text-sm text-zinc-500">
            {
              sidebarText.loadingProjects
            }
          </p>
        ) : projects.length === 0 ? (
          <p className="text-sm text-zinc-500">
            {
              sidebarText.noProjects
            }
          </p>
        ) : (
          <div className="space-y-2">
            {projects
              .slice(0, 5)
              .map((project) => {
                const isLoading =
                  favoriteLoadingId ===
                  project.id;

                return (
                  <div
                    key={project.id}
                    className="
                      flex
                      items-stretch
                      gap-2
                    "
                  >
                    <button
                      type="button"
                      onClick={() =>
                        handleProject(
                          project.id,
                        )
                      }
                      className="
                        min-w-0
                        flex-1
                        rounded-xl
                        border
                        border-white/5
                        bg-white/5
                        px-4
                        py-3
                        text-left
                        transition
                        hover:bg-white/10
                      "
                    >
                      <p className="truncate text-sm font-medium text-white">
                        {
                          project.title ||
                          sidebarText.untitledEditorial
                        }
                      </p>

                      <p className="mt-1 text-xs text-zinc-500">
                        {
                          project.workflow
                        }
                      </p>
                    </button>

                    <button
                      type="button"
                      aria-label={
                        project.isFavorite
                          ? "Quitar de favoritos"
                          : "Añadir a favoritos"
                      }
                      title={
                        project.isFavorite
                          ? "Quitar de favoritos"
                          : "Añadir a favoritos"
                      }
                      disabled={
                        isLoading
                      }
                      onClick={() =>
                        void handleToggleFavorite(
                          project.id,
                        )
                      }
                      className="
                        flex
                        w-11
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        border
                        border-white/5
                        bg-white/5
                        text-zinc-500
                        transition
                        hover:bg-white/10
                        hover:text-white
                        disabled:cursor-wait
                        disabled:opacity-50
                      "
                    >
                      <Star
                        size={17}
                        className={
                          project.isFavorite
                            ? "fill-violet-400 text-violet-400"
                            : ""
                        }
                      />
                    </button>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </aside>
  );
}

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
}

function SidebarItem({
  icon,
  label,
  onClick,
  disabled = false,
}: SidebarItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="
        flex
        w-full
        items-center
        gap-3
        rounded-xl
        px-4
        py-3
        text-left
        text-zinc-300
        transition
        hover:bg-white/5
        hover:text-white
        disabled:cursor-not-allowed
        disabled:opacity-50
        disabled:hover:bg-transparent
        disabled:hover:text-zinc-300
      "
    >
      {icon}

      <span>{label}</span>
    </button>
  );
}