import React from "react";
import { weddingConfig } from "../config/weddingConfig";
import { DustReveal } from "./DustReveal";
import { OrnamentalDivider } from "./Ornaments";

/**
 * Minimal luxury closing caption at the end of the invitation.
 */
export function ClosingCaption() {
  const { invitation, groom, bride } = weddingConfig;

  return (
    <footer
      aria-label="Closing Invitation Caption"
      className="relative py-12 sm:py-16 px-5 sm:px-8 text-center"
    >
      <DustReveal className="mx-auto max-w-md">
        <OrnamentalDivider variant="burgundy" className="mt-0 mb-7" />

        <p className="font-serif text-xl sm:text-2xl italic text-[#56352F]">
          {invitation.closingCaption || "Hope to see you there"}
        </p>

        <p className="mt-3 font-couple text-[48px] sm:text-[56px] font-normal leading-tight crimson-foil-text">
          {invitation.closingCouple || `${groom.name} & ${bride.name}`}
        </p>

        <p className="mt-2.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.24em] text-[#7A111B]">
          {invitation.closingDate || "Sunday · 17 January 2027"}
        </p>
      </DustReveal>
    </footer>
  );
}
