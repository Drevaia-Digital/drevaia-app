import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { GALLERY_UI_COPY } from '@/lib/galleryLocalization';

interface GalleryModalProps {
  open: boolean;
  onClose: () => void;

  image: string;
  caption: string;
  platform: string;
  payhipUrl?: string;
}

export function GalleryModal({
  open,
  onClose,
  image,
  caption,
  platform,
  payhipUrl,
}: GalleryModalProps) {
  const { language } = useLanguage();
  const copy = GALLERY_UI_COPY[language] || GALLERY_UI_COPY.es;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#0b0908]/85 p-4 backdrop-blur-xl"
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
              y: 16,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.97,
              y: 10,
            }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-[#d6a45c]/20 bg-[#120e0a] shadow-[0_0_80px_rgba(214,164,92,0.14)]"
          >
            {/* Image */}
            <div className="relative">
              <img
                src={image}
                alt={caption}
                className="max-h-[78vh] w-full object-cover"
              />

              {/* Warm Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0908]/95 via-[#120e0a]/20 to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 space-y-3 p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex rounded-full border border-[#d6a45c]/25 bg-[#d6a45c]/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-[#e2b872]">
                  {platform || copy.badge}
                </span>

                {payhipUrl && (
                  <a
                    href={payhipUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#d6a45c]/30 bg-[#d6a45c]/15 px-3 py-1 text-xs uppercase tracking-[0.14em] text-[#f3d59b] transition-colors hover:bg-[#d6a45c]/25"
                  >
                    <span>{copy.exploreCollection}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <p className="max-w-3xl text-sm leading-relaxed text-white/90 md:text-base">
                {caption}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
