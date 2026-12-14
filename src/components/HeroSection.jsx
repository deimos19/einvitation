import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "../config/weddingConfig";
import { formatWeddingDate } from "../utils/weddingHelpers";

/**
 * Hero Section modeled 1:1 after the reference luxury Islamic stationery layout:
 * - Top gold cartouche with Bismillah calligraphy
 * - Pointed Islamic arch with mashrabiya lattice, 4 glowing lanterns, and rose garlands
 * - Centered typography: Together With Their Families, Groom & Bride, Save The Date,
 *   Formatted Date, Venue, Tagline, and "Scroll to Reveal"
 */
export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { groom, bride, nikah, invitation } = weddingConfig;

  const formattedDate = formatWeddingDate(nikah.date);
  const dateDisplay = formattedDate.fullDate
    ? formattedDate.fullDate.toUpperCase()
    : nikah.date;

  const venueSummary = nikah.city
    ? `${nikah.venue} • ${nikah.city}`
    : nikah.venue;

  const handleScrollDown = () => {
    const nextEl =
      document.getElementById("quran-verse") ||
      document.getElementById("bismillah");
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="hero"
      aria-label="Wedding Invitation Hero"
      className="relative w-full overflow-hidden bg-[#F5EFE2] select-none"
    >
      {/* 9:16 Luxury Stationery Arch Frame */}
      <div className="relative w-full aspect-[9/16]">
        <img
          src="./images/hero-arch-frame.jpg"
          alt="Luxury Islamic floral mihrab arch with hanging brass lanterns"
          className="h-full w-full object-cover object-center pointer-events-none"
        />

        {/* Subtle warm ambient glow over the 4 hanging brass lanterns */}
        {!prefersReducedMotion && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {[
              { left: "28.5%", top: "45%" },
              { left: "35%", top: "41.5%" },
              { left: "64.8%", top: "41.5%" },
              { left: "71.2%", top: "45%" },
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
                className="absolute -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-[radial-gradient(circle,rgba(240,196,110,0.55)_0%,transparent_70%)] blur-[3px]"
              />
            ))}
          </div>
        )}

        {/* Top Cartouche: Arabic Bismillah */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute inset-x-0 top-[10.8%] flex items-center justify-center px-6"
        >
          <p
            lang="ar"
            dir="rtl"
            className="arabic-text text-center text-[clamp(1.05rem,4.4vw,1.42rem)] leading-none font-bold gold-foil-text drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        </motion.div>

        {/* Center Arch Typography Overlay */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: "easeOut" }}
          className="absolute inset-x-0 top-[36.5%] bottom-[6.2%] flex flex-col items-center justify-between text-center px-4"
        >
          {/* Upper Arch Block: Family intro + Couple names */}
          <div className="flex flex-col items-center w-full max-w-[68%]">
            <p className="text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#302321]/85 leading-[1.35]">
              Together
              <br />
              With Their Families
            </p>

            <p className="mt-2 font-serif italic text-[12.5px] sm:text-[14px] text-[#302321] leading-[1.3]">
              We Cordially Invite You to Celebrate
              <br />
              the Nikah &amp; Wedding of
            </p>

            {/* Couple Names */}
            <div className="mt-2.5 sm:mt-3 w-full">
              <h1 className="font-serif uppercase font-semibold tracking-[0.04em] gold-foil-text text-[clamp(1.55rem,6.4vw,2.35rem)] leading-[1.04] drop-shadow-[0_1px_1px_rgba(138,107,59,0.18)]">
                {groom.heroName || groom.name}
              </h1>

              {/* Ornamental Gold Flourish + Ampersand */}
              <div
                className="my-1 sm:my-1.5 flex items-center justify-center gap-2.5"
                aria-hidden="true"
              >
                <svg width="38" height="12" viewBox="0 0 38 12" fill="none">
                  <path
                    d="M36 6 C28 6, 25 2, 18 2 C12 2, 10 8, 4 7 C2 6.5, 1 5, 2 4"
                    stroke="#B08D57"
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                  <circle cx="19" cy="6" r="1.2" fill="#B08D57" />
                </svg>
                <span className="font-serif text-[20px] sm:text-[24px] font-semibold gold-foil-text leading-none">
                  &amp;
                </span>
                <svg
                  width="38"
                  height="12"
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

              <h1 className="font-serif uppercase font-semibold tracking-[0.04em] gold-foil-text text-[clamp(1.55rem,6.4vw,2.35rem)] leading-[1.04] drop-shadow-[0_1px_1px_rgba(138,107,59,0.18)]">
                {bride.heroName || bride.name}
              </h1>
            </div>
          </div>

          {/* Lower Arch Block: Divider, Save The Date, Venue & Scroll Prompt */}
          <div className="flex flex-col items-center w-full max-w-[80%]">
            {/* Horizontal Gold Filigree Divider */}
            <div className="mb-2.5 flex items-center justify-center gap-2 w-40" aria-hidden="true">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B08D57]/75" />
              <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
                <path
                  d="M12 1 L14.5 6 L12 11 L9.5 6 Z"
                  fill="#B08D57"
                  fillOpacity="0.8"
                />
                <circle cx="4" cy="6" r="1.2" fill="#B08D57" fillOpacity="0.65" />
                <circle cx="20" cy="6" r="1.2" fill="#B08D57" fillOpacity="0.65" />
              </svg>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B08D57]/75" />
            </div>

            <p className="text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#302321]">
              Save the Date
            </p>

            <p className="mt-1 font-serif text-[14px] sm:text-[16.5px] font-semibold uppercase tracking-[0.05em] text-[#9A7438] leading-snug">
              {dateDisplay}
            </p>

            <p className="mt-1 text-[9.5px] sm:text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#302321]/90 leading-snug">
              {venueSummary}
            </p>

            <p className="mt-2 font-serif italic text-[12px] sm:text-[13px] text-[#302321]/85">
              {invitation.heroTagline || "An Invitation to Love, Faith & Blessings"}
            </p>

            {/* Scroll to Reveal Prompt */}
            <button
              type="button"
              onClick={handleScrollDown}
              aria-label="Scroll down to view full wedding invitation"
              className="mt-3 sm:mt-4 group flex flex-col items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] rounded-sm px-2 py-0.5 cursor-pointer"
            >
              {/* Graceful gold swirl */}
              <svg
                width="54"
                height="12"
                viewBox="0 0 54 12"
                fill="none"
                aria-hidden="true"
                className="opacity-85 transition-transform group-hover:scale-105"
              >
                <path
                  d="M2 8 C14 11, 22 2, 34 3 C42 3.5, 48 6, 52 3"
                  stroke="#B08D57"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
              </svg>

              <motion.span
                animate={
                  prefersReducedMotion ? undefined : { y: [0, 2.5, 0] }
                }
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.22em] text-[#302321]/90 group-hover:text-[#7B263A] transition-colors"
              >
                Scroll to Reveal
              </motion.span>

              <svg
                width="20"
                height="8"
                viewBox="0 0 20 8"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 2 L10 6.5 L18 2"
                  stroke="#B08D57"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
