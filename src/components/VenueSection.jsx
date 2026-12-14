import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { MapPin, Navigation, ExternalLink, QrCode } from "lucide-react";
import { weddingConfig } from "../config/weddingConfig";
import { OrnamentalDivider } from "./Ornaments";

/**
 * Section 07 — Venue
 * Displays location card(s), decorative architectural map preview,
 * Google Maps direction links, and locally generated QR code via qrcode.react.
 */
export function VenueSection() {
  const prefersReducedMotion = useReducedMotion();
  const { nikah, walima } = weddingConfig;

  const venues = [];
  if (nikah?.enabled) {
    venues.push({
      key: "nikah",
      label: "Nikah Venue",
      venue: nikah.venue,
      address: nikah.address,
      mapsUrl:
        nikah.mapsUrl ||
        `https://maps.google.com/?q=${encodeURIComponent(
          `${nikah.venue} ${nikah.address}`
        )}`,
      accent: "#7B263A",
    });
  }
  if (walima?.enabled) {
    venues.push({
      key: "walima",
      label: "Walima Venue",
      venue: walima.venue,
      address: walima.address,
      mapsUrl:
        walima.mapsUrl ||
        `https://maps.google.com/?q=${encodeURIComponent(
          `${walima.venue} ${walima.address}`
        )}`,
      accent: "#273C32",
    });
  }

  const [selectedKey, setSelectedKey] = useState(venues[0]?.key || "nikah");

  if (venues.length === 0) return null;

  const activeVenue =
    venues.find((v) => v.key === selectedKey) || venues[0];

  return (
    <section
      id="venue"
      aria-label="Venue & Directions"
      className="relative py-16 sm:py-24 px-4 sm:px-6"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="mx-auto max-w-4xl"
      >
        <div className="text-center mb-10">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#B08D57] font-medium">
            Location &amp; Navigation
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#302321]">
            Venue &amp; Directions
          </h2>
          <OrnamentalDivider className="mt-4" />
        </div>

        {/* Venue switcher when both Nikah & Walima are enabled */}
        {venues.length > 1 && (
          <div className="mb-8 flex justify-center gap-3">
            {venues.map((v) => {
              const isSelected = v.key === activeVenue.key;
              return (
                <button
                  key={v.key}
                  type="button"
                  onClick={() => setSelectedKey(v.key)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
                    isSelected
                      ? "bg-[#7B263A] text-[#FAF6ED] shadow-sm"
                      : "border border-[#B08D57]/45 bg-[#FAF6ED] text-[#56352F] hover:border-[#7B263A]/60"
                  }`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Location Card */}
        <div className="overflow-hidden rounded-sm border border-[#B08D57]/45 bg-[#FAF6ED] shadow-[0_20px_50px_-20px_rgba(48,35,33,0.18)]">
          <div className="grid grid-cols-1">
            {/* Top: Decorative Map Preview Illustration & Address */}
            <div className="flex flex-col justify-between p-5 sm:p-7">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7B263A]">
                  <MapPin className="h-3.5 w-3.5" />
                  {activeVenue.label}
                </span>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#302321]">
                  {activeVenue.venue}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#56352F]">
                  {activeVenue.address}
                </p>
              </div>

              {/* Decorative Minimal Map Preview Illustration (No Map API) */}
              <div
                aria-hidden="true"
                className="relative my-6 h-36 sm:h-40 w-full overflow-hidden rounded-sm border border-[#D7C4A0]/70 bg-[#F5EFE2]"
              >
                <svg
                  viewBox="0 0 420 160"
                  preserveAspectRatio="xMidYMid slice"
                  className="h-full w-full"
                >
                  {/* Stylized cartographic roads */}
                  <g stroke="#D7C4A0" strokeWidth="1.2" fill="none" opacity="0.75">
                    <path d="M0 40 Q120 55 220 35 T420 50" />
                    <path d="M0 110 Q140 90 250 120 T420 100" />
                    <path d="M85 0 Q105 80 75 160" />
                    <path d="M310 0 Q290 80 330 160" />
                    <circle cx="210" cy="80" r="34" strokeDasharray="3 3" stroke="#B08D57" />
                    <circle cx="210" cy="80" r="56" strokeOpacity="0.4" />
                  </g>
                  {/* Gold destination pin */}
                  <g transform="translate(210, 74)">
                    <circle cx="0" cy="0" r="14" fill="#7B263A" fillOpacity="0.14" />
                    <path
                      d="M0 -18 C-7 -18 -12 -12 -12 -5 C-12 5 0 16 0 16 C0 16 12 5 12 -5 C12 -12 7 -18 0 -18 Z"
                      fill="#7B263A"
                      stroke="#FAF6ED"
                      strokeWidth="1.5"
                    />
                    <circle cx="0" cy="-6" r="4" fill="#F5EFE2" />
                  </g>
                </svg>
                <span className="absolute bottom-2.5 right-3 rounded-full bg-[#FAF6ED]/90 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] text-[#56352F] border border-[#D7C4A0]">
                  Map Preview
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={activeVenue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#7B263A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF6ED] transition-all hover:bg-[#5C1A29] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Get Directions
                </a>
                <a
                  href={activeVenue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#B08D57]/60 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#56352F] transition-all hover:border-[#7B263A] hover:text-[#7B263A]"
                >
                  Open Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Bottom: Locally Generated QR Code Panel */}
            <div className="flex flex-col items-center justify-center border-t border-[#D7C4A0]/60 bg-[#F5EFE2]/70 p-6 sm:p-7 text-center">
              <div className="rounded-sm border border-[#B08D57]/55 bg-white p-4 shadow-sm">
                <QRCodeSVG
                  value={activeVenue.mapsUrl}
                  size={156}
                  bgColor="#FFFFFF"
                  fgColor="#302321"
                  level="M"
                  includeMargin={false}
                />
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#7B263A]">
                <QrCode className="h-3.5 w-3.5" />
                Scan for Directions
              </div>
              <p className="mt-1.5 max-w-[200px] text-xs leading-relaxed text-[#56352F]/80">
                Point your phone camera here to open {activeVenue.label.toLowerCase()} in Google Maps.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
