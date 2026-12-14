import React from "react";
import { RotateCcw } from "lucide-react";
import { weddingConfig } from "../config/weddingConfig";

/**
 * Editorial footer with quick section links and option to replay the wax seal intro.
 */
export function Footer({ onReplayEnvelope }) {
  const { groom, bride, walima, gallery, rsvp } = weddingConfig;

  return (
    <footer className="border-t border-[#D7C4A0]/60 bg-[#EAE0CC]/45 py-12 px-4 sm:px-6 text-center">
      <div className="mx-auto max-w-4xl">
        <p className="font-serif text-2xl font-semibold text-[#302321]">
          {groom.name} <span className="italic text-[#7B263A]">&amp;</span>{" "}
          {bride.name}
        </p>

        <nav
          aria-label="Footer navigation"
          className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.18em] text-[#56352F]"
        >
          <a href="#bismillah" className="hover:text-[#7B263A] transition-colors">
            Bismillah
          </a>
          <a href="#couple" className="hover:text-[#7B263A] transition-colors">
            Couple
          </a>
          <a href="#nikah" className="hover:text-[#7B263A] transition-colors">
            Nikah
          </a>
          {walima?.enabled && (
            <a href="#walima" className="hover:text-[#7B263A] transition-colors">
              Walima
            </a>
          )}
          <a href="#venue" className="hover:text-[#7B263A] transition-colors">
            Venue
          </a>
          {gallery?.enabled && gallery?.images?.length > 0 && (
            <a href="#gallery" className="hover:text-[#7B263A] transition-colors">
              Gallery
            </a>
          )}
          {rsvp?.enabled && (
            <a href="#rsvp" className="hover:text-[#7B263A] transition-colors">
              RSVP
            </a>
          )}
        </nav>

        {onReplayEnvelope && (
          <div className="mt-7">
            <button
              type="button"
              onClick={onReplayEnvelope}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#B08D57]/55 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#56352F] transition hover:border-[#7B263A] hover:text-[#7B263A]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Sealed Envelope
            </button>
          </div>
        )}

        <p className="mt-6 text-[11px] tracking-wider text-[#56352F]/70">
          Crafted with love &amp; duas &middot; Static Luxury E-Invitation
        </p>
      </div>
    </footer>
  );
}
