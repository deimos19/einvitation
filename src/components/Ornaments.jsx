import React from "react";

/**
 * Shared Islamic architectural & Ottoman geometric ornament components.
 */

export function OrnamentalDivider({ className = "", variant = "gold" }) {
  const strokeColor = variant === "burgundy" ? "#7B263A" : "#B08D57";

  return (
    <div
      className={`flex items-center justify-center gap-3 my-6 select-none ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#B08D57]/70"
      />
      <svg
        width="36"
        height="24"
        viewBox="0 0 36 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* 8-point Ottoman star rosette */}
        <path
          d="M18 2L20.8 8.2L27 6L23.8 12L27 18L20.8 15.8L18 22L15.2 15.8L9 18L12.2 12L9 6L15.2 8.2L18 2Z"
          stroke={strokeColor}
          strokeWidth="1"
          fill={strokeColor}
          fillOpacity="0.12"
        />
        <circle cx="18" cy="12" r="2.2" fill={strokeColor} />
        <circle cx="3.5" cy="12" r="1.2" fill={strokeColor} fillOpacity="0.65" />
        <circle cx="32.5" cy="12" r="1.2" fill={strokeColor} fillOpacity="0.65" />
      </svg>
      <span
        className="h-[1px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#B08D57]/70"
      />
    </div>
  );
}

export function CornerArabesque({ position = "top-left", className = "" }) {
  const transforms = {
    "top-left": "",
    "top-right": "scale-x-[-1]",
    "bottom-left": "scale-y-[-1]",
    "bottom-right": "scale-[-1]",
  };

  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${transforms[position] || ""} ${className}`}
    >
      <path
        d="M4 52V18C4 10.268 10.268 4 18 4H52"
        stroke="#B08D57"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <path
        d="M10 46V20C10 14.477 14.477 10 20 10H46"
        stroke="#B08D57"
        strokeWidth="0.7"
        strokeOpacity="0.35"
      />
      <path
        d="M14 14C19 14 21 19 21 23C17 23 14 19 14 14Z"
        stroke="#B08D57"
        strokeWidth="0.8"
        fill="#B08D57"
        fillOpacity="0.12"
      />
      <circle cx="10" cy="10" r="2" fill="#B08D57" fillOpacity="0.6" />
    </svg>
  );
}

export function MihrabArchFrame({
  children,
  className = "",
  accentColor = "#B08D57",
}) {
  return (
    <div className={`relative ${className}`}>
      {/* Outer scalloped & pointed Islamic Mihrab SVG frame */}
      <svg
        viewBox="0 0 400 540"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M 24 528 L 24 175 C 24 95, 115 45, 200 18 C 285 45, 376 95, 376 175 L 376 528 Z"
          fill="none"
          stroke={accentColor}
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        <path
          d="M 34 518 L 34 178 C 34 104, 120 56, 200 30 C 280 56, 366 104, 366 178 L 366 518 Z"
          fill="none"
          stroke={accentColor}
          strokeWidth="0.7"
          strokeOpacity="0.3"
          strokeDasharray="4 4"
        />
        {/* Apex finial */}
        <circle cx="200" cy="18" r="3" fill={accentColor} fillOpacity="0.7" />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
