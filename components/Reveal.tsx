"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

type Props = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

/**
 * Entrance animation wrapper — fade + slight upward slide when the element
 * enters the viewport.
 *
 * Design invariant: content is NEVER permanently invisible.
 * - The element renders with no opacity/transform styles (fully visible)
 *   on both the server and the initial client render.
 * - The hidden state (opacity:0, translateY) is applied imperatively in
 *   useEffect ONLY when the element is confirmed to be below the fold.
 *   Elements already in the viewport skip the hidden state entirely.
 * - A 900 ms safety timeout forces any still-hidden element back to
 *   opacity:1 in case the IntersectionObserver never fires (e.g. after
 *   browser back/forward navigation with an unusual scroll timing).
 *
 * This avoids the class of bugs where motion.div's `initial` prop writes
 * `opacity:0` into the React virtual DOM before any animation logic runs,
 * causing content to be invisible immediately after a re-render.
 */
export default function Reveal({ children, delay = 0, className }: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reduced motion: never hide anything — just show immediately.
    if (reduce) return;

    const el = ref.current;
    if (!el) return;

    const isInViewport = () => {
      const { top, bottom } = el.getBoundingClientRect();
      // Generous threshold: treat elements within 120px of the viewport
      // edge as "already visible" to avoid hiding them on back navigation.
      return top < window.innerHeight + 120 && bottom > -120;
    };

    // If the element is already in (or very close to) the viewport, skip
    // the animation. This covers:
    //   • hero/header sections on initial load
    //   • any element in view after scroll-position restoration on back nav
    if (isInViewport()) return;

    // Element is clearly below the fold — apply the entrance animation.
    el.style.opacity = "0";
    el.style.transform = "translateY(18px)";
    el.style.transition = [
      `opacity 0.55s cubic-bezier(0.21,0.47,0.32,0.98) ${delay}s`,
      `transform 0.55s cubic-bezier(0.21,0.47,0.32,0.98) ${delay}s`,
    ].join(", ");
    el.style.willChange = "opacity, transform";

    const show = () => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
      el.style.willChange = "";
    };

    // IntersectionObserver — triggers when element scrolls into view.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
          observer.disconnect();
        }
      },
      { rootMargin: "100px 0px" }
    );
    observer.observe(el);

    // Double-rAF fallback: browser scroll restoration (window.scrollTo called
    // by Next.js router) may happen after our first IO sweep. Two frames is
    // typically enough for the restored position to be committed.
    const rafId = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (isInViewport()) {
          show();
          observer.disconnect();
        }
      })
    );

    // Safety timeout: if IO never fires (unusual bfcache / history edge case),
    // force the element visible after 900 ms so content is never stuck hidden.
    const safetyId = setTimeout(() => {
      show();
      observer.disconnect();
    }, 900);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      clearTimeout(safetyId);
      // On unmount, restore element to visible so any re-use starts clean.
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
      el.style.willChange = "";
    };
  // `delay` is intentionally in the dep array so each instance uses its
  // own delay value correctly when the effect runs.
  }, [reduce, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
