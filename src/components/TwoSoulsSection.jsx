import React, { useRef, useMemo } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { weddingConfig } from "../config/weddingConfig";
import { EventCountdown } from "./EventCountdown";

/**
 * Scroll-choreographed "Two Souls / One Destiny" section with:
 * - Scenic ivory scalloped arch & Kerala backwaters houseboat/mosque background
 * - Wind-swaying floral branches (top-left & right-bottom) & swinging brass lanterns
 * - Scroll-linked choreography: Girl glides left-to-right beside taller Groom (z-20 overlap),
 *   "Two Souls" glides left-to-right, "One Destiny" reveals below with zero border clipping
 * - Arch-crested divider + golden dust reveal for "Dear Friends and Family" & countdown
 */
export function TwoSoulsSection() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const { nikah, groom, bride } = weddingConfig;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 95%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  // 1. Girl glides left -> right to stand beside Boy (subtle outer edge touch, bangles clear)
  const girlLeft = useTransform(smoothProgress, [0.08, 0.46], ["4%", "36%"]);

  // 2. "Two Souls" glides horizontally left -> right into its left spot
  const twoSoulsX = useTransform(smoothProgress, [0.08, 0.46], [-48, 0]);
  const titleOpacity = useTransform(smoothProgress, [0.06, 0.24], [0.35, 1]);

  // 3. "One Destiny" reveals lower down beneath "Two Souls"
  const destinyOpacity = useTransform(smoothProgress, [0.40, 0.54], [0, 1]);
  const destinyY = useTransform(smoothProgress, [0.40, 0.54], [14, 0]);
  const destinyBlur = useTransform(
    smoothProgress,
    [0.40, 0.54],
    ["blur(8px)", "blur(0px)"]
  );

  // 4. Mihrab-crested horizontal rule expands
  const hrScale = useTransform(smoothProgress, [0.50, 0.64], [0, 1]);
  const hrOpacity = useTransform(smoothProgress, [0.50, 0.62], [0, 1]);

  // 5. "Dear Friends and Family" & countdown emerge from golden dust
  const dustOpacity = useTransform(smoothProgress, [0.54, 0.72], [0, 1]);
  const dustScale = useTransform(smoothProgress, [0.54, 0.72], [0.94, 1]);
  const dustBlur = useTransform(
    smoothProgress,
    [0.54, 0.72],
    ["blur(12px)", "blur(0px)"]
  );
  const dustLetterSpacing = useTransform(
    smoothProgress,
    [0.54, 0.72],
    ["0.15em", "0.01em"]
  );
  const dustParticlesOpacity = useTransform(
    smoothProgress,
    [0.50, 0.63, 0.78],
    [0, 0.95, 0]
  );
  const dustParticlesScale = useTransform(
    smoothProgress,
    [0.50, 0.78],
    [1.22, 0.58]
  );

  const countdownOpacity = useTransform(smoothProgress, [0.62, 0.82], [0, 1]);
  const countdownBlur = useTransform(
    smoothProgress,
    [0.62, 0.82],
    ["blur(10px)", "blur(0px)"]
  );
  const countdownY = useTransform(smoothProgress, [0.62, 0.82], [14, 0]);

  const dustMotes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${8 + ((i * 19) % 84)}%`,
        top: `${10 + ((i * 29) % 80)}%`,
        size: (i % 3) + 2.5,
      })),
    []
  );

  // Subtle decorative fallen/drifting burgundy rose petals like the reference
  const ambientPetals = useMemo(
    () => [
      { id: 1, left: "5%", top: "33%", rotate: -25, size: 10 },
      { id: 2, left: "92%", top: "28%", rotate: 35, size: 11 },
      { id: 3, left: "89%", top: "48%", rotate: -18, size: 10 },
      { id: 4, left: "54%", top: "53%", rotate: 42, size: 9 },
      { id: 5, left: "66%", top: "55%", rotate: -32, size: 10 },
    ],
    []
  );

  const ScenicBackdropAndWind = () => (
    <>
      {/* Scenic Backwaters + Scalloped Arch Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="./images/two-souls-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-top opacity-95"
        />
        {/* Soft top & bottom ivory blend so transitions stay seamless */}
        <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#F5EFE2] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F5EFE2] via-[#F5EFE2]/80 to-transparent" />
      </div>

      {/* Left Hanging Brass Lantern (gently swinging in breeze) */}
      <motion.div
        aria-hidden="true"
        style={{ transformOrigin: "top center" }}
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: [-2.1, 2.3, -2.1] }
        }
        transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[3%] sm:left-[4%] top-0 z-20 h-[150px] sm:h-[185px] w-auto"
      >
        <div className="relative h-full w-auto">
          <img
            src="./images/brass-lantern.png"
            alt=""
            className="h-full w-auto object-contain drop-shadow-[0_6px_12px_rgba(48,35,33,0.18)]"
          />
          {!prefersReducedMotion && (
            <motion.span
              animate={{ opacity: [0.25, 0.55, 0.25] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 bottom-[18%] -translate-x-1/2 h-12 w-12 rounded-full bg-[radial-gradient(circle,rgba(244,196,95,0.55)_0%,transparent_72%)] blur-[3px]"
            />
          )}
        </div>
      </motion.div>

      {/* Right Hanging Brass Lantern (gently swinging in breeze) */}
      <motion.div
        aria-hidden="true"
        style={{ transformOrigin: "top center" }}
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: [2.0, -2.4, 2.0] }
        }
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[2.5%] sm:right-[3.5%] top-0 z-20 h-[140px] sm:h-[172px] w-auto"
      >
        <div className="relative h-full w-auto">
          <img
            src="./images/brass-lantern.png"
            alt=""
            className="h-full w-auto object-contain drop-shadow-[0_6px_12px_rgba(48,35,33,0.18)]"
          />
          {!prefersReducedMotion && (
            <motion.span
              animate={{ opacity: [0.22, 0.52, 0.22] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 bottom-[18%] -translate-x-1/2 h-11 w-11 rounded-full bg-[radial-gradient(circle,rgba(244,196,95,0.55)_0%,transparent_72%)] blur-[3px]"
            />
          )}
        </div>
      </motion.div>

      {/* Top-Left Jasmine Floral Branch (gentle wind sway) */}
      <motion.img
        src="./images/floral-branch.png"
        alt=""
        aria-hidden="true"
        style={{ transformOrigin: "top left" }}
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: [0, 2.2, -1.1, 1.6, 0], x: [0, 3, -1, 0] }
        }
        transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-5 -top-4 z-20 w-[165px] sm:w-[215px] h-auto object-contain drop-shadow-[0_4px_10px_rgba(48,35,33,0.12)]"
      />

      {/* Right-Bottom Jasmine Floral Branch (gentle wind sway) */}
      <motion.img
        src="./images/floral-branch.png"
        alt=""
        aria-hidden="true"
        style={{ transformOrigin: "bottom right" }}
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: [0, -2.0, 1.1, -1.4, 0], x: [0, -3, 1, 0] }
        }
        transition={{ duration: 7.4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-7 bottom-[18%] z-20 w-[145px] sm:w-[185px] h-auto -scale-x-100 rotate-12 object-contain drop-shadow-[0_4px_10px_rgba(48,35,33,0.12)]"
      />

      {/* Subtle Scattered Rose Petals */}
      {ambientPetals.map((p) => (
        <motion.svg
          key={p.id}
          viewBox="0 0 20 14"
          aria-hidden="true"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size * 0.7 }}
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, 3, 0], rotate: [p.rotate, p.rotate + 8, p.rotate] }
          }
          transition={{
            duration: 5 + p.id,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute z-10 opacity-75"
        >
          <path
            d="M2 8 C5 2, 13 1, 18 6 C15 12, 7 13, 2 8 Z"
            fill="#A63449"
          />
        </motion.svg>
      ))}
    </>
  );

  const ArchCrestDivider = ({ animated = false }) => (
    <motion.div
      style={animated ? { scaleX: hrScale, opacity: hrOpacity } : undefined}
      className="mx-auto mt-1 mb-5 flex w-[82%] max-w-md items-center justify-center gap-2 origin-center"
    >
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B08D57]/80" />
      <svg
        width="34"
        height="16"
        viewBox="0 0 34 16"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M2 14 L8 14 L8 9 C8 5 13 3 17 1 C21 3 26 5 26 9 L26 14 L32 14"
          stroke="#B08D57"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="17" cy="8.5" r="1.5" fill="#B08D57" fillOpacity="0.8" />
      </svg>
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B08D57]/80" />
    </motion.div>
  );

  if (prefersReducedMotion) {
    return (
      <section
        id="two-souls"
        aria-label="Two Souls One Destiny"
        className="relative overflow-hidden py-14 px-5 sm:px-8 text-center"
      >
        <ScenicBackdropAndWind />
        <div className="relative z-30 mx-auto max-w-lg">
          <div className="relative mx-auto w-full aspect-[10/9.0] mb-2">
            <div className="absolute left-[6%] top-[44%] -translate-y-1/2 z-30 text-left sm:text-center">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#7B263A]">
                Two Souls
              </p>
              <h2 className="mt-4 sm:mt-5 font-script text-[42px] sm:text-[54px] leading-tight gold-foil-text whitespace-nowrap">
                One Destiny
              </h2>
            </div>
            <img
              src="./images/bride-character.png"
              alt={`${bride.name} illustration`}
              className="absolute left-[36%] bottom-[8%] z-10 h-[77%] w-auto object-contain drop-shadow-[0_8px_14px_rgba(48,35,33,0.16)]"
            />
            <img
              src="./images/groom-character.png"
              alt={`${groom.name} illustration`}
              className="absolute right-[2%] bottom-[8%] z-20 h-[88%] w-auto object-contain drop-shadow-[0_8px_14px_rgba(48,35,33,0.16)]"
            />
          </div>

          <ArchCrestDivider />

          <div className="space-y-2">
            <p className="font-serif text-2xl sm:text-[32px] font-semibold text-[#302321]">
              Dear Friends and Family
            </p>
            <p className="text-sm sm:text-base text-[#56352F]">
              Join us and celebrate on our big day.
            </p>
          </div>

          <EventCountdown
            date={nikah.date}
            time={nikah.time}
            label="The Celebration Begins In"
          />
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      id="two-souls"
      aria-label="Two Souls One Destiny"
      className="relative h-[185vh]"
    >
      <div className="sticky top-0 flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-4 sm:px-7 py-8 text-center">
        <ScenicBackdropAndWind />

        <div className="relative z-30 w-full">
          {/* Enlarged Choreography Stage (10 : 9.0 ratio) */}
          <div className="relative mx-auto w-full aspect-[10/9.0] overflow-visible">
            {/* Soft floor glow under the overlapping couple */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[5%] right-[1%] h-5 w-[58%] rounded-full bg-[#302321]/14 blur-md"
            />

            {/* Girl (z-10) - glides smoothly left -> right so Groom slightly overlaps her edge */}
            <motion.img
              src="./images/bride-character.png"
              alt={`${bride.name} illustration`}
              style={{ left: girlLeft }}
              className="pointer-events-none absolute bottom-[8%] z-10 h-[77%] w-auto object-contain drop-shadow-[0_10px_18px_rgba(48,35,33,0.18)]"
            />

            {/* Boy (z-20, overlaps bride slightly) - stands on right */}
            <img
              src="./images/groom-character.png"
              alt={`${groom.name} illustration`}
              className="pointer-events-none absolute right-[2%] bottom-[8%] z-20 h-[88%] w-auto object-contain drop-shadow-[0_10px_18px_rgba(48,35,33,0.2)]"
            />

            {/* "Two Souls" + "One Destiny": unclipped (no narrow width cap) so every letter is clearly visible */}
            <div className="pointer-events-none absolute left-[6%] sm:left-[7%] top-[44%] z-30 -translate-y-1/2 text-center">
              <motion.p
                style={{ x: twoSoulsX, opacity: titleOpacity }}
                className="text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#7B263A] whitespace-nowrap drop-shadow-[0_1px_4px_rgba(245,239,226,0.95)]"
              >
                Two Souls
              </motion.p>

              <motion.div
                style={{
                  opacity: destinyOpacity,
                  y: destinyY,
                  filter: destinyBlur,
                }}
                className="mt-4 sm:mt-5 flex flex-col items-center"
              >
                <h2 className="font-script text-[42px] sm:text-[54px] font-normal leading-none gold-foil-text whitespace-nowrap drop-shadow-[0_2px_8px_rgba(245,239,226,0.95)]">
                  One Destiny
                </h2>
                <svg
                  width="120"
                  height="10"
                  viewBox="0 0 120 10"
                  fill="none"
                  aria-hidden="true"
                  className="mt-1 opacity-85"
                >
                  <path
                    d="M4 6 C36 2, 78 2, 116 6"
                    stroke="#B08D57"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>
            </div>
          </div>

          {/* Mihrab-crested Divider */}
          <ArchCrestDivider animated />

          {/* "Dear Friends and Family" & Countdown Dust-Transform Portion */}
          <div className="relative mx-auto max-w-md py-1">
            {/* Swirling Golden Dust Particles */}
            <motion.div
              aria-hidden="true"
              style={{
                opacity: dustParticlesOpacity,
                scale: dustParticlesScale,
              }}
              className="pointer-events-none absolute -inset-x-6 -top-2 -bottom-10"
            >
              {dustMotes.map((mote) => (
                <span
                  key={mote.id}
                  style={{
                    left: mote.left,
                    top: mote.top,
                    width: mote.size,
                    height: mote.size,
                  }}
                  className="absolute rounded-full bg-[#C9A66B] shadow-[0_0_10px_rgba(176,141,87,0.85)]"
                />
              ))}
            </motion.div>

            <motion.div
              style={{
                opacity: dustOpacity,
                scale: dustScale,
                filter: dustBlur,
              }}
              className="space-y-1.5"
            >
              <motion.p
                style={{ letterSpacing: dustLetterSpacing }}
                className="font-serif text-2xl sm:text-[32px] font-semibold text-[#302321]"
              >
                Dear Friends and Family
              </motion.p>
              <p className="text-sm sm:text-base text-[#56352F] leading-relaxed">
                Join us and celebrate on our big day.
              </p>
            </motion.div>
          </div>

          {/* "The Celebration Begins In" Countdown (emerges from dust) */}
          <motion.div
            style={{
              opacity: countdownOpacity,
              y: countdownY,
              filter: countdownBlur,
            }}
          >
            <EventCountdown
              date={nikah.date}
              time={nikah.time}
              label="The Celebration Begins In"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
