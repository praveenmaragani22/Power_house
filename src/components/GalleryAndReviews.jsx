import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, Star, X } from 'lucide-react';
import { GALLERY_ITEMS, GYM_INFO, REVIEWS } from '../constants/gymData';
import { ResilientImage } from './MotionPrimitives';

const GALLERY_FILTERS = ['All', 'Strength', 'Cardio', 'Training', 'Vibes'];

export default function GalleryAndReviews() {
  const [filter, setFilter] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(0);

  const visibleGallery =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter);

  // Lightbox keyboard nav
  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((idx) => (idx + 1) % visibleGallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((idx) => (idx - 1 + visibleGallery.length) % visibleGallery.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, visibleGallery.length]);

  // Auto-sliding reviews
  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setReviewIdx((i) => (i + 1) % REVIEWS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const currentReview = REVIEWS[reviewIdx];

  return (
    <>
      {/* SECTION 11: GALLERY (Masonry + Filter + Swipeable Lightbox) */}
      <section id="gallery" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#08080A]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                Inside Plaza Sapthagiri
              </p>
              <h2 className="font-display text-4xl sm:text-6xl text-white mt-2 tracking-wide">
                THE TRAINING <span className="text-orange-500">FLOOR</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter gallery photos">
              {GALLERY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIdx(null);
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    filter === cat
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950'
                      : 'bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Masonry Column Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {visibleGallery.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                layout
                onClick={() => setLightboxIdx(idx)}
                className="group relative block w-full text-left break-inside-avoid rounded-2xl overflow-hidden border border-white/10 bg-[#121217] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                <div className={`overflow-hidden ${item.tall ? 'h-80 sm:h-96' : 'h-60 sm:h-64'}`}>
                  <ResilientImage
                    src={item.image}
                    alt={`${item.title} — ${item.caption}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/55 border border-white/15 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-orange-400">
                    {item.category}
                  </span>
                  <h3 className="text-base font-bold text-white mt-0.5">{item.title}</h3>
                  <p className="text-xs text-zinc-300 mt-1">{item.caption}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal with Touch Swipe */}
      <AnimatePresence>
        {lightboxIdx !== null && visibleGallery[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (dx > 50) {
                setLightboxIdx((i) => (i - 1 + visibleGallery.length) % visibleGallery.length);
              } else if (dx < -50) {
                setLightboxIdx((i) => (i + 1) % visibleGallery.length);
              }
            }}
            className="fixed inset-0 z-[90] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery photo lightbox"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-orange-500 hover:text-zinc-950 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => (i - 1 + visibleGallery.length) % visibleGallery.length);
              }}
              aria-label="Previous photo"
              className="hidden sm:flex absolute left-5 w-11 h-11 rounded-full bg-white/10 text-white items-center justify-center hover:bg-orange-500 hover:text-zinc-950 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div onClick={(e) => e.stopPropagation()} className="max-w-4xl w-full space-y-4 text-center">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-zinc-950 max-h-[75vh]">
                <ResilientImage
                  src={visibleGallery[lightboxIdx].image}
                  alt={visibleGallery[lightboxIdx].title}
                  className="w-full max-h-[75vh] object-contain mx-auto"
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">
                  {visibleGallery[lightboxIdx].category} · {lightboxIdx + 1} / {visibleGallery.length}
                </p>
                <h3 className="text-xl font-bold text-white mt-1">{visibleGallery[lightboxIdx].title}</h3>
                <p className="text-sm text-zinc-400">{visibleGallery[lightboxIdx].caption}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => (i + 1) % visibleGallery.length);
              }}
              aria-label="Next photo"
              className="hidden sm:flex absolute right-5 w-11 h-11 rounded-full bg-white/10 text-white items-center justify-center hover:bg-orange-500 hover:text-zinc-950 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 12: REVIEWS (Auto-sliding Google Cards + Marquee) */}
      <section id="reviews" className="py-20 sm:py-24 bg-[#0C0C10] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                Verified KPHB Community
              </p>
              <h2 className="font-display text-4xl sm:text-6xl text-white mt-2 tracking-wide">
                GOOGLE <span className="text-orange-500">REVIEWS</span>
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <div className="flex items-center text-amber-400" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-white tabular-nums">{GYM_INFO.rating}</span>
                <span className="text-zinc-400">· {GYM_INFO.reviewCount} Google Reviews</span>
              </div>
            </div>
          </div>

          {/* Featured Auto-Sliding Google Review Card */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="rounded-3xl border border-white/10 bg-[#121217] p-6 sm:p-10 mb-10"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
                    {[...Array(currentReview.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-orange-400">{currentReview.theme}</span>
                </div>

                <blockquote className="text-lg sm:text-2xl text-zinc-100 leading-relaxed font-medium max-w-4xl">
                  “{currentReview.quote}”
                </blockquote>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                  <div>
                    <p className="font-semibold text-white">{currentReview.reviewer}</p>
                    <p className="text-xs text-zinc-400">{currentReview.meta}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setReviewIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)}
                      aria-label="Previous review"
                      className="w-10 h-10 rounded-xl border border-white/15 bg-white/5 text-white flex items-center justify-center hover:border-orange-500"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setReviewIdx((i) => (i + 1) % REVIEWS.length)}
                      aria-label="Next review"
                      className="w-10 h-10 rounded-xl border border-white/15 bg-white/5 text-white flex items-center justify-center hover:border-orange-500"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Looping Testimonial Marquee */}
        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee-reverse gap-5 px-4">
            {[...REVIEWS, ...REVIEWS].map((rev, idx) => (
              <div
                key={`${rev.id}-${idx}`}
                className="w-[320px] sm:w-[370px] shrink-0 rounded-2xl border border-white/10 bg-white/[0.025] p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-amber-400 font-bold">★★★★★</span>
                    <span className="text-orange-400 font-medium truncate max-w-[200px]">{rev.theme}</span>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed line-clamp-3">“{rev.quote}”</p>
                </div>
                <div className="text-xs text-zinc-400 pt-2 border-t border-white/5">
                  <span className="text-zinc-200 font-semibold">{rev.reviewer}</span> · {rev.meta}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
