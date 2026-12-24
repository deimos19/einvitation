import React, { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "./config/weddingConfig";
import { EnvelopeIntro } from "./components/EnvelopeIntro";
import { HeroSection } from "./components/HeroSection";
import { TwoSoulsSection } from "./components/TwoSoulsSection";
import { CoupleSection } from "./components/CoupleSection";
import { OurStorySection } from "./components/OurStorySection";
import { WhenWhereSection } from "./components/WhenWhereSection";
import { ClosingCaption } from "./components/ClosingCaption";
import { MusicPlayer } from "./components/MusicPlayer";
import { TouchPetals } from "./components/TouchPetals";

export function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [invitationVisible, setInvitationVisible] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { groom, bride, music, share } = weddingConfig;

  useEffect(() => {
    document.title =
      share?.title ||
      `${groom.heroName || groom.name} & ${bride.heroName || bride.name} — Wedding Invitation`;
  }, [share?.title, groom.heroName, groom.name, bride.heroName, bride.name]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const ensureAudio = () => {
    if (!audioRef.current && music?.url) {
      const audio = new Audio(encodeURI(music.url));
      audio.loop = true;
      audio.volume = 0.7;
      audio.preload = "auto";
      audioRef.current = audio;
    }
    return audioRef.current;
  };

  // Triggered synchronously inside the user's Tap to Open click for browser autoplay compliance
  const handleUserTapOpen = () => {
    if (!music?.enabled || !music?.url) return;
    try {
      const audio = ensureAudio();
      if (!audio) return;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => setIsMusicPlaying(true))
          .catch(() => setIsMusicPlaying(false));
      } else {
        setIsMusicPlaying(true);
      }
    } catch {
      setIsMusicPlaying(false);
    }
  };

  const handleToggleMusic = async () => {
    if (!music?.enabled || !music?.url) return;
    const audio = ensureAudio();
    if (!audio) return;

    if (isMusicPlaying) {
      audio.pause();
      setIsMusicPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsMusicPlaying(true);
    } catch {
      setIsMusicPlaying(false);
    }
  };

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

      {/* Centered Invitation Sheet (fades in smoothly without scaling to keep scroll sharp) */}
      <motion.div
        initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
        animate={{ opacity: invitationVisible ? 1 : 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.2 : 1.45,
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
          <ClosingCaption />
        </main>

        {isEnvelopeOpen && (
          <>
            <TouchPetals />
            <MusicPlayer
              isPlaying={isMusicPlaying}
              onTogglePlay={handleToggleMusic}
            />
          </>
        )}
      </motion.div>

      {/* Splash Envelope Overlay */}
      {!isEnvelopeOpen && (
        <EnvelopeIntro
          onUserTapOpen={handleUserTapOpen}
          onStartReveal={handleStartReveal}
          onOpenComplete={handleOpenComplete}
        />
      )}
    </div>
  );
}

export default App;
