import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "../config/weddingConfig";
import { OrnamentalDivider } from "./Ornaments";

/**
 * Section 03 — Couple Introduction
 * Displays family lineage, Groom & Bride names in Cormorant Garamond,
 * framed within a mihrab-inspired arch with optional couple photo or crest.
 */
export function CoupleSection() {
  const prefersReducedMotion = useReducedMotion();
  const { groom, bride, couplePhoto, initials } = weddingConfig;

  return (
    <section
      id="couple"
      aria-label="Couple Introduction"
      className="relative py-16 sm:py-24 px-4 sm:px-6"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto max-w-4xl text-center"
      >
        <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.32em] text-[#7B263A]">
          Together With Their Families
        </p>

        {/* Mihrab Arch Portrait / Monogram Crest */}
        <div className="mx-auto mt-8 mb-10 flex justify-center">
          <div className="relative h-56 w-44 sm:h-68 sm:w-52 rounded-t-full border border-[#B08D57]/60 bg-gradient-to-b from-[#FAF6ED] to-[#EAE0CC]/70 p-2.5 shadow-[0_12px_30px_-10px_rgba(48,35,33,0.18)]">
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-t-full border border-[#B08D57]/35 bg-[#F5EFE2]">
              {couplePhoto?.enabled && couplePhoto?.url ? (
                <img
                  src={couplePhoto.url}
                  alt={couplePhoto.alt || `${groom.name} and ${bride.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center px-4 text-center islamic-lattice-bg h-full w-full">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    aria-hidden="true"
                    className="mb-3 text-[#B08D57]"
                  >
                    <path
                      d="M16 2 L19.2 12.8 L30 16 L19.2 19.2 L16 30 L12.8 19.2 L2 16 L12.8 12.8 Z"
                      stroke="currentColor"
                      strokeWidth="1"
                      fill="currentColor"
                      fillOpacity="0.14"
                    />
                  </svg>
                  <span className="font-serif text-3xl sm:text-4xl font-semibold tracking-wider text-[#7B263A]">
                    {initials}
                  </span>
                  <span className="mt-2 text-[10px] uppercase tracking-[0.26em] text-[#56352F]/75">
                    Nikah &amp; Walima
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Groom & Bride Names Composition */}
        <div className="mx-auto grid max-w-md grid-cols-1 items-center gap-5">
          {/* Groom */}
          <div className="space-y-1.5">
            <h2 className="font-serif text-4xl font-semibold tracking-tight text-[#302321]">
              {groom.name}
            </h2>
            <p className="text-xs sm:text-sm tracking-[0.06em] text-[#56352F]">
              {groom.title || "Son of Mr. & Mrs."}{" "}
              <span className="font-medium text-[#302321]">{groom.fatherName}</span>
            </p>
          </div>

          {/* Ornamental Ampersand */}
          <div className="flex items-center justify-center" aria-hidden="true">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B08D57]/45 bg-[#FAF6ED] font-serif text-xl italic text-[#7B263A] shadow-sm">
              &amp;
            </span>
          </div>

          {/* Bride */}
          <div className="space-y-1.5">
            <h2 className="font-serif text-4xl font-semibold tracking-tight text-[#302321]">
              {bride.name}
            </h2>
            <p className="text-xs sm:text-sm tracking-[0.06em] text-[#56352F]">
              {bride.title || "Daughter of Mr. & Mrs."}{" "}
              <span className="font-medium text-[#302321]">{bride.fatherName}</span>
            </p>
          </div>
        </div>

        <OrnamentalDivider className="mt-12" />
      </motion.div>
    </section>
  );
}
