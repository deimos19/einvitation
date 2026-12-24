import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "../config/weddingConfig";
import { DustReveal } from "./DustReveal";

const COUPLE_PETALS = [
  { id: 1, left: "5%", top: "24%", rotate: -24, size: 10 },
  { id: 2, left: "92%", top: "34%", rotate: 32, size: 11 },
  { id: 3, left: "22%", top: "38%", rotate: 16, size: 8 },
  { id: 4, left: "89%", top: "68%", rotate: -28, size: 10 },
  { id: 5, left: "8%", top: "74%", rotate: 24, size: 9 },
  { id: 6, left: "34%", top: "93%", rotate: -18, size: 11 },
  { id: 7, left: "62%", top: "94%", rotate: 28, size: 10 },
];

/**
 * Subtle inner card SVG watermark: coconut palms (left) & mosque domes (right).
 */
function CardInnerWatermarks() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-4 overflow-hidden"
    >
      <svg
        viewBox="0 0 120 140"
        fill="none"
        className="absolute left-3 bottom-1 h-[74%] w-auto opacity-[0.12]"
      >
        <path
          d="M36 136 Q42 90 50 56"
          stroke="#9E7B64"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M50 56 C35 44, 18 46, 10 56 M50 56 C38 38, 22 30, 14 34 M50 56 C48 34, 42 20, 38 14 M50 56 C62 36, 76 34, 88 42 M50 56 C66 50, 78 58, 86 68 M50 56 C38 58, 28 66, 22 76"
          stroke="#9E7B64"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M72 136 Q74 108 78 86"
          stroke="#9E7B64"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M78 86 C66 78, 56 80, 50 86 M78 86 C72 72, 66 66, 62 62 M78 86 C88 74, 98 76, 104 82 M78 86 C88 86, 96 92, 100 98"
          stroke="#9E7B64"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>

      <svg
        viewBox="0 0 180 120"
        fill="#9E7B64"
        className="absolute right-4 bottom-1 h-[66%] w-auto opacity-[0.11]"
      >
        <rect x="28" y="42" width="6" height="74" />
        <path d="M27 42 Q31 28 35 42 Z" />
        <rect x="26" y="56" width="10" height="3" />
        <path d="M44 74 C44 58, 66 58, 66 74 Z" />
        <rect x="42" y="74" width="26" height="42" />
        <path d="M68 62 C68 34, 112 34, 112 62 Z" />
        <rect x="90" y="25" width="1.8" height="12" />
        <rect x="64" y="62" width="52" height="54" />
        <path d="M116 74 C116 58, 138 58, 138 74 Z" />
        <rect x="114" y="74" width="26" height="42" />
        <rect x="148" y="38" width="6.5" height="78" />
        <path d="M147 38 Q151 24 155 38 Z" />
        <rect x="146" y="52" width="10.5" height="3" />
      </svg>
    </div>
  );
}

/**
 * Concave scalloped-corner card matching the reference frame, with
 * wind-swaying crimson rose corner clusters at top-left and bottom-right.
 */
function FamilyCard({
  badgeLabel,
  name,
  lineage,
  reducedMotion = false,
  delay = 0,
}) {
  return (
    <DustReveal delay={delay}>
      <div className="relative mx-auto w-full pt-5">
        <div className="relative px-7 pt-12 pb-9 sm:px-10 sm:pt-14 sm:pb-10 text-center">
          {/* Concave Scalloped-Corner Gold & Ivory SVG Frame (zero shadow) */}
          <svg
            viewBox="0 0 460 270"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Outer concave-corner card shape */}
            <path
              d="M 24 4 L 436 4 Q 438 22 456 24 L 456 246 Q 438 248 436 266 L 24 266 Q 22 248 4 246 L 4 24 Q 22 22 24 4 Z"
              fill="#FAF5EA"
              fillOpacity="0.93"
              stroke="#B08D57"
              strokeWidth="1.5"
            />
            {/* Inner delicate hairline */}
            <path
              d="M 28 9 L 432 9 Q 435 25 451 28 L 451 242 Q 435 245 432 261 L 28 261 Q 25 245 9 242 L 9 28 Q 25 25 28 9 Z"
              fill="none"
              stroke="#C29B59"
              strokeOpacity="0.35"
              strokeWidth="0.9"
            />
          </svg>

          {/* Top Crimson Elongated Plaque ("— THE GROOM —" / "— THE BRIDE —") */}
          <div className="absolute left-1/2 -top-4 -translate-x-1/2 z-30 flex items-center justify-center w-[225px] sm:w-[255px] h-[36px]">
            <svg
              viewBox="0 0 260 40"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
            >
              <path
                d="M 4 20 Q 22 18 38 6 L 222 6 Q 238 18 256 20 Q 238 22 222 34 L 38 34 Q 22 22 4 20 Z"
                fill="#7A111B"
                stroke="#C29B59"
                strokeWidth="1.4"
              />
            </svg>
            <div className="relative z-10 flex items-center justify-center gap-2.5">
              <span className="h-[1px] w-5 bg-[#D7C4A0]/75" />
              <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-[#F6EFE2]">
                {badgeLabel}
              </span>
              <span className="h-[1px] w-5 bg-[#D7C4A0]/75" />
            </div>
          </div>

          {/* Top-Left Wind-Swaying Crimson Rose Corner Cluster */}
          <motion.div
            aria-hidden="true"
            style={{ transformOrigin: "top left" }}
            animate={
              reducedMotion
                ? undefined
                : { rotate: [0, 2.4, -1.1, 1.7, 0], x: [0, 2, -1, 0] }
            }
            transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -left-5 -top-4 z-20 w-[86px] sm:w-[104px]"
          >
            <img
              src="./images/rose-cluster.png"
              alt=""
              className="h-auto w-full -scale-y-100 object-contain"
            />
          </motion.div>

          {/* Bottom-Right Wind-Swaying Crimson Rose Corner Cluster */}
          <motion.div
            aria-hidden="true"
            style={{ transformOrigin: "bottom right" }}
            animate={
              reducedMotion
                ? undefined
                : { rotate: [0, -2.4, 1.1, -1.7, 0], x: [0, -2, 1, 0] }
            }
            transition={{ duration: 7.1, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -right-5 -bottom-4 z-20 w-[86px] sm:w-[104px]"
          >
            <img
              src="./images/rose-cluster.png"
              alt=""
              className="h-auto w-full -scale-x-100 object-contain"
            />
          </motion.div>

          <CardInnerWatermarks />

          {/* Card Text Contents */}
          <div className="relative z-10 px-4">
            <h3 className="font-couple text-[58px] sm:text-[72px] font-normal leading-none crimson-foil-text">
              {name}
            </h3>

            {/* Tapered Gold & Crimson Diamond Divider */}
            <div
              className="mx-auto my-3.5 flex w-[76%] max-w-[280px] items-center justify-center gap-2.5"
              aria-hidden="true"
            >
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B08D57]/85" />
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
                <path
                  d="M10 1 L16 7 L10 13 L4 7 Z"
                  stroke="#7A111B"
                  strokeWidth="1.2"
                  fill="#FAF5EA"
                />
                <path d="M10 4 L13 7 L10 10 L7 7 Z" fill="#7A111B" />
              </svg>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B08D57]/85" />
            </div>

            <p className="font-serif text-[16px] sm:text-[18px] font-medium tracking-[0.01em] text-[#302321]">
              {lineage}
            </p>
          </div>
        </div>
      </div>
    </DustReveal>
  );
}

/**
 * Couple Section matching the uploaded reference design 1:1:
 * - Crimson mashrabiya upper corner arch + misty mosque/palm bottom backdrop
 * - Left & right hanging brass lanterns gently swinging in the wind
 * - Top intertwined gold rings medallion
 * - Two concave-cornered cards with wind-swaying crimson rose corner clusters
 */
export function CoupleSection() {
  const prefersReducedMotion = useReducedMotion();
  const { groom, bride } = weddingConfig;

  return (
    <section
      id="couple"
      aria-label="The Groom and The Bride"
      className="relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-24 px-5 sm:px-8"
    >
      {/* Matching Scenic Crimson Mashrabiya & Mosque Horizon Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src="./images/couple-bg.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-95"
        />
        <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#F6EFE2] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#F6EFE2] to-transparent" />
      </div>

      {/* Left Hanging Brass Lantern (gently swaying in wind) */}
      <motion.div
        aria-hidden="true"
        style={{ transformOrigin: "top center" }}
        animate={
          prefersReducedMotion ? undefined : { rotate: [-2.1, 2.3, -2.1] }
        }
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[4%] sm:left-[6%] top-0 z-20 h-[145px] sm:h-[175px] w-auto"
      >
        <div className="relative h-full w-auto">
          <img
            src="./images/brass-lantern.png"
            alt=""
            className="h-full w-auto object-contain"
          />
          {!prefersReducedMotion && (
            <motion.span
              animate={{ opacity: [0.25, 0.55, 0.25] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 bottom-[18%] -translate-x-1/2 h-11 w-11 rounded-full bg-[radial-gradient(circle,rgba(244,196,95,0.55)_0%,transparent_72%)] blur-[3px]"
            />
          )}
        </div>
      </motion.div>

      {/* Right Hanging Brass Lantern (gently swaying in wind) */}
      <motion.div
        aria-hidden="true"
        style={{ transformOrigin: "top center" }}
        animate={
          prefersReducedMotion ? undefined : { rotate: [2.1, -2.3, 2.1] }
        }
        transition={{ duration: 6.1, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[4%] sm:right-[6%] top-0 z-20 h-[145px] sm:h-[175px] w-auto"
      >
        <div className="relative h-full w-auto">
          <img
            src="./images/brass-lantern.png"
            alt=""
            className="h-full w-auto object-contain"
          />
          {!prefersReducedMotion && (
            <motion.span
              animate={{ opacity: [0.22, 0.52, 0.22] }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-1/2 bottom-[18%] -translate-x-1/2 h-11 w-11 rounded-full bg-[radial-gradient(circle,rgba(244,196,95,0.55)_0%,transparent_72%)] blur-[3px]"
            />
          )}
        </div>
      </motion.div>

      {/* Drifting Crimson Rose Petals in Wind */}
      {COUPLE_PETALS.map((p) => (
        <motion.svg
          key={p.id}
          viewBox="0 0 20 14"
          aria-hidden="true"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size * 0.7,
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, 4, 0],
                  x: [0, p.id % 2 === 0 ? -4 : 4, 0],
                  rotate: [p.rotate, p.rotate + 10, p.rotate],
                }
          }
          transition={{
            duration: 5.0 + p.id * 0.55,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute z-10 opacity-85"
        >
          <path
            d="M2 8 C5 2, 13 1, 18 6 C15 12, 7 13, 2 8 Z"
            fill="#8B131F"
          />
        </motion.svg>
      ))}

      {/* Top Intertwined Rings Medallion Header (centered cleanly between lamps) */}
      <DustReveal className="relative z-20 mt-4 sm:mt-6 mb-10 flex items-center justify-center gap-3 px-14">
        <span className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#7A111B]/75" />
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#C29B59] bg-[#7A111B]">
          <svg
            width="24"
            height="18"
            viewBox="0 0 26 18"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="9.5"
              cy="10"
              r="5.5"
              stroke="#E6CE9A"
              strokeWidth="1.4"
            />
            <circle
              cx="16.5"
              cy="10"
              r="5.5"
              stroke="#E6CE9A"
              strokeWidth="1.4"
            />
            <path d="M12 3 L13 1 L14 3 L13 4.5 Z" fill="#F6EFE2" />
          </svg>
        </div>
        <span className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#7A111B]/75" />
      </DustReveal>

      {/* The Groom & The Bride Cards */}
      <div className="relative z-20 mx-auto max-w-[480px] space-y-10 sm:space-y-12">
        <FamilyCard
          badgeLabel="The Groom"
          name={groom.name}
          lineage={`${groom.title} ${groom.fatherName}`}
          reducedMotion={!!prefersReducedMotion}
          delay={0.05}
        />

        <FamilyCard
          badgeLabel="The Bride"
          name={bride.name}
          lineage={`${bride.title} ${bride.fatherName}`}
          reducedMotion={!!prefersReducedMotion}
          delay={0.12}
        />
      </div>
    </section>
  );
}
