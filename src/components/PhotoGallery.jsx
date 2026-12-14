import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { weddingConfig } from "../config/weddingConfig";
import { OrnamentalDivider } from "./Ornaments";

const ASPECT_CLASSES = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  tall: "aspect-[4/5]",
};

/**
 * Section 08 — Photo Gallery
 * Editorial Polaroid-inspired photo gallery with varied aspect ratios,
 * lazy loading, hover depth, and accessible full-screen lightbox.
 */
export function PhotoGallery() {
  const prefersReducedMotion = useReducedMotion();
  const { gallery } = weddingConfig;
  const [activeIndex, setActiveIndex] = useState(null);

  const images = gallery?.images || [];
  const isOpen = activeIndex !== null;

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeLightbox, showPrev, showNext]);

  if (!gallery?.enabled || images.length === 0) return null;

  const activeImage = activeIndex !== null ? images[activeIndex] : null;

  return (
    <section
      id="gallery"
      aria-label="Wedding Photo Gallery"
      className="relative py-16 sm:py-24 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#B08D57] font-medium">
            {gallery.subheading || "A visual prelude to our celebration"}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#302321]">
            {gallery.heading || "Moments & Aesthetics"}
          </h2>
          <OrnamentalDivider className="mt-4" />
        </div>

        {/* Polaroid Editorial Grid */}
        <div className="columns-2 gap-4 space-y-4">
          {images.map((item, idx) => {
            const aspectClass = ASPECT_CLASSES[item.aspect] || "aspect-[4/5]";
            return (
              <motion.figure
                key={item.id || idx}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                style={{
                  transform: prefersReducedMotion
                    ? undefined
                    : `rotate(${item.tilt || "0deg"})`,
                }}
                className="break-inside-avoid group relative rounded-[2px] border border-[#D7C4A0]/70 bg-[#FAF6ED] p-2.5 pb-4 polaroid-shadow transition-transform duration-500 hover:rotate-0 hover:-translate-y-1.5"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Open photo: ${item.caption || item.alt}`}
                  className="relative block w-full overflow-hidden bg-[#EAE0CC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7B263A]"
                >
                  <div className={`w-full overflow-hidden ${aspectClass}`}>
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-[#302321]/0 opacity-0 transition-all duration-300 group-hover:bg-[#302321]/25 group-hover:opacity-100"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF6ED]/90 text-[#7B263A] shadow-md">
                      <ZoomIn className="h-5 w-5" />
                    </span>
                  </span>
                </button>
                {item.caption && (
                  <figcaption className="mt-2.5 text-center font-serif text-sm sm:text-base italic text-[#56352F]">
                    {item.caption}
                  </figcaption>
                )}
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox */}
      <AnimatePresence>
        {isOpen && activeImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.caption || "Photo lightbox"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#302321]/92 p-4 sm:p-8 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 sm:right-6 sm:top-6 flex h-11 w-11 items-center justify-center rounded-full border border-[#D7C4A0]/40 bg-[#302321]/80 text-[#F5EFE2] transition hover:bg-[#7B263A]"
            >
              <X className="h-5 w-5" />
            </button>

            {images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 flex h-11 w-11 items-center justify-center rounded-full border border-[#D7C4A0]/40 bg-[#302321]/80 text-[#F5EFE2] transition hover:bg-[#7B263A]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.div
              key={activeImage.id || activeIndex}
              initial={prefersReducedMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] max-w-3xl rounded-sm bg-[#FAF6ED] p-3 sm:p-4 shadow-2xl"
            >
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[70vh] w-auto mx-auto object-contain rounded-[2px]"
              />
              <div className="mt-3 flex items-center justify-between px-1 text-sm">
                <p className="font-serif text-lg italic text-[#302321]">
                  {activeImage.caption}
                </p>
                <span className="text-xs uppercase tracking-[0.2em] text-[#56352F]/75">
                  {activeIndex + 1} / {images.length}
                </span>
              </div>
            </motion.div>

            {images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full border border-[#D7C4A0]/40 bg-[#302321]/80 text-[#F5EFE2] transition hover:bg-[#7B263A]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
