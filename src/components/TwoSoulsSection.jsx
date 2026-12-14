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
 * 1. Initial state: Girl (left) & Boy (right, taller). "Two Souls" starts at left.
 * 2. On scroll: Girl glides left-to-right beside Boy so Groom slightly overlaps Bride (z-20 > z-10).
 *    "Two Souls" also glides horizontally left-to-right into the left column;
 *    "One Destiny" appears lower down beneath it.
 * 3. As "One Destiny" arrives, <hr />, "Dear Friends and Family / Join us and celebrate on our big day.",
 *    and "The Celebration Begins In" countdown materialize via a golden dust animation.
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

  // 1. Girl glides left -> right to stand beside Boy (Groom slightly overlaps Girl's right edge)
  const girlLeft = useTransform(smoothProgress, [0.08, 0.46], ["4%", "39.5%"]);

  // 2. "Two Souls" glides left -> right into the settled left column
  const twoSoulsX = useTransform(smoothProgress, [0.08, 0.46], [-56, 0]);
  const titleOpacity = useTransform(smoothProgress, [0.06, 0.24], [0.3, 1]);

  // 3. "One Destiny" reveals lower down beneath "Two Souls"
  const destinyOpacity = useTransform(smoothProgress, [0.42, 0.56], [0, 1]);
  const destinyY = useTransform(smoothProgress, [0.42, 0.56], [14, 0]);
  const destinyBlur = useTransform(
    smoothProgress,
    [0.42, 0.56],
    ["blur(8px)", "blur(0px)"]
  );

  // 4. Horizontal rule expands
  const hrScale = useTransform(smoothProgress, [0.52, 0.66], [0, 1]);
  const hrOpacity = useTransform(smoothProgress, [0.52, 0.64], [0, 1]);

  // 5. "Dear Friends and Family" & countdown materialize from golden dust
  const dustOpacity = useTransform(smoothProgress, [0.56, 0.74], [0, 1]);
  const dustScale = useTransform(smoothProgress, [0.56, 0.74], [0.93, 1]);
  const dustBlur = useTransform(
    smoothProgress,
    [0.56, 0.74],
    ["blur(12px)", "blur(0px)"]
  );
  const dustLetterSpacing = useTransform(
    smoothProgress,
    [0.56, 0.74],
    ["0.16em", "0.01em"]
  );
  const dustParticlesOpacity = useTransform(
    smoothProgress,
    [0.52, 0.65, 0.80],
    [0, 0.95, 0]
  );
  const dustParticlesScale = useTransform(
    smoothProgress,
    [0.52, 0.80],
    [1.25, 0.55]
  );

  // 6. Countdown also fades/unblurs out of dust right below
  const countdownOpacity = useTransform(smoothProgress, [0.64, 0.84], [0, 1]);
  const countdownBlur = useTransform(
    smoothProgress,
    [0.64, 0.84],
    ["blur(10px)", "blur(0px)"]
  );
  const countdownY = useTransform(smoothProgress, [0.64, 0.84], [14, 0]);

  const dustMotes = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: `${8 + ((i * 19) % 84)}%`,
        top: `${10 + ((i * 29) % 80)}%`,
        size: (i % 3) + 2.5,
      })),
    []
  );

  if (prefersReducedMotion) {
    return (
      <section
        id="two-souls"
        aria-label="Two Souls One Destiny"
        className="relative py-14 px-5 sm:px-8 text-center"
      >
        <div className="mx-auto max-w-lg">
          <div className="relative mx-auto w-full aspect-[10/9.0] mb-4">
            <div className="absolute left-[19.5%] top-[44%] -translate-x-1/2 -translate-y-1/2 w-[36%] text-center z-30">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#7B263A]">
                Two Souls
              </p>
              <h2 className="mt-4 sm:mt-6 font-script text-4xl sm:text-5xl leading-tight gold-foil-text">
                One Destiny
              </h2>
            </div>
            <img
              src="./images/bride-character.png"
              alt={`${bride.name} illustration`}
              className="absolute left-[39.5%] bottom-[8%] z-10 h-[77%] w-auto object-contain drop-shadow-[0_8px_14px_rgba(48,35,33,0.16)]"
            />
            <img
              src="./images/groom-character.png"
              alt={`${groom.name} illustration`}
              className="absolute right-[2%] bottom-[8%] z-20 h-[88%] w-auto object-contain drop-shadow-[0_8px_14px_rgba(48,35,33,0.16)]"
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
      <div className="sticky top-6 sm:top-10 flex min-h-[86vh] flex-col items-center justify-center py-6 text-center">
        <div className="w-full">
          {/* Enlarged Proportional Choreography Stage (10 : 9.0 aspect ratio) */}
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

            {/* "Two Souls" glides horizontally left -> right; "One Destiny" sits lower down */}
            <div className="absolute left-[2%] top-[46%] z-30 w-[37%] -translate-y-1/2 text-center">
              <motion.p
                style={{ x: twoSoulsX, opacity: titleOpacity }}
                className="text-[11px] sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#7B263A] whitespace-nowrap"
              >
                Two Souls
              </motion.p>

              <motion.h2
                style={{
                  opacity: destinyOpacity,
                  y: destinyY,
                  filter: destinyBlur,
                }}
                className="mt-5 sm:mt-7 font-script text-[36px] sm:text-[48px] font-normal leading-none gold-foil-text whitespace-nowrap"
              >
                One Destiny
              </motion.h2>
            </div>
          </div>

          {/* Horizontal Rule */}
          <motion.hr
            style={{ scaleX: hrScale, opacity: hrOpacity }}
            className="mx-auto mt-1 mb-5 h-[1px] w-48 sm:w-56 origin-center border-0 bg-gradient-to-r from-transparent via-[#B08D57]/85 to-transparent"
          />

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
