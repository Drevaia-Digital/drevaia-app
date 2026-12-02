import {
  ArrowLeft,
  FileText,
  Mail,
  PenLine,
  Sparkles,
  BookOpen,
  Megaphone,
} from "lucide-react";

import {
  useNavigate,
} from "react-router-dom";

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
  AI_TEMPLATES,
} from "@/application/ai/templates/AITemplates";

const TEMPLATE_ICONS = {
  "deep-reflection": Sparkles,
  "personal-story": PenLine,
  "educational-article": FileText,
  newsletter: Mail,
  "social-content": Megaphone,
  essay: BookOpen,
} as const;

export default function AIStudioTemplatesPage() {
  const navigate = useNavigate();

  const {
    language,
    t,
  } = useLanguage();

  const studioPath =
    `/${language}/studio`;

  const handleSelectTemplate = (
    templateId: string,
  ) => {
    navigate(
      `${studioPath}?template=${encodeURIComponent(templateId)}`,
    );
  };

  return (
    <div className="min-h-screen bg-[#090611] text-white">
      <SEO
        title={t.aiStudio.templatesPage.seoTitle}
        description={t.aiStudio.templatesPage.seoDescription}
        language={language}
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
          {t.aiStudio.templatesPage.backToStudio}
        </button>

        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
          {t.aiStudio.templatesPage.workspace}
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
          {t.aiStudio.templatesPage.title}
        </h1>

        <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-400">
          {t.aiStudio.templatesPage.description}
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {AI_TEMPLATES.map((template) => {
            const Icon =
              TEMPLATE_ICONS[
                template.id as keyof typeof TEMPLATE_ICONS
              ];

            const localizedTemplate =
              t.aiStudio.templates[
                template.id as keyof typeof t.aiStudio.templates
              ];

            return (
              <button
                key={template.id}
                type="button"
                onClick={() =>
                  handleSelectTemplate(
                    template.id,
                  )
                }
                className="
                  group
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  p-6
                  text-left
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-violet-400/30
                  hover:bg-white/[0.06]
                "
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-300 transition group-hover:bg-violet-500/15 group-hover:text-violet-200">
                  <Icon size={22} />
                </div>

                <h2 className="mt-6 text-xl font-semibold text-white">
                  {localizedTemplate.title}
                </h2>

                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {localizedTemplate.description}
                </p>

                <div className="mt-6 text-sm font-medium text-violet-300">
                  {t.aiStudio.templatesPage.useTemplate}
                </div>
              </button>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}