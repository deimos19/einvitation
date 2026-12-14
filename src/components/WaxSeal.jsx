import React from "react";
import { motion } from "framer-motion";

/**
 * Olive-green poured wax seal embossed with two intertwined antique-gold hearts,
 * matching the luxury splash screen reference.
 */
export function WaxSeal({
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
      aria-label="Tap the olive wax seal to open the wedding invitation"
      initial={{ scale: 1, opacity: 1 }}
      animate={
        isBroken
          ? { scale: 0.78, opacity: 0, y: 8 }
          : isCracking
          ? { scale: [1, 1.07, 0.97], rotate: [0, -2, 2, 0] }
          : { scale: 1, opacity: 1 }
      }
      whileHover={!isCracking && !isBroken && !reducedMotion ? { scale: 1.05 } : undefined}
      whileTap={!isCracking && !isBroken ? { scale: 0.94 } : undefined}
      transition={{ duration: reducedMotion ? 0.2 : 0.4, ease: "easeOut" }}
      className="group relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EDE6D6] touch-manipulation select-none"
    >
      {/* Subtle pulsing warm highlight aura */}
      {!reducedMotion && !isCracking && !isBroken && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.14, 1], opacity: [0.22, 0.48, 0.22] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-1 rounded-full bg-radial from-[#96A85C]/40 via-[#556B2F]/15 to-transparent blur-md"
        />
      )}

      <svg
        viewBox="0 0 130 130"
        className="h-full w-full drop-shadow-[0_12px_18px_rgba(48,35,33,0.34)]"
        aria-hidden="true"
      >
        <defs>
          {/* Realistic Olive-Green Sealing Wax Gradients */}
          <radialGradient id="oliveWaxOuter" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#7E9244" />
            <stop offset="42%" stopColor="#5D712D" />
            <stop offset="82%" stopColor="#43541D" />
            <stop offset="100%" stopColor="#2F3C13" />
          </radialGradient>

          <radialGradient id="oliveWaxWell" cx="62%" cy="64%" r="68%">
            <stop offset="0%" stopColor="#657A32" />
            <stop offset="68%" stopColor="#4A5B22" />
            <stop offset="100%" stopColor="#354316" />
          </radialGradient>

          <linearGradient id="goldHeartsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F1DCAA" />
            <stop offset="42%" stopColor="#C7A366" />
            <stop offset="75%" stopColor="#9A763B" />
            <stop offset="100%" stopColor="#DEC084" />
          </linearGradient>

          <filter id="heartBevel" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="1.2" floodColor="#1E270A" floodOpacity="0.65" />
          </filter>
        </defs>

        {/* Organic scalloped poured olive wax rim */}
        <path
          d="M65 5 C77 4, 88 9, 98 16 C108 22, 117 33, 121 46 C125 58, 123 73, 118 85 C113 97, 102 109, 90 116 C78 122, 62 125, 49 120 C36 115, 22 106, 14 93 C7 80, 6 64, 9 50 C12 36, 21 22, 33 14 C44 7, 54 6, 65 5 Z"
          fill="url(#oliveWaxOuter)"
        />

        {/* Soft wax rim specular highlights */}
        <path
          d="M25 36 C36 19, 55 12, 76 14"
          stroke="#B5C67E"
          strokeOpacity="0.4"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M98 98 C108 87, 114 72, 113 56"
          stroke="#25300D"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Recessed stamped circular impression */}
        <circle
          cx="65"
          cy="65"
          r="41"
          fill="url(#oliveWaxWell)"
          stroke="#364417"
          strokeWidth="2.2"
        />
        <circle
          cx="65"
          cy="65"
          r="39"
          fill="none"
          stroke="#8FA452"
          strokeOpacity="0.28"
          strokeWidth="0.9"
        />

        {/* Two Intertwined Antique-Gold Hearts */}
        <g filter="url(#heartBevel)">
          {/* Left Heart */}
          <path
            d="M54 78 C43 70, 35 61, 35 51 C35 44, 41 39, 47.5 39 C51.5 39, 55 41.5, 57 45 C59 41.5, 62.5 39, 66.5 39 C73 39, 78.5 44, 78.5 51 C78.5 61, 69 70, 56.5 79 Z"
            fill="none"
            stroke="url(#goldHeartsGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right Heart (intertwined slightly lower-right) */}
          <path
            d="M73.5 85 C63 77, 55 68, 55 58 C55 51.5, 60.5 46.5, 66.5 46.5 C70.5 46.5, 74 49, 76 52.5 C78 49, 81.5 46.5, 85.5 46.5 C92 46.5, 97 51.5, 97 58 C97 68, 88 77, 75.5 86 Z"
            fill="none"
            stroke="url(#goldHeartsGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Subtle fracture crack lines when tapped */}
        {isCracking && (
          <g
            stroke="#F5EFE2"
            strokeOpacity="0.7"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          >
            <path d="M65 20 L62 46 L52 62 L38 82 L26 100" />
            <path d="M62 46 L78 60 L94 74 L108 82" />
            <path d="M52 62 L68 78 L64 104" />
          </g>
        )}
      </svg>
    </motion.button>
  );
}
