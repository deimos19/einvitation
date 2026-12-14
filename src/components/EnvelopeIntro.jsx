import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { WaxSeal } from "./WaxSeal";

/**
 * Reusable vector letterpress blind-embossed botanical vine motif.
 * Renders subtle light-and-shadow relief so flowers & leaves look pressed into ivory paper.
 */
function EmbossedBotanicalVine({ className = "", variant = "tall" }) {
  if (variant === "corner") {
    return (
      <svg
        viewBox="0 0 180 260"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <filter id="debossReliefCorner" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="-0.8" dy="-0.8" stdDeviation="0.6" floodColor="#FFFFFF" floodOpacity="0.85" />
            <feDropShadow dx="1" dy="1.2" stdDeviation="0.9" floodColor="#B5A78D" floodOpacity="0.55" />
          </filter>
        </defs>
        <g filter="url(#debossReliefCorner)" stroke="#E3DAC7" fill="#EDE7D9">
          <path d="M90 250 C78 195, 62 140, 42 75 C32 45, 22 25, 16 12" strokeWidth="1.6" fill="none" />
          <path d="M68 175 C94 156, 114 134, 134 106" strokeWidth="1.2" fill="none" />
          <path d="M52 115 C74 98, 92 78, 108 54" strokeWidth="1.1" fill="none" />

          <path d="M74 205 C56 196, 46 184, 52 174 C64 176, 74 188, 74 205 Z" strokeWidth="0.9" />
          <path d="M84 218 C102 208, 112 196, 106 186 C94 188, 84 200, 84 218 Z" strokeWidth="0.9" />
          <path d="M58 140 C40 132, 30 120, 36 110 C48 112, 58 124, 58 140 Z" strokeWidth="0.9" />
          <path d="M104 146 C122 142, 132 132, 128 122 C116 124, 106 132, 104 146 Z" strokeWidth="0.9" />
          <path d="M40 82 C24 72, 18 60, 24 52 C35 55, 42 66, 40 82 Z" strokeWidth="0.9" />
          <path d="M82 88 C98 84, 108 74, 104 64 C92 66, 84 76, 82 88 Z" strokeWidth="0.9" />

          <g transform="translate(136,102)">
            <circle cx="0" cy="-9" r="5.5" strokeWidth="0.9" />
            <circle cx="8.5" cy="-3" r="5.5" strokeWidth="0.9" />
            <circle cx="5.5" cy="7.5" r="5.5" strokeWidth="0.9" />
            <circle cx="-5.5" cy="7.5" r="5.5" strokeWidth="0.9" />
            <circle cx="-8.5" cy="-3" r="5.5" strokeWidth="0.9" />
            <circle cx="0" cy="0" r="3" fill="#DDD2BC" strokeWidth="0.8" />
          </g>
          <g transform="translate(56,112) scale(0.82)">
            <circle cx="0" cy="-9" r="5.5" strokeWidth="0.9" />
            <circle cx="8.5" cy="-3" r="5.5" strokeWidth="0.9" />
            <circle cx="5.5" cy="7.5" r="5.5" strokeWidth="0.9" />
            <circle cx="-5.5" cy="7.5" r="5.5" strokeWidth="0.9" />
            <circle cx="-8.5" cy="-3" r="5.5" strokeWidth="0.9" />
            <circle cx="0" cy="0" r="3" fill="#DDD2BC" strokeWidth="0.8" />
          </g>
          <g transform="translate(22,22) scale(0.65)">
            <circle cx="0" cy="-9" r="5.5" strokeWidth="0.9" />
            <circle cx="8.5" cy="-3" r="5.5" strokeWidth="0.9" />
            <circle cx="5.5" cy="7.5" r="5.5" strokeWidth="0.9" />
            <circle cx="-5.5" cy="7.5" r="5.5" strokeWidth="0.9" />
            <circle cx="-8.5" cy="-3" r="5.5" strokeWidth="0.9" />
            <circle cx="0" cy="0" r="3" fill="#DDD2BC" strokeWidth="0.8" />
          </g>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 620"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <filter id="debossReliefTall" x="-15%" y="-10%" width="130%" height="120%">
          <feDropShadow dx="-0.9" dy="-0.9" stdDeviation="0.7" floodColor="#FFFFFF" floodOpacity="0.88" />
          <feDropShadow dx="1.1" dy="1.3" stdDeviation="1" floodColor="#B4A68B" floodOpacity="0.58" />
        </filter>
      </defs>
      <g filter="url(#debossReliefTall)" stroke="#E3DAC7" fill="#EDE7D9">
        <path
          d="M72 605 C64 520, 78 440, 68 355 C58 270, 76 190, 66 105 C60 65, 52 35, 42 14"
          strokeWidth="1.7"
          fill="none"
        />
        <path d="M68 485 C96 462, 118 432, 134 398" strokeWidth="1.2" fill="none" />
        <path d="M68 355 C40 326, 26 296, 20 264" strokeWidth="1.2" fill="none" />
        <path d="M68 232 C98 206, 118 176, 132 146" strokeWidth="1.15" fill="none" />
        <path d="M66 125 C42 102, 28 80, 22 56" strokeWidth="1.1" fill="none" />

        {[
          { x: 58, y: 540, rot: -32 },
          { x: 84, y: 515, rot: 36 },
          { x: 102, y: 446, rot: 28 },
          { x: 52, y: 420, rot: -38 },
          { x: 34, y: 312, rot: -42 },
          { x: 94, y: 316, rot: 34 },
          { x: 102, y: 196, rot: 30 },
          { x: 48, y: 175, rot: -36 },
          { x: 36, y: 92, rot: -40 },
          { x: 82, y: 74, rot: 32 },
        ].map((leaf, i) => (
          <path
            key={i}
            transform={`translate(${leaf.x},${leaf.y}) rotate(${leaf.rot})`}
            d="M0 0 C-10 -12, -8 -28, 0 -36 C8 -28, 10 -12, 0 0 Z"
            strokeWidth="0.95"
          />
        ))}

        {[
          { x: 68, y: 342, s: 1.45 },
          { x: 132, y: 396, s: 0.9 },
          { x: 74, y: 222, s: 1.15 },
          { x: 128, y: 146, s: 0.85 },
          { x: 64, y: 492, s: 1.05 },
          { x: 46, y: 66, s: 0.8 },
        ].map((fl, i) => (
          <g key={i} transform={`translate(${fl.x},${fl.y}) scale(${fl.s})`}>
            <circle cx="0" cy="-10" r="6.2" strokeWidth="0.9" />
            <circle cx="9.5" cy="-3.2" r="6.2" strokeWidth="0.9" />
            <circle cx="6" cy="8.2" r="6.2" strokeWidth="0.9" />
            <circle cx="-6" cy="8.2" r="6.2" strokeWidth="0.9" />
            <circle cx="-9.5" cy="-3.2" r="6.2" strokeWidth="0.9" />
            <circle cx="0" cy="0" r="3.4" fill="#DDD2BC" strokeWidth="0.8" />
          </g>
        ))}

        {[
          { x: 22, y: 262 },
          { x: 22, y: 54 },
          { x: 114, y: 465 },
          { x: 112, y: 268 },
        ].map((b, i) => (
          <ellipse
            key={i}
            cx={b.x}
            cy={b.y}
            rx="3.2"
            ry="5.2"
            strokeWidth="0.9"
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Full-screen phone-centric blind-embossed ivory envelope splash screen.
 * Opens slowly and smoothly while fading in the live invitation directly underneath
 * with zero flicker or transition seam.
 */
export function EnvelopeIntro({ onUserTapOpen, onStartReveal, onOpenComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState("sealed"); // "sealed" | "cracking" | "opening" | "fading"

  // Lock page scroll while splash envelope is active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    if (stage === "cracking") {
      const t1 = setTimeout(
        () => {
          setStage("opening");
          onStartReveal?.();
        },
        prefersReducedMotion ? 100 : 620
      );
      return () => clearTimeout(t1);
    }
    if (stage === "opening") {
      const t2 = setTimeout(
        () => setStage("fading"),
        prefersReducedMotion ? 120 : 1750
      );
      return () => clearTimeout(t2);
    }
    if (stage === "fading") {
      const t3 = setTimeout(
        () => onOpenComplete(),
        prefersReducedMotion ? 150 : 650
      );
      return () => clearTimeout(t3);
    }
  }, [stage, onStartReveal, onOpenComplete, prefersReducedMotion]);

  const handleOpen = () => {
    if (stage !== "sealed") return;
    onUserTapOpen?.();
    if (prefersReducedMotion) {
      onStartReveal?.();
      setStage("fading");
    } else {
      setStage("cracking");
    }
  };

  const handleSkip = () => {
    onUserTapOpen?.();
    onStartReveal?.();
    setStage("fading");
  };

  const flapsOpen = stage === "opening" || stage === "fading";
  const flapDuration = prefersReducedMotion ? 0.2 : 1.75;
  const flapEase = [0.22, 1, 0.36, 1];

  return (
    <motion.div
      aria-label="Wedding Invitation Envelope Splash Screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: stage === "fading" ? 0 : 1 }}
      transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex justify-center overflow-hidden pointer-events-auto"
    >
      {/* Centered Phone-View Envelope Container aligned directly over the main invitation */}
      <div className="relative h-[100dvh] w-full max-w-[520px] sm:max-w-[580px] overflow-hidden perspective-1600">
        {/* Soft inner parchment mist that gradually clears so the live invitation fades in seamlessly */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: flapsOpen ? 0 : 1 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 1.65, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 bg-[#EFE9DA]"
        />

        {/* Subtle Skip Button in Top Right */}
        {stage === "sealed" && (
          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-4 top-4 z-40 rounded-full border border-[#B08D57]/40 bg-[#FAF6ED]/75 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#56352F]/80 backdrop-blur-sm transition hover:border-[#3E4E2B] hover:text-[#3E4E2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
          >
            Skip
          </button>
        )}

        {/* 4-Flap Full-Screen Blind-Embossed Ivory Envelope */}
        <div className="relative h-full w-full preserve-3d">
          {/* LEFT FLAP */}
          <motion.div
            style={{ transformOrigin: "left center" }}
            initial={{ rotateY: 0, opacity: 1 }}
            animate={
              flapsOpen
                ? { rotateY: -158, opacity: [1, 1, 0] }
                : { rotateY: 0, opacity: 1 }
            }
            transition={{
              duration: flapDuration,
              delay: flapsOpen ? 0.14 : 0,
              ease: flapEase,
              opacity: { duration: flapDuration, times: [0, 0.58, 1] },
            }}
            className="pointer-events-none absolute inset-0 z-10 backface-hidden"
          >
            <svg
              viewBox="0 0 580 1000"
              preserveAspectRatio="none"
              className="h-full w-full drop-shadow-[4px_0_14px_rgba(48,35,33,0.12)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="leftEnvFlap" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#ECE5D5" />
                  <stop offset="70%" stopColor="#F4EFE3" />
                  <stop offset="100%" stopColor="#E6DEC9" />
                </linearGradient>
              </defs>
              <polygon
                points="0,0 292,500 0,1000"
                fill="url(#leftEnvFlap)"
                stroke="#D8CEB8"
                strokeWidth="1.2"
              />
            </svg>
            <EmbossedBotanicalVine
              variant="tall"
              className="absolute left-[2%] top-[14%] h-[72%] w-auto opacity-90"
            />
          </motion.div>

          {/* RIGHT FLAP */}
          <motion.div
            style={{ transformOrigin: "right center" }}
            initial={{ rotateY: 0, opacity: 1 }}
            animate={
              flapsOpen
                ? { rotateY: 158, opacity: [1, 1, 0] }
                : { rotateY: 0, opacity: 1 }
            }
            transition={{
              duration: flapDuration,
              delay: flapsOpen ? 0.14 : 0,
              ease: flapEase,
              opacity: { duration: flapDuration, times: [0, 0.58, 1] },
            }}
            className="pointer-events-none absolute inset-0 z-10 backface-hidden"
          >
            <svg
              viewBox="0 0 580 1000"
              preserveAspectRatio="none"
              className="h-full w-full drop-shadow-[-4px_0_14px_rgba(48,35,33,0.12)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="rightEnvFlap" x1="100%" y1="50%" x2="0%" y2="50%">
                  <stop offset="0%" stopColor="#ECE5D5" />
                  <stop offset="70%" stopColor="#F4EFE3" />
                  <stop offset="100%" stopColor="#E6DEC9" />
                </linearGradient>
              </defs>
              <polygon
                points="580,0 288,500 580,1000"
                fill="url(#rightEnvFlap)"
                stroke="#D8CEB8"
                strokeWidth="1.2"
              />
            </svg>
            <EmbossedBotanicalVine
              variant="tall"
              className="absolute right-[2%] top-[14%] h-[72%] w-auto -scale-x-100 opacity-90"
            />
          </motion.div>

          {/* BOTTOM FLAP (with TAP TO OPEN below the center seal) */}
          <motion.div
            style={{ transformOrigin: "bottom center" }}
            initial={{ rotateX: 0, opacity: 1 }}
            animate={
              flapsOpen
                ? { rotateX: 168, opacity: [1, 1, 0] }
                : { rotateX: 0, opacity: 1 }
            }
            transition={{
              duration: flapDuration,
              delay: flapsOpen ? 0.18 : 0,
              ease: flapEase,
              opacity: { duration: flapDuration, times: [0, 0.58, 1] },
            }}
            className="absolute inset-0 z-20 backface-hidden"
          >
            <svg
              viewBox="0 0 580 1000"
              preserveAspectRatio="none"
              className="pointer-events-none h-full w-full drop-shadow-[0_-6px_18px_rgba(48,35,33,0.14)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="bottomEnvFlap" x1="50%" y1="100%" x2="50%" y2="0%">
                  <stop offset="0%" stopColor="#EBE4D3" />
                  <stop offset="65%" stopColor="#F3EEE1" />
                  <stop offset="100%" stopColor="#FAF6EC" />
                </linearGradient>
              </defs>
              <path
                d="M0 1000 L262 522 Q290 486 318 522 L580 1000 Z"
                fill="url(#bottomEnvFlap)"
                stroke="#D5CBB5"
                strokeWidth="1.2"
              />
            </svg>

            <EmbossedBotanicalVine
              variant="corner"
              className="absolute left-[14%] bottom-[2%] h-[28%] w-auto opacity-85"
            />
            <EmbossedBotanicalVine
              variant="corner"
              className="absolute right-[14%] bottom-[2%] h-[28%] w-auto -scale-x-100 opacity-85"
            />

            {stage === "sealed" && (
              <motion.button
                type="button"
                onClick={handleOpen}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -3, 0], opacity: [0.72, 1, 0.72] }
                }
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 top-[61.5%] -translate-x-1/2 z-30 flex flex-col items-center gap-1.5 px-5 py-2 text-[#56352F]/80 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
              >
                <ChevronUp className="h-4 w-4 stroke-[1.5] text-[#56352F]/75" />
                <span className="text-[11px] sm:text-xs font-normal uppercase tracking-[0.34em]">
                  Tap to Open
                </span>
              </motion.button>
            )}
          </motion.div>

          {/* TOP FLAP */}
          <motion.div
            style={{ transformOrigin: "top center" }}
            initial={{ rotateX: 0, opacity: 1 }}
            animate={
              flapsOpen
                ? { rotateX: -172, opacity: [1, 1, 0] }
                : { rotateX: 0, opacity: 1 }
            }
            transition={{
              duration: flapDuration,
              delay: flapsOpen ? 0.04 : 0,
              ease: flapEase,
              opacity: { duration: flapDuration, times: [0, 0.58, 1] },
            }}
            className="pointer-events-none absolute inset-0 z-30 backface-hidden"
          >
            <svg
              viewBox="0 0 580 1000"
              preserveAspectRatio="none"
              className="h-full w-full drop-shadow-[0_10px_22px_rgba(48,35,33,0.16)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="topEnvFlap" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#EFE9DA" />
                  <stop offset="65%" stopColor="#F6F2E7" />
                  <stop offset="100%" stopColor="#E9E1CE" />
                </linearGradient>
              </defs>
              <path
                d="M0 0 L580 0 L318 478 Q290 518 262 478 Z"
                fill="url(#topEnvFlap)"
                stroke="#D4CAB3"
                strokeWidth="1.2"
              />
            </svg>

            <EmbossedBotanicalVine
              variant="corner"
              className="absolute left-[13%] top-[2%] h-[28%] w-auto -scale-y-100 opacity-85"
            />
            <EmbossedBotanicalVine
              variant="corner"
              className="absolute right-[13%] top-[2%] h-[28%] w-auto scale-[-1] opacity-85"
            />
          </motion.div>

          {/* CENTER OLIVE-GREEN WAX SEAL */}
          <AnimatePresence>
            {!flapsOpen && (
              <div className="absolute left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2">
                <WaxSeal
                  isCracking={stage === "cracking"}
                  isBroken={flapsOpen}
                  onClick={handleOpen}
                  reducedMotion={!!prefersReducedMotion}
                />
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
