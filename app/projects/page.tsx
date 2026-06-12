import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects — Yazan Kastali",
  description:
    "Engineering, electronics, digital systems, embedded systems, and technology projects by Yazan Kastali, Electrical Engineering student at RIT Dubai.",
};

const FILTER_CHIPS = [
  "All",
  "Embedded",
  "FPGA",
  "Digital Logic",
  "AI / Security",
] as const;

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <main className="relative flex-1 bg-white text-[#0B1115]">

        {/* ── Page header ───────────────────────────────────────────────────── */}
        <section
          aria-label="Projects archive header"
          className="relative overflow-hidden border-b border-black/[0.06]"
        >
          {/* atmospheric layer — kept subtle, light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(80% 60% at 100% 0%, rgba(2,60,64,0.06), transparent 60%), radial-gradient(60% 50% at 0% 100%, rgba(230,175,46,0.05), transparent 60%)",
              }}
            />
          </div>

          <div className="mx-auto max-w-6xl px-6 pb-14 pt-12 md:pb-18 md:pt-16">
            <a
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-sm text-[#4B5563] transition-colors hover:text-[#023C40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              <span aria-hidden="true">←</span>
              Back to home
            </a>

            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#023C40]">
              Engineering Portfolio
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#0B1115] sm:text-5xl md:text-6xl lg:text-[4rem] lg:leading-[1.05]">
              Projects
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#1f2937] md:text-lg">
              Engineering, electronics, digital systems, embedded systems, and
              technology work.
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4B5563] md:text-base">
              Each entry reflects real coursework, lab work, or personal
              engineering projects. Open any card for a full case study.
            </p>

            {/* Editorial meta row — quiet, mono */}
            <dl className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-black/[0.07] pt-7 font-mono text-[11px] uppercase tracking-[0.18em] text-[#4B5563]">
              <div className="flex items-baseline gap-2">
                <dt className="text-[#6B7280]">Count</dt>
                <dd className="text-base font-semibold tabular-nums tracking-tight text-[#0B1115]">
                  {String(projects.length).padStart(2, "0")}
                </dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="text-[#6B7280]">Areas</dt>
                <dd className="text-[#0B1115]">Embedded · FPGA · Logic · AI</dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="text-[#6B7280]">Format</dt>
                <dd className="text-[#0B1115]">Case studies</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ── Projects grid ─────────────────────────────────────────────────── */}
        <section
          aria-label="All projects"
          className="bg-[#F7F9F8]"
        >
          <div className="mx-auto max-w-6xl px-6 pb-20 pt-12 md:pb-28 md:pt-14">
            {/* Category filter chips — visual only; filtering will arrive later */}
            <div
              role="group"
              aria-label="Project categories"
              className="mb-10 flex flex-wrap gap-2"
            >
              {/* "All" — shown as the active / selected chip */}
              <span className="inline-flex items-center gap-2 rounded-full bg-[#023C40] px-4 py-1.5 text-sm font-medium text-white">
                All
                <span className="rounded-full bg-white/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums">
                  {projects.length}
                </span>
              </span>

              {FILTER_CHIPS.slice(1).map((cat) => (
                <span
                  key={cat}
                  aria-disabled="true"
                  className="inline-flex cursor-not-allowed items-center rounded-full border border-black/[0.08] bg-white px-4 py-1.5 text-sm text-[#4B5563] opacity-90"
                  title="Filtering coming soon"
                >
                  {cat}
                </span>
              ))}
            </div>

            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
              {projects.map((project, i) => (
                <li key={project.slug}>
                  <Reveal delay={i * 0.07} className="h-full">
                    <ProjectCard project={project} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Footer ────────────────────────────────────────────────────────── */}
        <footer className="border-t border-black/[0.06] bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-sm text-[#6B7280]">
            <p>
              &copy; {new Date().getFullYear()} Yazan Kastali. Built with
              Next.js and Tailwind CSS.
            </p>
            <a
              href="/"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#023C40] transition-opacity hover:opacity-80"
            >
              ← Back to home
            </a>
          </div>
        </footer>

      </main>
    </>
  );
}
