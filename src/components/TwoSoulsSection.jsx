import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "../config/weddingConfig";
import { EventCountdown } from "./EventCountdown";

const AMBIENT_PETALS = [
  { id: 1, left: "5%", top: "33%", rotate: -25, size: 10 },
  { id: 2, left: "92%", top: "28%", rotate: 35, size: 11 },
  { id: 3, left: "89%", top: "48%", rotate: -18, size: 10 },
  { id: 4, left: "54%", top: "53%", rotate: 42, size: 9 },
  { id: 5, left: "66%", top: "55%", rotate: -32, size: 10 },
];

function ScenicBackdropAndWind({ reducedMotion }) {
  return (
    <>
      {/* Static Scenic Backwaters + Crimson-Gold Scalloped Arch Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src="./images/two-souls-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-top opacity-95"
        />
        <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#F6EFE2] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F6EFE2] via-[#F6EFE2]/80 to-transparent" />
      </div>

      {/* Left Hanging Brass Lantern (clear of left heading) */}
      <motion.div
        aria-hidden="true"
        style={{ transformOrigin: "top center" }}
        animate={reducedMotion ? undefined : { rotate: [-2.0, 2.2, -2.0] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[3%] sm:left-[4%] top-0 z-20 h-[120px] sm:h-[148px] w-auto"
      >
        <div className="relative h-full w-auto">
          <img
            src="./images/brass-lantern.png"
            alt=""
            className="h-full w-auto object-contain drop-shadow-[0_6px_12px_rgba(48,35,33,0.18)]"
          />
          {!reducedMotion && (
            <motion.span
              animate={{ opacity: [0.25, 0.55, 0.25] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 bottom-[18%] -translate-x-1/2 h-11 w-11 rounded-full bg-[radial-gradient(circle,rgba(244,196,95,0.55)_0%,transparent_72%)] blur-[3px]"
            />
          )}
        </div>
      </motion.div>

      {/* Right Hanging Brass Lantern */}
      <motion.div
        aria-hidden="true"
        style={{ transformOrigin: "top center" }}
        animate={reducedMotion ? undefined : { rotate: [2.0, -2.3, 2.0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[2.5%] sm:right-[3.5%] top-0 z-20 h-[125px] sm:h-[155px] w-auto"
      >
        <div className="relative h-full w-auto">
          <img
            src="./images/brass-lantern.png"
            alt=""
            className="h-full w-auto object-contain drop-shadow-[0_6px_12px_rgba(48,35,33,0.18)]"
          />
          {!reducedMotion && (
            <motion.span
              animate={{ opacity: [0.22, 0.52, 0.22] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 bottom-[18%] -translate-x-1/2 h-11 w-11 rounded-full bg-[radial-gradient(circle,rgba(244,196,95,0.55)_0%,transparent_72%)] blur-[3px]"
            />
          )}
        </div>
      </motion.div>

      {/* Top-Left Crimson Rose Branch (gentle wind sway, clear of heading) */}
      <motion.img
        src="./images/floral-branch.png"
        alt=""
        aria-hidden="true"
        style={{ transformOrigin: "top left" }}
        animate={
          reducedMotion
            ? undefined
            : { rotate: [0, 2.1, -1.0, 1.5, 0], x: [0, 2.5, -1, 0] }
        }
        transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-5 -top-4 z-20 w-[135px] sm:w-[170px] h-auto object-contain drop-shadow-[0_4px_10px_rgba(48,35,33,0.14)]"
      />

      {/* Right-Bottom Crimson Rose Branch (gentle wind sway) */}
      <motion.img
        src="./images/floral-branch.png"
        alt=""
        aria-hidden="true"
        style={{ transformOrigin: "bottom right" }}
        animate={
          reducedMotion
            ? undefined
            : { rotate: [0, -2.0, 1.1, -1.4, 0], x: [0, -2.5, 1, 0] }
        }
        transition={{ duration: 7.4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-7 bottom-[18%] z-20 w-[130px] sm:w-[168px] h-auto -scale-x-100 rotate-12 object-contain drop-shadow-[0_4px_10px_rgba(48,35,33,0.14)]"
      />

      {/* Subtle Scattered Crimson Rose Petals */}
      {AMBIENT_PETALS.map((p) => (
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
            reducedMotion
              ? undefined
              : { y: [0, 3, 0], rotate: [p.rotate, p.rotate + 8, p.rotate] }
          }
          transition={{
            duration: 5 + p.id,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute z-10 opacity-80"
        >
          <path
            d="M2 8 C5 2, 13 1, 18 6 C15 12, 7 13, 2 8 Z"
            fill="#8B131F"
          />
        </motion.svg>
      ))}
    </>
  );
}

function ArchCrestDivider({ reducedMotion }) {
  return (
    <motion.div
      initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, delay: 0.9, ease: "easeOut" }}
      className="mx-auto mt-1 mb-5 flex w-[82%] max-w-md items-center justify-center gap-2 origin-center"
    >
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#7A111B]/65" />
      <svg
        width="34"
        height="16"
        viewBox="0 0 34 16"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M2 14 L8 14 L8 9 C8 5 13 3 17 1 C21 3 26 5 26 9 L26 14 L32 14"
          stroke="#7A111B"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="17" cy="8.5" r="1.5" fill="#B08D57" fillOpacity="0.9" />
      </svg>
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#7A111B]/65" />
    </motion.div>
  );
}

/**
 * Royal Crimson "Two Souls / One Destiny" section:
 * - "Two Souls" & "One Destiny" heading positioned cleanly in the open left column
 *   with zero overlap against the top-left lantern/flowers or bride character.
 */
export function TwoSoulsSection() {
  const prefersReducedMotion = useReducedMotion();
  const { nikah, groom, bride } = weddingConfig;

  const dustMotes = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${8 + ((i * 21) % 84)}%`,
        top: `${10 + ((i * 29) % 80)}%`,
        size: (i % 3) + 2.5,
      })),
    []
  );

  return (
    <section
      id="two-souls"
      aria-label="Two Souls One Destiny"
      className="relative overflow-hidden py-14 sm:py-18 px-4 sm:px-7 text-center"
    >
      <ScenicBackdropAndWind reducedMotion={!!prefersReducedMotion} />

      <div className="relative z-30 mx-auto w-full">
        {/* Choreography Stage (10 : 9.2 ratio) */}
        <div className="relative mx-auto w-full aspect-[10/9.2] overflow-visible">
          {/* Soft floor glow under the couple */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[5%] right-[1%] h-5 w-[56%] rounded-full bg-[#302321]/14 blur-md"
          />

          {/* Girl (z-10) - glides smoothly left -> right beside Boy via GPU transform */}
          <motion.img
            src="./images/bride-character.png"
            alt={`${bride.name} illustration`}
            initial={
              prefersReducedMotion ? false : { x: "-115%", opacity: 0.85 }
            }
            whileInView={{ x: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute left-[49%] bottom-[8%] z-10 h-[76%] w-auto object-contain drop-shadow-[0_10px_18px_rgba(48,35,33,0.18)]"
          />

          {/* Boy (z-20, overlaps bride slightly) - stands on right */}
          <motion.img
            src="./images/groom-character.png"
            alt={`${groom.name} illustration`}
            initial={prefersReducedMotion ? false : { opacity: 0.85 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="pointer-events-none absolute right-[2%] bottom-[8%] z-20 h-[87%] w-auto object-contain drop-shadow-[0_10px_18px_rgba(48,35,33,0.2)]"
          />

          {/* "Two Souls" & "One Destiny" Heading: completely visible & clear of characters/lantern */}
          <div className="pointer-events-none absolute left-[4%] sm:left-[5%] top-[38%] z-30 w-[43%] -translate-y-1/2 text-center">
            <motion.p
              initial={prefersReducedMotion ? false : { x: -40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#7A111B]"
            >
              Two Souls
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.85,
                delay: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-3 sm:mt-4 flex flex-col items-center"
            >
              <h2 className="font-script text-[clamp(2rem,7.2vw,2.95rem)] font-normal leading-tight crimson-foil-text whitespace-nowrap">
                One Destiny
              </h2>
              <svg
                width="112"
                height="10"
                viewBox="0 0 120 10"
                fill="none"
                aria-hidden="true"
                className="mt-1 opacity-85"
              >
                <path
                  d="M4 6 C36 2, 78 2, 116 6"
                  stroke="#B08D57"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Mihrab-crested Divider */}
        <ArchCrestDivider reducedMotion={!!prefersReducedMotion} />

        {/* "Dear Friends and Family" Dust-Transform Portion */}
        <div className="relative mx-auto max-w-md py-1">
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 1.18 }}
              whileInView={{ opacity: [0, 0.9, 0], scale: 0.65 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.05, delay: 0.95, ease: "easeOut" }}
              className="pointer-events-none absolute -inset-x-6 -top-2 -bottom-6"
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
          )}

          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 12, scale: 0.95 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.85,
              delay: 0.95,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="space-y-1.5"
          >
            <p className="font-serif text-2xl sm:text-[32px] font-semibold text-[#7A111B]">
              Dear Friends and Family
            </p>
            <p className="text-sm sm:text-base text-[#56352F] leading-relaxed">
              Join us and celebrate on our big day.
            </p>
          </motion.div>
        </div>

        {/* "The Celebration Begins In" Countdown */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.8,
            delay: 1.15,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <EventCountdown
            date={nikah.date}
            time={nikah.time}
            label="The Celebration Begins In"
          />
        </motion.div>
      </div>
    </section>
  );
}
