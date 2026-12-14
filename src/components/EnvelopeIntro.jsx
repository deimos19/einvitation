import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sparkles, ChevronRight } from "lucide-react";
import { weddingConfig } from "../config/weddingConfig";
import { WaxSeal } from "./WaxSeal";
import { InvitationLetter } from "./InvitationLetter";

/**
 * Full-screen interactive sealed envelope opening sequence.
 * Stages: "sealed" -> "cracking" -> "opening" -> "sliding" -> "expanding" -> calls onOpenComplete()
 */
export function EnvelopeIntro({ onOpenComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState("sealed");

  // Deterministic floating gold dust particles (avoiding layout shift)
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 17 + 7) % 94 + 3}%`,
        top: `${(i * 23 + 11) % 88 + 6}%`,
        size: (i % 3) + 2,
        duration: 5 + (i % 4) * 1.4,
        delay: (i % 5) * 0.6,
      })),
    []
  );

  useEffect(() => {
    if (stage === "cracking") {
      const t1 = setTimeout(() => setStage("opening"), prefersReducedMotion ? 120 : 520);
      return () => clearTimeout(t1);
    }
    if (stage === "opening") {
      const t2 = setTimeout(() => setStage("sliding"), prefersReducedMotion ? 120 : 720);
      return () => clearTimeout(t2);
    }
    if (stage === "sliding") {
      const t3 = setTimeout(() => setStage("expanding"), prefersReducedMotion ? 120 : 880);
      return () => clearTimeout(t3);
    }
    if (stage === "expanding") {
      const t4 = setTimeout(() => {
        onOpenComplete();
      }, prefersReducedMotion ? 180 : 760);
      return () => clearTimeout(t4);
    }
  }, [stage, onOpenComplete, prefersReducedMotion]);

  const handleOpenEnvelope = () => {
    if (stage !== "sealed") return;
    if (prefersReducedMotion) {
      setStage("expanding");
    } else {
      setStage("cracking");
    }
  };

  const handleSkip = () => {
    onOpenComplete();
  };

  const flapOpen = stage === "opening" || stage === "sliding" || stage === "expanding";
  const letterInFront = stage === "sliding" || stage === "expanding";

  return (
    <motion.section
      aria-label="Interactive Wedding Invitation Envelope"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: "easeInOut" } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden parchment-bg px-4 py-6 sm:py-8"
    >
      {/* Subtle Islamic geometric background pattern */}
      <div className="pointer-events-none absolute inset-0 islamic-lattice-bg opacity-70" />

      {/* Soft ambient radial candlelight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(255,250,240,0.92)_0%,rgba(245,239,226,0.5)_48%,rgba(215,196,160,0.45)_100%)]"
      />

      {/* Gentle floating gold particles */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {particles.map((p) => (
            <motion.span
              key={p.id}
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -24, 0],
                opacity: [0.18, 0.65, 0.18],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute rounded-full bg-[#B08D57] shadow-[0_0_8px_rgba(176,141,87,0.65)]"
            />
          ))}
        </div>
      )}

      {/* Top bar: subtle Bismillah & Skip Intro */}
      <div className="relative z-20 flex w-full max-w-5xl items-center justify-between">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#56352F]/70 hidden sm:inline-block">
          Royal Ivory Edition
        </span>
        <span className="arabic-text text-sm sm:text-base text-[#B08D57] mx-auto sm:mx-0">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </span>
        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex items-center gap-1 rounded-full border border-[#B08D57]/40 bg-[#FAF6ED]/80 px-3.5 py-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#56352F] backdrop-blur-sm transition-all hover:border-[#7B263A]/60 hover:text-[#7B263A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
        >
          Skip Intro
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Center Stage: Realistic Layered 3D Envelope */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center w-full max-w-2xl my-auto">
        <motion.div
          animate={
            stage === "sealed" && !prefersReducedMotion
              ? { y: [0, -7, 0] }
              : stage === "expanding"
              ? { scale: 1.06, opacity: 0.96 }
              : { y: 0 }
          }
          transition={
            stage === "sealed" && !prefersReducedMotion
              ? { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.6, ease: "easeOut" }
          }
          className="relative perspective-1600 w-[min(90vw,360px)] sm:w-[460px] md:w-[520px] aspect-[1.42/1]"
        >
          {/* Soft floor shadow beneath floating envelope */}
          <motion.div
            aria-hidden="true"
            animate={
              stage === "sealed" && !prefersReducedMotion
                ? { scale: [1, 0.94, 1], opacity: [0.32, 0.22, 0.32] }
                : { opacity: 0.16 }
            }
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-7 left-1/2 h-6 w-[86%] -translate-x-1/2 rounded-full bg-[#302321]/30 blur-xl"
          />

          {/* Envelope Outer Shell */}
          <div className="relative h-full w-full preserve-3d">
            {/* Layer 1: Envelope Back Wall */}
            <div className="absolute inset-0 rounded-[4px] bg-[#EFE5D1] border border-[#B08D57]/45 shadow-[0_24px_55px_-12px_rgba(48,35,33,0.34)] overflow-hidden">
              <div className="absolute inset-0 envelope-emboss-pattern opacity-80" />
              {/* Inner ornate liner pattern visible once flap opens */}
              <div
                className="absolute inset-x-3 top-2 bottom-10 rounded-t-[2px] border border-[#B08D57]/35 opacity-90"
                style={{
                  background:
                    "radial-gradient(circle at 50% 30%, rgba(123,38,58,0.08), rgba(215,196,160,0.45))",
                }}
              />
            </div>

            {/* Layer 2: Invitation Letter tucked inside */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                letterInFront ? "z-30" : "z-10"
              }`}
            >
              <InvitationLetter stage={stage} reducedMotion={!!prefersReducedMotion} />
            </div>

            {/* Layer 3: Envelope Front Pocket (Left, Right & Bottom Folds using SVG for crisp realistic creases) */}
            <div className="pointer-events-none absolute inset-0 z-20 rounded-[4px] overflow-hidden">
              <svg
                viewBox="0 0 520 366"
                preserveAspectRatio="none"
                className="h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="leftFoldGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#F6EFE1" />
                    <stop offset="100%" stopColor="#EADFC9" />
                  </linearGradient>
                  <linearGradient id="rightFoldGrad" x1="100%" y1="50%" x2="0%" y2="50%">
                    <stop offset="0%" stopColor="#F4ECD9" />
                    <stop offset="100%" stopColor="#E6DAC2" />
                  </linearGradient>
                  <linearGradient id="bottomFoldGrad" x1="50%" y1="100%" x2="50%" y2="0%">
                    <stop offset="0%" stopColor="#F9F4E8" />
                    <stop offset="75%" stopColor="#EFE4CF" />
                    <stop offset="100%" stopColor="#E2D3B7" />
                  </linearGradient>
                  <filter id="foldShadow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="-2" stdDeviation="4" floodColor="#302321" floodOpacity="0.14" />
                  </filter>
                </defs>

                {/* Left triangular fold */}
                <polygon
                  points="0,0 268,195 0,366"
                  fill="url(#leftFoldGrad)"
                  stroke="#B08D57"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                />
                {/* Right triangular fold */}
                <polygon
                  points="520,0 252,195 520,366"
                  fill="url(#rightFoldGrad)"
                  stroke="#B08D57"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                />
                {/* Bottom pocket fold */}
                <path
                  d="M0 366 L236 176 Q260 158 284 176 L520 366 Z"
                  fill="url(#bottomFoldGrad)"
                  filter="url(#foldShadow)"
                  stroke="#B08D57"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                {/* Fine antique gold filigree trim along pocket V */}
                <path
                  d="M16 356 L240 184 Q260 169 280 184 L504 356"
                  fill="none"
                  stroke="#B08D57"
                  strokeOpacity="0.45"
                  strokeWidth="0.9"
                />
              </svg>
            </div>

            {/* Layer 4: Hinged 3D Top Triangular Flap */}
            <motion.div
              style={{ transformOrigin: "top center" }}
              initial={{ rotateX: 0 }}
              animate={{ rotateX: flapOpen ? -178 : 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.78,
                ease: [0.4, 0, 0.2, 1],
              }}
              className={`absolute inset-x-0 top-0 h-[62%] preserve-3d ${
                flapOpen ? "z-15" : "z-30"
              }`}
            >
              {/* Front of Top Flap (closed view) */}
              <div className="absolute inset-0 backface-hidden">
                <svg
                  viewBox="0 0 520 227"
                  preserveAspectRatio="none"
                  className="h-full w-full drop-shadow-[0_10px_14px_rgba(48,35,33,0.16)]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="topFlapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="#FAF5E9" />
                      <stop offset="65%" stopColor="#F2E8D4" />
                      <stop offset="100%" stopColor="#E6D7BA" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 0 L520 0 L282 204 Q260 222 238 204 Z"
                    fill="url(#topFlapGrad)"
                    stroke="#B08D57"
                    strokeOpacity="0.5"
                    strokeWidth="1.2"
                  />
                  {/* Inner gold border tracing the flap */}
                  <path
                    d="M18 8 L502 8 L277 194 Q260 208 243 194 Z"
                    fill="none"
                    stroke="#B08D57"
                    strokeOpacity="0.45"
                    strokeWidth="0.9"
                  />
                  {/* Subtle blind-embossed geometric star near flap apex */}
                  <circle
                    cx="260"
                    cy="92"
                    r="36"
                    fill="none"
                    stroke="#B08D57"
                    strokeOpacity="0.2"
                    strokeWidth="0.8"
                    strokeDasharray="3 3"
                  />
                </svg>
              </div>

              {/* Back of Top Flap (ornate Ottoman liner revealed when opened) */}
              <div
                style={{ transform: "rotateX(180deg)" }}
                className="absolute inset-0 backface-hidden"
              >
                <svg
                  viewBox="0 0 520 227"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern
                      id="linerPattern"
                      width="32"
                      height="32"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M16 2 L20 12 L30 16 L20 20 L16 30 L12 20 L2 16 L12 12 Z"
                        fill="none"
                        stroke="#B08D57"
                        strokeWidth="0.7"
                        strokeOpacity="0.45"
                      />
                    </pattern>
                  </defs>
                  <path
                    d="M0 0 L520 0 L282 204 Q260 222 238 204 Z"
                    fill="#7B263A"
                    stroke="#B08D57"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M12 6 L508 6 L278 197 Q260 212 242 197 Z"
                    fill="url(#linerPattern)"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Layer 5: Interactive Burgundy Wax Seal at Flap Tip */}
            <AnimatePresence>
              {!flapOpen && (
                <div className="absolute left-1/2 top-[57%] z-40 -translate-x-1/2 -translate-y-1/2">
                  <WaxSeal
                    initials={weddingConfig.initials}
                    isCracking={stage === "cracking"}
                    isBroken={flapOpen}
                    onClick={handleOpenEnvelope}
                    reducedMotion={!!prefersReducedMotion}
                  />
                </div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Copy & Call to Action Below Envelope */}
        <motion.div
          animate={{
            opacity: stage === "sealed" ? 1 : 0,
            y: stage === "sealed" ? 0 : 12,
          }}
          transition={{ duration: 0.4 }}
          className="mt-10 sm:mt-12 text-center max-w-md px-2"
        >
          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.3em] text-[#B08D57]">
            {weddingConfig.invitation.eyebrow || "A Special Invitation Awaits You"}
          </p>

          <p className="mt-3 font-serif text-lg sm:text-xl italic text-[#56352F] leading-relaxed">
            &ldquo;{weddingConfig.invitation.message}&rdquo;
          </p>

          <button
            type="button"
            onClick={handleOpenEnvelope}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#7B263A]/35 bg-[#7B263A]/5 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#7B263A] transition-all hover:bg-[#7B263A] hover:text-[#F5EFE2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Tap the Seal to Open
          </button>
        </motion.div>
      </div>

      {/* Bottom subtle spacer */}
      <div className="relative z-10 h-4" aria-hidden="true" />

      {/* Full-screen white-ivory expansion veil at end of opening */}
      <AnimatePresence>
        {stage === "expanding" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.65, ease: "easeInOut" }}
            className="pointer-events-none fixed inset-0 z-50 parchment-bg"
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
}
