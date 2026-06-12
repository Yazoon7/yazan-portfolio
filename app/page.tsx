import Navbar from "@/components/Navbar";
import SectionHeader from "@/components/SectionHeader";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import HeroVisual from "@/components/HeroVisual";
import ContactForm from "@/components/ContactForm";
import { projects } from "@/lib/projects";

// ─── Homepage-specific data ───────────────────────────────────────────────────

// Show the first 4 projects as "featured" — link to /projects for the rest.
const featured = projects.slice(0, 4);

const highlights = [
  {
    title: "Third Place — AI Malware Detection Competition",
    description:
      "Built an AI-powered malware detection system with my team for the RIT Dubai 14th Annual Engineering Competition. Awarded a 10,000 AED prize for third place in the Cybersecurity Competition.",
    year: "Nov 2024",
  },
  {
    title: "Graduation Speaker",
    description:
      "Selected to write and deliver the senior graduation speech to an audience of 500+ people, representing the graduating class.",
    year: "June 2025",
  },
] as const;

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="relative flex-1 bg-white text-[#0B1115]">

        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <section aria-label="Introduction" className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(80% 60% at 90% 0%, rgba(2,60,64,0.05), transparent 60%), radial-gradient(60% 50% at 0% 100%, rgba(230,175,46,0.05), transparent 60%)",
              }}
            />
          </div>

          <div className="mx-auto max-w-6xl px-6 pb-16 pt-10 md:pb-24 md:pt-14 lg:pt-18">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-12 lg:gap-16">

              {/* Left: engineering visual */}
              <div className="order-2 md:order-1">
                <HeroVisual />
              </div>

              {/* Right: headline · text · CTAs */}
              <div className="order-1 md:order-2">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#023C40]">
                  Portfolio · Engineering
                </p>
                <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#0B1115] sm:text-4xl md:text-[2.9rem] md:leading-[1.06] lg:text-[3.3rem]">
                  I&rsquo;m Yazan Kastali,
                  <span className="block text-[#023C40]">
                    an Electrical Engineering student.
                  </span>
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4B5563] md:text-base">
                  Studying Electrical Engineering at{" "}
                  <span className="font-medium text-[#0B1115]">RIT Dubai</span>,
                  focused on embedded systems, circuit analysis, and practical
                  hardware-driven projects. I&rsquo;m especially interested in
                  building systems that are useful, reliable, and contribute to
                  a more sustainable future.
                </p>

                <div className="mt-7 flex flex-wrap gap-2.5">
                  <a
                    href="/projects"
                    className="inline-flex h-10 items-center justify-center rounded-full bg-[#023C40] px-5 text-sm font-medium text-white transition-colors hover:bg-[#012b2e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  >
                    Projects<span aria-hidden="true" className="ml-1.5">→</span>
                  </a>
                  <a
                    href="/resume"
                    className="inline-flex h-10 items-center justify-center rounded-full border border-black/15 bg-white px-5 text-sm font-medium text-[#0B1115] transition-colors hover:border-[#023C40] hover:text-[#023C40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  >
                    Resume
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex h-10 items-center justify-center rounded-full border border-black/15 bg-white px-5 text-sm font-medium text-[#0B1115] transition-colors hover:border-[#023C40] hover:text-[#023C40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  >
                    Contact
                  </a>
                </div>

                <dl className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B7280]">
                  <div className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#58BC82]" />
                    <dt className="sr-only">Status</dt>
                    <dd>Open to internships</dd>
                  </div>
                  <div><dt className="sr-only">Location</dt><dd>Dubai, UAE</dd></div>
                  <div><dt className="sr-only">Field</dt><dd>Embedded · Circuits · Digital Systems</dd></div>
                </dl>
              </div>

            </div>
          </div>
        </section>

        {/* ── About ─────────────────────────────────────────────────────────── */}
        <section
          id="about"
          aria-label="About me"
          className="scroll-mt-20 border-t border-black/[0.06] bg-[#F7F9F8]"
        >
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#023C40]">
                  About
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#1f2937] md:text-lg">
                  I&rsquo;m studying Electrical Engineering at RIT Dubai,
                  where I&rsquo;m building a foundation in circuits, digital
                  systems, embedded hardware, and problem-solving. I&rsquo;m
                  especially interested in practical engineering projects that
                  can make technology more useful and sustainable.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                  This portfolio documents what I build and learn along the
                  way: coursework projects, competitions, and personal hardware
                  and software experiments.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Featured Projects ─────────────────────────────────────────────── */}
        <section
          id="projects"
          aria-label="Featured projects"
          className="scroll-mt-20 bg-white"
        >
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-18">
            <Reveal>
              <SectionHeader
                eyebrow="Projects"
                title="Selected work"
                intro="Engineering and technology projects from coursework, labs, and competitions."
              />
            </Reveal>

            <ul className="mt-8 grid grid-cols-1 gap-5 md:mt-10 md:grid-cols-2 md:gap-6">
              {featured.map((project, i) => (
                <li key={project.slug}>
                  <Reveal delay={i * 0.07} className="h-full">
                    <ProjectCard project={project} />
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal delay={0.14}>
              <div className="mt-8 md:mt-10">
                <a
                  href="/projects"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#023C40] px-5 text-sm font-medium text-white transition-colors hover:bg-[#012b2e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  View all projects
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Highlights ────────────────────────────────────────────────────── */}
        <section
          id="highlights"
          aria-label="Highlights"
          className="scroll-mt-20 border-t border-black/[0.06] bg-[#F7F9F8]"
        >
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-18">
            <Reveal>
              <SectionHeader
                eyebrow="Highlights"
                title="A few moments"
                intro="Selected recognition and contributions from school and university."
              />
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-2 md:gap-5">
                {highlights.map((item, i) => (
                  <li
                    key={item.title}
                    className="flex gap-5 rounded-2xl border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(2,60,64,0.04),0_8px_20px_-16px_rgba(2,60,64,0.14)]"
                  >
                    <div
                      aria-hidden="true"
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#023C40]/[0.07] font-mono text-xs font-bold text-[#023C40]"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <h3 className="text-base font-semibold text-[#0B1115]">
                          {item.title}
                        </h3>
                        <span className="font-mono text-[11px] text-[#9CA3AF]">
                          {item.year}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ── Resume preview ────────────────────────────────────────────────── */}
        <section
          id="resume"
          aria-label="Resume preview"
          className="scroll-mt-20 bg-white"
        >
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-18">
            <Reveal>
              <div className="flex flex-col gap-6 rounded-2xl border border-black/[0.06] bg-[#F7F9F8] p-6 shadow-[0_1px_3px_rgba(2,60,64,0.04)] md:flex-row md:items-center md:justify-between md:p-8">
                <div className="max-w-xl">
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#023C40]">
                    Resume
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#0B1115] md:text-3xl">
                    Education, skills &amp; projects.
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
                    The full web resume covers my education at RIT Dubai,
                    engineering projects, experience, and skills. A formatted
                    PDF is also available to download.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <a
                    href="/resume"
                    className="inline-flex h-11 items-center justify-center rounded-full bg-[#023C40] px-6 text-sm font-medium text-white transition-colors hover:bg-[#012b2e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F9F8]"
                  >
                    View Resume
                  </a>
                  {/* TODO: Place PDF at public/resume/Yazan-Kastali-CV.pdf */}
                  <a
                    href="/resume/Yazan-Kastali-CV.pdf"
                    download
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-6 text-sm font-medium text-[#0B1115] transition-colors hover:border-[#023C40] hover:text-[#023C40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F9F8]"
                  >
                    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M7 1v8M4 7l3 3 3-3M2 12h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Download CV
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Contact ───────────────────────────────────────────────────────── */}
        <section
          id="contact"
          aria-label="Contact"
          className="relative scroll-mt-20 border-t border-black/[0.06] bg-[#023C40]"
        >
          {/* Faint engineering grid inside the dark band */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:46px_46px] md:block"
          />
          <div className="relative mx-auto max-w-6xl px-6 py-14 md:py-20">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.1fr] md:gap-14 lg:gap-20">

              {/* Left: info panel */}
              <Reveal>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#E6AF2E]">
                    Contact
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                    Let&rsquo;s build something
                    <span className="block">practical.</span>
                  </h2>
                  <p className="mt-5 max-w-sm text-base leading-relaxed text-white/75">
                    Open to internships, entry-level engineering roles,
                    project collaborations, and early-career opportunities.
                    If you have something worth building, get in touch.
                  </p>

                  <dl className="mt-10 space-y-4">
                    <div>
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#E6AF2E]">
                        Location
                      </dt>
                      <dd className="mt-1 text-sm text-white/85">Dubai, UAE</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#E6AF2E]">
                        Email
                      </dt>
                      <dd className="mt-1 text-sm text-white/85">
                        <a
                          href="mailto:Yazankastali@gmail.com"
                          className="transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E6AF2E]"
                        >
                          Yazankastali@gmail.com
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#E6AF2E]">
                        Availability
                      </dt>
                      <dd className="mt-1 flex items-center gap-2 text-sm text-white/85">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#58BC82]"
                        />
                        Open to internships, engineering projects, and early-career opportunities
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>

              {/* Right: contact form */}
              <Reveal delay={0.12}>
                <ContactForm />
              </Reveal>

            </div>
          </div>
        </section>

        {/* ── Footer ────────────────────────────────────────────────────────── */}
        <footer className="border-t border-black/[0.06] bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-sm text-[#6B7280]">
            <p>
              &copy; {new Date().getFullYear()} Yazan Kastali. Built with
              Next.js and Tailwind CSS.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#4B5563]">
              v0.3 · Engineering portfolio
            </p>
          </div>
        </footer>

      </main>
    </>
  );
}
