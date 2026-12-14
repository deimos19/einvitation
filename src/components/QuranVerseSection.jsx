import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MihrabArchFrame, OrnamentalDivider } from "./Ornaments";

/**
 * Section 02 — Quranic Verse (Surah Ar-Rum 30:21)
 * Features an ornamental mihrab arch, Arabic calligraphy, and English translation.
 */
export function QuranVerseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="quran-verse"
      aria-label="Quranic Verse Surah Ar-Rum 30:21"
      className="relative py-14 sm:py-20 px-4 sm:px-6"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto max-w-2xl"
      >
        <MihrabArchFrame
          accentColor="#B08D57"
          className="parchment-bg rounded-t-[170px] rounded-b-sm border border-[#B08D57]/35 px-6 pt-20 pb-12 sm:px-8 sm:pt-24 sm:pb-14 text-center shadow-[0_16px_40px_-16px_rgba(48,35,33,0.14)]"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#B08D57] font-medium mb-6">
            The Sacred Promise
          </p>

          <blockquote lang="ar" dir="rtl" className="arabic-text text-2xl sm:text-3xl md:text-[34px] text-[#302321] leading-[2.2] px-1">
            وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
          </blockquote>

          <OrnamentalDivider variant="burgundy" className="my-7" />

          <p className="mx-auto max-w-lg font-serif text-lg sm:text-xl italic leading-relaxed text-[#56352F]">
            &ldquo;And among His signs is that He created for you spouses from
            among yourselves so that you may find tranquillity in them; and He
            placed between you affection and mercy.&rdquo;
          </p>

          <footer className="mt-5 text-xs uppercase tracking-[0.24em] text-[#7B263A] font-medium">
            Surah Ar-Rum (30:21)
          </footer>
        </MihrabArchFrame>
      </motion.div>
    </section>
  );
}
