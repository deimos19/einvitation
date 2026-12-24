import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { WaxSeal } from "./WaxSeal";

/**
 * Luxury gold-foil line-art botanical vine with ivory-filled blossoms & leaves,
 * matching the reference envelope stationery detail.
 */
function GoldBotanicalVine({ className = "", variant = "tall" }) {
  if (variant === "corner") {
    return (
      <svg
        viewBox="0 0 180 260"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <filter id="goldDebossCorner" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0.8" dy="1" stdDeviation="0.8" floodColor="#A78A58" floodOpacity="0.28" />
          </filter>
        </defs>
        <g filter="url(#goldDebossCorner)" stroke="#AD8B52" fill="#FAF6EC">
          {/* Curving gold stems */}
          <path d="M92 250 C80 194, 63 138, 42 74 C32 44, 22 24, 16 12" strokeWidth="1.5" fill="none" />
          <path d="M68 175 C94 156, 114 134, 134 106" strokeWidth="1.15" fill="none" />
          <path d="M52 115 C74 98, 92 78, 108 54" strokeWidth="1.1" fill="none" />
          <path d="M78 205 C58 192, 42 178, 30 160" strokeWidth="1.05" fill="none" />

          {/* Leaves */}
          <path d="M74 205 C56 196, 46 184, 52 174 C64 176, 74 188, 74 205 Z" strokeWidth="0.95" />
          <path d="M84 218 C102 208, 112 196, 106 186 C94 188, 84 200, 84 218 Z" strokeWidth="0.95" />
          <path d="M58 140 C40 132, 30 120, 36 110 C48 112, 58 124, 58 140 Z" strokeWidth="0.95" />
          <path d="M104 146 C122 142, 132 132, 128 122 C116 124, 106 132, 104 146 Z" strokeWidth="0.95" />
          <path d="M40 82 C24 72, 18 60, 24 52 C35 55, 42 66, 40 82 Z" strokeWidth="0.95" />
          <path d="M82 88 C98 84, 108 74, 104 64 C92 66, 84 76, 82 88 Z" strokeWidth="0.95" />

          {/* 5-petal gold-outlined blossoms */}
          <g transform="translate(136,102)">
            <circle cx="0" cy="-9" r="5.4" strokeWidth="0.95" />
            <circle cx="8.5" cy="-3" r="5.4" strokeWidth="0.95" />
            <circle cx="5.5" cy="7.5" r="5.4" strokeWidth="0.95" />
            <circle cx="-5.5" cy="7.5" r="5.4" strokeWidth="0.95" />
            <circle cx="-8.5" cy="-3" r="5.4" strokeWidth="0.95" />
            <circle cx="0" cy="0" r="2.8" fill="#C7A56B" strokeWidth="0.7" />
          </g>
          <g transform="translate(56,112) scale(0.84)">
            <circle cx="0" cy="-9" r="5.4" strokeWidth="0.95" />
            <circle cx="8.5" cy="-3" r="5.4" strokeWidth="0.95" />
            <circle cx="5.5" cy="7.5" r="5.4" strokeWidth="0.95" />
            <circle cx="-5.5" cy="7.5" r="5.4" strokeWidth="0.95" />
            <circle cx="-8.5" cy="-3" r="5.4" strokeWidth="0.95" />
            <circle cx="0" cy="0" r="2.8" fill="#C7A56B" strokeWidth="0.7" />
          </g>
          <g transform="translate(22,22) scale(0.66)">
            <circle cx="0" cy="-9" r="5.4" strokeWidth="0.95" />
            <circle cx="8.5" cy="-3" r="5.4" strokeWidth="0.95" />
            <circle cx="5.5" cy="7.5" r="5.4" strokeWidth="0.95" />
            <circle cx="-5.5" cy="7.5" r="5.4" strokeWidth="0.95" />
            <circle cx="-8.5" cy="-3" r="5.4" strokeWidth="0.95" />
            <circle cx="0" cy="0" r="2.8" fill="#C7A56B" strokeWidth="0.7" />
          </g>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 640"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <filter id="goldDebossTall" x="-10%" y="-8%" width="120%" height="116%">
          <feDropShadow dx="0.9" dy="1.1" stdDeviation="0.9" floodColor="#A78A58" floodOpacity="0.28" />
        </filter>
      </defs>
      <g filter="url(#goldDebossTall)" stroke="#AD8B52" fill="#FAF6EC">
        <path
          d="M72 625 C64 538, 78 455, 68 368 C58 282, 76 198, 66 112 C60 70, 52 38, 42 16"
          strokeWidth="1.6"
          fill="none"
        />
        <path d="M68 505 C96 482, 118 452, 134 418" strokeWidth="1.2" fill="none" />
        <path d="M68 370 C40 340, 26 308, 20 276" strokeWidth="1.2" fill="none" />
        <path d="M68 242 C98 214, 118 184, 132 152" strokeWidth="1.15" fill="none" />
        <path d="M66 130 C42 106, 28 84, 22 60" strokeWidth="1.1" fill="none" />
        <path d="M68 432 C42 406, 28 380, 22 350" strokeWidth="1.05" fill="none" />

        {[
          { x: 58, y: 556, rot: -32 },
          { x: 84, y: 530, rot: 36 },
          { x: 102, y: 462, rot: 28 },
          { x: 52, y: 432, rot: -38 },
          { x: 34, y: 322, rot: -42 },
          { x: 94, y: 326, rot: 34 },
          { x: 102, y: 204, rot: 30 },
          { x: 48, y: 184, rot: -36 },
          { x: 36, y: 98, rot: -40 },
          { x: 82, y: 80, rot: 32 },
          { x: 36, y: 392, rot: -34 },
        ].map((leaf, i) => (
          <path
            key={i}
            transform={`translate(${leaf.x},${leaf.y}) rotate(${leaf.rot})`}
            d="M0 0 C-10 -12, -8 -28, 0 -36 C8 -28, 10 -12, 0 0 Z"
            strokeWidth="0.95"
          />
        ))}

        {[
          { x: 68, y: 356, s: 1.45 },
          { x: 132, y: 416, s: 0.9 },
          { x: 74, y: 232, s: 1.15 },
          { x: 128, y: 152, s: 0.85 },
          { x: 64, y: 508, s: 1.05 },
          { x: 46, y: 70, s: 0.8 },
        ].map((fl, i) => (
          <g key={i} transform={`translate(${fl.x},${fl.y}) scale(${fl.s})`}>
            <circle cx="0" cy="-10" r="6" strokeWidth="0.95" />
            <circle cx="9.5" cy="-3.2" r="6" strokeWidth="0.95" />
            <circle cx="6" cy="8.2" r="6" strokeWidth="0.95" />
            <circle cx="-6" cy="8.2" r="6" strokeWidth="0.95" />
            <circle cx="-9.5" cy="-3.2" r="6" strokeWidth="0.95" />
            <circle cx="0" cy="0" r="3" fill="#C7A56B" strokeWidth="0.7" />
          </g>
        ))}

        {[
          { x: 22, y: 274 },
          { x: 22, y: 58 },
          { x: 114, y: 482 },
          { x: 112, y: 278 },
          { x: 22, y: 348 },
        ].map((b, i) => (
          <ellipse
            key={i}
            cx={b.x}
            cy={b.y}
            rx="3.2"
            ry="5.2"
            strokeWidth="0.95"
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Symmetrical antique-gold scroll flourish used on the top header & below TAP TO OPEN.
 */
function GoldScrollFlourish({ className = "" }) {
  return (
    <svg
      width="136"
      height="20"
      viewBox="0 0 136 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M68 3 C64 3, 62 7, 68 10 C74 7, 72 3, 68 3 Z"
        stroke="#B08D57"
        strokeWidth="1"
        fill="#B08D57"
        fillOpacity="0.2"
      />
      <path
        d="M64 10 C52 10, 44 4, 34 6 C26 7.5, 24 14, 30 15 C35 16, 37 11, 33 9"
        stroke="#B08D57"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M46 11 C32 14, 18 12, 8 10"
        stroke="#B08D57"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        d="M72 10 C84 10, 92 4, 102 6 C110 7.5, 112 14, 106 15 C101 16, 99 11, 103 9"
        stroke="#B08D57"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M90 11 C104 14, 118 12, 128 10"
        stroke="#B08D57"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Luxury Wedding Invitation Envelope Splash Screen matching the uploaded reference:
 * - "WEDDING INVITATION" header strip above the envelope
 * - Gold-line botanical artwork across all 4 flaps + SKIP pill
 * - Crossed gold ribbons behind the crimson wax seal
 * - Realistic physics sequence:
 *   1. Seal cracks ("cracking")
 *   2. Seal splits in two and falls down under gravity ("falling")
 *   3. Top flap unfolds first in 3D, followed by side & bottom flaps ("opening")
 *   4. Live invitation card fades smoothly into full view ("fading" -> complete)
 */
export function EnvelopeIntro({ onUserTapOpen, onStartReveal, onOpenComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState("sealed"); // "sealed" | "cracking" | "falling" | "opening" | "fading"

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
        () => setStage("falling"),
        prefersReducedMotion ? 100 : 520
      );
      return () => clearTimeout(t1);
    }
    if (stage === "falling") {
      const t2 = setTimeout(() => {
        setStage("opening");
        onStartReveal?.();
      }, prefersReducedMotion ? 120 : 720);
      return () => clearTimeout(t2);
    }
    if (stage === "opening") {
      const t3 = setTimeout(
        () => setStage("fading"),
        prefersReducedMotion ? 140 : 1850
      );
      return () => clearTimeout(t3);
    }
    if (stage === "fading") {
      const t4 = setTimeout(
        () => onOpenComplete(),
        prefersReducedMotion ? 150 : 650
      );
      return () => clearTimeout(t4);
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
  const ribbonsReleased = stage === "falling" || flapsOpen;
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
      {/* Centered Phone-View Envelope Container aligned directly over main invitation */}
      <div className="relative h-[100dvh] w-full max-w-[520px] sm:max-w-[580px] overflow-hidden flex flex-col">
        {/* Top "WEDDING INVITATION" Ivory Header Strip above envelope */}
        <motion.div
          animate={{
            opacity: flapsOpen ? 0 : 1,
            y: flapsOpen ? -18 : 0,
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative z-40 flex h-[11%] min-h-[72px] w-full shrink-0 flex-col items-center justify-center parchment-bg border-b border-[#D8CEB8]/70 px-4 text-center"
        >
          <GoldScrollFlourish className="mb-1 opacity-85" />
          <p className="font-serif text-[12px] sm:text-[14px] font-medium uppercase tracking-[0.26em] text-[#7D633A]">
            Wedding Invitation
          </p>
          <GoldScrollFlourish className="mt-1 -scale-y-100 opacity-85" />
        </motion.div>

        {/* Main Envelope Area below Header */}
        <div className="relative flex-1 w-full overflow-hidden perspective-1600">
          {/* Warm ivory inner parchment mist that gradually clears as flaps part */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: flapsOpen ? 0 : 1 }}
            transition={{ duration: prefersReducedMotion ? 0.2 : 1.65, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 bg-[#F3EDE0]"
          />

          {/* Top-Right Pill "SKIP" Button matching reference */}
          {stage === "sealed" && (
            <button
              type="button"
              onClick={handleSkip}
              className="absolute right-4 top-4 sm:right-6 sm:top-5 z-40 rounded-full border border-[#B5945A]/80 bg-[#FAF6ED]/75 px-4 py-1 text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#7D633A] backdrop-blur-sm transition hover:bg-[#7A111B] hover:border-[#7A111B] hover:text-[#F6EFE2] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
            >
              Skip
            </button>
          )}

          {/* 4-Flap Realistic 3D Envelope */}
          <div className="relative h-full w-full preserve-3d">
            {/* LEFT FLAP */}
            <motion.div
              style={{ transformOrigin: "left center" }}
              initial={{ rotateY: 0, opacity: 1 }}
              animate={
                flapsOpen
                  ? { rotateY: -162, opacity: [1, 1, 0] }
                  : { rotateY: 0, opacity: 1 }
              }
              transition={{
                duration: flapDuration,
                delay: flapsOpen ? 0.24 : 0,
                ease: flapEase,
                opacity: { duration: flapDuration, times: [0, 0.56, 1] },
              }}
              className="pointer-events-none absolute inset-0 z-10 backface-hidden"
            >
              <svg
                viewBox="0 0 580 890"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[5px_0_14px_rgba(48,35,33,0.12)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="leftEnvFlap" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#EEE8DA" />
                    <stop offset="72%" stopColor="#F6F1E5" />
                    <stop offset="100%" stopColor="#EAE2D0" />
                  </linearGradient>
                </defs>
                <polygon
                  points="0,0 292,445 0,890"
                  fill="url(#leftEnvFlap)"
                  stroke="#D9CEB8"
                  strokeWidth="1.2"
                />
              </svg>
              <GoldBotanicalVine
                variant="tall"
                className="absolute left-[1.5%] top-[12%] h-[76%] w-auto opacity-95"
              />
            </motion.div>

            {/* RIGHT FLAP */}
            <motion.div
              style={{ transformOrigin: "right center" }}
              initial={{ rotateY: 0, opacity: 1 }}
              animate={
                flapsOpen
                  ? { rotateY: 162, opacity: [1, 1, 0] }
                  : { rotateY: 0, opacity: 1 }
              }
              transition={{
                duration: flapDuration,
                delay: flapsOpen ? 0.24 : 0,
                ease: flapEase,
                opacity: { duration: flapDuration, times: [0, 0.56, 1] },
              }}
              className="pointer-events-none absolute inset-0 z-10 backface-hidden"
            >
              <svg
                viewBox="0 0 580 890"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[-5px_0_14px_rgba(48,35,33,0.12)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="rightEnvFlap" x1="100%" y1="50%" x2="0%" y2="50%">
                    <stop offset="0%" stopColor="#EEE8DA" />
                    <stop offset="72%" stopColor="#F6F1E5" />
                    <stop offset="100%" stopColor="#EAE2D0" />
                  </linearGradient>
                </defs>
                <polygon
                  points="580,0 288,445 580,890"
                  fill="url(#rightEnvFlap)"
                  stroke="#D9CEB8"
                  strokeWidth="1.2"
                />
              </svg>
              <GoldBotanicalVine
                variant="tall"
                className="absolute right-[1.5%] top-[12%] h-[76%] w-auto -scale-x-100 opacity-95"
              />
            </motion.div>

            {/* BOTTOM FLAP (with ^ TAP TO OPEN + scroll flourish) */}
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
                delay: flapsOpen ? 0.28 : 0,
                ease: flapEase,
                opacity: { duration: flapDuration, times: [0, 0.56, 1] },
              }}
              className="absolute inset-0 z-20 backface-hidden"
            >
              <svg
                viewBox="0 0 580 890"
                preserveAspectRatio="none"
                className="pointer-events-none h-full w-full drop-shadow-[0_-8px_18px_rgba(48,35,33,0.14)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="bottomEnvFlap" x1="50%" y1="100%" x2="50%" y2="0%">
                    <stop offset="0%" stopColor="#EDE6D6" />
                    <stop offset="65%" stopColor="#F5F0E4" />
                    <stop offset="100%" stopColor="#FAF6EC" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 890 L262 465 Q290 432 318 465 L580 890 Z"
                  fill="url(#bottomEnvFlap)"
                  stroke="#D7CCB7"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Gold botanical sprigs on lower flap */}
              <GoldBotanicalVine
                variant="corner"
                className="absolute left-[14%] bottom-[2%] h-[28%] w-auto opacity-95"
              />
              <GoldBotanicalVine
                variant="corner"
                className="absolute right-[14%] bottom-[2%] h-[28%] w-auto -scale-x-100 opacity-95"
              />

              {/* ^ TAP TO OPEN + Gold Flourish + Warm Sparkle */}
              {stage === "sealed" && (
                <motion.button
                  type="button"
                  onClick={handleOpen}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, -3, 0], opacity: [0.8, 1, 0.8] }
                  }
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-1/2 top-[62.5%] -translate-x-1/2 z-30 flex flex-col items-center gap-1.5 px-5 py-2 text-[#7D633A] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                >
                  <ChevronUp className="h-4 w-4 stroke-[1.7] text-[#7D633A]" />
                  <span className="font-serif text-[13px] sm:text-[15px] font-medium uppercase tracking-[0.28em] whitespace-nowrap">
                    Tap to Open
                  </span>
                  <div className="relative flex items-center justify-center mt-0.5">
                    <GoldScrollFlourish className="h-4 w-28 -scale-y-100 opacity-85" />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 h-3 w-8 rounded-full bg-[radial-gradient(circle,rgba(245,212,135,0.75)_0%,transparent_75%)] blur-[2px]"
                    />
                  </div>
                </motion.button>
              )}
            </motion.div>

            {/* TOP FLAP (opens first in 3D once broken seal falls away) */}
            <motion.div
              style={{ transformOrigin: "top center" }}
              initial={{ rotateX: 0, opacity: 1 }}
              animate={
                flapsOpen
                  ? { rotateX: -176, opacity: [1, 1, 0] }
                  : { rotateX: 0, opacity: 1 }
              }
              transition={{
                duration: flapDuration,
                delay: flapsOpen ? 0.04 : 0,
                ease: flapEase,
                opacity: { duration: flapDuration, times: [0, 0.56, 1] },
              }}
              className="pointer-events-none absolute inset-0 z-30 backface-hidden"
            >
              <svg
                viewBox="0 0 580 890"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_10px_22px_rgba(48,35,33,0.16)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="topEnvFlap" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#F2ECE0" />
                    <stop offset="65%" stopColor="#F7F3E9" />
                    <stop offset="100%" stopColor="#EAE2D0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 0 L580 0 L318 424 Q290 462 262 424 Z"
                  fill="url(#topEnvFlap)"
                  stroke="#D6CCB5"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Gold botanical sprigs on top flap */}
              <GoldBotanicalVine
                variant="corner"
                className="absolute left-[13%] top-[2%] h-[28%] w-auto -scale-y-100 opacity-95"
              />
              <GoldBotanicalVine
                variant="corner"
                className="absolute right-[13%] top-[2%] h-[28%] w-auto scale-[-1] opacity-95"
              />
            </motion.div>

            {/* CROSSED GOLD RIBBONS BEHIND THE CENTER WAX SEAL */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 1, scale: 1 }}
              animate={
                ribbonsReleased
                  ? { opacity: 0, scale: 0.88 }
                  : { opacity: 1, scale: 1 }
              }
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="pointer-events-none absolute left-1/2 top-1/2 z-[35] h-40 w-40 -translate-x-1/2 -translate-y-1/2"
            >
              <svg viewBox="0 0 160 160" className="h-full w-full">
                <defs>
                  <linearGradient id="goldRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#D7BA7A" />
                    <stop offset="50%" stopColor="#B49152" />
                    <stop offset="100%" stopColor="#E6CD96" />
                  </linearGradient>
                </defs>
                <g transform="rotate(42 80 80)">
                  <rect x="6" y="75" width="148" height="10" rx="1" fill="url(#goldRibbon)" stroke="#8A6B3B" strokeWidth="0.6" />
                </g>
                <g transform="rotate(-42 80 80)">
                  <rect x="6" y="75" width="148" height="10" rx="1" fill="url(#goldRibbon)" stroke="#8A6B3B" strokeWidth="0.6" />
                </g>
              </svg>
            </motion.div>

            {/* CENTER ROYAL CRIMSON WAX SEAL (cracks, splits, and falls down!) */}
            <div className="absolute left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2">
              <WaxSeal
                stage={stage}
                onClick={handleOpen}
                reducedMotion={!!prefersReducedMotion}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
