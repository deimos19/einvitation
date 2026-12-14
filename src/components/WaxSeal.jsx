import React from "react";
import { motion } from "framer-motion";

/**
 * Handcrafted burgundy wax seal with organic poured edges, antique gold rim,
 * couple initials stamp, and crack/break animation state.
 */
export function WaxSeal({
  initials = "A & S",
  isCracking = false,
  isBroken = false,
  onClick,
  reducedMotion = false,
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={isCracking || isBroken}
      aria-label="Tap the burgundy wax seal to open the wedding invitation"
      initial={{ scale: 1, opacity: 1 }}
      animate={
        isBroken
          ? { scale: 0.78, opacity: 0, y: 12 }
          : isCracking
          ? { scale: [1, 1.06, 0.98], rotate: [0, -2, 2, 0] }
          : { scale: 1, opacity: 1 }
      }
      whileHover={!isCracking && !isBroken && !reducedMotion ? { scale: 1.06 } : undefined}
      whileTap={!isCracking && !isBroken ? { scale: 0.94 } : undefined}
      transition={{ duration: reducedMotion ? 0.2 : 0.45, ease: "easeOut" }}
      className="group relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F5EFE2] touch-manipulation select-none"
    >
      {/* Subtle pulsing antique gold aura highlight */}
      {!reducedMotion && !isCracking && !isBroken && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-1 rounded-full bg-radial from-[#B08D57]/45 via-[#7B263A]/20 to-transparent blur-md"
        />
      )}

      {/* Layered realistic poured wax SVG */}
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full drop-shadow-[0_10px_18px_rgba(48,35,33,0.42)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="waxOuterGrad" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#A23952" />
            <stop offset="45%" stopColor="#7B263A" />
            <stop offset="85%" stopColor="#581625" />
            <stop offset="100%" stopColor="#3E0D18" />
          </radialGradient>

          <radialGradient id="waxInnerWell" cx="60%" cy="62%" r="65%">
            <stop offset="0%" stopColor="#892B41" />
            <stop offset="65%" stopColor="#691D2E" />
            <stop offset="100%" stopColor="#4B121F" />
          </radialGradient>

          <linearGradient id="goldStampGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6CE9A" />
            <stop offset="45%" stopColor="#B08D57" />
            <stop offset="100%" stopColor="#7C5D2E" />
          </linearGradient>
        </defs>

        {/* Organic imperfect wax puddle rim */}
        <path
          d="M60 4 C72 3, 84 8, 94 15 C103 22, 112 33, 114 46 C117 59, 115 73, 108 85 C102 96, 91 107, 78 112 C66 117, 51 117, 39 111 C27 106, 15 96, 10 83 C4 70, 4 55, 8 42 C13 29, 22 18, 34 11 C43 6, 51 5, 60 4 Z"
          fill="url(#waxOuterGrad)"
        />

        {/* Specular wax rim sheen */}
        <path
          d="M24 32 C34 17, 52 11, 70 13"
          stroke="#D79CA8"
          strokeOpacity="0.35"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Stamped inner recessed medallion */}
        <circle
          cx="60"
          cy="60"
          r="39"
          fill="url(#waxInnerWell)"
          stroke="#46101C"
          strokeWidth="2"
        />

        {/* Fine antique gold embossed ring */}
        <circle
          cx="60"
          cy="60"
          r="35.5"
          fill="none"
          stroke="url(#goldStampGrad)"
          strokeWidth="1.2"
          strokeOpacity="0.85"
        />
        <circle
          cx="60"
          cy="60"
          r="31"
          fill="none"
          stroke="url(#goldStampGrad)"
          strokeWidth="0.6"
          strokeDasharray="2.5 2.5"
          strokeOpacity="0.7"
        />

        {/* Tiny 8-point crest at top */}
        <path
          d="M60 27 L61.5 30.5 L65 32 L61.5 33.5 L60 37 L58.5 33.5 L55 32 L58.5 30.5 Z"
          fill="url(#goldStampGrad)"
          opacity="0.88"
        />

        {/* Fracture cracks when clicked */}
        {isCracking && (
          <g
            stroke="#F5EFE2"
            strokeOpacity="0.75"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          >
            <path d="M60 18 L57 42 L48 56 L36 74 L24 92" />
            <path d="M57 42 L72 55 L86 68 L100 76" />
            <path d="M48 56 L62 72 L58 96" />
          </g>
        )}
      </svg>

      {/* Couple Initials Embossed in Antique Gold */}
      <span
        className="pointer-events-none absolute inset-0 flex items-center justify-center font-serif text-lg sm:text-xl font-semibold tracking-wider gold-foil-text drop-shadow-[0_1px_1px_rgba(35,8,14,0.85)] pt-1"
      >
        {initials}
      </span>

      {/* Hover shimmer glint */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-full bg-gradient-to-tr from-transparent via-white/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </motion.button>
  );
}
