import type { Language } from '@/i18n';

export type GalleryPostRecord = Record<string, unknown> & {
  id: string;
  image_url?: string;
  caption?: string;
  title?: string;
  platform?: string;
  status?: string;
  created_at?: string;
};

function pickLocalizedField(
  post: GalleryPostRecord,
  prefixes: string[],
  lang: Language
): string {
  const order: Language[] = [lang, 'es', 'en', 'fr', 'pt'];

  for (const prefix of prefixes) {
    const direct = post[`${prefix}_${lang}`];
    if (typeof direct === 'string' && direct.trim()) {
      return direct.trim();
    }
  }

  for (const prefix of prefixes) {
    const base = post[prefix];
    if (typeof base === 'string' && base.trim()) {
      return base.trim();
    }
  }

  for (const fallbackLang of order) {
    for (const prefix of prefixes) {
      const val = post[`${prefix}_${fallbackLang}`];
      if (typeof val === 'string' && val.trim()) {
        return val.trim();
      }
    }
  }

  return '';
}

export function resolveGalleryPost(post: GalleryPostRecord, lang: Language) {
  const imageUrl = pickLocalizedField(
    post,
    ['image_url', 'cover_url', 'cover', 'image'],
    lang
  );

  const caption = pickLocalizedField(
    post,
    ['caption', 'message', 'description', 'text', 'body'],
    lang
  );

  const title = pickLocalizedField(
    post,
    ['title', 'heading', 'collection_title'],
    lang
  );

  const payhipUrl = pickLocalizedField(
    post,
    ['payhip_url', 'collection_url', 'buy_url', 'url', 'link'],
    lang
  );

  return {
    id: post.id,
    imageUrl,
    caption,
    title,
    payhipUrl,
    platform: typeof post.platform === 'string' ? post.platform : '',
    status: typeof post.status === 'string' ? post.status : '',
  };
}

export const GALLERY_UI_COPY: Record<
  Language,
  {
    eyebrow: string;
    heading: string;
    subtitle: string;
    loadingGallery: string;
    loadingDetail: string;
    notFound: string;
    badge: string;
    defaultCardTitle: string;
    backToGallery: string;
    share: string;
    linkCopied: string;
    exploreCollection: string;
    relatedEyebrow: string;
    relatedHeading: string;
  }
> = {
  es: {
    eyebrow: 'DREVAIA · PAUSA SERENA',
    heading: 'GALERÍA DREVAIA',
    subtitle:
      'Una sala tranquila de luz cálida y piezas visuales para detenerte un momento y quedarte con lo que resuena.',
    loadingGallery: 'Preparando piezas en calma...',
    loadingDetail: 'Abriendo reflexión...',
    notFound: 'No se encontró esta pieza.',
    badge: 'Reflexión',
    defaultCardTitle: 'Reflexión Interior',
    backToGallery: '← Volver a la galería',
    share: 'Compartir',
    linkCopied: 'Enlace copiado',
    exploreCollection: 'Explorar colección en Payhip',
    relatedEyebrow: 'SEGUIR EXPLORANDO',
    relatedHeading: 'Reflexiones relacionadas',
  },
  en: {
    eyebrow: 'DREVAIA · QUIET PAUSE',
    heading: 'DREVAIA GALLERY',
    subtitle:
      'A still room of warm light and reflective frames. Take your time and stay with whatever resonates.',
    loadingGallery: 'Preparing quiet frames...',
    loadingDetail: 'Opening reflection...',
    notFound: 'Creation not found.',
    badge: 'Reflection',
    defaultCardTitle: 'Inner Reflection',
    backToGallery: '← Back to Gallery',
    share: 'Share',
    linkCopied: 'Link Copied',
    exploreCollection: 'Explore collection on Payhip',
    relatedEyebrow: 'CONTINUE EXPLORING',
    relatedHeading: 'Related Reflections',
  },
  fr: {
    eyebrow: 'DREVAIA · PAUSE APAISÉE',
    heading: 'GALERIE DREVAIA',
    subtitle:
      'Un espace calme de lumière chaude et de fragments visuels. Prenez votre temps et restez avec ce qui résonne.',
    loadingGallery: 'Préparation des fragments...',
    loadingDetail: 'Ouverture de la réflexion...',
    notFound: 'Création introuvable.',
    badge: 'Réflexion',
    defaultCardTitle: 'Réflexion Intérieure',
    backToGallery: '← Retour à la galerie',
    share: 'Partager',
    linkCopied: 'Lien copié',
    exploreCollection: 'Explorer la collection sur Payhip',
    relatedEyebrow: 'CONTINUER L’EXPLORATION',
    relatedHeading: 'Réflexions associées',
  },
  pt: {
    eyebrow: 'DREVAIA · PAUSA SERENA',
    heading: 'GALERIA DREVAIA',
    subtitle:
      'Uma sala tranquila de luz quente e quadros reflexivos. Leve o seu tempo e fique com o que ressoar.',
    loadingGallery: 'Preparando quadros serenos...',
    loadingDetail: 'Abrindo reflexão...',
    notFound: 'Criação não encontrada.',
    badge: 'Reflexão',
    defaultCardTitle: 'Reflexão Interior',
    backToGallery: '← Voltar à galeria',
    share: 'Compartilhar',
    linkCopied: 'Link copiado',
    exploreCollection: 'Explorar coleção no Payhip',
    relatedEyebrow: 'CONTINUAR EXPLORANDO',
    relatedHeading: 'Reflexões relacionadas',
  },
};
