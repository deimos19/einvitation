import React, { useState, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  Navigation,
  CalendarPlus,
  Sparkles,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { weddingConfig } from "../config/weddingConfig";
import { formatWeddingDate, downloadICSFile } from "../utils/weddingHelpers";
import { DustReveal } from "./DustReveal";
import { OrnamentalDivider } from "./Ornaments";

/**
 * When & Where Section:
 * Features a 2-option status navbar ("Wedding" first, "Reception" second).
 * Switching tabs fades out the card contents and materializes the new event text
 * via a golden dust-to-text animation.
 */
export function WhenWhereSection() {
  const prefersReducedMotion = useReducedMotion();
  const { nikah, walima, groom, bride } = weddingConfig;

  const [activeTab, setActiveTab] = useState("wedding");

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

  const tabs = [
    {
      id: "wedding",
      label: "Wedding",
      badge: nikah.subtitle || "The Sacred Nikah",
      title: "Wedding Ceremony",
      date: nikah.date,
      time: nikah.time,
      timeDisplay: nikah.timeDisplay || nikah.time,
      hijriDate: nikah.hijriDate,
      venue: nikah.venue,
      city: nikah.city,
      address: nikah.address,
      dressCode: nikah.dressCode,
      mapsUrl:
        nikah.mapsUrl ||
        `https://maps.google.com/?q=${encodeURIComponent(
          `${nikah.venue} ${nikah.address}`
        )}`,
    },
    ...(walima?.enabled
      ? [
          {
            id: "reception",
            label: "Reception",
            badge: walima.subtitle || "Walima Celebration",
            title: "Reception Dinner",
            date: walima.date,
            time: walima.time,
            timeDisplay: walima.timeDisplay || walima.time,
            hijriDate: walima.hijriDate,
            venue: walima.venue,
            city: walima.city,
            address: walima.address,
            dressCode: walima.dressCode,
            mapsUrl:
              walima.mapsUrl ||
              `https://maps.google.com/?q=${encodeURIComponent(
                `${walima.venue} ${walima.address}`
              )}`,
          },
        ]
      : []),
  ];

  const activeEvent = tabs.find((t) => t.id === activeTab) || tabs[0];
  const formatted = formatWeddingDate(activeEvent.date);

  const handleSaveCalendar = () => {
    downloadICSFile({
      title: `${activeEvent.title} — ${groom.heroName || groom.name} & ${
        bride.heroName || bride.name
      }`,
      date: activeEvent.date,
      time: activeEvent.time,
      venue: activeEvent.venue,
      address: activeEvent.address,
      description: `${activeEvent.title} celebrating ${
        groom.heroName || groom.name
      } & ${bride.heroName || bride.name}.`,
    });
  };

  return (
    <section
      id="when-where"
      aria-label="When and Where"
      className="relative overflow-hidden py-14 sm:py-18 px-5 sm:px-8"
    >
      <div className="relative z-10 mx-auto max-w-[490px]">
        {/* Section Heading */}
        <DustReveal className="text-center mb-8">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#7B263A]">
            Event Details
          </p>
          <h2 className="mt-2 font-script text-[48px] sm:text-[58px] font-normal leading-none gold-foil-text">
            When &amp; Where
          </h2>
          <OrnamentalDivider className="mt-4 mb-0" />
        </DustReveal>

        {/* Status Navbar: Wedding (first) & Reception (second) */}
        <DustReveal className="mb-7 flex justify-center">
          <div
            role="tablist"
            aria-label="Select Wedding or Reception event"
            className="inline-flex items-center rounded-full border border-[#B08D57]/60 bg-[#FAF6ED] p-1.5"
          >
            {tabs.map((tab) => {
              const isSelected = tab.id === activeEvent.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative rounded-full px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
                    isSelected
                      ? "text-[#F5EFE2]"
                      : "text-[#56352F] hover:text-[#7B263A]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="whenWhereStatusPill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 30 }
                      }
                      className="absolute inset-0 rounded-full bg-[#3E4E2B]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </DustReveal>

        {/* Event Details Card with Fade-Out & Dust-to-Text Transition */}
        <DustReveal delay={0.08}>
          <div className="relative overflow-hidden rounded-2xl border-[1.5px] border-[#B08D57]/80 bg-gradient-to-b from-[#FBF7EE] to-[#F3EBD8] px-6 py-8 sm:px-8 sm:py-10 text-center">
            <div className="pointer-events-none absolute inset-1.5 rounded-[12px] border border-[#B08D57]/25" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeEvent.id}
                role="tabpanel"
                aria-label={`${activeEvent.label} details`}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 10, scale: 0.96, filter: "blur(12px)" }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -6, scale: 0.97, filter: "blur(8px)" }
                }
                transition={{
                  duration: prefersReducedMotion ? 0.15 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10"
              >
                {/* Bursting Golden Dust Motes on Transition */}
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 1.2 }}
                    animate={{ opacity: [0, 0.9, 0], scale: 0.65 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="pointer-events-none absolute inset-0"
                  >
                    {dustMotes.map((m) => (
                      <span
                        key={m.id}
                        style={{
                          left: m.left,
                          top: m.top,
                          width: m.size,
                          height: m.size,
                        }}
                        className="absolute rounded-full bg-[#C9A66B] shadow-[0_0_8px_rgba(176,141,87,0.85)]"
                      />
                    ))}
                  </motion.div>
                )}

                {/* Event Subtitle Badge */}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B08D57]/45 bg-[#3E4E2B]/10 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3E4E2B]">
                  <Sparkles className="h-3 w-3 text-[#B08D57]" />
                  {activeEvent.badge}
                </span>

                <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#302321]">
                  {activeEvent.title}
                </h3>

                {/* Highlighted Date & Time */}
                <div className="mt-6 border-y border-[#B08D57]/35 py-5 space-y-2">
                  <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#7B263A]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{formatted.dayName}</span>
                  </div>

                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#302321]">
                    {formatted.monthName} {parseInt(formatted.dayNumber, 10)},{" "}
                    {formatted.year}
                  </p>

                  {activeEvent.hijriDate && (
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#3E4E2B]">
                      {activeEvent.hijriDate}
                    </p>
                  )}

                  <div className="pt-1 flex items-center justify-center gap-1.5 text-sm font-medium text-[#56352F]">
                    <Clock className="h-4 w-4 text-[#B08D57]" />
                    <span>{activeEvent.timeDisplay || activeEvent.time}</span>
                  </div>
                </div>

                {/* Venue & Address */}
                <div className="mt-6 space-y-1.5">
                  <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A7438]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Venue</span>
                  </div>
                  <p className="font-serif text-xl sm:text-2xl font-semibold text-[#302321]">
                    {activeEvent.venue}
                    {activeEvent.city ? ` • ${activeEvent.city}` : ""}
                  </p>
                  {activeEvent.address && (
                    <p className="mx-auto max-w-sm text-xs sm:text-sm leading-relaxed text-[#56352F]">
                      {activeEvent.address}
                    </p>
                  )}
                  {activeEvent.dressCode && (
                    <p className="pt-1 text-xs italic text-[#56352F]/80">
                      Attire: {activeEvent.dressCode}
                    </p>
                  )}
                </div>

                {/* Locally Generated Venue QR Code */}
                <div className="mt-6 flex flex-col items-center">
                  <div className="rounded-lg border border-[#B08D57]/50 bg-white p-2.5">
                    <QRCodeSVG
                      value={activeEvent.mapsUrl}
                      size={112}
                      bgColor="#FFFFFF"
                      fgColor="#302321"
                      level="M"
                      includeMargin={false}
                    />
                  </div>
                  <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#56352F]/75">
                    Scan for {activeEvent.label} Directions
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={activeEvent.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#3E4E2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5EFE2] transition-colors hover:bg-[#2F3C20] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    Get Directions
                  </a>

                  <button
                    type="button"
                    onClick={handleSaveCalendar}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#B08D57] bg-transparent px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#302321] transition-colors hover:bg-[#B08D57] hover:text-[#FAF6ED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                    Save Date (.ics)
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </DustReveal>
      </div>
    </section>
  );
}
