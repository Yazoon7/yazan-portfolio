"use client";

import {
  useRef,
  type MouseEvent,
  type ReactNode,
  type CSSProperties,
} from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/**
 * Wraps any card content with a mouse-reactive spotlight glow and a subtle
 * 3D tilt effect. The tilt updates instantly during mouse movement (no CSS
 * transition lag) and eases back to flat on mouse leave. Has no effect on
 * touch/mobile devices. Respects prefers-reduced-motion.
 */

// When the mouse is actively tracking, exclude `transform` from the transition
// so the tilt follows the cursor immediately without lag.
const TRACK_TRANSITION =
  "border-color 200ms ease, box-shadow 200ms ease, background-color 200ms ease, translate 200ms ease, opacity 200ms ease";

// On mouse leave, smoothly return the card to its resting position.
const RESET_TRANSITION =
  "transform 480ms cubic-bezier(0.23,1,0.32,1), border-color 200ms ease, box-shadow 200ms ease, background-color 200ms ease, translate 200ms ease, opacity 200ms ease";

export default function InteractiveCard({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  function onMouseEnter() {
    const el = ref.current;
    if (!el) return;
    // Suppress transform from transitioning so tilt follows cursor instantly.
    el.style.transition = TRACK_TRANSITION;
  }

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);

    // 3D tilt — disabled when the user prefers reduced motion.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const rx = ((y / rect.height) - 0.5) * -7;
      const ry = ((x / rect.width) - 0.5) * 7;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    }
  }

  function onMouseLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.removeProperty("--x");
    el.style.removeProperty("--y");
    // Animate the card back to flat, then hand control back to CSS.
    el.style.transition = RESET_TRANSITION;
    el.style.transform = "";
  }

  return (
    <div
      ref={ref}
      onMouseEnter={onMouseEnter}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ "--x": "-9999px", "--y": "-9999px" } as CSSProperties}
      className={`group/card relative overflow-hidden ${className}`}
    >
      {/* Spotlight — teal tint that lifts subtly on the white card surface
          and reads more strongly on dark teal surfaces (project detail pages). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        style={{
          background:
            "radial-gradient(200px circle at var(--x) var(--y), rgba(2,60,64,0.10), transparent 72%)",
        }}
      />
      {children}
    </div>
  );
}
