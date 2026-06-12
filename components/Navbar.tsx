const navLinks = [
  { label: "Home",     href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Resume",   href: "/resume" },
  { label: "Contact",  href: "/contact" },
] as const;

/**
 * The LinkedIn "in" lettermark as an inline SVG — no icon library needed.
 * Path source: Font Awesome 6 `linkedin-in` (viewBox 0 0 448 512).
 * Three sub-paths in one `d`: left column, i-dot, and the n character.
 */
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 448 512"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
    </svg>
  );
}

/** Shared classes for the LinkedIn icon button on all breakpoints. */
const liClasses =
  "inline-flex items-center justify-center rounded-full border border-black/[0.12] text-[#023C40] transition-colors hover:border-[#023C40] hover:bg-[#023C40]/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

/**
 * Apple-style sticky navbar — four core links + LinkedIn icon button.
 *
 * - White / off-white surface with a hairline bottom border
 * - Dark teal (#023C40) brand wordmark on the left
 * - Text links with a subtle teal underline that animates on hover + focus
 * - LinkedIn sits after the nav links as a small circular icon button
 * - Backdrop blur keeps it elegant when content scrolls underneath
 */
export default function Navbar() {
  return (
    <nav
      aria-label="Main navigation"
      className="sticky top-0 z-50 border-b border-black/[0.06] bg-white/85 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 md:h-16">

        {/* Brand */}
        <a
          href="/"
          aria-label="Yazan Kastali — home"
          className="inline-flex items-center gap-3 rounded text-sm font-medium tracking-tight text-[#023C40] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#023C40]" />
          <span className="flex items-baseline gap-2 whitespace-nowrap">
            <span className="font-semibold text-[#0B1115]">Yazan Kastali</span>
            <span className="hidden text-[13px] font-normal text-[#4B5563] sm:inline">
              — Electrical Engineering
            </span>
          </span>
        </a>

        {/* Desktop links + LinkedIn icon — visible on sm+ */}
        <ul className="hidden items-center gap-1 sm:flex md:gap-2">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="group/link relative inline-flex h-9 items-center rounded px-3 text-[13.5px] font-medium text-[#0B1115] transition-colors hover:text-[#023C40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                {label}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 -bottom-px h-px origin-center scale-x-0 bg-[#023C40] transition-transform duration-300 ease-out group-hover/link:scale-x-100 group-focus-visible/link:scale-x-100"
                />
              </a>
            </li>
          ))}

          {/* LinkedIn — icon-only circular button */}
          <li className="ml-1">
            <a
              href="https://www.linkedin.com/in/yazankastali"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in new tab)"
              className={`${liClasses} h-8 w-8`}
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>
          </li>
        </ul>

        {/* Mobile: Projects pill + LinkedIn icon button */}
        <div className="flex items-center gap-2 sm:hidden">
          <a
            href="/projects"
            className="inline-flex h-9 items-center rounded-full border border-black/10 px-3.5 text-xs font-medium text-[#023C40] transition-colors hover:border-[#023C40] hover:bg-[#023C40]/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023C40] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            Projects
          </a>
          <a
            href="https://www.linkedin.com/in/yazankastali"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in new tab)"
            className={`${liClasses} h-9 w-9`}
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
          </a>
        </div>

      </div>
    </nav>
  );
}
