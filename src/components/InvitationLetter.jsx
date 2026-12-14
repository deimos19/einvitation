import React from "react";
import { motion } from "framer-motion";
import { weddingConfig } from "../config/weddingConfig";

/**
 * The folded luxury parchment invitation card tucked inside the envelope.
 * Slides out smoothly when the wax seal breaks and the flap opens, then expands.
 */
export function InvitationLetter({ stage, reducedMotion = false }) {
  const isSliding = stage === "sliding";
  const isExpanding = stage === "expanding";
  const isVisible = isSliding || isExpanding;

  const yOffset = isExpanding ? -150 : isSliding ? -115 : 18;
  const scaleValue = isExpanding ? 1.18 : isSliding ? 1.02 : 0.96;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: 18, scale: 0.96, opacity: 0.92 }}
      animate={{
        y: yOffset,
        scale: scaleValue,
        opacity: isVisible ? 1 : 0.95,
      }}
      transition={{
        duration: reducedMotion ? 0.25 : isExpanding ? 0.75 : 0.85,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative mx-auto w-[88%] h-[82%] rounded-sm parchment-bg border border-[#B08D57]/55 shadow-[0_14px_35px_rgba(48,35,33,0.22)] px-5 py-6 sm:px-8 sm:py-8 flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* Inner double gold stationery border */}
      <div className="pointer-events-none absolute inset-2.5 border border-[#B08D57]/40" />
      <div className="pointer-events-none absolute inset-3.5 border border-[#B08D57]/20" />

      {/* Top Bismillah calligraphy preview */}
      <p className="arabic-text text-base sm:text-xl text-[#7B263A] mb-2">
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </p>

      <div className="h-[1px] w-16 bg-[#B08D57]/50 my-2" />

      <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#56352F]/80 mb-2">
        Nikah &amp; Walima Invitation
      </p>

      <h2 className="font-serif text-xl sm:text-3xl font-semibold text-[#302321] leading-tight">
        {weddingConfig.groom.name}
        <span className="block font-serif italic text-base sm:text-xl text-[#B08D57] my-0.5">
          &amp;
        </span>
        {weddingConfig.bride.name}
      </h2>

      <p className="mt-3 text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#7B263A]/85">
        {weddingConfig.nikah.date}
      </p>
    </motion.div>
  );
}
