import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { weddingConfig } from "../config/weddingConfig";
import { DustReveal } from "./DustReveal";
import { OrnamentalDivider, CornerArabesque } from "./Ornaments";

/**
 * Individual timeline milestone card with smooth GPU-composited in-and-out
 * scroll animations plus enter/exit support for Read More expansion.
 */
function StoryMilestoneCard({ item, index, isExtra, reducedMotion }) {
  const fromLeft = index % 2 === 0;

  return (
    <motion.div
      layout={!reducedMotion}
      initial={
        reducedMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 22, x: fromLeft ? -14 : 14, scale: 0.96 }
      }
      whileInView={
        reducedMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0, x: 0, scale: 1 }
      }
      exit={
        reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: -14, scale: 0.95 }
      }
      viewport={{ once: false, amount: 0.18 }}
      transition={{
        duration: reducedMotion ? 0.15 : 0.6,
        delay: isExtra ? (index - 2) * 0.09 : 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative"
    >
      {/* Diamond Node Marker on the Spine */}
      <span
        aria-hidden="true"
        className="absolute -left-[26px] sm:-left-[32px] top-6 flex h-5 w-5 items-center justify-center"
      >
        <span className="h-3 w-3 rotate-45 border border-[#B08D57] bg-[#3E4E2B]" />
      </span>

      <article className="relative overflow-hidden rounded-xl border border-[#B08D57]/75 bg-[#FBF7EE]/92 px-5 py-5 sm:px-6 sm:py-6 backdrop-blur-[3px]">
        <div className="pointer-events-none absolute inset-1.5 rounded-[8px] border border-[#B08D57]/22" />
        <CornerArabesque
          position="top-right"
          className="absolute top-1.5 right-1.5 opacity-45 scale-75 origin-top-right"
        />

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
    </motion.div>
  );
}

/**
 * Our Story Section:
 * - Matching scenic Islamic arabesque & Kerala olive-palm background
 * - Shows a collapsed preview with a bottom fade & "Read More" button
 * - Expands to display all story cards with smooth in-and-out card animations
 */
export function OurStorySection() {
  const prefersReducedMotion = useReducedMotion();
  const [isExpanded, setIsExpanded] = useState(false);
  const { story } = weddingConfig;

  if (!story?.enabled || !story?.milestones?.length) return null;

  const milestones = story.milestones;
  const hasMore = milestones.length > 2;
  const initialCards = hasMore ? milestones.slice(0, 2) : milestones;
  const extraCards = hasMore ? milestones.slice(2) : [];

  const handleToggle = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <section
      id="our-story"
      aria-label="Our Story"
      className="relative overflow-hidden py-16 sm:py-20 px-5 sm:px-8"
    >
      {/* Matching Scenic Islamic Arch & Olive-Palm Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src="./images/our-story-bg.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-95"
        />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F5EFE2] via-[#F5EFE2]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F5EFE2] via-[#F5EFE2]/80 to-transparent" />
      </div>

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

        {/* Timeline Wrapper (clipped gently with bottom fade when collapsed) */}
        <div className="relative">
          <motion.div
            animate={{
              maxHeight: isExpanded || !hasMore ? 2000 : 350,
            }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative overflow-hidden pl-8 sm:pl-10 pb-2"
          >
            {/* Continuous Gold Timeline Spine */}
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              style={{ transformOrigin: "top" }}
              className="absolute left-[11px] sm:left-[13px] top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-[#B08D57]/25 via-[#B08D57]/85 to-[#B08D57]/25"
            />

            <div className="space-y-6 sm:space-y-7">
              {initialCards.map((item, idx) => (
                <StoryMilestoneCard
                  key={item.chapter || idx}
                  item={item}
                  index={idx}
                  isExtra={false}
                  reducedMotion={!!prefersReducedMotion}
                />
              ))}

              <AnimatePresence initial={false}>
                {isExpanded &&
                  extraCards.map((item, idx) => (
                    <StoryMilestoneCard
                      key={item.chapter || idx + 2}
                      item={item}
                      index={idx + 2}
                      isExtra
                      reducedMotion={!!prefersReducedMotion}
                    />
                  ))}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Bottom Fade Overlay containing "Read More" when collapsed */}
          <AnimatePresence>
            {hasMore && !isExpanded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-x-0 bottom-0 z-20 flex h-36 items-end justify-center bg-gradient-to-t from-[#F5EFE2] via-[#F5EFE2]/92 to-transparent pb-2"
              >
                <button
                  type="button"
                  onClick={handleToggle}
                  aria-expanded={isExpanded}
                  className="inline-flex items-center gap-2 rounded-full border border-[#B08D57] bg-[#3E4E2B] px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F5EFE2] transition-all hover:bg-[#2F3C20] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                >
                  <span>Read More</span>
                  <ChevronDown className="h-3.5 w-3.5 text-[#D7C4A0]" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Expanded Closing Note & "Show Less" Toggle */}
        <AnimatePresence>
          {(isExpanded || !hasMore) && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.45 }}
              className="mt-8 text-center"
            >
              <p className="font-serif text-base sm:text-lg italic text-[#7B263A]">
                &ldquo;Alhamdulillah for every step that led us here.&rdquo;
              </p>

              {hasMore && (
                <button
                  type="button"
                  onClick={handleToggle}
                  aria-expanded={isExpanded}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#B08D57]/80 bg-[#FAF6ED]/85 px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#302321] transition-all hover:border-[#3E4E2B] hover:text-[#3E4E2B] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                >
                  <span>Show Less</span>
                  <ChevronUp className="h-3.5 w-3.5" />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
