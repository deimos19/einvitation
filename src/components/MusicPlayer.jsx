import React, { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";
import { weddingConfig } from "../config/weddingConfig";

/**
 * Floating background music control.
 * Supports controlled playback state from App.jsx (started on Tap to Open)
 * or standalone playback if used independently.
 */
export function MusicPlayer({
  isPlaying: controlledIsPlaying,
  onTogglePlay,
}) {
  const { music } = weddingConfig;
  const [internalPlaying, setInternalPlaying] = useState(false);
  const audioRef = useRef(null);

  const isControlled = typeof controlledIsPlaying === "boolean" && typeof onTogglePlay === "function";
  const isPlaying = isControlled ? controlledIsPlaying : internalPlaying;

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  if (!music?.enabled) return null;

  const handleClick = async () => {
    if (isControlled) {
      onTogglePlay();
      return;
    }

    if (internalPlaying) {
      audioRef.current?.pause();
      setInternalPlaying(false);
      return;
    }

    try {
      if (music.url) {
        if (!audioRef.current) {
          audioRef.current = new Audio(encodeURI(music.url));
          audioRef.current.loop = true;
          audioRef.current.volume = 0.7;
        }
        await audioRef.current.play();
        setInternalPlaying(true);
      }
    } catch {
      setInternalPlaying(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <button
        type="button"
        onClick={handleClick}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        aria-pressed={isPlaying}
        className="group flex items-center gap-2.5 rounded-full border border-[#B08D57]/65 bg-[#FAF6ED]/95 px-4 py-2 text-xs font-medium text-[#302321] backdrop-blur-md transition-all hover:border-[#3E4E2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
      >
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
            isPlaying
              ? "bg-[#3E4E2B] text-[#F5EFE2]"
              : "bg-[#B08D57]/15 text-[#7B263A]"
          }`}
        >
          {isPlaying ? (
            <Volume2 className="h-3.5 w-3.5" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" />
          )}
        </span>
        <span className="hidden sm:inline tracking-[0.14em] uppercase text-[10px] font-semibold">
          {isPlaying ? "Pause Audio" : "Play Audio"}
        </span>
        <Music className="h-3.5 w-3.5 text-[#B08D57] sm:hidden" />
      </button>
    </div>
  );
}
