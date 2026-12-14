import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { OrnamentalDivider } from "./Ornaments";
import { weddingConfig } from "../config/weddingConfig";

/**
 * Section 10 — Closing Dua
 * Displays the closing blessing with antique gold ornaments and graceful animation.
 */
export function ClosingDua() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="closing-dua"
      aria-label="Closing Dua"
      className="relative py-16 sm:py-24 px-4 sm:px-6 text-center"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="mx-auto max-w-2xl"
      >
        <p className="arabic-text text-xl sm:text-2xl text-[#B08D57] mb-3" lang="ar" dir="rtl">
          بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
        </p>

        <OrnamentalDivider variant="gold" />

        <blockquote className="font-serif text-xl sm:text-2xl md:text-[26px] italic leading-relaxed text-[#302321]">
          &ldquo;May Allah bless this beautiful union with endless love, mercy,
          patience and barakah. May He make their journey together a source of
          happiness in this life and the hereafter.&rdquo;
        </blockquote>

        <p className="mt-6 text-sm sm:text-base font-medium tracking-wide text-[#7B263A]">
          Your presence and duas would mean the world to us.
        </p>

        <div className="mt-10 flex items-center justify-center gap-3">
          <span className="h-[1px] w-10 bg-[#B08D57]/50" />
          <span className="font-serif text-xl font-semibold tracking-widest text-[#B08D57]">
            {weddingConfig.initials}
          </span>
          <span className="h-[1px] w-10 bg-[#B08D57]/50" />
        </div>
      </motion.div>
    </section>
  );
}
