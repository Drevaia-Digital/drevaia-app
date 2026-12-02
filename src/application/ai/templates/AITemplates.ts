/**
 * DREVAIA AI Studio Templates
 *
 * Catálogo de plantillas editoriales.
 *
 * Las plantillas funcionan actualmente como
 * contexto inicial para la reflexión del usuario.
 *
 * No modifican todavía el workflow del Runtime.
 */

export interface AITemplate {
  id: string;

  title: string;

  description: string;

  prompt: string;
}

export const AI_TEMPLATES: AITemplate[] = [
  {
    id: "deep-reflection",

    title: "Reflexión profunda",

    description:
      "Explora una experiencia, emoción o aprendizaje desde una mirada más profunda.",

    prompt:
      "Quiero reflexionar profundamente sobre una experiencia, emoción o aprendizaje que ha dejado huella en mí.",
  },

  {
    id: "personal-story",

    title: "Historia personal",

    description:
      "Convierte una experiencia personal en una historia con sentido y perspectiva.",

    prompt:
      "Quiero contar una historia personal que tenga un aprendizaje, una transformación o una emoción importante.",
  },

  {
    id: "educational-article",

    title: "Artículo educativo",

    description:
      "Parte de una idea y desarróllala de forma clara, útil y reflexiva.",

    prompt:
      "Quiero explicar una idea importante de forma clara, profunda y útil para otras personas.",
  },

  {
    id: "newsletter",

    title: "Newsletter",

    description:
      "Prepara una reflexión pensada para conectar con una audiencia de forma cercana.",

    prompt:
      "Quiero escribir una reflexión cercana y valiosa que pueda convertirse en una newsletter para una audiencia.",
  },

  {
    id: "social-content",

    title: "Contenido para redes",

    description:
      "Desarrolla una idea con fuerza emocional y claridad para contenido social.",

    prompt:
      "Quiero transformar una idea o emoción en un contenido breve, potente y conectable para redes sociales.",
  },

  {
    id: "essay",

    title: "Ensayo",

    description:
      "Desarrolla una idea alrededor de una tesis, reflexión o pregunta.",

    prompt:
      "Quiero desarrollar una reflexión argumentada alrededor de una idea, pregunta o tema que considero importante.",
  },
];