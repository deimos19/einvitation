import React from "react";
import { motion } from "framer-motion";

/**
 * Shared SVG definitions & artwork for the crimson wax seal with
 * intertwined gold hearts and curved gold botanical sprigs inside the stamp.
 */
function WaxSealArtwork({ isCracking, clipId }) {
  return (
    <svg
      viewBox="0 0 130 130"
      className="h-full w-full drop-shadow-[0_12px_20px_rgba(48,35,33,0.38)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="crimsonWaxOuter" cx="35%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#BA2836" />
          <stop offset="40%" stopColor="#8F131F" />
          <stop offset="82%" stopColor="#650B14" />
          <stop offset="100%" stopColor="#46050B" />
        </radialGradient>

        <radialGradient id="crimsonWaxWell" cx="60%" cy="62%" r="68%">
          <stop offset="0%" stopColor="#9C1926" />
          <stop offset="68%" stopColor="#6D0C16" />
          <stop offset="100%" stopColor="#4C060D" />
        </radialGradient>

        <linearGradient id="goldHeartsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E2B6" />
          <stop offset="42%" stopColor="#CFA968" />
          <stop offset="75%" stopColor="#9A7437" />
          <stop offset="100%" stopColor="#E6C98C" />
        </linearGradient>

        <filter id="heartBevel" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1.4" stdDeviation="1.1" floodColor="#2A0408" floodOpacity="0.68" />
        </filter>

        {clipId === "left" && (
          <clipPath id="waxHalfLeft">
            <polygon points="0,0 68,0 63,46 57,66 67,88 61,130 0,130" />
          </clipPath>
        )}
        {clipId === "right" && (
          <clipPath id="waxHalfRight">
            <polygon points="68,0 130,0 130,130 61,130 67,88 57,66 63,46" />
          </clipPath>
        )}
      </defs>

      <g
        clipPath={
          clipId === "left"
            ? "url(#waxHalfLeft)"
            : clipId === "right"
            ? "url(#waxHalfRight)"
            : undefined
        }
      >
        {/* Organic poured crimson wax puddle rim */}
        <path
          d="M65 5 C77 4, 88 9, 98 16 C108 22, 117 33, 121 46 C125 58, 123 73, 118 85 C113 97, 102 109, 90 116 C78 122, 62 125, 49 120 C36 115, 22 106, 14 93 C7 80, 6 64, 9 50 C12 36, 21 22, 33 14 C44 7, 54 6, 65 5 Z"
          fill="url(#crimsonWaxOuter)"
        />

        {/* Glossy specular wax rim highlights */}
        <path
          d="M23 38 C34 18, 55 11, 78 13"
          stroke="#EC97A0"
          strokeOpacity="0.45"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M98 98 C108 87, 114 72, 113 56"
          stroke="#320408"
          strokeOpacity="0.4"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Recessed stamped inner well */}
        <circle
          cx="65"
          cy="65"
          r="41"
          fill="url(#crimsonWaxWell)"
          stroke="#4F080F"
          strokeWidth="2.2"
        />
        <circle
          cx="65"
          cy="65"
          r="38.5"
          fill="none"
          stroke="#DC8D96"
          strokeOpacity="0.28"
          strokeWidth="0.9"
        />

        {/* Curved gold botanical sprigs inside upper-right & lower-left rim */}
        <g
          stroke="url(#goldHeartsGrad)"
          fill="url(#goldHeartsGrad)"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.9"
        >
          {/* Upper-right sprig */}
          <path d="M68 33 Q84 35 94 49" fill="none" />
          <ellipse cx="75" cy="31" rx="2.4" ry="1.2" transform="rotate(-15 75 31)" />
          <ellipse cx="83" cy="34" rx="2.4" ry="1.2" transform="rotate(15 83 34)" />
          <ellipse cx="90" cy="40" rx="2.4" ry="1.2" transform="rotate(38 90 40)" />
          <ellipse cx="95" cy="47" rx="2.2" ry="1.1" transform="rotate(55 95 47)" />
          <circle cx="80" cy="37" r="1.2" />
          <circle cx="89" cy="44" r="1.2" />

          {/* Lower-left sprig */}
          <path d="M36 80 Q46 95 62 97" fill="none" />
          <ellipse cx="38" cy="83" rx="2.3" ry="1.1" transform="rotate(50 38 83)" />
          <ellipse cx="44" cy="90" rx="2.4" ry="1.2" transform="rotate(32 44 90)" />
          <ellipse cx="52" cy="95" rx="2.4" ry="1.2" transform="rotate(14 52 95)" />
          <ellipse cx="60" cy="98" rx="2.2" ry="1.1" transform="rotate(-6 60 98)" />
          <circle cx="42" cy="85" r="1.2" />
          <circle cx="51" cy="91" r="1.2" />
        </g>

        {/* Two Intertwined Antique-Gold Hearts */}
        <g filter="url(#heartBevel)">
          <path
            d="M54 78 C43 70, 35 61, 35 51 C35 44, 41 39, 47.5 39 C51.5 39, 55 41.5, 57 45 C59 41.5, 62.5 39, 66.5 39 C73 39, 78.5 44, 78.5 51 C78.5 61, 69 70, 56.5 79 Z"
            fill="none"
            stroke="url(#goldHeartsGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M73.5 85 C63 77, 55 68, 55 58 C55 51.5, 60.5 46.5, 66.5 46.5 C70.5 46.5, 74 49, 76 52.5 C78 49, 81.5 46.5, 85.5 46.5 C92 46.5, 97 51.5, 97 58 C97 68, 88 77, 75.5 86 Z"
            fill="none"
            stroke="url(#goldHeartsGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Jagged Fracture Crack Lines when clicked */}
        {isCracking && (
          <g
            stroke="#F6EFE2"
            strokeOpacity="0.82"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          >
            <path d="M68 4 L63 46 L57 66 L67 88 L61 126" />
            <path d="M63 46 L46 58 L32 70" />
            <path d="M57 66 L78 58 L98 66" />
          </g>
        )}
      </g>
    </svg>
  );
}

/**
 * Royal Crimson Wax Seal button.
 * Stage flow:
 * - "sealed": intact interactive button with gentle highlight
 * - "cracking": hairline fractures spread across the wax
 * - "falling": seal splits into two halves that break apart and fall downward under gravity
 */
export function WaxSeal({
  stage = "sealed",
  onClick,
  reducedMotion = false,
}) {
  const isCracking = stage === "cracking";
  const isFalling = stage === "falling" || stage === "opening" || stage === "fading";

  if (isFalling) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none relative h-28 w-28 sm:h-32 sm:w-32 select-none"
      >
        {/* Left Broken Half falling downward with gravity */}
        <motion.div
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
          animate={{
            x: reducedMotion ? 0 : -28,
            y: reducedMotion ? 30 : 320,
            rotate: reducedMotion ? 0 : -34,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: reducedMotion ? 0.25 : 0.95,
            ease: [0.55, 0, 1, 0.5],
            opacity: { duration: reducedMotion ? 0.25 : 0.95, times: [0, 0.65, 1] },
          }}
          className="absolute inset-0"
        >
          <WaxSealArtwork clipId="left" />
        </motion.div>

        {/* Right Broken Half falling downward with gravity */}
        <motion.div
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
          animate={{
            x: reducedMotion ? 0 : 32,
            y: reducedMotion ? 30 : 340,
            rotate: reducedMotion ? 0 : 38,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: reducedMotion ? 0.25 : 0.98,
            delay: 0.03,
            ease: [0.55, 0, 1, 0.5],
            opacity: { duration: reducedMotion ? 0.25 : 0.98, times: [0, 0.65, 1] },
          }}
          className="absolute inset-0"
        >
          <WaxSealArtwork clipId="right" />
        </motion.div>
      </div>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={isCracking}
      aria-label="Tap the crimson wax seal to open the wedding invitation"
      initial={{ scale: 1, opacity: 1 }}
      animate={
        isCracking
          ? { scale: [1, 1.07, 0.99, 1.03], rotate: [0, -2.5, 2.5, -1, 0] }
          : { scale: 1, opacity: 1 }
      }
      whileHover={!isCracking && !reducedMotion ? { scale: 1.05 } : undefined}
      whileTap={!isCracking ? { scale: 0.95 } : undefined}
      transition={{ duration: reducedMotion ? 0.2 : 0.45, ease: "easeOut" }}
      className="group relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EFE9DA] touch-manipulation select-none"
    >
      {!reducedMotion && !isCracking && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.14, 1], opacity: [0.22, 0.48, 0.22] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-1 rounded-full bg-radial from-[#C43442]/40 via-[#7A111B]/18 to-transparent blur-md"
        />
      )}

      <WaxSealArtwork isCracking={isCracking} />
    </motion.button>
  );
}
