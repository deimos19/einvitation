import React from "react";
import { weddingConfig } from "../config/weddingConfig";
import { DustReveal } from "./DustReveal";

/**
 * Section 04 — Wedding Announcement
 * Editorial invitation message expressing gratitude and joy.
 */
export function WeddingAnnouncement() {
  const { announcementHeading, announcementBody } = weddingConfig.invitation;

  return (
    <section
      id="announcement"
      aria-label="Wedding Announcement"
      className="relative py-10 sm:py-16 px-4 sm:px-6"
    >
      <DustReveal className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#B08D57] font-medium mb-3">
          Save the Date
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-semibold text-[#302321] leading-tight">
          {announcementHeading || "Two Hearts, One Beautiful Beginning"}
        </h2>
        <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#56352F]">
          {announcementBody}
        </p>
      </DustReveal>
    </section>
  );
}
