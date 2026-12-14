import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "../config/weddingConfig";
import { EventCountdown } from "./EventCountdown";

/**
 * Section immediately following the Hero:
 * - Illustrated Bride (left) & Groom (right) with transparent backgrounds
 * - "Two Souls" / "One Destiny"
 * - Horizontal rule (<hr />)
 * - "Dear Friends and Family" / "Join us and celebrate on our big day."
 * - "The Celebration Begins In" + Live Countdown
 */
export function TwoSoulsSection() {
  const prefersReducedMotion = useReducedMotion();
  const { nikah, groom, bride } = weddingConfig;

  return (
    <section
      id="two-souls"
      aria-label="Two Souls One Destiny"
      className="relative py-12 sm:py-16 px-4 sm:px-6 text-center"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="mx-auto max-w-md"
      >
        {/* Couple Illustrations: Girl on Left, Boy on Right */}
        <div className="relative mx-auto mb-7 flex items-end justify-center gap-2 sm:gap-3 pt-2">
          {/* Soft warm floor shadow beneath couple */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 left-1/2 h-4 w-64 -translate-x-1/2 rounded-full bg-[#302321]/18 blur-md"
          />

          <motion.img
            src="./images/bride-character.png"
            alt={`${bride.name} illustration`}
            loading="lazy"
            initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10 h-[235px] sm:h-[265px] w-auto object-contain drop-shadow-[0_8px_14px_rgba(48,35,33,0.16)]"
          />

          <motion.img
            src="./images/groom-character.png"
            alt={`${groom.name} illustration`}
            loading="lazy"
            initial={prefersReducedMotion ? false : { opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10 h-[245px] sm:h-[275px] w-auto object-contain drop-shadow-[0_8px_14px_rgba(48,35,33,0.16)]"
          />
        </div>

        {/* Two Souls / One Destiny */}
        <div className="space-y-1">
          <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.3em] text-[#7B263A]">
            Two Souls
          </p>
          <h2 className="font-script text-4xl sm:text-[44px] font-normal leading-tight gold-foil-text">
            One Destiny
          </h2>
        </div>

        {/* Horizontal Rule */}
        <hr className="mx-auto my-5 h-[1px] w-44 border-0 bg-gradient-to-r from-transparent via-[#B08D57]/80 to-transparent" />

        {/* Dear Friends and Family / Join us */}
        <div className="space-y-1.5">
          <p className="font-serif text-xl sm:text-2xl font-semibold text-[#302321]">
            Dear Friends and Family
          </p>
          <p className="text-sm sm:text-base text-[#56352F] leading-relaxed">
            Join us and celebrate on our big day.
          </p>
        </div>

        {/* The Celebration Begins In + Countdown */}
        <EventCountdown
          date={nikah.date}
          time={nikah.time}
          label="The Celebration Begins In"
        />
      </motion.div>
    </section>
  );
}
