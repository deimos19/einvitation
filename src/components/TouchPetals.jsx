import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const PETAL_TONES = ["#8B131F", "#B82937", "#A8202E", "#C9404E", "#DF7E88"];

/**
 * Throws a gentle burst of crimson/rose petals from the user's touch location
 * on mobile/phone viewports and lets them flutter down to the bottom of the screen.
 * Uses passive listeners so scrolling stays 100% smooth and unblocked.
 */
export function TouchPetals() {
  const prefersReducedMotion = useReducedMotion();
  const [petals, setPetals] = useState([]);
  const lastSpawnRef = useRef(0);
  const idCounterRef = useRef(0);

  const spawnBurst = useCallback(
    (clientX, clientY) => {
      if (prefersReducedMotion) return;

      const now = Date.now();
      if (now - lastSpawnRef.current < 140) return;
      lastSpawnRef.current = now;

      const vh = window.innerHeight || 800;
      const fallDistance = Math.max(180, vh - clientY + 45);
      const batchSize = 6;
      const newBatch = Array.from({ length: batchSize }, (_, i) => {
        idCounterRef.current += 1;
        const spreadX = (Math.random() - 0.5) * 90;
        const swayX = spreadX + (Math.random() - 0.5) * 55;
        const tossY = -(14 + Math.random() * 26);
        const duration = 1.9 + Math.random() * 1.1;

        return {
          id: idCounterRef.current,
          x: clientX + (Math.random() - 0.5) * 20,
          y: clientY + (Math.random() - 0.5) * 16,
          tossY,
          spreadX,
          swayX,
          fallDistance,
          size: 10 + Math.floor(Math.random() * 5),
          rotStart: Math.random() * 360,
          rotDelta: (Math.random() > 0.5 ? 1 : -1) * (140 + Math.random() * 160),
          duration,
          delay: i * 0.03,
          tone: PETAL_TONES[Math.floor(Math.random() * PETAL_TONES.length)],
        };
      });

      setPetals((prev) => [...prev.slice(-36), ...newBatch]);

      const batchIds = new Set(newBatch.map((p) => p.id));
      setTimeout(() => {
        setPetals((prev) => prev.filter((p) => !batchIds.has(p.id)));
      }, 3300);
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleTouchStart = (e) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      spawnBurst(touch.clientX, touch.clientY);
    };

    const handlePointerDown = (e) => {
      if (e.pointerType === "touch") {
        spawnBurst(e.clientX, e.clientY);
      }
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [spawnBurst, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-45 overflow-hidden"
    >
      <AnimatePresence>
        {petals.map((p) => (
          <motion.div
            key={p.id}
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size * 1.25,
            }}
            initial={{ x: 0, y: 0, scale: 0.5, opacity: 0, rotate: p.rotStart }}
            animate={{
              x: [0, p.spreadX, p.swayX],
              y: [0, p.tossY, p.fallDistance],
              scale: [0.6, 1.05, 0.9],
              opacity: [0, 0.92, 0.84, 0],
              rotate: p.rotStart + p.rotDelta,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: [0.22, 0.65, 0.45, 1],
              y: {
                duration: p.duration,
                times: [0, 0.16, 1],
                ease: ["easeOut", "easeIn"],
              },
              opacity: {
                duration: p.duration,
                times: [0, 0.12, 0.78, 1],
              },
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            <svg
              viewBox="0 0 20 24"
              fill="none"
              className="h-full w-full drop-shadow-[0_2px_3px_rgba(86,9,17,0.2)]"
            >
              <path
                d="M10 1 C15 3, 19 8, 18 14 C17 19, 13 23, 9.5 23 C6 23, 2 19, 2 13 C2 7, 6 3, 10 1 Z"
                fill={p.tone}
                fillOpacity="0.92"
              />
              <path
                d="M10 3 C12 7, 13 13, 10 21"
                stroke="#F6EFE2"
                strokeOpacity="0.35"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
