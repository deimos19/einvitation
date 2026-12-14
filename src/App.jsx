import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "./config/weddingConfig";
import { EnvelopeIntro } from "./components/EnvelopeIntro";
import { HeroSection } from "./components/HeroSection";
import { TwoSoulsSection } from "./components/TwoSoulsSection";
import { CoupleSection } from "./components/CoupleSection";
import { OurStorySection } from "./components/OurStorySection";
import { WhenWhereSection } from "./components/WhenWhereSection";
import { MusicPlayer } from "./components/MusicPlayer";

export function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [invitationVisible, setInvitationVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { groom, bride } = weddingConfig;

  useEffect(() => {
    document.title = `${groom.heroName || groom.name} & ${bride.heroName || bride.name} — Wedding Invitation`;
  }, [groom.heroName, groom.name, bride.heroName, bride.name]);

  const handleStartReveal = () => {
    setInvitationVisible(true);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleOpenComplete = () => {
    setIsEnvelopeOpen(true);
  };

  return (
    <div className="min-h-[100dvh] bg-[#241A18] text-[#302321] relative overflow-x-clip">
      {/* Desktop Ambient Stage Backdrop behind the centered phone-view invitation */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden sm:block"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(176,141,87,0.18)_0%,rgba(48,35,33,0.65)_45%,rgba(24,16,15,0.96)_100%)]" />
        <div className="absolute inset-0 islamic-lattice-bg opacity-20" />
      </div>

      {/* Centered Invitation Sheet (fades in smoothly directly beneath the parting envelope flaps) */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.975 }}
        animate={
          invitationVisible
            ? { opacity: 1, scale: 1 }
            : prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.975 }
        }
        transition={{
          duration: prefersReducedMotion ? 0.2 : 1.55,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 mx-auto w-full max-w-[520px] sm:max-w-[580px] min-h-[100dvh] parchment-bg sm:border-x sm:border-[#B08D57]/35 sm:shadow-[0_0_100px_rgba(0,0,0,0.68)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 islamic-lattice-bg opacity-35"
        />

        <main className="relative z-10">
          <HeroSection />
          <TwoSoulsSection />
          <CoupleSection />
          <OurStorySection />
          <WhenWhereSection />
        </main>

        {isEnvelopeOpen && <MusicPlayer />}
      </motion.div>

      {/* Splash Envelope Overlay */}
      {!isEnvelopeOpen && (
        <EnvelopeIntro
          onStartReveal={handleStartReveal}
          onOpenComplete={handleOpenComplete}
        />
      )}
    </div>
  );
}

export default App;
