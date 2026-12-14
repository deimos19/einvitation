import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { OrnamentalDivider, CornerArabesque } from "./Ornaments";
import { weddingConfig } from "../config/weddingConfig";

/**
 * Section 01 — Bismillah
 * Displays the sacred opening phrase in Arabic calligraphy, English translation,
 * ornamental divider, and welcoming editorial introduction.
 */
export function BismillahSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="bismillah"
      aria-label="Bismillah Opening"
      className="relative overflow-hidden py-10 sm:py-14 px-4 sm:px-6"
    >
      <div className="relative mx-auto rounded-sm border border-[#B08D57]/35 bg-[#FAF6ED]/80 px-5 py-10 sm:px-8 sm:py-12 text-center shadow-[0_18px_45px_-18px_rgba(48,35,33,0.14)] backdrop-blur-[2px]">
        <CornerArabesque position="top-left" className="absolute top-2.5 left-2.5" />
        <CornerArabesque position="top-right" className="absolute top-2.5 right-2.5" />
        <CornerArabesque position="bottom-left" className="absolute bottom-2.5 left-2.5" />
        <CornerArabesque position="bottom-right" className="absolute bottom-2.5 right-2.5" />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
        >
          {/* Subtle top monogram seal badge */}
          <div className="mx-auto mb-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#B08D57]/50 bg-[#7B263A]/8 font-serif text-xs font-semibold tracking-widest text-[#7B263A]">
            {weddingConfig.initials}
          </div>

          {/* Arabic Bismillah */}
          <h1
            lang="ar"
            dir="rtl"
            className="arabic-text text-3xl sm:text-4xl md:text-5xl font-normal text-[#7B263A] tracking-normal"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </h1>

          <p className="mt-4 font-serif text-base sm:text-lg italic text-[#56352F]">
            &ldquo;In the name of Allah, the Most Gracious, the Most Merciful.&rdquo;
          </p>

          <OrnamentalDivider className="my-7" />

          <p className="mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-[#302321]/85">
            With hearts filled with shukr and gratitude, our families welcome you
            to witness and bless a sacred covenant of love, companionship, and
            faith.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
