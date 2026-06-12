import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Resume — Yazan Kastali",
  description:
    "Resume of Yazan Kastali — Electrical Engineering student at RIT Dubai. Education, experience, skills, and engineering projects.",
};

// ─── Resume data ──────────────────────────────────────────────────────────────

const experience = [
  {
    role: "Events Coordinator",
    org: "Graphic Design Club, RIT Dubai",
    date: "January 2026",
    bullets: [
      "Organizing and supporting interactive on-campus events focused on graphic design and student engagement.",
      "Contributing to event coordination, communication, and planning within the club.",
    ],
  },
  {
    role: "Volunteer",
    org: "Emirates Red Crescent, UAE",
    date: "March 2025",
    bullets: [
      "Packed and organized aid boxes to support relief efforts for countries in need.",
      "Contributed to a team-based humanitarian support activity.",
    ],
  },
  {
    role: "Graduation Speaker",
    org: "High School Graduation",
    date: "June 2025",
    bullets: [
      "Selected to write and deliver the senior graduation speech to an audience of 500+ people.",
      "Represented the graduating class through public speaking, communication, and leadership.",
    ],
  },
] as const;

const certifications = [
  {
    title: "One Million Prompters",
    issuer: "UAE Government Initiative",
    note: "Completed as part of the national AI literacy programme.",
  },
  {
    title: "UAE Golden Visa Holder",
    issuer: "UAE Government",
    note: "10-year residency.",
  },
] as const;

const skills = {
  "Hardware & Circuit Design": [
    "Circuit Analysis",
    "Digital Logic",
    "Embedded Systems",
    "Breadboard Prototyping",
    "Sensor Interfacing",
    "Basic Circuit Design",
    "LCD and GPIO Control",
  ],
  "Tools & Platforms": [
    "Arduino IDE",
    "Quartus Prime",
    "VS Code",
    "Git basics",
    "Waveform Simulation",
    "Schematic Entry",
  ],
  "Programming & Data": [
    "Arduino C/C++",
    "Python basics",
    "Boolean Algebra",
    "Karnaugh Maps",
    "VHDL (introductory)",
  ],
  "Professional & Soft Skills": [
    "Communication",
    "Teamwork",
    "Leadership",
    "Problem Solving",
    "Critical Thinking",
    "Event Coordination",
    "Public Speaking",
    "Technical Presentation",
  ],
};

// ─────────────────────────────────────────────────────────────────────────────

export default function ResumePage() {
  return (
    <>
      <Navbar />

      <main className="relative flex-1 bg-white text-[#0B1115]">

        {/* ── Page header ───────────────────────────────────────────────────── */}
        <section
          aria-label="Resume header"
          className="border-b border-black/[0.06] bg-[#F7F9F8]"
        >
          <div className="mx-auto max-w-5xl px-6 pb-12 pt-12 md:pb-16 md:pt-16">
            <a
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-sm text-[#4B5563] transition-colors hover:text-[#023C40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              <span aria-hidden="true">←</span>
              Back to home
            </a>

            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#023C40]">
                  Curriculum Vitae
                </p>
                <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#0B1115] md:text-5xl">
                  Yazan Kastali
                </h1>
                <p className="mt-2 text-lg text-[#4B5563]">
                  Electrical Engineering Student · RIT Dubai
                </p>
                <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11.5px] text-[#6B7280]">
                  <div className="flex items-center gap-1.5">
                    <dt className="sr-only">Email</dt>
                    <dd>
                      <a
                        href="mailto:Yazankastali@gmail.com"
                        className="transition-colors hover:text-[#023C40] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#023C40]"
                      >
                        Yazankastali@gmail.com
                      </a>
                    </dd>
                  </div>
                  <span aria-hidden="true" className="text-black/20">·</span>
                  <div>
                    <dt className="sr-only">Location</dt>
                    <dd>Dubai, UAE</dd>
                  </div>
                  <span aria-hidden="true" className="text-black/20">·</span>
                  <div className="flex items-center gap-1.5">
                    <dt className="sr-only">Availability</dt>
                    <dd className="flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#58BC82]"
                      />
                      Open to internships
                    </dd>
                  </div>
                </dl>
              </div>

              {/*
                PDF download button.
                TODO: Place the PDF file at public/resume/Yazan-Kastali-CV.pdf
                      then this link will work automatically.
              */}
              <div className="shrink-0">
                <a
                  href="/resume/Yazan-Kastali-CV.pdf"
                  download
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#023C40] px-5 text-sm font-medium text-white transition-colors hover:bg-[#012b2e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F9F8]"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M7 1v8M4 7l3 3 3-3M2 12h10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Body ──────────────────────────────────────────────────────────── */}
        <div className="mx-auto max-w-3xl px-6 py-14 md:py-20">
          <div className="space-y-14">

            {/* Education */}
            <Reveal>
              <ResumeSection label="Education">
                <div className="mt-6">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-semibold text-[#0B1115]">
                      Rochester Institute of Technology (RIT Dubai)
                    </h3>
                    <span className="font-mono text-[12px] text-[#6B7280]">
                      2026 — 2030
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#023C40]">
                    Bachelor of Science in Electrical Engineering
                  </p>
                  <p className="mt-0.5 text-sm text-[#6B7280]">
                    GPA: 3.52 / 4.0 · Expected graduation: 2030
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {[
                      "Relevant coursework: Electrical Circuits, Digital Systems, Programming Fundamentals, Embedded Systems.",
                      "Laboratory work includes breadboard prototyping, FPGA design in Quartus Prime, and sensor interfacing.",
                      "Currently in 2nd year.",
                    ].map((line) => (
                      <li key={line} className="flex gap-2.5 text-sm leading-relaxed text-[#4B5563]">
                        <span aria-hidden="true" className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-[#023C40]/40" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </ResumeSection>
            </Reveal>

            {/* Experience */}
            <Reveal delay={0.05}>
              <ResumeSection label="Experience">
                <ul className="mt-6 space-y-8">
                  {experience.map((item) => (
                    <li key={item.role}>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                        <h3 className="text-base font-semibold text-[#0B1115]">
                          {item.role}
                        </h3>
                        <span className="font-mono text-[12px] text-[#6B7280]">
                          {item.date}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-[#023C40]">
                        {item.org}
                      </p>
                      <ul className="mt-2.5 space-y-1.5">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-2.5 text-sm leading-relaxed text-[#4B5563]">
                            <span aria-hidden="true" className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-[#023C40]/40" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </ResumeSection>
            </Reveal>

            {/* Projects */}
            <Reveal delay={0.08}>
              <ResumeSection label="Engineering Projects">
                <ul className="mt-6 space-y-8">
                  {projects.map((project) => (
                    <li key={project.slug}>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                        <a
                          href={`/projects/${project.slug}`}
                          className="text-base font-semibold text-[#0B1115] underline-offset-2 hover:text-[#023C40] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                        >
                          {project.title}
                        </a>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#023C40]/20 bg-[#023C40]/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-[#023C40]">
                          {project.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[12.5px] font-medium text-[#4B5563]">
                        {project.category}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                        {project.description}
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {project.tools.slice(0, 5).map((tool) => (
                          <li key={tool}>
                            <span className="inline-flex items-center rounded-full border border-black/[0.07] bg-white px-2.5 py-0.5 text-[11.5px] text-[#374151]">
                              {tool}
                            </span>
                          </li>
                        ))}
                        {project.tools.length > 5 && (
                          <li>
                            <span className="inline-flex items-center rounded-full border border-black/[0.07] bg-white px-2.5 py-0.5 text-[11.5px] text-[#6B7280]">
                              +{project.tools.length - 5} more
                            </span>
                          </li>
                        )}
                      </ul>
                    </li>
                  ))}
                </ul>
              </ResumeSection>
            </Reveal>

            {/* Certifications & Credentials */}
            <Reveal delay={0.1}>
              <ResumeSection label="Certifications &amp; Credentials">
                <ul className="mt-6 space-y-5">
                  {certifications.map((item) => (
                    <li key={item.title}>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                        <h3 className="text-base font-semibold text-[#0B1115]">
                          {item.title}
                        </h3>
                        <span className="font-mono text-[12px] text-[#6B7280]">
                          {item.issuer}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                        {item.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </ResumeSection>
            </Reveal>

            {/* Languages */}
            <Reveal delay={0.12}>
              <ResumeSection label="Languages">
                <ul className="mt-6 divide-y divide-black/[0.05]">
                  {[
                    { lang: "Arabic", level: "Native" },
                    { lang: "English", level: "Fluent" },
                  ].map(({ lang, level }) => (
                    <li key={lang} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                      <span className="text-sm font-medium text-[#0B1115]">{lang}</span>
                      <span className="font-mono text-[12px] text-[#6B7280]">{level}</span>
                    </li>
                  ))}
                </ul>
              </ResumeSection>
            </Reveal>

          </div>
        </div>

        {/* ── Skills — full-width section below main content ─────────────────── */}
        <section
          aria-label="Skills"
          className="border-t border-black/[0.06] bg-[#F7F9F8]"
        >
          <div className="mx-auto max-w-5xl px-6 py-14 md:py-20">
            <Reveal>
              <div className="flex items-center gap-5">
                <p className="shrink-0 text-[13px] font-bold uppercase tracking-[0.22em] text-[#023C40]">
                  Skills
                </p>
                <div className="h-px flex-1 bg-[#023C40]/[0.12]" />
              </div>
            </Reveal>

            <Reveal delay={0.07}>
              <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {Object.entries(skills).map(([category, items]) => (
                  <div
                    key={category}
                    className="rounded-2xl border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(2,60,64,0.04)]"
                  >
                    <dt className="text-[11.5px] font-semibold text-[#023C40]">
                      {category}
                    </dt>
                    <dd className="mt-3">
                      <ul className="space-y-1.5">
                        {items.map((skill) => (
                          <li
                            key={skill}
                            className="flex items-center gap-2 text-[13px] text-[#374151]"
                          >
                            <span
                              aria-hidden="true"
                              className="h-1 w-1 shrink-0 rounded-full bg-[#023C40]/30"
                            />
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* Download CTA at the bottom */}
            <Reveal delay={0.12}>
              <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#023C40]/15 bg-white px-6 py-5 shadow-[0_1px_2px_rgba(2,60,64,0.04)] sm:flex-row sm:items-center">
                <p className="text-sm text-[#4B5563]">
                  Want a formatted copy of this resume?
                </p>
                {/*
                  TODO: Place the PDF at public/resume/Yazan-Kastali-CV.pdf
                        to make this download work.
                */}
                <a
                  href="/resume/Yazan-Kastali-CV.pdf"
                  download
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#023C40] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#012b2e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M7 1v8M4 7l3 3 3-3M2 12h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Download CV
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Footer ────────────────────────────────────────────────────────── */}
        <footer className="border-t border-black/[0.06] bg-white">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-sm text-[#6B7280]">
            <p>
              &copy; {new Date().getFullYear()} Yazan Kastali — Electrical
              Engineering, RIT Dubai.
            </p>
            <a
              href="/"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#023C40] transition-opacity hover:opacity-80"
            >
              ← Portfolio
            </a>
          </div>
        </footer>

      </main>
    </>
  );
}

/* ── Local helper ─────────────────────────────────────────────────────────── */

function ResumeSection({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-label={label}>
      <div className="flex items-center gap-5">
        <h2 className="shrink-0 text-[13px] font-bold uppercase tracking-[0.22em] text-[#023C40]">
          {label}
        </h2>
        <div className="h-px flex-1 bg-[#023C40]/[0.12]" />
      </div>
      {children}
    </section>
  );
}
