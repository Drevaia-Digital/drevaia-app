import { useEffect, useState } from 'react';

import { Helmet } from 'react-helmet-async';
import { Check, Share2 } from 'lucide-react';
import {
  Link,
  useNavigate,
  useParams,
} from 'react-router-dom';

import { supabase } from '@/lib/supabase';
import { SmartImage } from '@/components/ui/SmartImage';

interface Post {
  id: string;
  image_url: string;
  caption: string;
  platform: string;
  status: string;
  created_at: string;
}

export default function GalleryDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);

  async function handleShare() {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Drevaia AI Creation',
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
      setPost(data);

      const { data: related } = await supabase
        .from('drevaia_posts')
        .select('*')
        .neq('id', data.id)
        .limit(3);

      if (related) {
        setRelatedPosts(related);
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
          Opening reflection...
        </p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b0908] text-white">
        <p className="text-white/60">
          Creation not found.
        </p>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>
          {post.caption.slice(0, 60)} | Drevaia AI Gallery
        </title>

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
          content="Drevaia AI Creation"
        />

        <meta
          name="twitter:description"
          content={post.caption.slice(0, 155)}
        />

        <meta
          name="twitter:image"
          content={post.image_url}
        />

        <meta
          name="description"
          content={post.caption}
        />

        <meta
          property="og:image"
          content={post.image_url}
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
            ← Back to Gallery
          </Link>

          {/* Image */}
          <div className="overflow-hidden rounded-[2rem] border border-[#d6a45c]/15 bg-[#14100c]/85 shadow-[0_0_100px_rgba(214,164,92,0.08)]">
            <SmartImage
              src={post.image_url}
              alt={post.caption}
              className="max-h-[82vh] w-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="mt-10 max-w-4xl">
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <span className="rounded-full border border-[#d6a45c]/25 bg-[#d6a45c]/10 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#e2b872]">
                {post.platform}
              </span>

              <span className="text-sm text-white/45">
                {post.status}
              </span>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 rounded-full border border-[#d6a45c]/20 bg-[#14100c]/90 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/80 transition-all duration-300 hover:border-[#d6a45c]/40 hover:text-[#f0cf96]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#e2b872]" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4 text-[#e2b872]" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-lg leading-relaxed text-white/85">
              {post.caption}
            </p>
          </div>
        </div>

        {/* Related */}
        <section className="relative z-10 mx-auto mt-24 max-w-6xl">
          <div className="mb-10">
            <p className="mb-3 text-xs uppercase tracking-[0.28em] text-[#d6a45c]/80">
              Continue Exploring
            </p>

            <h2 className="text-3xl font-semibold text-white/95">
              Related Reflections
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {relatedPosts.map((relatedPost) => (
              <article
                key={relatedPost.id}
                onClick={() => navigate(`/gallery/${relatedPost.id}`)}
                className="group cursor-pointer overflow-hidden rounded-3xl border border-[#d6a45c]/15 bg-[#14100c]/85 transition-all duration-500 hover:-translate-y-1 hover:border-[#d6a45c]/35"
              >
                <div className="overflow-hidden">
                  <img
                    src={relatedPost.image_url}
                    alt={relatedPost.caption}
                    className="h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-5">
                  <p className="line-clamp-3 text-sm leading-relaxed text-white/75">
                    {relatedPost.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
