import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';

import { supabase } from '@/lib/supabase';
import { SmartImage } from '@/components/ui/SmartImage';
import { useLanguage } from '@/context/LanguageContext';
import {
  GALLERY_UI_COPY,
  resolveGalleryPost,
  type GalleryPostRecord,
} from '@/lib/galleryLocalization';

export default function GalleryPage() {
  const { language } = useLanguage();
  const copy = GALLERY_UI_COPY[language] || GALLERY_UI_COPY.es;

  const [posts, setPosts] = useState<GalleryPostRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  async function loadPosts() {
    const { data, error } = await supabase
      .from('drevaia_posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setPosts(data as GalleryPostRecord[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadPosts();

    const channel = supabase
      .channel('gallery-realtime')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'drevaia_posts',
        },
        () => {
          loadPosts();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b0908] text-white">
        <p className="text-sm tracking-[0.16em] text-[#e2b872]/80">
          {copy.loadingGallery}
        </p>
      </div>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b0908] px-5 pb-24 pt-32 text-white">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[46rem] -translate-x-1/2 rounded-full bg-[#d6a45c]/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#b87d3b]/[0.06] blur-3xl" />

      {/* Header */}
      <div className="relative z-10 mx-auto mb-16 max-w-6xl">
        <p className="mb-3 text-xs uppercase tracking-[0.28em] text-[#d6a45c]/80">
          {copy.eyebrow}
        </p>

        <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-white/95 sm:text-5xl md:text-6xl">
          {copy.heading}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
          {copy.subtitle}
        </p>
      </div>

      {/* Masonry Grid */}
      <div className="relative z-10 mx-auto max-w-7xl columns-1 gap-6 sm:columns-2 lg:columns-3">
        {posts.map((rawPost) => {
          const post = resolveGalleryPost(rawPost, language);

          return (
            <article
              key={post.id}
              onClick={() => navigate(`/gallery/${post.id}`)}
              className="group mb-6 break-inside-avoid cursor-pointer overflow-hidden rounded-3xl border border-[#d6a45c]/15 bg-[#14100c]/85 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-[#d6a45c]/35 hover:shadow-[0_0_60px_rgba(214,164,92,0.12)]"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <SmartImage
                  src={post.imageUrl}
                  alt={post.caption || post.title || copy.defaultCardTitle}
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />

                {/* Warm Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0908]/75 via-[#14100c]/15 to-transparent" />
              </div>

              {/* Content */}
              <div className="space-y-3 p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#d6a45c]/25 bg-[#d6a45c]/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-[#e2b872]">
                    {copy.badge}
                  </span>

                  {post.payhipUrl && (
                    <a
                      href={post.payhipUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs tracking-[0.08em] text-[#e2b872]/85 transition-colors hover:text-[#f3d59b]"
                    >
                      <span>Payhip</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <h3 className="text-lg font-medium text-white/95">
                  {post.title || copy.defaultCardTitle}
                </h3>

                <p className="line-clamp-2 text-sm leading-relaxed text-white/75">
                  {post.caption}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
