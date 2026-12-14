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
 * Scroll-choreographed "Two Souls / One Destiny" section:
 * 1. Initial state: Girl on left, Boy (taller) on right, "Two Souls" centered below.
 * 2. Scroll progress: Girl glides smoothly to stand beside Boy on the right;
 *    "Two Souls" glides up-left into where the Girl stood; "One Destiny" appears beneath it.
 * 3. Next: <hr /> expands, "Dear Friends and Family / Join us and celebrate on our big day."
 *    materializes from a golden dust transform animation, followed by "The Celebration Begins In" countdown.
 */
export function TwoSoulsSection() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const { nikah, groom, bride } = weddingConfig;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 95%"],
  });

  // Smooth spring physics so scroll scrubbing feels silky even on notched mouse wheels
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  // 1. Girl moves from Left (6%) to beside Boy (41.5%)
  const girlLeft = useTransform(smoothProgress, [0.08, 0.46], ["6%", "41.5%"]);

  // 2. "Two Souls" moves from bottom-center (left: 50%, top: 92%) to left column (left: 20.5%, top: 44%)
  const titleLeft = useTransform(smoothProgress, [0.08, 0.46], ["50%", "20.5%"]);
  const titleTop = useTransform(smoothProgress, [0.08, 0.46], ["92%", "44%"]);

  // 3. "One Destiny" appears immediately as "Two Souls" reaches the left spot
  const destinyOpacity = useTransform(smoothProgress, [0.43, 0.56], [0, 1]);
  const destinyY = useTransform(smoothProgress, [0.43, 0.56], [12, 0]);

  // 4. Horizontal rule expands
  const hrScale = useTransform(smoothProgress, [0.54, 0.68], [0, 1]);
  const hrOpacity = useTransform(smoothProgress, [0.54, 0.65], [0, 1]);

  // 5. "Dear Friends and Family" coalesces from dust
  const dustOpacity = useTransform(smoothProgress, [0.60, 0.78], [0, 1]);
  const dustScale = useTransform(smoothProgress, [0.60, 0.78], [0.92, 1]);
  const dustBlur = useTransform(
    smoothProgress,
    [0.60, 0.78],
    ["blur(12px)", "blur(0px)"]
  );
  const dustLetterSpacing = useTransform(
    smoothProgress,
    [0.60, 0.78],
    ["0.18em", "0.01em"]
  );
  // Dust particles peak mid-materialization then fade cleanly
  const dustParticlesOpacity = useTransform(
    smoothProgress,
    [0.56, 0.67, 0.80],
    [0, 0.95, 0]
  );
  const dustParticlesScale = useTransform(
    smoothProgress,
    [0.56, 0.80],
    [1.25, 0.55]
  );

  // 6. Countdown fades in below
  const countdownOpacity = useTransform(smoothProgress, [0.74, 0.90], [0, 1]);
  const countdownY = useTransform(smoothProgress, [0.74, 0.90], [20, 0]);

  const dustMotes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${10 + ((i * 19) % 80)}%`,
        top: `${12 + ((i * 29) % 76)}%`,
        size: (i % 3) + 2.5,
      })),
    []
  );

  // Accessible reduced-motion fallback renders the settled composition immediately
  if (prefersReducedMotion) {
    return (
      <section
        id="two-souls"
        aria-label="Two Souls One Destiny"
        className="relative py-14 px-5 sm:px-8 text-center"
      >
        <div className="mx-auto max-w-lg">
          <div className="relative mx-auto w-full aspect-[10/8.6] mb-6">
            <div className="absolute left-[20.5%] top-[44%] -translate-x-1/2 -translate-y-1/2 w-[38%] text-center">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#7B263A]">
                Two Souls
              </p>
              <h2 className="mt-1 font-script text-4xl sm:text-5xl leading-tight gold-foil-text">
                One Destiny
              </h2>
            </div>
            <img
              src="./images/bride-character.png"
              alt={`${bride.name} illustration`}
              className="absolute left-[41.5%] bottom-[12%] h-[71%] w-auto object-contain drop-shadow-[0_8px_14px_rgba(48,35,33,0.16)]"
            />
            <img
              src="./images/groom-character.png"
              alt={`${groom.name} illustration`}
              className="absolute right-[2%] bottom-[12%] h-[82%] w-auto object-contain drop-shadow-[0_8px_14px_rgba(48,35,33,0.16)]"
            />
          </div>

          <hr className="mx-auto my-5 h-[1px] w-48 border-0 bg-gradient-to-r from-transparent via-[#B08D57]/80 to-transparent" />

          <div className="space-y-2">
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#302321]">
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
      className="relative h-[185vh] px-4 sm:px-7"
    >
      <div className="sticky top-6 sm:top-10 flex min-h-[84vh] flex-col items-center justify-center py-8 text-center">
        <div className="w-full">
          {/* Proportional Choreography Stage (10 : 8.6 aspect ratio) */}
          <div className="relative mx-auto w-full aspect-[10/8.6] overflow-visible">
            {/* Soft floor glow under the couple */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[9%] right-[1%] h-5 w-[56%] rounded-full bg-[#302321]/14 blur-md"
            />

            {/* Girl (slightly shorter than boy) - starts on left, glides smoothly beside boy */}
            <motion.img
              src="./images/bride-character.png"
              alt={`${bride.name} illustration`}
              style={{ left: girlLeft }}
              className="pointer-events-none absolute bottom-[12%] z-10 h-[71%] w-auto object-contain drop-shadow-[0_10px_18px_rgba(48,35,33,0.18)]"
            />

            {/* Boy (slightly taller than girl) - stands on right */}
            <img
              src="./images/groom-character.png"
              alt={`${groom.name} illustration`}
              className="pointer-events-none absolute right-[2%] bottom-[12%] z-10 h-[82%] w-auto object-contain drop-shadow-[0_10px_18px_rgba(48,35,33,0.18)]"
            />

            {/* "Two Souls" + "One Destiny" moving block */}
            <motion.div
              style={{ left: titleLeft, top: titleTop }}
              className="absolute z-20 w-[38%] -translate-x-1/2 -translate-y-1/2 text-center"
            >
              <p className="text-[11px] sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#7B263A] whitespace-nowrap">
                Two Souls
              </p>

              <motion.h2
                style={{ opacity: destinyOpacity, y: destinyY }}
                className="mt-1 font-script text-[34px] sm:text-[46px] font-normal leading-none gold-foil-text whitespace-nowrap"
              >
                One Destiny
              </motion.h2>
            </motion.div>
          </div>

          {/* Horizontal Rule */}
          <motion.hr
            style={{ scaleX: hrScale, opacity: hrOpacity }}
            className="mx-auto mt-1 mb-5 h-[1px] w-48 sm:w-56 origin-center border-0 bg-gradient-to-r from-transparent via-[#B08D57]/85 to-transparent"
          />

          {/* "Dear Friends and Family" Dust-Transform Portion */}
          <div className="relative mx-auto max-w-md py-1">
            {/* Swirling Golden Dust Particles */}
            <motion.div
              aria-hidden="true"
              style={{
                opacity: dustParticlesOpacity,
                scale: dustParticlesScale,
              }}
              className="pointer-events-none absolute inset-0"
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
                className="font-serif text-2xl sm:text-[30px] font-semibold text-[#302321]"
              >
                Dear Friends and Family
              </motion.p>
              <p className="text-sm sm:text-base text-[#56352F] leading-relaxed">
                Join us and celebrate on our big day.
              </p>
            </motion.div>
          </div>

          {/* "The Celebration Begins In" Countdown */}
          <motion.div style={{ opacity: countdownOpacity, y: countdownY }}>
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
