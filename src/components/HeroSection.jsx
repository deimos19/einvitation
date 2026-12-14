import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "../config/weddingConfig";

/**
 * Hero Section featuring the wide Islamic floral mihrab arch frame
 * with corner-only gold borders and scaled-up minimal wording:
 * - "Wedding" (script)
 * - "Ajmal Rasheed"
 * - "&"
 * - "Sajna Sajeer"
 * - "17th January 2027"
 */
export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { groom, bride, invitation } = weddingConfig;

  return (
    <section
      id="hero"
      aria-label="Wedding Invitation Hero"
      className="relative w-full overflow-hidden bg-[#F5EFE2] select-none"
    >
      <div className="relative w-full aspect-[9/16]">
        <img
          src="./images/hero-arch-frame.jpg"
          alt="Wide Islamic floral mihrab arch with corner gold borders and hanging brass lanterns"
          className="h-full w-full object-cover object-center pointer-events-none"
        />

        {/* Subtle warm ambient glow over the 4 hanging brass lanterns */}
        {!prefersReducedMotion && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {[
              { left: "26%", top: "46%" },
              { left: "32.5%", top: "42.5%" },
              { left: "67.5%", top: "42.5%" },
              { left: "74%", top: "46%" },
            ].map((pos, idx) => (
              <motion.span
                key={idx}
                style={{ left: pos.left, top: pos.top }}
                animate={{ opacity: [0.22, 0.55, 0.22], scale: [0.9, 1.15, 0.9] }}
                transition={{
                  duration: 3.2 + idx * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 h-14 w-14 rounded-full bg-[radial-gradient(circle,rgba(240,196,110,0.55)_0%,transparent_70%)] blur-[3px]"
              />
            ))}
          </div>
        )}

        {/* Top Cartouche: Arabic Bismillah */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute inset-x-0 top-[11.2%] flex items-center justify-center px-6"
        >
          <p
            lang="ar"
            dir="rtl"
            className="arabic-text text-center text-[clamp(1.1rem,4.7vw,1.52rem)] leading-none font-bold gold-foil-text drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        </motion.div>

        {/* Wide Center Arch Minimal Wording */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: "easeOut" }}
          className="absolute inset-x-0 top-[41.5%] bottom-[11.5%] flex flex-col items-center justify-between text-center px-4"
        >
          {/* Top Label: Wedding in Calligraphic Script */}
          <p className="mt-2 sm:mt-3 font-script text-[34px] sm:text-[42px] font-normal tracking-[0.03em] leading-none text-[#56352F]">
            {invitation.heroLabel || "Wedding"}
          </p>

          {/* Center Couple Names */}
          <div className="flex flex-col items-center w-full max-w-[80%] my-auto">
            <h1 className="font-serif uppercase font-semibold tracking-[0.04em] gold-foil-text text-[clamp(1.45rem,6.3vw,2.22rem)] leading-tight whitespace-nowrap drop-shadow-[0_1px_1px_rgba(138,107,59,0.18)]">
              {groom.heroName || groom.name}
            </h1>

            {/* Ornamental Gold Flourish + Ampersand */}
            <div
              className="my-2.5 sm:my-3 flex items-center justify-center gap-3"
              aria-hidden="true"
            >
              <svg width="44" height="14" viewBox="0 0 38 12" fill="none">
                <path
                  d="M36 6 C28 6, 25 2, 18 2 C12 2, 10 8, 4 7 C2 6.5, 1 5, 2 4"
                  stroke="#B08D57"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                <circle cx="19" cy="6" r="1.2" fill="#B08D57" />
              </svg>
              <span className="font-serif text-[26px] sm:text-[32px] font-semibold gold-foil-text leading-none">
                &amp;
              </span>
              <svg
                width="44"
                height="14"
                viewBox="0 0 38 12"
                fill="none"
                className="scale-x-[-1]"
              >
                <path
                  d="M36 6 C28 6, 25 2, 18 2 C12 2, 10 8, 4 7 C2 6.5, 1 5, 2 4"
                  stroke="#B08D57"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                <circle cx="19" cy="6" r="1.2" fill="#B08D57" />
              </svg>
            </div>

            <h1 className="font-serif uppercase font-semibold tracking-[0.04em] gold-foil-text text-[clamp(1.45rem,6.3vw,2.22rem)] leading-tight whitespace-nowrap drop-shadow-[0_1px_1px_rgba(138,107,59,0.18)]">
              {bride.heroName || bride.name}
            </h1>
          </div>

          {/* Bottom Date at Save-The-Date Position */}
          <div className="flex flex-col items-center w-full max-w-[82%]">
            <div
              className="mb-3.5 flex items-center justify-center gap-2.5 w-44"
              aria-hidden="true"
            >
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B08D57]/75" />
              <svg width="22" height="11" viewBox="0 0 24 12" fill="none">
                <path
                  d="M12 1 L14.5 6 L12 11 L9.5 6 Z"
                  fill="#B08D57"
                  fillOpacity="0.8"
                />
              </svg>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B08D57]/75" />
            </div>

            <p className="font-serif text-[19px] sm:text-[23px] font-semibold tracking-[0.06em] text-[#9A7438]">
              {invitation.heroDateText || "17th January 2027"}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
