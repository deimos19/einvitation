import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "../config/weddingConfig";
import { DustReveal } from "./DustReveal";

const COUPLE_PETALS = [
  { id: 1, left: "8%", top: "24%", rotate: -22, size: 10 },
  { id: 2, left: "88%", top: "36%", rotate: 34, size: 11 },
  { id: 3, left: "11%", top: "74%", rotate: 18, size: 9 },
  { id: 4, left: "86%", top: "82%", rotate: -28, size: 10 },
];

/**
 * Subtle inner card SVG watermark: coconut palms (left) & mosque domes (right).
 */
function CardInnerWatermarks() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
    >
      <svg
        viewBox="0 0 120 140"
        fill="none"
        className="absolute left-1 bottom-1 h-[76%] w-auto opacity-[0.12]"
      >
        <path
          d="M36 136 Q42 90 50 56"
          stroke="#9E565B"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M50 56 C35 44, 18 46, 10 56 M50 56 C38 38, 22 30, 14 34 M50 56 C48 34, 42 20, 38 14 M50 56 C62 36, 76 34, 88 42 M50 56 C66 50, 78 58, 86 68 M50 56 C38 58, 28 66, 22 76"
          stroke="#9E565B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M72 136 Q74 108 78 86"
          stroke="#9E565B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M78 86 C66 78, 56 80, 50 86 M78 86 C72 72, 66 66, 62 62 M78 86 C88 74, 98 76, 104 82 M78 86 C88 86, 96 92, 100 98"
          stroke="#9E565B"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>

      <svg
        viewBox="0 0 180 120"
        fill="#A35A5F"
        className="absolute right-2 bottom-2 h-[66%] w-auto opacity-[0.11]"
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
 * Reusable scalloped-top cream card with Royal Crimson header arch,
 * flowing Alex Brush script name, gold diamond divider, and parent lineage.
 */
function FamilyCard({
  badgeLabel,
  name,
  lineage,
  roseSide = "left",
  reducedMotion = false,
  delay = 0,
}) {
  return (
    <DustReveal delay={delay}>
      <div className="relative mx-auto w-full pt-5">
        <div className="relative rounded-2xl border-[1.5px] border-[#7A111B]/60 bg-[#FAF5EA]/92 px-5 pt-12 pb-8 sm:px-8 sm:pt-14 sm:pb-9 text-center backdrop-blur-[3px]">
          <div className="pointer-events-none absolute inset-1.5 rounded-[12px] border border-[#B08D57]/30" />

          {/* Delicate wind-swaying crimson rose corner accent on each card */}
          <motion.img
            src="./images/floral-branch.png"
            alt=""
            aria-hidden="true"
            style={{
              transformOrigin:
                roseSide === "left" ? "bottom left" : "bottom right",
            }}
            animate={
              reducedMotion
                ? undefined
                : {
                    rotate:
                      roseSide === "left"
                        ? [0, 2.2, -1.0, 1.5, 0]
                        : [0, -2.2, 1.0, -1.5, 0],
                  }
            }
            transition={{
              duration: roseSide === "left" ? 6.4 : 7.0,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={
              roseSide === "left"
                ? "pointer-events-none absolute -left-3 -bottom-3 z-10 w-[76px] sm:w-[92px] h-auto -rotate-12 object-contain opacity-90"
                : "pointer-events-none absolute -right-3 -bottom-3 z-10 w-[76px] sm:w-[92px] h-auto -scale-x-100 rotate-12 object-contain opacity-90"
            }
          />

          {/* Top Royal Crimson Arch Tab */}
          <div className="absolute left-1/2 -top-4 -translate-x-1/2 z-20 flex items-center justify-center w-[210px] sm:w-[240px] h-[38px]">
            <svg
              viewBox="0 0 240 42"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
            >
              <path
                d="M 6 22 Q 26 22 44 13 Q 82 3 120 2 Q 158 3 196 13 Q 214 22 234 22 Q 222 39 198 40 L 42 40 Q 18 39 6 22 Z"
                fill="#7A111B"
                stroke="#C29B59"
                strokeWidth="1.5"
              />
            </svg>
            <div className="relative z-10 flex items-center justify-center gap-2.5 pt-1">
              <span className="h-[1px] w-4 bg-[#D7C4A0]/75" />
              <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-[#F6EFE2]">
                {badgeLabel}
              </span>
              <span className="h-[1px] w-4 bg-[#D7C4A0]/75" />
            </div>
          </div>

          <CardInnerWatermarks />

          {/* Script Name (Alex Brush flowing calligraphic capitals) */}
          <div className="relative z-10">
            <h3 className="font-couple text-[58px] sm:text-[70px] font-normal leading-none crimson-foil-text">
              {name}
            </h3>

            {/* Gold & Crimson Diamond Divider */}
            <div
              className="mx-auto my-3.5 flex w-[76%] max-w-[280px] items-center justify-center gap-2"
              aria-hidden="true"
            >
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#7A111B]/70" />
              <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
                <path
                  d="M12 1 L17 7 L12 13 L7 7 Z"
                  stroke="#7A111B"
                  strokeWidth="1"
                  fill="#B08D57"
                  fillOpacity="0.28"
                />
                <circle cx="12" cy="7" r="1.6" fill="#7A111B" />
                <circle cx="3" cy="7" r="1.2" fill="#B08D57" />
                <circle cx="21" cy="7" r="1.2" fill="#B08D57" />
              </svg>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#7A111B]/70" />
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
 * Royal Crimson Groom & Bride Family Cards Section with generous top clearance
 * so headings never overlap the top mashrabiya corner arches.
 */
export function CoupleSection() {
  const prefersReducedMotion = useReducedMotion();
  const { groom, bride } = weddingConfig;

  return (
    <section
      id="couple"
      aria-label="The Groom and The Bride"
      className="relative overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20 px-5 sm:px-8"
    >
      {/* Matching Scenic Crimson Arch & Palm Background */}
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
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F6EFE2] via-[#F6EFE2]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F6EFE2] via-[#F6EFE2]/80 to-transparent" />
      </div>

      {/* Outer Wind-Swaying Crimson Rose Branches */}
      <motion.img
        src="./images/floral-branch.png"
        alt=""
        aria-hidden="true"
        style={{ transformOrigin: "top left" }}
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: [0, 2.3, -1.1, 1.6, 0], x: [0, 3, -1, 0] }
        }
        transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-6 -top-3 z-10 w-[145px] sm:w-[180px] h-auto object-contain"
      />
      <motion.img
        src="./images/floral-branch.png"
        alt=""
        aria-hidden="true"
        style={{ transformOrigin: "bottom right" }}
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: [0, -2.1, 1.1, -1.5, 0], x: [0, -3, 1, 0] }
        }
        transition={{ duration: 7.4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-6 -bottom-3 z-10 w-[150px] sm:w-[185px] h-auto -scale-x-100 rotate-12 object-contain"
      />

      {/* Subtle Floating Rose Petals in Wind */}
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
            duration: 5.2 + p.id * 0.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute z-10 opacity-75"
        >
          <path
            d="M2 8 C5 2, 13 1, 18 6 C15 12, 7 13, 2 8 Z"
            fill="#8B131F"
          />
        </motion.svg>
      ))}

      {/* Top Intertwined Rings Medallion Header (clearly below top border) */}
      <DustReveal className="relative z-20 mb-9 flex items-center justify-center gap-3">
        <span className="h-[1px] w-20 sm:w-28 bg-gradient-to-r from-transparent to-[#7A111B]/70" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#B08D57]" />
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C29B59] bg-[#7A111B]">
          <svg
            width="22"
            height="16"
            viewBox="0 0 26 18"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="9.5" cy="10" r="5.5" stroke="#F6EFE2" strokeWidth="1.3" />
            <circle cx="16.5" cy="10" r="5.5" stroke="#F6EFE2" strokeWidth="1.3" />
            <path d="M12 3 L13 1 L14 3 L13 4.5 Z" fill="#D7C4A0" />
          </svg>
        </div>
        <span className="h-1.5 w-1.5 rotate-45 bg-[#B08D57]" />
        <span className="h-[1px] w-20 sm:w-28 bg-gradient-to-l from-transparent to-[#7A111B]/70" />
      </DustReveal>

      {/* The Groom & The Bride Cards */}
      <div className="relative z-20 mx-auto max-w-[490px] space-y-9 sm:space-y-10">
        <FamilyCard
          badgeLabel="The Groom"
          name={groom.name}
          lineage={`${groom.title} ${groom.fatherName}`}
          roseSide="left"
          reducedMotion={!!prefersReducedMotion}
          delay={0.05}
        />

        <FamilyCard
          badgeLabel="The Bride"
          name={bride.name}
          lineage={`${bride.title} ${bride.fatherName}`}
          roseSide="right"
          reducedMotion={!!prefersReducedMotion}
          delay={0.12}
        />
      </div>
    </section>
  );
}
