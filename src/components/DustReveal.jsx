import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Reusable golden-dust materialization reveal for website text sections.
 * Respects prefers-reduced-motion automatically.
 */
export function DustReveal({
  children,
  className = "",
  delay = 0,
  showMotes = true,
}) {
  const prefersReducedMotion = useReducedMotion();

  const motes = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${8 + ((i * 23) % 84)}%`,
        top: `${10 + ((i * 31) % 80)}%`,
        size: (i % 3) + 2,
      })),
    []
  );

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`relative ${className}`}>
      {showMotes && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.18 }}
          whileInView={{ opacity: [0, 0.85, 0], scale: 0.72 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 1.05, delay, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {motes.map((m) => (
            <span
              key={m.id}
              style={{
                left: m.left,
                top: m.top,
                width: m.size,
                height: m.size,
              }}
              className="absolute rounded-full bg-[#C9A66B] shadow-[0_0_8px_rgba(176,141,87,0.8)]"
            />
          ))}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.96, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.22 }}
        transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
