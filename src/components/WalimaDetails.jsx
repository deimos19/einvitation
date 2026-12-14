import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Clock, MapPin, CalendarPlus, Utensils } from "lucide-react";
import { weddingConfig } from "../config/weddingConfig";
import { formatWeddingDate, downloadICSFile } from "../utils/weddingHelpers";
import { CornerArabesque } from "./Ornaments";

/**
 * Section 06 — Walima Reception
 * Automatically hidden when weddingConfig.walima.enabled is false.
 */
export function WalimaDetails() {
  const prefersReducedMotion = useReducedMotion();
  const { walima, groom, bride } = weddingConfig;

  if (!walima?.enabled) return null;

  const formatted = formatWeddingDate(walima.date);

  const handleAddToCalendar = () => {
    downloadICSFile({
      title: `Walima Reception — ${groom.name} & ${bride.name}`,
      date: walima.date,
      time: walima.time,
      venue: walima.venue,
      address: walima.address,
      description: `Walima Reception celebrating ${groom.name} & ${bride.name} at ${walima.venue}.`,
    });
  };

  return (
    <section
      id="walima"
      aria-label="Walima Reception Details"
      className="relative py-10 sm:py-16 px-4 sm:px-6"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="relative mx-auto rounded-sm border border-[#273C32]/30 bg-gradient-to-b from-[#FAF6ED] to-[#F3ECE0] px-5 py-10 sm:px-8 sm:py-12 text-center shadow-[0_20px_50px_-20px_rgba(39,60,50,0.14)]"
      >
        <CornerArabesque position="top-left" className="absolute top-2.5 left-2.5" />
        <CornerArabesque position="top-right" className="absolute top-2.5 right-2.5" />
        <CornerArabesque position="bottom-left" className="absolute bottom-2.5 left-2.5" />
        <CornerArabesque position="bottom-right" className="absolute bottom-2.5 right-2.5" />

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#273C32]/30 bg-[#273C32]/10 px-4 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-[#273C32]">
          <Utensils className="h-3 w-3" />
          {walima.subtitle || "A Feast of Gratitude & Joy"}
        </span>

        <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-semibold text-[#302321]">
          {walima.title || "Walima Reception"}
        </h2>

        <div className="mt-8 inline-flex flex-col items-center border-y border-[#B08D57]/40 py-5 px-8">
          <span className="text-xs font-medium uppercase tracking-[0.28em] text-[#273C32]">
            {formatted.dayName}
          </span>
          <div className="mt-1 flex items-baseline gap-2.5 font-serif text-[#302321]">
            <span className="text-2xl sm:text-3xl">{formatted.monthName}</span>
            <span className="text-4xl sm:text-5xl font-semibold text-[#273C32]">
              {formatted.dayNumber}
            </span>
            <span className="text-2xl sm:text-3xl">{formatted.year}</span>
          </div>
          {walima.hijriDate && (
            <span className="mt-1.5 text-xs tracking-[0.16em] uppercase text-[#56352F] font-medium">
              {walima.hijriDate}
            </span>
          )}
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 text-left mx-auto">
          <div className="flex items-start gap-3.5 rounded-sm border border-[#D7C4A0]/60 bg-[#FAF6ED]/80 p-4">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#273C32]" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#56352F]/75">
                Reception Time
              </p>
              <p className="mt-1 font-serif text-xl font-semibold text-[#302321]">
                {walima.time}
              </p>
              {walima.dressCode && (
                <p className="mt-1 text-xs text-[#56352F]/80">
                  Attire: {walima.dressCode}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-sm border border-[#D7C4A0]/60 bg-[#FAF6ED]/80 p-4">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#273C32]" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#56352F]/75">
                Venue
              </p>
              <p className="mt-1 font-serif text-lg font-semibold text-[#302321] leading-snug">
                {walima.venue}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#56352F]/85">
                {walima.address}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={handleAddToCalendar}
            className="inline-flex items-center gap-2 rounded-full border border-[#273C32] bg-transparent px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#273C32] transition-all hover:bg-[#273C32] hover:text-[#FAF6ED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#273C32]"
          >
            <CalendarPlus className="h-4 w-4" />
            Save Walima to Calendar (.ics)
          </button>
        </div>
      </motion.div>
    </section>
  );
}
