import React, { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "./config/weddingConfig";
import { EnvelopeIntro } from "./components/EnvelopeIntro";
import { HeroSection } from "./components/HeroSection";
import { TwoSoulsSection } from "./components/TwoSoulsSection";
import { BismillahSection } from "./components/BismillahSection";
import { QuranVerseSection } from "./components/QuranVerseSection";
import { CoupleSection } from "./components/CoupleSection";
import { WeddingAnnouncement } from "./components/WeddingAnnouncement";
import { NikahDetails } from "./components/NikahDetails";
import { WalimaDetails } from "./components/WalimaDetails";
import { VenueSection } from "./components/VenueSection";
import { PhotoGallery } from "./components/PhotoGallery";
import { RSVPForm } from "./components/RSVPForm";
import { ClosingDua } from "./components/ClosingDua";
import { ShareInvitation } from "./components/ShareInvitation";
import { MusicPlayer } from "./components/MusicPlayer";
import { Footer } from "./components/Footer";

export function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { groom, bride, walima, gallery, rsvp } = weddingConfig;

  useEffect(() => {
    document.title = `${groom.name} & ${bride.name} — Nikah & Walima Invitation`;
  }, [groom.name, bride.name]);

  const handleOpenComplete = () => {
    setIsEnvelopeOpen(true);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleReplayEnvelope = () => {
    setIsEnvelopeOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <div className="min-h-[100dvh] bg-[#241A18] text-[#302321] relative overflow-x-hidden">
      {/* Desktop Ambient Stage Backdrop behind the centered phone-view invitation */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden sm:block"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(176,141,87,0.18)_0%,rgba(48,35,33,0.65)_45%,rgba(24,16,15,0.96)_100%)]" />
        <div className="absolute inset-0 islamic-lattice-bg opacity-20" />
      </div>

      <AnimatePresence mode="wait">
        {!isEnvelopeOpen ? (
          <EnvelopeIntro key="envelope-intro" onOpenComplete={handleOpenComplete} />
        ) : (
          <motion.div
            key="main-invitation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10 mx-auto w-full max-w-[440px] sm:max-w-[460px] min-h-[100dvh] parchment-bg sm:border-x sm:border-[#B08D57]/40 sm:shadow-[0_0_90px_rgba(0,0,0,0.65)]"
          >
            {/* Subtle lattice texture inside the centered invitation sheet */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 islamic-lattice-bg opacity-35"
            />

            <main className="relative z-10">
              <HeroSection />
              <TwoSoulsSection />
              <QuranVerseSection />
              <BismillahSection />
              <CoupleSection />
              <WeddingAnnouncement />
              <NikahDetails />
              <WalimaDetails />
              <VenueSection />
              <PhotoGallery />
              <RSVPForm />
              <ShareInvitation />
              <ClosingDua />
            </main>

            <Footer onReplayEnvelope={handleReplayEnvelope} />
            <MusicPlayer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
