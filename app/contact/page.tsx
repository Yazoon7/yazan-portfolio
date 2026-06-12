import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Yazan Kastali",
  description:
    "Get in touch with Yazan Kastali — Electrical Engineering student at RIT Dubai. Open to internships, engineering collaborations, and early-career opportunities.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="relative flex-1 bg-[#023C40] text-white">

        {/* ── Subtle engineering grid — full page background ──────────────── */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:46px_46px] md:block"
        />

        {/* ── Page header ─────────────────────────────────────────────────── */}
        <section
          aria-label="Contact header"
          className="relative"
        >
          <div className="mx-auto max-w-5xl px-6 pb-6 pt-12 md:pb-8 md:pt-16">
            <a
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6AF2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#023C40]"
            >
              <span aria-hidden="true">←</span>
              Back to home
            </a>

            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#E6AF2E]">
              Contact
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Let&rsquo;s build something
              <span className="block text-white/70">practical.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65 md:text-lg">
              Open to internships, entry-level engineering roles, project
              collaborations, and early-career opportunities. If you have
              something worth building, get in touch.
            </p>
          </div>
        </section>

        {/* ── Main content ────────────────────────────────────────────────── */}
        <section
          aria-label="Contact form and details"
          className="relative"
        >
          <div className="mx-auto max-w-5xl px-6 pb-14 pt-8 md:pb-20 md:pt-10">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.15fr] md:gap-14 lg:gap-20">

              {/* Left: contact details */}
              <div className="space-y-10">
                <dl className="space-y-6">
                  <div>
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#E6AF2E]">
                      Location
                    </dt>
                    <dd className="mt-1.5 text-sm text-white/80">Dubai, UAE</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#E6AF2E]">
                      Email
                    </dt>
                    <dd className="mt-1.5 text-sm text-white/80">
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
                    <dd className="mt-1.5 flex items-center gap-2 text-sm text-white/80">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#58BC82]"
                      />
                      Open to internships &amp; engineering roles
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#E6AF2E]">
                      Field
                    </dt>
                    <dd className="mt-1.5 text-sm text-white/80">
                      Electrical Engineering · Embedded Systems · Digital Logic
                    </dd>
                  </div>
                </dl>

                {/* Separator */}
                <div className="h-px w-12 bg-[#E6AF2E]/40" />

                {/* Quick links */}
                <nav aria-label="Portfolio links" className="space-y-2.5">
                  {[
                    { label: "View projects", href: "/projects" },
                    { label: "Read resume", href: "/resume" },
                    { label: "Back to home", href: "/" },
                  ].map(({ label, href }) => (
                    <a
                      key={href}
                      href={href}
                      className="flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E6AF2E]"
                    >
                      <span aria-hidden="true" className="text-[#E6AF2E]/60">→</span>
                      {label}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Right: contact form */}
              <ContactForm />

            </div>
          </div>
        </section>

        {/* ── Footer ──────────────────────────────────────────────────────── */}
        <footer className="relative border-t border-white/[0.08]">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-sm text-white/40">
            <p>
              &copy; {new Date().getFullYear()} Yazan Kastali — Electrical
              Engineering, RIT Dubai.
            </p>
            <a
              href="/"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E6AF2E]/70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E6AF2E]"
            >
              ← Portfolio
            </a>
          </div>
        </footer>

      </main>
    </>
  );
}
