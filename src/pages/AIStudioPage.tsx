import {

  useEffect,
  useState,
} from "react";

import {
  useSearchParams,
} from "react-router-dom";

import { useAuth } from "@/hooks/useAuth";
import { trackSilentEvent } from "@/lib/mpfTelemetry";

import { Navigation } from "@/sections/Navigation";
import { Footer } from "@/sections/Footer";
import { SEO } from "@/partials/SEO";

import {
  useLanguage,
} from "@/context/LanguageContext";

import {
  translations,
} from "@/i18n";

import {
  supabase,
} from "@/lib/supabase";

import {
  aiStudioService,
} from "@/application/ai/services/AIStudioService";

import {
  aiProjectsRepository,
} from "@/application/ai/workspace/AIProjectsRepository";

import {
  aiWorkspaceMapper,
} from "@/application/ai/workspace/AIWorkspaceMapper";

import type {
  AIWorkspaceState,
} from "@/application/ai/workspace/AIWorkspace";

import {
  INITIAL_AI_WORKSPACE,
} from "@/application/ai/workspace/AIWorkspace";

import {
  ReflectionEditor,
  EditorialCard,
  WorkspaceGrid,
  WorkspaceSidebar,
  SEOCard,
  QualityCard,
  RuntimeCard,
  KnowledgeCard,
  ActionBar,
} from "@/components/ai-studio";

import {
  AI_TEMPLATES,
} from "@/application/ai/templates/AITemplates";

import {
  exportService,
} from "@/application/export/ExportService";

export default function AIStudioPage() {
  const { language } = useLanguage();

  useEffect(() => {
    trackSilentEvent({ event: "studio_opened", language });
  }, [language]);

  const {
    user,
    isLoading: authLoading,
  } = useAuth();

  const [
    searchParams,
    setSearchParams,
  ] = useSearchParams();

  const t = translations[language];

  const [
    workspace,
    setWorkspace,
  ] = useState<AIWorkspaceState>(
    INITIAL_AI_WORKSPACE,
  );

  const [
    copied,
    setCopied,
  ] = useState(false);

  const [
    projectLoading,
    setProjectLoading,
  ] = useState(false);

  const projectId =
    searchParams.get("project");

const templateId =
  searchParams.get("template");

const selectedTemplate =
  templateId
    ? AI_TEMPLATES.find(
        (template) =>
          template.id === templateId,
      )
    : undefined;

  /*
   * Restaura un proyecto persistido
   * cuando AI Studio recibe:
   *
   * /es/studio?project=PROJECT_ID
   */
  useEffect(() => {
    let mounted = true;

    const loadProject = async () => {
      /*
       * Si no existe proyecto seleccionado,
       * dejamos un Workspace limpio.
       */
      if (!projectId) {
        if (!mounted) {
          return;
        }

        setProjectLoading(false);

        setWorkspace(
          INITIAL_AI_WORKSPACE,
        );

        return;
      }

      /*
       * Esperamos a que la autenticación
       * termine de inicializarse.
       */
      if (authLoading) {
        return;
      }

      /*
       * No intentamos cargar un proyecto
       * sin usuario autenticado.
       */
      if (!user) {
        if (!mounted) {
          return;
        }

        setProjectLoading(false);

        setWorkspace((previous) => ({
          ...previous,
          loading: false,
          error:
            "Necesitas iniciar sesión para abrir este proyecto.",
        }));

        return;
      }

      try {
        setProjectLoading(true);

        setWorkspace((previous) => ({
          ...previous,
          loading: true,
          error: null,
        }));

        const project =
          await aiProjectsRepository.get(
            projectId,
          );

        if (!mounted) {
          return;
        }

                /*
         * Restore the persisted project workspace.
         */
        const restoredWorkspace =
          aiWorkspaceMapper.projectToWorkspace(
            project,
          );

        /*
         * Restore the knowledge associated
         * with the persisted project.
         */
        let restoredKnowledge = null;
        let knowledgeRestoreError = false;

        try {
          restoredKnowledge =
            await aiStudioService.getProjectKnowledge(
              projectId,
            );
        } catch (knowledgeError) {
          knowledgeRestoreError = true;

          console.error(
            "[DREVAIA KNOWLEDGE] Failed to restore project knowledge:",
            knowledgeError,
          );
        }

        if (!mounted) {
          return;
        }

        setWorkspace({
          ...restoredWorkspace,
          knowledge: restoredKnowledge,
          loading: false,
          error: knowledgeRestoreError
            ? "El proyecto se abrió, pero no fue posible recuperar su conocimiento guardado."
            : null,
        });

        console.log(
          "[DREVAIA HISTORY] Project restored:",
          {
            projectId: project.id,
            userId: project.userId,
            title: project.title,
          },
        );
      } catch (error) {
        console.error(
          "[DREVAIA HISTORY] Failed to restore project:",
          error,
        );

        if (!mounted) {
          return;
        }

        setWorkspace((previous) => ({
          ...previous,
          loading: false,
          error:
            error instanceof Error
              ? error.message
              : "No fue posible abrir el proyecto.",
        }));
      } finally {
        if (mounted) {
          setProjectLoading(false);
        }
      }
    };

    void loadProject();

    return () => {
      mounted = false;
    };
  }, [
    projectId,
    user,
    authLoading,
  ]);

  /*
   * Regresa a un Workspace limpio.
   */
  

  const handleCopy = async () => {
    if (!workspace.editorial) {
      return;
    }

    const success =
      await exportService.copy({
        title:
          "DREVAIA Editorial Edition",
        content:
          workspace.editorial,
      });

    if (!success) {
      return;
    }

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleMarkdown = () => {
    if (!workspace.editorial) {
      return;
    }

    exportService.downloadMarkdown({
      title:
        "DREVAIA Editorial Edition",
      content:
        workspace.editorial,
    });
  };

  
const handleGenerate = async () => {
  if (!workspace.reflection.trim()) {
    return;
  }

  if (authLoading) {
    setWorkspace((previous) => ({
      ...previous,
      error: "Verificando la sesión...",
    }));

    return;
  }

  if (projectLoading) {
    return;
  }

  const frontendStart = performance.now();

  trackSilentEvent({
    event: "studio_generated",
    language,
    meta: {
      hasProjectId: Boolean(projectId),
      reflectionLength: workspace.reflection.trim().length,
    },
  });

  console.log(
    "[DREVAIA FRONTEND] Generation started",
    {
      projectId: projectId ?? null,
    },
  );

  try {
    setWorkspace((previous) => ({
      ...previous,
      loading: true,
      error: null,
    }));

    /*
     * Resolve the authenticated user.
     */
    let currentUser = user;

    if (!currentUser) {
      const {
        data: { user: freshUser },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) {
        console.error(
          "[DREVAIA AUTH] Error getting current user:",
          authError,
        );

        throw new Error(
          "No se pudo verificar la sesión de autenticación.",
        );
      }

      if (!freshUser) {
        throw new Error(
          "No hay una sesión autenticada disponible. Inicia sesión para continuar.",
        );
      }

      currentUser = freshUser;
    }

    console.log(
      "[DREVAIA AUTH] Authenticated user:",
      currentUser.id,
    );

    const effectiveReflection = selectedTemplate
      ? `${t.aiStudio.templates[selectedTemplate.id as keyof typeof t.aiStudio.templates].prompt}\n\nReflexión del usuario:\n${workspace.reflection}`
      : workspace.reflection;

    /*
     * Generate using the existing project context.
     */
    const edition =
      await aiStudioService.generateEditorialEdition({
        reflection: effectiveReflection,
        language,
        projectId: projectId ?? undefined,
      });

    const updatedWorkspace: AIWorkspaceState = {
      ...workspace,
      editorial: edition.editorial,
      knowledge: edition.knowledge,
      seo: edition.seo,
      review: edition.review,
      runtime: edition.runtime,
      metrics: edition.metrics,
      execution: edition.execution,
      loading: false,
      error: null,
    };

    /*
     * Update the existing project or create a new one.
     */
    const savedProjectId =
      await aiStudioService.saveWorkspace(
        updatedWorkspace,
        language,
        currentUser.id,
        projectId ?? undefined,
      );

    /*
     * Persist knowledge under the same project ID.
     */
    await aiStudioService.saveKnowledge(
      edition.knowledge,
      savedProjectId,
    );

    /*
     * Update the URL only when a new project
     * has been created or the ID has changed.
     */
    if (savedProjectId !== projectId) {
      const nextSearchParams =
        new URLSearchParams(searchParams);

      nextSearchParams.set(
        "project",
        savedProjectId,
      );

      setSearchParams(
        nextSearchParams,
        {
          replace: true,
        },
      );
    }

    setWorkspace(updatedWorkspace);

    console.log(
      "[DREVAIA FRONTEND] Generation completed",
      {
        durationMs: Math.round(
          performance.now() - frontendStart,
        ),
        userId: currentUser.id,
        projectId: savedProjectId,
      },
    );
  } catch (error) {
    console.error(
      "[DREVAIA FRONTEND] Generation failed",
      error,
    );

    setWorkspace((previous) => ({
      ...previous,
      loading: false,
      error:
        error instanceof Error
          ? error.message
          : (({
              es: "Ha ocurrido un error al generar la Editorial Edition.",
              en: "Something went wrong while generating the Editorial Edition.",
              fr: "Une erreur s’est produite lors de la génération de l’Editorial Edition.",
              pt: "Ocorreu um erro ao gerar a Editorial Edition.",
            } as Record<string, string>)[language] ?? "Ha ocurrido un error al generar la Editorial Edition."),
    }));
  }
};

  return (
    <div className="min-h-screen bg-[#090611] text-white">
      <div aria-hidden="true" className="drevaia-warm-halo pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0b0908]">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[28rem] w-[42rem] rounded-full bg-[#d6a45c]/10 blur-3xl" />
        <div className="absolute top-1/3 right-[-10%] h-[24rem] w-[28rem] rounded-full bg-[#9a6328]/10 blur-3xl" />
      </div>
      <SEO
        title={t.aiStudio.title}
        description={t.aiStudio.subtitle}
        language={language}
        canonicalUrl={`https://drevaia.com/${language}/studio`}
      />

      <Navigation />

      <main className="mx-auto max-w-7xl px-6 py-20">
        <header className="max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
            {t.aiStudio.workspace}
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-6xl">
            {t.aiStudio.title}
          </h1>

          <p className="mt-6 max-w-3xl text-2xl leading-relaxed text-zinc-200">
            {t.aiStudio.reflection.title}
          </p>

          <p className="mt-5 max-w-4xl text-lg leading-8 text-zinc-400">
            {t.aiStudio.subtitle}
          </p>
        </header>

        <div className="mt-14 space-y-8">

          {projectLoading && (
            <div
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-6
                py-4
                text-sm
                text-zinc-400
              "
            >
              Cargando proyecto...
            </div>
          )}

          {selectedTemplate && (
  <div
    className="
      rounded-2xl
      border
      border-violet-500/20
      bg-violet-500/5
      px-5
      py-4
    "
  >
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
      Plantilla seleccionada
    </p>

    <p className="mt-2 text-base font-semibold text-white">
      {t.aiStudio.templates[selectedTemplate.id as keyof typeof t.aiStudio.templates].title}
    </p>

    <p className="mt-1 text-sm leading-6 text-zinc-400">
      {t.aiStudio.templates[selectedTemplate.id as keyof typeof t.aiStudio.templates].description}
    </p>
  </div>
)}

          <ReflectionEditor
            value={
              workspace.reflection
            }
            onChange={(value) =>
              setWorkspace(
                (previous) => ({
                  ...previous,
                  reflection: value,
                  error: null,
                }),
              )
            }
            loading={
              workspace.loading
            }
            disabled={
              workspace.loading ||
              authLoading ||
              projectLoading
            }
            onGenerate={
              handleGenerate
            }
          />

          {workspace.error && (
            <div
              className="
                rounded-2xl
                border
                border-red-400/20
                bg-red-400/5
                px-5
                py-4
                text-sm
                text-red-300
              "
            >
              {workspace.error}
            </div>
          )}

          {workspace.editorial && (
            <div
              className="
                animate-in
                fade-in
                slide-in-from-bottom-4
                duration-500
              "
            >
              <WorkspaceGrid
                sidebar={
                  <WorkspaceSidebar />
                }
                rightPanel={
                  <div className="space-y-8">
                    <SEOCard
                      seo={
                        workspace.seo ??
                        undefined
                      }
                    />

                    <QualityCard
                      review={
                        workspace.review ??
                        undefined
                      }
                    />

                    <RuntimeCard
                      workflow={
                        workspace.workflow
                      }
                      runtime={
                        workspace.runtime ??
                        undefined
                      }
                      metrics={
                        workspace.metrics ??
                        undefined
                      }
                      execution={
                        workspace.execution ??
                        undefined
                      }
                      knowledgeScore={
                        workspace.knowledge
                          ?.score
                      }
                      qualityScore={
                        workspace.review
                          ?.score
                      }
                    />

                    <KnowledgeCard
                      knowledge={
                        workspace.knowledge ??
                        undefined
                      }
                    />
                  </div>
                }
              >
                <div className="space-y-8">
                  <EditorialCard
                    editorial={
                      workspace.editorial
                    }
                  />
                </div>
              </WorkspaceGrid>

              <div className="mt-8">
                <ActionBar
                  canExport
                  copied={copied}
                  onCopy={handleCopy}
                  onMarkdown={
                    handleMarkdown
                  }
                />
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}


