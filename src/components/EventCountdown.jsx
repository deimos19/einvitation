import React, { useState, useEffect } from "react";
import { calculateTimeRemaining } from "../utils/weddingHelpers";

/**
 * Live dynamic wedding countdown (DAYS | HOURS | MINUTES | SECONDS)
 * styled with pointed Islamic ogee-arch card frames matching the reference design.
 */
export function EventCountdown({
  date,
  time,
  label = "Counting Down to the Nikah",
}) {
  const [remaining, setRemaining] = useState(() =>
    calculateTimeRemaining(date, time)
  );

  useEffect(() => {
    setRemaining(calculateTimeRemaining(date, time));
    const timer = setInterval(() => {
      setRemaining(calculateTimeRemaining(date, time));
    }, 1000);
    return () => clearInterval(timer);
  }, [date, time]);

  if (remaining.isPast) {
    return (
      <div className="mt-8 rounded-sm border border-[#B08D57]/40 bg-[#F5EFE2]/80 px-6 py-4 text-center">
        <p className="font-serif text-lg italic text-[#7B263A]">
          Alhamdulillah — The blessed day has arrived.
        </p>
      </div>
    );
  }

  const units = [
    { label: "Days", value: remaining.days },
    { label: "Hours", value: remaining.hours },
    { label: "Minutes", value: remaining.minutes },
    { label: "Seconds", value: remaining.seconds },
  ];

  return (
    <div
      className="mt-7 sm:mt-8"
      role="timer"
      aria-label="Countdown to the Nikah Ceremony"
    >
      {label && (
        <div className="mb-4 flex items-center justify-center gap-3 px-2">
          <span className="h-[1px] w-8 sm:w-12 bg-[#B08D57]/55" />
          <p className="text-[10.5px] sm:text-[11.5px] font-medium uppercase tracking-[0.24em] text-[#56352F]/85 whitespace-nowrap">
            {label}
          </p>
          <span className="h-[1px] w-8 sm:w-12 bg-[#B08D57]/55" />
        </div>
      )}

      <div className="grid grid-cols-4 gap-2 sm:gap-3.5 max-w-lg mx-auto">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="relative flex flex-col items-center justify-center pt-5 pb-3.5 sm:pt-6 sm:pb-4 px-1"
          >
            {/* Pointed Islamic Arch SVG Card Frame */}
            <svg
              viewBox="0 0 110 116"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_6px_14px_rgba(48,35,33,0.08)]"
            >
              <path
                d="M 4 106 L 4 24 Q 4 17 12 16 Q 36 14 55 3 Q 74 14 98 16 Q 106 17 106 24 L 106 106 Q 106 112 100 112 L 10 112 Q 4 112 4 106 Z"
                fill="#FAF5EA"
                fillOpacity="0.92"
                stroke="#7A111B"
                strokeOpacity="0.58"
                strokeWidth="1.35"
              />
            </svg>

            <span className="relative z-10 font-serif text-2xl sm:text-[36px] font-semibold tabular-nums text-[#7A111B] leading-none">
              {String(unit.value).padStart(2, "0")}
            </span>
            <span className="relative z-10 mt-1.5 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.18em] text-[#56352F]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
