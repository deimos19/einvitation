import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "../config/weddingConfig";
import { DustReveal } from "./DustReveal";

/**
 * Subtle inner card SVG watermark: coconut palms (left) & mosque domes (right)
 * matching the soft sepia-ivory stationery card detail.
 */
function CardInnerWatermarks() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
    >
      {/* Soft Palm Trees on Left */}
      <svg
        viewBox="0 0 120 140"
        fill="none"
        className="absolute left-1 bottom-1 h-[76%] w-auto opacity-[0.14]"
      >
        <path
          d="M36 136 Q42 90 50 56"
          stroke="#9E8458"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M50 56 C35 44, 18 46, 10 56 M50 56 C38 38, 22 30, 14 34 M50 56 C48 34, 42 20, 38 14 M50 56 C62 36, 76 34, 88 42 M50 56 C66 50, 78 58, 86 68 M50 56 C38 58, 28 66, 22 76"
          stroke="#9E8458"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M72 136 Q74 108 78 86"
          stroke="#9E8458"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M78 86 C66 78, 56 80, 50 86 M78 86 C72 72, 66 66, 62 62 M78 86 C88 74, 98 76, 104 82 M78 86 C88 86, 96 92, 100 98"
          stroke="#9E8458"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>

      {/* Soft Mosque Skyline on Right */}
      <svg
        viewBox="0 0 180 120"
        fill="#A3895D"
        className="absolute right-2 bottom-2 h-[66%] w-auto opacity-[0.13]"
      >
        {/* Left Minaret */}
        <rect x="28" y="42" width="6" height="74" />
        <path d="M27 42 Q31 28 35 42 Z" />
        <rect x="26" y="56" width="10" height="3" />
        {/* Side Domes */}
        <path d="M44 74 C44 58, 66 58, 66 74 Z" />
        <rect x="42" y="74" width="26" height="42" />
        {/* Main Central Dome */}
        <path d="M68 62 C68 34, 112 34, 112 62 Z" />
        <rect x="90" y="25" width="1.8" height="12" />
        <rect x="64" y="62" width="52" height="54" />
        {/* Right Side Dome */}
        <path d="M116 74 C116 58, 138 58, 138 74 Z" />
        <rect x="114" y="74" width="26" height="42" />
        {/* Right Minaret */}
        <rect x="148" y="38" width="6.5" height="78" />
        <path d="M147 38 Q151 24 155 38 Z" />
        <rect x="146" y="52" width="10.5" height="3" />
      </svg>
    </div>
  );
}

/**
 * Reusable scalloped-top cream card with deep olive header arch,
 * script name, gold diamond divider, and parent lineage.
 */
function FamilyCard({
  badgeLabel,
  name,
  lineage,
  showCornerSprig = false,
  delay = 0,
}) {
  return (
    <DustReveal delay={delay}>
      <div className="relative mx-auto w-full pt-4">
        {/* Main Scalloped Card Container */}
        <div className="relative rounded-2xl border-[1.5px] border-[#B08D57]/80 bg-gradient-to-b from-[#FBF7EE] to-[#F3EBD8] px-5 pt-11 pb-8 sm:px-8 sm:pt-12 sm:pb-9 text-center shadow-[0_14px_34px_-12px_rgba(48,35,33,0.18)]">
          {/* Subtle inner hairline border */}
          <div className="pointer-events-none absolute inset-1.5 rounded-[12px] border border-[#B08D57]/25" />

          {/* Top Olive-Green Arch Tab */}
          <div className="absolute left-1/2 -top-4 -translate-x-1/2 z-20 flex items-center justify-center w-[210px] sm:w-[240px] h-[38px]">
            <svg
              viewBox="0 0 240 42"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full drop-shadow-[0_4px_8px_rgba(48,35,33,0.16)]"
            >
              <path
                d="M 6 22 Q 26 22 44 13 Q 82 3 120 2 Q 158 3 196 13 Q 214 22 234 22 Q 222 39 198 40 L 42 40 Q 18 39 6 22 Z"
                fill="#3E4E2B"
                stroke="#B08D57"
                strokeWidth="1.5"
              />
            </svg>
            <div className="relative z-10 flex items-center justify-center gap-2.5 pt-1">
              <span className="h-[1px] w-4 bg-[#D7C4A0]/70" />
              <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-[#F5EFE2]">
                {badgeLabel}
              </span>
              <span className="h-[1px] w-4 bg-[#D7C4A0]/70" />
            </div>
          </div>

          <CardInnerWatermarks />

          {/* Optional bottom-left floral sprig on Groom card */}
          {showCornerSprig && (
            <img
              src="./images/floral-branch.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 -bottom-2 z-10 w-[84px] sm:w-[98px] h-auto -rotate-12 object-contain opacity-90"
            />
          )}

          {/* Script Name */}
          <div className="relative z-10">
            <h3 className="font-script text-[54px] sm:text-[66px] font-normal leading-none text-[#364526] drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
              {name}
            </h3>

            {/* Gold Diamond Divider */}
            <div
              className="mx-auto my-3.5 flex w-[76%] max-w-[280px] items-center justify-center gap-2"
              aria-hidden="true"
            >
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B08D57]/80" />
              <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
                <path
                  d="M12 1 L17 7 L12 13 L7 7 Z"
                  stroke="#B08D57"
                  strokeWidth="1"
                  fill="#B08D57"
                  fillOpacity="0.22"
                />
                <circle cx="12" cy="7" r="1.6" fill="#B08D57" />
                <circle cx="3" cy="7" r="1.2" fill="#B08D57" />
                <circle cx="21" cy="7" r="1.2" fill="#B08D57" />
              </svg>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B08D57]/80" />
            </div>

            {/* Parent Lineage */}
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
 * Groom & Bride Family Cards Section matching the uploaded reference design.
 */
export function CoupleSection() {
  const prefersReducedMotion = useReducedMotion();
  const { groom, bride } = weddingConfig;

  return (
    <section
      id="couple"
      aria-label="The Groom and The Bride"
      className="relative overflow-hidden py-12 sm:py-16 px-5 sm:px-8"
    >
      {/* Subtle geometric lattice corner accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rotate-12 islamic-lattice-bg opacity-50 [mask-image:radial-gradient(circle,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 -bottom-12 h-48 w-48 -rotate-12 islamic-lattice-bg opacity-50 [mask-image:radial-gradient(circle,black_30%,transparent_75%)]"
      />

      {/* Top-Left & Bottom-Right Jasmine Branches */}
      <motion.img
        src="./images/floral-branch.png"
        alt=""
        aria-hidden="true"
        style={{ transformOrigin: "top left" }}
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: [0, 1.8, -0.9, 1.4, 0] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-6 -top-4 z-10 w-[145px] sm:w-[175px] h-auto object-contain"
      />
      <motion.img
        src="./images/floral-branch.png"
        alt=""
        aria-hidden="true"
        style={{ transformOrigin: "bottom right" }}
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: [0, -1.8, 0.9, -1.3, 0] }
        }
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-6 -bottom-4 z-10 w-[150px] sm:w-[180px] h-auto -scale-x-100 rotate-12 object-contain"
      />

      {/* Top Intertwined Rings Medallion Header */}
      <DustReveal className="relative z-20 mb-8 flex items-center justify-center gap-3">
        <span className="h-[1px] w-20 sm:w-28 bg-gradient-to-r from-transparent to-[#B08D57]/80" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#B08D57]" />
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B08D57] bg-[#3E4E2B] shadow-md">
          <svg
            width="22"
            height="16"
            viewBox="0 0 26 18"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="9.5" cy="10" r="5.5" stroke="#F5EFE2" strokeWidth="1.3" />
            <circle cx="16.5" cy="10" r="5.5" stroke="#F5EFE2" strokeWidth="1.3" />
            <path d="M12 3 L13 1 L14 3 L13 4.5 Z" fill="#D7C4A0" />
          </svg>
        </div>
        <span className="h-1.5 w-1.5 rotate-45 bg-[#B08D57]" />
        <span className="h-[1px] w-20 sm:w-28 bg-gradient-to-l from-transparent to-[#B08D57]/80" />
      </DustReveal>

      {/* The Groom & The Bride Cards */}
      <div className="relative z-20 mx-auto max-w-[490px] space-y-8 sm:space-y-9">
        <FamilyCard
          badgeLabel="The Groom"
          name={groom.name}
          lineage={`${groom.title} ${groom.fatherName}`}
          showCornerSprig
          delay={0.05}
        />

        <FamilyCard
          badgeLabel="The Bride"
          name={bride.name}
          lineage={`${bride.title} ${bride.fatherName}`}
          delay={0.12}
        />
      </div>
    </section>
  );
}
