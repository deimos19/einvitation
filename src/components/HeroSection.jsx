import React, { useMemo } from "react";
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

  const petals = useMemo(
    () => [
      { id: 1, left: "12%", size: 11, sway: 18, rotStart: -15, rotDelta: 140, duration: 9.5, delay: 0.2, tone: "#F5C6CE" },
      { id: 2, left: "24%", size: 13, sway: -22, rotStart: 20, rotDelta: -165, duration: 11.2, delay: 2.1, tone: "#F8D7DD" },
      { id: 3, left: "36%", size: 10, sway: 15, rotStart: 45, rotDelta: 180, duration: 10.4, delay: 4.3, tone: "#EEB7C2" },
      { id: 4, left: "48%", size: 12, sway: -16, rotStart: -30, rotDelta: 150, duration: 12.0, delay: 1.0, tone: "#F6CCD4" },
      { id: 5, left: "61%", size: 11, sway: 20, rotStart: 10, rotDelta: -145, duration: 9.8, delay: 5.6, tone: "#F8D7DD" },
      { id: 6, left: "73%", size: 14, sway: -19, rotStart: -40, rotDelta: 170, duration: 11.6, delay: 3.2, tone: "#F3C0C9" },
      { id: 7, left: "86%", size: 10, sway: -14, rotStart: 25, rotDelta: -155, duration: 10.1, delay: 0.8, tone: "#F7D2D9" },
      { id: 8, left: "18%", size: 12, sway: 24, rotStart: 60, rotDelta: -175, duration: 12.6, delay: 6.4, tone: "#F5C6CE" },
      { id: 9, left: "42%", size: 9, sway: -12, rotStart: -10, rotDelta: 130, duration: 9.2, delay: 7.5, tone: "#F9DFE4" },
      { id: 10, left: "56%", size: 13, sway: 17, rotStart: 35, rotDelta: -160, duration: 10.9, delay: 2.8, tone: "#EEB7C2" },
      { id: 11, left: "68%", size: 10, sway: -20, rotStart: -25, rotDelta: 145, duration: 11.8, delay: 8.1, tone: "#F6CCD4" },
      { id: 12, left: "81%", size: 12, sway: 15, rotStart: 15, rotDelta: 165, duration: 10.5, delay: 4.9, tone: "#F8D7DD" },
    ],
    []
  );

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

        {/* Falling Light-Pink Rose Petals (fade smoothly at bottom) */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden z-10"
          >
            {petals.map((petal) => (
              <motion.div
                key={petal.id}
                style={{ left: petal.left, width: petal.size, height: petal.size * 1.25 }}
                initial={{ top: "-6%", opacity: 0 }}
                animate={{
                  top: ["-6%", "96%"],
                  x: [0, petal.sway, -petal.sway * 0.55, petal.sway * 0.35],
                  rotate: [petal.rotStart, petal.rotStart + petal.rotDelta],
                  opacity: [0, 0.82, 0.78, 0.42, 0],
                }}
                transition={{
                  duration: petal.duration,
                  delay: petal.delay,
                  repeat: Infinity,
                  ease: "linear",
                  times: [0, 0.12, 0.7, 0.88, 1],
                }}
                className="absolute"
              >
                <svg
                  viewBox="0 0 20 24"
                  fill="none"
                  className="h-full w-full drop-shadow-[0_1px_2px_rgba(123,38,58,0.12)]"
                >
                  <path
                    d="M10 1 C15 3, 19 8, 18 14 C17 19, 13 23, 9.5 23 C6 23, 2 19, 2 13 C2 7, 6 3, 10 1 Z"
                    fill={petal.tone}
                    fillOpacity="0.9"
                  />
                  <path
                    d="M10 3 C12 7, 13 13, 10 21"
                    stroke="#FFFFFF"
                    strokeOpacity="0.45"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>
            ))}
          </div>
        )}

        {/* Top Cartouche: Centered Thuluth Bismillah Calligraphy inside measured cartouche bounds */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute left-[29.5%] right-[29.5%] top-[9.8%] h-[9.8%] z-20 flex items-center justify-center"
        >
          <img
            src="./images/bismillah-calligraphy.png"
            alt="Bismillahir Rahmanir Rahim"
            className="max-h-[82%] max-w-[88%] h-auto w-auto object-contain drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]"
          />
        </motion.div>

        {/* Wide Center Arch Minimal Wording */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: "easeOut" }}
          className="absolute inset-x-0 top-[41.5%] bottom-[11.5%] z-20 flex flex-col items-center justify-between text-center px-4"
        >
          {/* Top Label: Wedding in Calligraphic Script */}
          <p className="mt-2 sm:mt-3 font-script text-[36px] sm:text-[48px] font-normal tracking-[0.03em] leading-none text-[#56352F]">
            {invitation.heroLabel || "Wedding"}
          </p>

          {/* Center Couple Names */}
          <div className="flex flex-col items-center w-full max-w-[82%] my-auto">
            <h1 className="font-serif uppercase font-semibold tracking-[0.04em] gold-foil-text text-[clamp(1.5rem,6.3vw,2.6rem)] leading-tight whitespace-nowrap drop-shadow-[0_1px_1px_rgba(138,107,59,0.18)]">
              {groom.heroName || groom.name}
            </h1>

            {/* Ornamental Gold Flourish + Ampersand */}
            <div
              className="my-2.5 sm:my-3.5 flex items-center justify-center gap-3.5"
              aria-hidden="true"
            >
              <svg width="48" height="14" viewBox="0 0 38 12" fill="none">
                <path
                  d="M36 6 C28 6, 25 2, 18 2 C12 2, 10 8, 4 7 C2 6.5, 1 5, 2 4"
                  stroke="#B08D57"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                <circle cx="19" cy="6" r="1.2" fill="#B08D57" />
              </svg>
              <span className="font-serif text-[28px] sm:text-[36px] font-semibold gold-foil-text leading-none">
                &amp;
              </span>
              <svg
                width="48"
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

            <h1 className="font-serif uppercase font-semibold tracking-[0.04em] gold-foil-text text-[clamp(1.5rem,6.3vw,2.6rem)] leading-tight whitespace-nowrap drop-shadow-[0_1px_1px_rgba(138,107,59,0.18)]">
              {bride.heroName || bride.name}
            </h1>
          </div>

          {/* Bottom Date at Save-The-Date Position */}
          <div className="flex flex-col items-center w-full max-w-[82%]">
            <div
              className="mb-4 flex items-center justify-center gap-3 w-48 sm:w-56"
              aria-hidden="true"
            >
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B08D57]/75" />
              <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
                <path
                  d="M12 1 L14.5 6 L12 11 L9.5 6 Z"
                  fill="#B08D57"
                  fillOpacity="0.8"
                />
              </svg>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B08D57]/75" />
            </div>

            <p className="font-serif text-[21px] sm:text-[26px] font-semibold tracking-[0.06em] text-[#9A7438]">
              {invitation.heroDateText || "17th January 2027"}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
