import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { weddingConfig } from "../config/weddingConfig";
import { DustReveal } from "./DustReveal";
import { OrnamentalDivider } from "./Ornaments";

/**
 * Our Story Section — Vertical Islamic luxury stationery timeline
 * positioned directly below the Couple section.
 */
export function OurStorySection() {
  const prefersReducedMotion = useReducedMotion();
  const { story } = weddingConfig;

  if (!story?.enabled || !story?.milestones?.length) return null;

  return (
    <section
      id="our-story"
      aria-label="Our Story"
      className="relative overflow-hidden py-14 sm:py-18 px-5 sm:px-8"
    >
      {/* Subtle geometric lattice corner accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 top-10 h-52 w-52 rotate-12 islamic-lattice-bg opacity-40 [mask-image:radial-gradient(circle,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-14 bottom-10 h-52 w-52 -rotate-12 islamic-lattice-bg opacity-40 [mask-image:radial-gradient(circle,black_30%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-[490px]">
        {/* Section Heading */}
        <DustReveal className="text-center mb-10">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#7B263A]">
            {story.eyebrow || "Written in Qadr"}
          </p>
          <h2 className="mt-2 font-script text-[48px] sm:text-[58px] font-normal leading-none gold-foil-text">
            {story.heading || "Our Story"}
          </h2>
          {story.subheading && (
            <p className="mt-2.5 font-serif text-base sm:text-lg italic text-[#56352F]">
              {story.subheading}
            </p>
          )}
          <OrnamentalDivider className="mt-5 mb-0" />
        </DustReveal>

        {/* Vertical Timeline */}
        <div className="relative pl-8 sm:pl-10">
          {/* Continuous Gold Timeline Spine */}
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute left-[11px] sm:left-[13px] top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-[#B08D57]/25 via-[#B08D57]/80 to-[#B08D57]/25"
          />

          <div className="space-y-6 sm:space-y-7">
            {story.milestones.map((item, idx) => (
              <div key={item.chapter || idx} className="relative">
                {/* Diamond Node Marker on the Spine */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[26px] sm:-left-[32px] top-6 flex h-5 w-5 items-center justify-center"
                >
                  <span className="h-3 w-3 rotate-45 border border-[#B08D57] bg-[#3E4E2B]" />
                </span>

                {/* Milestone Card */}
                <DustReveal delay={idx * 0.08}>
                  <article className="relative rounded-xl border border-[#B08D57]/60 bg-gradient-to-b from-[#FBF7EE] to-[#F4ECE0] px-5 py-5 sm:px-6 sm:py-6">
                    <div className="pointer-events-none absolute inset-1.5 rounded-[8px] border border-[#B08D57]/20" />

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3E4E2B] px-3 py-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F5EFE2]">
                          <Sparkles className="h-2.5 w-2.5 text-[#D7C4A0]" />
                          {item.chapter}
                        </span>
                        {item.dateLabel && (
                          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9A7438]">
                            {item.dateLabel}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 font-serif text-xl sm:text-2xl font-semibold text-[#302321]">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-[#56352F]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </DustReveal>
              </div>
            ))}
          </div>
        </div>

        {/* Gentle Closing Blessing Note */}
        <DustReveal delay={0.15} className="mt-10 text-center">
          <p className="font-serif text-base sm:text-lg italic text-[#7B263A]">
            &ldquo;Alhamdulillah for every step that led us here.&rdquo;
          </p>
        </DustReveal>
      </div>
    </section>
  );
}
