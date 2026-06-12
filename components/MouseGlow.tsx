"use client";

import { useEffect, useRef } from "react";

/**
 * A faint teal orb that trails the mouse across the entire page.
 *
 * Tuned for the mixed light/dark portfolio:
 * - `mix-blend-mode: screen` with a deep teal fill means the glow is
 *   nearly invisible on white surfaces (white never gets brighter under
 *   screen) and noticeably lifts dark teal surfaces (sections, project
 *   detail pages, project cards on hover-darkened states).
 * - Lerp smoothing gives an Apple-style trailing lag.
 * - Pointer-events: none — never blocks any interaction.
 * - Inactive on touch devices since the cursor never moves.
 */
export default function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf: number;
    let tx = -800, ty = -800;
    let cx = -800, cy = -800;

    function onMove(e: MouseEvent) {
      tx = e.clientX;
      ty = e.clientY;
    }

    function tick() {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el!.style.transform = `translate(${cx - 280}px, ${cy - 280}px)`;
      raf = requestAnimationFrame(tick);
    }

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        transform: "translate(-800px, -800px)",
        mixBlendMode: "screen",
        background:
          "radial-gradient(closest-side, rgba(2,60,64,0.55), rgba(2,60,64,0.18) 55%, rgba(2,60,64,0) 75%)",
      }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] h-[560px] w-[560px] rounded-full blur-2xl will-change-transform"
    />
  );
}
