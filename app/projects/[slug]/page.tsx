import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import ProjectMedia from "@/components/ProjectMedia";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found — Yazan Kastali" };
  return {
    title: `${project.title} — Yazan Kastali`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const indexLabel = `${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;

  const slots = project.mediaSlots ?? [];
  const [primarySlot, ...remainingSlots] = slots;

  const hasMedia = (project.media?.length ?? 0) > 0;
  const hasDocs = (project.documents?.length ?? 0) > 0;
  const hasFallbackSlots = !hasMedia && !hasDocs && slots.length > 0;

  const isCompleted = /completed/i.test(project.status);

  return (
    <>
      <Navbar />

      <main className="relative flex-1 bg-[#023C40] text-white">
        {/* Page-wide background atmosphere — teal-based, no sky/cyan */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 50% at 80% 0%, rgba(230,175,46,0.06), transparent 60%), radial-gradient(60% 50% at 10% 100%, rgba(255,255,255,0.04), transparent 60%)",
            }}
          />
          {/* Engineering grid */}
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
        </div>

        {/* ── Page header ───────────────────────────────────────────────────── */}
        <section
          aria-label="Project header"
          className="relative overflow-hidden border-b border-white/[0.08]"
        >
          <div className="mx-auto max-w-6xl px-6 pb-14 pt-12 md:pb-18 md:pt-16">
            <a
              href="/projects"
              className="mb-8 inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6AF2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#023C40]"
            >
              <span aria-hidden="true">←</span>
              Back to projects
            </a>

            {/* Badge row: project index · category · status */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs tabular-nums text-white/55">
                {indexLabel}
              </span>
              <span aria-hidden="true" className="text-white/20">·</span>
              <span className="inline-flex items-center rounded-full border border-[#E6AF2E]/40 bg-[#E6AF2E]/10 px-3 py-1 text-xs font-medium text-[#F5D88A]">
                {project.category}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                  isCompleted
                    ? "border border-[#58BC82]/40 bg-[#58BC82]/15 text-[#B8F5CC]"
                    : "border border-white/15 bg-white/[0.05] text-white/75"
                }`}
              >
                {isCompleted && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#58BC82]"
                  />
                )}
                {project.status}
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
              {project.description}
            </p>
          </div>
        </section>

        {/* ── Main content ──────────────────────────────────────────────────── */}
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">

          {/* ── Upper: two-column grid — narrative + compact sidebar ── */}
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_300px] md:gap-14 lg:grid-cols-[1fr_320px] lg:gap-16">

            {/* Left: narrative sections */}
            <div className="space-y-12">

              <Reveal>
                <section aria-label="Project overview">
                  <SectionHeading>Overview</SectionHeading>
                  <p className="mt-5 text-base leading-relaxed text-white/85 md:text-lg">
                    {project.overview}
                  </p>
                </section>
              </Reveal>

              <Reveal delay={0.08}>
                <section aria-label="Technical focus areas">
                  <SectionHeading>Technical Focus</SectionHeading>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Focus areas">
                    {project.focusAreas.map((area) => (
                      <li key={area}>
                        <span className="inline-flex items-center rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-xs text-white/85">
                          {area}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal delay={0.14}>
                <section aria-label="Project highlights">
                  <SectionHeading>Highlights</SectionHeading>
                  <ul className="mt-5 space-y-4">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#E6AF2E]"
                        />
                        <span className="text-base leading-relaxed text-white/85">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal delay={0.2}>
                <section aria-label="What this project demonstrates">
                  <SectionHeading>What This Demonstrates</SectionHeading>
                  <ul className="mt-5 space-y-4">
                    {project.demonstrates.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-white/40"
                        />
                        <span className="text-base leading-relaxed text-white/75">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

            </div>

            {/* Right: compact metadata sidebar — Snapshot + Tools only */}
            <Reveal delay={0.1}>
              <aside className="space-y-5" aria-label="Project details">

                {/* Project Snapshot */}
                <div className="rounded-2xl border border-white/[0.10] bg-white/[0.04] p-6 backdrop-blur-sm">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#E6AF2E]">
                    Project Snapshot
                  </p>
                  <dl className="mt-4 divide-y divide-white/[0.08]">
                    {(
                      [
                        { term: "Status",   detail: project.status },
                        { term: "Category", detail: project.category },
                        { term: "Index",    detail: indexLabel },
                      ] as const
                    ).map(({ term, detail }) => (
                      <div
                        key={term}
                        className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
                      >
                        <dt className="shrink-0 text-xs text-white/60">{term}</dt>
                        <dd className="text-right font-mono text-xs text-white/90">
                          {detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Tools & Technologies */}
                <div className="rounded-2xl border border-white/[0.10] bg-white/[0.04] p-6 backdrop-blur-sm">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#E6AF2E]">
                    Tools &amp; Technologies
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <li key={tool}>
                        <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs text-white/85">
                          {tool}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

              </aside>
            </Reveal>

          </div>

          {/* ── Real media — photos, screenshots, and video demos ── */}
          {hasMedia && (
            <>
              <div className="mt-16 border-t border-white/[0.08]" />

              <Reveal delay={0.15}>
                <section aria-label="Project media" className="mt-14">
                  <SectionHeading>
                    {project.mediaTitle ?? "Media & Demo"}
                  </SectionHeading>
                  <ProjectMedia items={project.media ?? []} />
                </section>
              </Reveal>
            </>
          )}

          {/* ── Supporting documents ── */}
          {hasDocs && (
            <>
              {!hasMedia && <div className="mt-16 border-t border-white/[0.08]" />}

              <Reveal delay={0.18}>
                <section aria-label="Documents" className="mt-14">
                  <SectionHeading>Documents</SectionHeading>
                  <p className="mt-3 text-sm text-white/65">
                    Reports and supporting documentation.
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {project.documents!.map((doc) => (
                      <li key={doc.href}>
                        <a
                          href={doc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/doc flex items-center gap-3 rounded-xl border border-white/[0.12] bg-white/[0.04] p-4 transition-colors hover:border-[#E6AF2E]/40 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6AF2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#023C40]"
                        >
                          <span
                            aria-hidden="true"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6AF2E]/15 text-[#F5D88A]"
                          >
                            <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                              <path
                                d="M4 1.5h5L13 5.5V14a.5.5 0 0 1-.5.5h-9A.5.5 0 0 1 3 14V2a.5.5 0 0 1 .5-.5Z"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinejoin="round"
                              />
                              <path d="M9 1.5V5.5h4" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
                            </svg>
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-medium text-white">
                              {doc.label}
                            </span>
                            <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
                              {doc.kind} · Open
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className="ml-auto text-white/40 transition-transform duration-200 group-hover/doc:translate-x-0.5"
                          >
                            →
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            </>
          )}

          {/* ── Fallback placeholders — only for projects without real media yet ── */}
          {hasFallbackSlots && (
            <>
              <div className="mt-16 border-t border-white/[0.08]" />

              <Reveal delay={0.15}>
                <section aria-label="Media and documentation" className="mt-14">
                  <SectionHeading>Media &amp; Documentation</SectionHeading>
                  <p className="mt-3 text-sm text-white/65">
                    Photos, diagrams, and documentation will be added as they
                    become available.
                  </p>

                  <div className="mt-8 grid gap-6 md:grid-cols-2">
                    {primarySlot && (
                      <div className="md:col-span-2">
                        <MediaCard slot={primarySlot} />
                      </div>
                    )}
                    {remainingSlots.map((slot) => (
                      <MediaCard key={slot.label} slot={slot} />
                    ))}
                  </div>
                </section>
              </Reveal>
            </>
          )}

        </div>

        {/* ── Footer ────────────────────────────────────────────────────────── */}
        <footer className="border-t border-white/[0.08]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-sm text-white/55">
            <p>
              &copy; {new Date().getFullYear()} Yazan Kastali. Built with
              Next.js and Tailwind CSS.
            </p>
            <a
              href="/projects"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E6AF2E] transition-opacity hover:opacity-80"
            >
              ← All projects
            </a>
          </div>
        </footer>

      </main>
    </>
  );
}

/* ── Local helpers ────────────────────────────────────────────────────────── */

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h2 className="text-xl font-semibold tracking-tight text-white">
        {children}
      </h2>
      <div className="mt-1.5 h-px w-10 bg-[#E6AF2E]/70" />
    </>
  );
}

/**
 * A single media documentation slot. Shows an aspect-video placeholder with
 * an engineering-grid pattern. Replace by adding `coverImage` to
 * `lib/projects.ts` and rendering <Image> here when real media is available.
 */
function MediaCard({ slot }: { slot: { label: string; note: string } }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.10] bg-white/[0.03]">
      {/* Placeholder visual area */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#01292c]">
        {/* Engineering grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        {/* Corner accent lines */}
        <div aria-hidden="true" className="absolute left-5 top-5 h-5 w-px bg-[#E6AF2E]/50" />
        <div aria-hidden="true" className="absolute left-5 top-5 h-px w-5 bg-[#E6AF2E]/50" />
        <div aria-hidden="true" className="absolute bottom-5 right-5 h-5 w-px bg-[#E6AF2E]/50" />
        <div aria-hidden="true" className="absolute bottom-5 right-5 h-px w-5 bg-[#E6AF2E]/50" />
        {/* Centered placeholder label */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/30">
            {slot.label}
          </span>
        </div>
      </div>

      {/* Caption */}
      <div className="p-5">
        <p className="text-sm font-medium text-white">{slot.label}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-white/65">
          {slot.note}
        </p>
      </div>
    </div>
  );
}
