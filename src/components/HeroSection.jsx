import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "../config/weddingConfig";

/**
 * Hero Section featuring the Royal Crimson & Warm Ivory floral mihrab arch frame:
 * - Centered crimson Thuluth Bismillah calligraphy inside top cartouche
 * - "Wedding" (script, clear of hanging lanterns)
 * - "AJMAL RASHEED" / "&" / "SAJNA SAJEER"
 * - "17th January 2027"
 * - Subtle crimson rose petals drifting from top to bottom fade
 */
export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { groom, bride, invitation } = weddingConfig;

  const petals = useMemo(
    () => [
      { id: 1, left: "12%", size: 11, sway: 18, rotStart: -15, rotDelta: 140, duration: 9.5, delay: 0.2, tone: "#B82937" },
      { id: 2, left: "24%", size: 13, sway: -22, rotStart: 20, rotDelta: -165, duration: 11.2, delay: 2.1, tone: "#9A1825" },
      { id: 3, left: "36%", size: 10, sway: 15, rotStart: 45, rotDelta: 180, duration: 10.4, delay: 4.3, tone: "#C9404E" },
      { id: 4, left: "48%", size: 12, sway: -16, rotStart: -30, rotDelta: 150, duration: 12.0, delay: 1.0, tone: "#A8202E" },
      { id: 5, left: "61%", size: 11, sway: 20, rotStart: 10, rotDelta: -145, duration: 9.8, delay: 5.6, tone: "#B82937" },
      { id: 6, left: "73%", size: 14, sway: -19, rotStart: -40, rotDelta: 170, duration: 11.6, delay: 3.2, tone: "#8B131F" },
      { id: 7, left: "86%", size: 10, sway: -14, rotStart: 25, rotDelta: -155, duration: 10.1, delay: 0.8, tone: "#C9404E" },
      { id: 8, left: "18%", size: 12, sway: 24, rotStart: 60, rotDelta: -175, duration: 12.6, delay: 6.4, tone: "#A8202E" },
      { id: 9, left: "42%", size: 9, sway: -12, rotStart: -10, rotDelta: 130, duration: 9.2, delay: 7.5, tone: "#D25562" },
      { id: 10, left: "56%", size: 13, sway: 17, rotStart: 35, rotDelta: -160, duration: 10.9, delay: 2.8, tone: "#9A1825" },
      { id: 11, left: "68%", size: 10, sway: -20, rotStart: -25, rotDelta: 145, duration: 11.8, delay: 8.1, tone: "#B82937" },
      { id: 12, left: "81%", size: 12, sway: 15, rotStart: 15, rotDelta: 165, duration: 10.5, delay: 4.9, tone: "#A8202E" },
    ],
    []
  );

  return (
    <section
      id="hero"
      aria-label="Wedding Invitation Hero"
      className="relative w-full overflow-hidden bg-[#F6EFE2] select-none"
    >
      <div className="relative w-full aspect-[9/16]">
        <img
          src="./images/hero-arch-frame.jpg"
          alt="Royal crimson floral Islamic mihrab arch with hanging brass lanterns"
          className="h-full w-full object-cover object-center pointer-events-none"
        />

        {/* Subtle warm ambient glow over the 4 hanging brass lanterns */}
        {!prefersReducedMotion && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {[
              { left: "26.5%", top: "45.5%" },
              { left: "33.5%", top: "41%" },
              { left: "66.5%", top: "41%" },
              { left: "73.5%", top: "45.5%" },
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

        {/* Falling Crimson Rose Petals (fade smoothly at bottom) */}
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
                  opacity: [0, 0.78, 0.74, 0.4, 0],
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
                  className="h-full w-full drop-shadow-[0_1px_2px_rgba(90,9,18,0.18)]"
                >
                  <path
                    d="M10 1 C15 3, 19 8, 18 14 C17 19, 13 23, 9.5 23 C6 23, 2 19, 2 13 C2 7, 6 3, 10 1 Z"
                    fill={petal.tone}
                    fillOpacity="0.88"
                  />
                  <path
                    d="M10 3 C12 7, 13 13, 10 21"
                    stroke="#F6EFE2"
                    strokeOpacity="0.32"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>
            ))}
          </div>
        )}

        {/* Top Cartouche: Centered Thuluth Bismillah Calligraphy in Royal Crimson */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute left-[29%] right-[29%] top-[8.8%] h-[10.4%] z-20 flex items-center justify-center"
        >
          <img
            src="./images/bismillah-calligraphy.png"
            alt="Bismillahir Rahmanir Rahim"
            className="max-h-[82%] max-w-[88%] h-auto w-auto object-contain"
          />
        </motion.div>

        {/* Center Arch Minimal Wording (clear of all 4 lanterns & arch edges) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: "easeOut" }}
          className="absolute inset-x-0 top-[44.5%] bottom-[13.5%] z-20 flex flex-col items-center justify-between text-center px-6"
        >
          {/* Top Label: Wedding in Script (clear of hanging lanterns) */}
          <p className="font-script text-[36px] sm:text-[46px] font-normal tracking-[0.02em] leading-none text-[#7A111B]">
            {invitation.heroLabel || "Wedding"}
          </p>

          {/* Center Couple Names */}
          <div className="flex flex-col items-center w-full max-w-[74%] my-auto">
            <h1 className="font-serif uppercase font-semibold tracking-[0.04em] crimson-foil-text text-[clamp(1.32rem,5.2vw,2.15rem)] leading-tight whitespace-nowrap">
              {groom.heroName || groom.name}
            </h1>

            {/* Ornamental Crimson Flourish + Ampersand */}
            <div
              className="my-2 sm:my-3 flex items-center justify-center gap-3"
              aria-hidden="true"
            >
              <svg width="44" height="14" viewBox="0 0 38 12" fill="none">
                <path
                  d="M36 6 C28 6, 25 2, 18 2 C12 2, 10 8, 4 7 C2 6.5, 1 5, 2 4"
                  stroke="#7A111B"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                />
                <circle cx="19" cy="6" r="1.2" fill="#7A111B" />
              </svg>
              <span className="font-serif text-[26px] sm:text-[34px] font-semibold crimson-foil-text leading-none">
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
                  stroke="#7A111B"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                />
                <circle cx="19" cy="6" r="1.2" fill="#7A111B" />
              </svg>
            </div>

            <h1 className="font-serif uppercase font-semibold tracking-[0.04em] crimson-foil-text text-[clamp(1.32rem,5.2vw,2.15rem)] leading-tight whitespace-nowrap">
              {bride.heroName || bride.name}
            </h1>
          </div>

          {/* Bottom Date at Save-The-Date Position */}
          <div className="flex flex-col items-center w-full max-w-[76%]">
            <div
              className="mb-3.5 flex items-center justify-center gap-3 w-44 sm:w-52"
              aria-hidden="true"
            >
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#7A111B]/65" />
              <svg width="20" height="10" viewBox="0 0 24 12" fill="none">
                <path
                  d="M12 1 L15 6 L12 11 L9 6 Z"
                  fill="#7A111B"
                  fillOpacity="0.88"
                />
              </svg>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#7A111B]/65" />
            </div>

            <p className="font-serif text-[20px] sm:text-[24px] font-semibold tracking-[0.05em] text-[#7A111B]">
              {invitation.heroDateText || "17th January 2027"}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
