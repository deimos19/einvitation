import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Clock, MapPin, CalendarPlus, Sparkles } from "lucide-react";
import { weddingConfig } from "../config/weddingConfig";
import { formatWeddingDate, downloadICSFile } from "../utils/weddingHelpers";
import { CornerArabesque } from "./Ornaments";
import { EventCountdown } from "./EventCountdown";

/**
 * Section 05 — Nikah Ceremony
 * Displays date, day, time, optional Hijri date, venue, address,
 * live countdown, and downloadable ICS calendar event.
 */
export function NikahDetails() {
  const prefersReducedMotion = useReducedMotion();
  const { nikah, groom, bride } = weddingConfig;

  if (!nikah?.enabled) return null;

  const formatted = formatWeddingDate(nikah.date);

  const handleAddToCalendar = () => {
    downloadICSFile({
      title: `Nikah Ceremony — ${groom.name} & ${bride.name}`,
      date: nikah.date,
      time: nikah.time,
      venue: nikah.venue,
      address: nikah.address,
      description: `Nikah Ceremony of ${groom.name} & ${bride.name} at ${nikah.venue}.`,
    });
  };

  return (
    <section
      id="nikah"
      aria-label="Nikah Ceremony Details"
      className="relative py-14 sm:py-20 px-4 sm:px-6"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="relative mx-auto rounded-sm border border-[#B08D57]/45 bg-[#FAF6ED]/95 px-5 py-10 sm:px-8 sm:py-12 text-center shadow-[0_20px_50px_-20px_rgba(48,35,33,0.18)]"
      >
        <CornerArabesque position="top-left" className="absolute top-2.5 left-2.5" />
        <CornerArabesque position="top-right" className="absolute top-2.5 right-2.5" />
        <CornerArabesque position="bottom-left" className="absolute bottom-2.5 left-2.5" />
        <CornerArabesque position="bottom-right" className="absolute bottom-2.5 right-2.5" />

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7B263A]/30 bg-[#7B263A]/8 px-4 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-[#7B263A]">
          <Sparkles className="h-3 w-3" />
          {nikah.subtitle || "The Sacred Covenant"}
        </span>

        <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-semibold text-[#302321]">
          {nikah.title || "Nikah Ceremony"}
        </h2>

        {/* Highlighted Date Block */}
        <div className="mt-8 inline-flex flex-col items-center border-y border-[#B08D57]/40 py-5 px-8">
          <span className="text-xs font-medium uppercase tracking-[0.28em] text-[#B08D57]">
            {formatted.dayName}
          </span>
          <div className="mt-1 flex items-baseline gap-2.5 font-serif text-[#302321]">
            <span className="text-2xl sm:text-3xl">{formatted.monthName}</span>
            <span className="text-4xl sm:text-5xl font-semibold text-[#7B263A]">
              {formatted.dayNumber}
            </span>
            <span className="text-2xl sm:text-3xl">{formatted.year}</span>
          </div>
          {nikah.hijriDate && (
            <span className="mt-1.5 text-xs tracking-[0.16em] uppercase text-[#273C32] font-medium">
              {nikah.hijriDate}
            </span>
          )}
        </div>

        {/* Time & Venue Details */}
        <div className="mt-7 grid grid-cols-1 gap-4 text-left mx-auto">
          <div className="flex items-start gap-3.5 rounded-sm border border-[#D7C4A0]/60 bg-[#F5EFE2]/65 p-4">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#7B263A]" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#56352F]/75">
                Ceremony Time
              </p>
              <p className="mt-1 font-serif text-xl font-semibold text-[#302321]">
                {nikah.time}
              </p>
              {nikah.dressCode && (
                <p className="mt-1 text-xs text-[#56352F]/80">
                  Attire: {nikah.dressCode}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-sm border border-[#D7C4A0]/60 bg-[#F5EFE2]/65 p-4">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#7B263A]" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#56352F]/75">
                Venue
              </p>
              <p className="mt-1 font-serif text-lg font-semibold text-[#302321] leading-snug">
                {nikah.venue}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#56352F]/85">
                {nikah.address}
              </p>
            </div>
          </div>
        </div>

        {/* Live Countdown */}
        <EventCountdown date={nikah.date} time={nikah.time} />

        {/* Add to Calendar ICS */}
        <div className="mt-8">
          <button
            type="button"
            onClick={handleAddToCalendar}
            className="inline-flex items-center gap-2 rounded-full border border-[#B08D57] bg-transparent px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#302321] transition-all hover:bg-[#B08D57] hover:text-[#FAF6ED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
          >
            <CalendarPlus className="h-4 w-4" />
            Save Nikah to Calendar (.ics)
          </button>
        </div>
      </motion.div>
    </section>
  );
}
