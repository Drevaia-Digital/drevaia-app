import { useEffect, useState } from 'react';

import { Helmet } from 'react-helmet-async';
import { Check, ExternalLink, Share2 } from 'lucide-react';
import {
  Link,
  useNavigate,
  useParams,
} from 'react-router-dom';

import { supabase } from '@/lib/supabase';
import { SmartImage } from '@/components/ui/SmartImage';
import { useLanguage } from '@/context/LanguageContext';
import {
  GALLERY_UI_COPY,
  resolveGalleryPost,
  type GalleryPostRecord,
} from '@/lib/galleryLocalization';

export default function GalleryDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const copy = GALLERY_UI_COPY[language] || GALLERY_UI_COPY.es;

  const [rawPost, setRawPost] = useState<GalleryPostRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [relatedPosts, setRelatedPosts] = useState<GalleryPostRecord[]>([]);

  const post = rawPost ? resolveGalleryPost(rawPost, language) : null;

  async function handleShare() {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: post?.title || copy.heading,
          text: post?.caption,
          url,
        });
        return;
      } catch {
        // Fallback silencioso a copiar enlace
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Sin ventana emergente intrusiva
    }
  }

  async function loadPost() {
    const { data, error } = await supabase
      .from('drevaia_posts')
      .select('*')
      .eq('id', id)
      .single();

    if (!error && data) {
      const typedData = data as GalleryPostRecord;
      setRawPost(typedData);

      const { data: related } = await supabase
        .from('drevaia_posts')
        .select('*')
        .neq('id', typedData.id)
        .limit(3);

      if (related) {
        setRelatedPosts(related as GalleryPostRecord[]);
      }
    }

    setLoading(false);
  }

  useEffect(() => {
    setLoading(true);
    loadPost();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b0908] text-white">
        <p className="text-sm tracking-[0.16em] text-[#e2b872]/80">
          {copy.loadingDetail}
        </p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b0908] text-white">
        <p className="text-white/60">
          {copy.notFound}
        </p>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>
          {(post.title || post.caption).slice(0, 60)} | {copy.heading}
        </title>

        <link rel="canonical" href={`https://drevaia.com/gallery/${post.id}`} />

        <meta
          property="og:url"
          content={`https://drevaia.com/gallery/${post.id}`}
        />

        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content={post.title || copy.heading}
        />

        <meta
          name="twitter:description"
          content={post.caption.slice(0, 155)}
        />

        <meta
          name="twitter:image"
          content={post.imageUrl}
        />

        <meta
          name="description"
          content={post.caption}
        />

        <meta
          property="og:image"
          content={post.imageUrl}
        />
      </Helmet>

      <main className="relative min-h-screen overflow-hidden bg-[#0b0908] px-5 pb-24 pt-32 text-white">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-[#d6a45c]/[0.07] blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Back */}
          <Link
            to="/gallery"
            className="mb-10 inline-flex text-xs uppercase tracking-[0.2em] text-[#e2b872]/80 transition-all duration-300 hover:text-[#f0cf96]"
          >
            {copy.backToGallery}
          </Link>

          {/* Image */}
          <div className="overflow-hidden rounded-[2rem] border border-[#d6a45c]/15 bg-[#14100c]/85 shadow-[0_0_100px_rgba(214,164,92,0.08)]">
            <SmartImage
              src={post.imageUrl}
              alt={post.caption || post.title || copy.defaultCardTitle}
              className="max-h-[82vh] w-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="mt-10 max-w-4xl">
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <span className="rounded-full border border-[#d6a45c]/25 bg-[#d6a45c]/10 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#e2b872]">
                {post.platform || copy.badge}
              </span>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 rounded-full border border-[#d6a45c]/20 bg-[#14100c]/90 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/80 transition-all duration-300 hover:border-[#d6a45c]/40 hover:text-[#f0cf96]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#e2b872]" />
                    <span>{copy.linkCopied}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4 text-[#e2b872]" />
                    <span>{copy.share}</span>
                  </>
                )}
              </button>

              {post.payhipUrl && (
                <a
                  href={post.payhipUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#d6a45c]/30 bg-[#d6a45c]/15 px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#f3d59b] transition-all duration-300 hover:border-[#d6a45c]/50 hover:bg-[#d6a45c]/25"
                >
                  <span>{copy.exploreCollection}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {post.title && (
              <h1 className="mb-4 text-2xl font-semibold text-white/95 sm:text-3xl">
                {post.title}
              </h1>
            )}

            <p className="text-lg leading-relaxed text-white/85">
              {post.caption}
            </p>
          </div>
        </div>

        {/* Related */}
        <section className="relative z-10 mx-auto mt-24 max-w-6xl">
          <div className="mb-10">
            <p className="mb-3 text-xs uppercase tracking-[0.28em] text-[#d6a45c]/80">
              {copy.relatedEyebrow}
            </p>

            <h2 className="text-3xl font-semibold text-white/95">
              {copy.relatedHeading}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {relatedPosts.map((rawRelated) => {
              const relatedPost = resolveGalleryPost(rawRelated, language);

              return (
                <article
                  key={relatedPost.id}
                  onClick={() => navigate(`/gallery/${relatedPost.id}`)}
                  className="group cursor-pointer overflow-hidden rounded-3xl border border-[#d6a45c]/15 bg-[#14100c]/85 transition-all duration-500 hover:-translate-y-1 hover:border-[#d6a45c]/35"
                >
                  <div className="overflow-hidden">
                    <img
                      src={relatedPost.imageUrl}
                      alt={relatedPost.caption || relatedPost.title || copy.defaultCardTitle}
                      className="h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-5">
                    <p className="line-clamp-3 text-sm leading-relaxed text-white/75">
                      {relatedPost.caption}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
}
