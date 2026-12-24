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
import { OrnamentalDivider, CornerArabesque } from "./Ornaments";

/**
 * Royal Crimson When & Where Section:
 * - Ample top spacing keeps heading clearly below the top mashrabiya arch
 * - 2-option status navbar ("Wedding" first, "Reception" second)
 * - Frosted parchment card with crimson arch tab & dust-to-text event transitions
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
      archTag: "The Nikah",
      badge: nikah.subtitle || "The Sacred Covenant",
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
            archTag: "The Walima",
            badge: walima.subtitle || "A Feast of Gratitude & Joy",
            title: "Reception Celebration",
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
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 px-5 sm:px-8"
    >
      {/* Matching Scenic Crimson Islamic Courtyard & Palm Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src="./images/when-where-bg.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-95"
        />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F6EFE2] via-[#F6EFE2]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F6EFE2] via-[#F6EFE2]/80 to-transparent" />
      </div>

      <div className="relative z-20 mx-auto max-w-[490px]">
        {/* Section Heading (completely visible & clear of top arch) */}
        <DustReveal className="text-center mb-8">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#7A111B]">
            Event Details
          </p>
          <h2 className="mt-2 font-script text-[48px] sm:text-[58px] font-normal leading-tight crimson-foil-text">
            When &amp; Where
          </h2>
          <OrnamentalDivider variant="burgundy" className="mt-4 mb-0" />
        </DustReveal>

        {/* Status Navbar: Wedding (first) & Reception (second) */}
        <DustReveal className="mb-9 flex justify-center">
          <div
            role="tablist"
            aria-label="Select Wedding or Reception event"
            className="inline-flex items-center rounded-full border border-[#7A111B]/45 bg-[#FAF5EA]/90 p-1.5 backdrop-blur-sm"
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
                      ? "text-[#F6EFE2]"
                      : "text-[#56352F] hover:text-[#7A111B]"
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
                      className="absolute inset-0 rounded-full bg-[#7A111B]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </DustReveal>

        {/* Frosted Parchment Event Card with Crimson Arch Crest */}
        <DustReveal delay={0.08}>
          <div className="relative pt-5">
            <div className="relative rounded-2xl border-[1.5px] border-[#7A111B]/60 bg-[#FAF5EA]/90 px-6 pt-14 pb-9 sm:px-8 sm:pt-16 sm:pb-10 text-center backdrop-blur-[4px]">
              <div className="pointer-events-none absolute inset-1.5 rounded-[12px] border border-[#B08D57]/30" />
              <CornerArabesque
                position="top-left"
                className="absolute top-3 left-3 opacity-60"
              />
              <CornerArabesque
                position="top-right"
                className="absolute top-3 right-3 opacity-60"
              />
              <CornerArabesque
                position="bottom-left"
                className="absolute bottom-3 left-3 opacity-60"
              />
              <CornerArabesque
                position="bottom-right"
                className="absolute bottom-3 right-3 opacity-60"
              />

              {/* Top Royal Crimson Arch Tab */}
              <div className="absolute left-1/2 -top-4 -translate-x-1/2 z-20 flex items-center justify-center w-[210px] sm:w-[235px] h-[38px]">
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
                <div className="relative z-10 flex items-center justify-center gap-2 pt-1">
                  <span className="h-[1px] w-3.5 bg-[#D7C4A0]/75" />
                  <span className="text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.24em] text-[#F6EFE2]">
                    {activeEvent.archTag}
                  </span>
                  <span className="h-[1px] w-3.5 bg-[#D7C4A0]/75" />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEvent.id}
                  role="tabpanel"
                  aria-label={`${activeEvent.label} details`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 12, scale: 0.96 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8, scale: 0.97 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.15 : 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative z-10"
                >
                  {!prefersReducedMotion && (
                    <motion.div
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 1.18 }}
                      animate={{ opacity: [0, 0.9, 0], scale: 0.65 }}
                      transition={{ duration: 0.85, ease: "easeOut" }}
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

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7A111B]/25 bg-[#7A111B]/8 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A111B]">
                    <Sparkles className="h-3 w-3 text-[#B08D57]" />
                    {activeEvent.badge}
                  </span>

                  <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#302321]">
                    {activeEvent.title}
                  </h3>

                  <div className="mt-6 border-y border-[#7A111B]/25 py-5 space-y-2">
                    <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#7A111B]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{formatted.dayName}</span>
                    </div>

                    <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#302321]">
                      {formatted.monthName}{" "}
                      {parseInt(formatted.dayNumber, 10)}, {formatted.year}
                    </p>

                    {activeEvent.hijriDate && (
                      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#7A111B]">
                        {activeEvent.hijriDate}
                      </p>
                    )}

                    <div className="pt-1 flex items-center justify-center gap-1.5 text-sm font-medium text-[#56352F]">
                      <Clock className="h-4 w-4 text-[#B08D57]" />
                      <span>{activeEvent.timeDisplay || activeEvent.time}</span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-1.5">
                    <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A7438]">
                      <MapPin className="h-3.5 w-3.5 text-[#7A111B]" />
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

                  <div className="mt-6 flex flex-col items-center">
                    <div className="rounded-lg border border-[#7A111B]/35 bg-white p-2.5">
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

                  <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={activeEvent.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#C29B59] bg-[#7A111B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6EFE2] transition-colors hover:bg-[#5D0C14] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      Get Directions
                    </a>

                    <button
                      type="button"
                      onClick={handleSaveCalendar}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#7A111B]/55 bg-[#FAF5EA]/70 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#7A111B] transition-colors hover:bg-[#7A111B] hover:text-[#F6EFE2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" />
                      Save Date (.ics)
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </DustReveal>
      </div>
    </section>
  );
}
