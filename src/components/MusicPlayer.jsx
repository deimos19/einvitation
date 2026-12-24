import React, { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, MapPin } from "lucide-react";
import { weddingConfig } from "../config/weddingConfig";

/**
 * Floating bottom-right utility pill:
 * - Left: Speaker icon (toggles background audio play/pause)
 * - Right: Location pin icon (redirects to the venue on Google Maps)
 */
export function MusicPlayer({
  isPlaying: controlledIsPlaying,
  onTogglePlay,
}) {
  const { music, nikah } = weddingConfig;
  const [internalPlaying, setInternalPlaying] = useState(false);
  const audioRef = useRef(null);

  const isControlled =
    typeof controlledIsPlaying === "boolean" &&
    typeof onTogglePlay === "function";
  const isPlaying = isControlled ? controlledIsPlaying : internalPlaying;

  const mapsUrl =
    nikah?.mapsUrl ||
    `https://maps.google.com/?q=${encodeURIComponent(
      `${nikah?.venue || ""} ${nikah?.city || ""}`
    )}`;

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  if (!music?.enabled) return null;

  const handleAudioClick = async () => {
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
      <div className="flex items-center gap-2 rounded-full border border-[#B08D57]/75 bg-[#FAF5EA]/95 p-1.5 backdrop-blur-md shadow-[0_6px_18px_-6px_rgba(48,35,33,0.22)]">
        {/* Speaker Audio Toggle */}
        <button
          type="button"
          onClick={handleAudioClick}
          aria-label={isPlaying ? "Mute or pause background audio" : "Play background audio"}
          aria-pressed={isPlaying}
          title={isPlaying ? "Pause Audio" : "Play Audio"}
          className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
            isPlaying
              ? "bg-[#7A111B] text-[#F6EFE2]"
              : "bg-[#7A111B]/12 text-[#7A111B] hover:bg-[#7A111B]/20"
          }`}
        >
          {isPlaying ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4" />
          )}
        </button>

        {/* Vertical Gold Divider */}
        <span
          aria-hidden="true"
          className="h-5 w-[1px] bg-[#B08D57]/45"
        />

        {/* Location Pin Redirect to Google Maps */}
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${nikah?.venue || "venue"} location in Google Maps`}
          title="Open Venue in Maps"
          className="flex h-9 w-9 items-center justify-center rounded-full text-[#9A7438] transition-colors hover:bg-[#7A111B]/10 hover:text-[#7A111B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
        >
          <MapPin className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
