import React, { useState, useEffect } from "react";
import { calculateTimeRemaining } from "../utils/weddingHelpers";

/**
 * Live dynamic wedding countdown (DAYS | HOURS | MINUTES | SECONDS).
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
      className="mt-8"
      role="timer"
      aria-label="Countdown to the Nikah Ceremony"
    >
      {label && (
        <p className="mb-3 text-[11px] uppercase tracking-[0.26em] text-[#56352F]/80">
          {label}
        </p>
      )}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-lg mx-auto">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center justify-center rounded-sm border border-[#B08D57]/45 bg-[#FAF6ED] py-3.5 sm:py-4.5 px-1 shadow-[0_6px_18px_-10px_rgba(48,35,33,0.2)]"
          >
            <span className="font-serif text-3xl sm:text-[42px] font-semibold tabular-nums text-[#7B263A]">
              {String(unit.value).padStart(2, "0")}
            </span>
            <span className="mt-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#56352F]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
