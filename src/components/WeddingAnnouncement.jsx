import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "../config/weddingConfig";

/**
 * Section 04 — Wedding Announcement
 * Editorial invitation message expressing gratitude and joy.
 */
export function WeddingAnnouncement() {
  const prefersReducedMotion = useReducedMotion();
  const { announcementHeading, announcementBody } = weddingConfig.invitation;

  return (
    <section
      id="announcement"
      aria-label="Wedding Announcement"
      className="relative py-10 sm:py-16 px-4 sm:px-6"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#B08D57] font-medium mb-3">
          Save the Date
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-semibold text-[#302321] leading-tight">
          {announcementHeading || "Two Hearts, One Beautiful Beginning"}
        </h2>
        <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#56352F]">
          {announcementBody}
        </p>
      </motion.div>
    </section>
  );
}
