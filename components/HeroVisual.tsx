"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

/**
 * Hero visual — achievement card featuring the AI Malware Detection
 * Competition cheque photo.
 *
 * The image is rendered at its natural 4:3 landscape aspect ratio using
 * `width / height` + `style={{ width: "100%", height: "auto" }}` so
 * Next.js can optimise it without the code imposing any crop.
 * This keeps both the face on the left and the cheque text on the right
 * fully visible at every viewport width.
 */
export default function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative w-full overflow-hidden rounded-3xl border border-black/[0.07] bg-[#F7F9F8] shadow-[0_1px_2px_rgba(2,60,64,0.04),0_24px_48px_-28px_rgba(2,60,64,0.22)]"
    >
      {/* ── Photo — full natural ratio, no crop ─────────────────────── */}
      {/* rounded-t-3xl clips the top corners; overflow-hidden on the
          outer card clips any sub-pixel seam at the bottom of the image. */}
      <div className="overflow-hidden rounded-t-3xl">
        <Image
          src="/images/projects/ai-malware/picofholdingcheque.jpeg"
          alt="Yazan holding the RIT Dubai AED 10,000 prize cheque for third place in the Cybersecurity Competition at the 14th Annual Engineering Competition."
          width={1024}
          height={768}
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 45vw, 560px"
          style={{ width: "100%", height: "auto" }}
          className="block"
        />
      </div>

      {/* ── Caption strip ───────────────────────────────────────────── */}
      <div className="px-6 pb-6 pt-4">
        <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#E6AF2E]">
          Achievement
        </p>
        <p className="mt-1.5 text-[15px] font-semibold tracking-tight text-[#0B1115]">
          AI Malware Detection Competition
        </p>
        <p className="mt-1 text-[13px] leading-snug text-[#4B5563]">
          Third Place · 10,000 AED Prize · RIT Dubai
        </p>
        <ul aria-label="Project tags" className="mt-3 flex flex-wrap gap-1.5">
          {(["AI", "Cybersecurity", "Team Project"] as const).map((tag) => (
            <li key={tag}>
              <span className="inline-flex items-center rounded-full border border-black/[0.08] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#4B5563]">
                {tag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
