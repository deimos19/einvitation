import React, { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";
import { weddingConfig } from "../config/weddingConfig";

/**
 * Optional floating background music player.
 * Strictly never autoplays without explicit user interaction.
 * Plays configured audio URL if present, or a gentle Web Audio ambient harmonic chime.
 */
export function MusicPlayer() {
  const { music } = weddingConfig;
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const intervalRef = useRef(null);

  const stopSynth = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopSynth();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  if (!music?.enabled) return null;

  const startGentleSynth = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;

    // Gentle Hijaz / D-harmonic ambient notes
    const notes = [293.66, 369.99, 440.0, 587.33, 440.0, 369.99];
    let step = 0;

    const playSoftPluck = () => {
      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(notes[step % notes.length], now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 2.5);
      step += 1;
    };

    playSoftPluck();
    intervalRef.current = setInterval(playSoftPluck, 2200);
  };

  const togglePlay = async () => {
    if (isPlaying) {
      if (music.url && audioRef.current) {
        audioRef.current.pause();
      } else {
        stopSynth();
      }
      setIsPlaying(false);
      return;
    }

    try {
      if (music.url) {
        if (!audioRef.current) {
          audioRef.current = new Audio(music.url);
          audioRef.current.loop = true;
        }
        await audioRef.current.play();
      } else {
        startGentleSynth();
      }
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        aria-pressed={isPlaying}
        className="group flex items-center gap-2.5 rounded-full border border-[#B08D57]/60 bg-[#FAF6ED]/95 px-4 py-2.5 text-xs font-medium text-[#302321] shadow-[0_10px_25px_-5px_rgba(48,35,33,0.25)] backdrop-blur-md transition-all hover:border-[#7B263A] hover:text-[#7B263A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
      >
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full ${
            isPlaying
              ? "bg-[#7B263A] text-[#FAF6ED]"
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
          {isPlaying ? "Pause Audio" : "Play Nasheed"}
        </span>
        <Music className="h-3.5 w-3.5 text-[#B08D57] sm:hidden" />
      </button>
    </div>
  );
}
