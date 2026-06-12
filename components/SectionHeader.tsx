type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  /**
   * `light`  → dark text on a white / off-white surface  (default)
   * `dark`   → white text on a dark teal surface
   */
  tone?: "light" | "dark";
};

/**
 * Shared section header: eyebrow → h2 → optional intro.
 *
 * Two tones supported so we can re-use the same component on both the
 * predominantly light homepage and the one intentional dark teal section.
 */
export default function SectionHeader({
  eyebrow,
  title,
  intro,
  tone = "light",
}: Props) {
  const isDark = tone === "dark";

  return (
    <div className="max-w-2xl">
      <p
        className={`text-xs uppercase tracking-[0.2em] ${
          isDark ? "text-[#E6AF2E]" : "text-[#023C40]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-3xl font-semibold tracking-tight md:text-4xl ${
          isDark ? "text-white" : "text-[#0B1115]"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-4 text-base leading-relaxed md:text-[1.05rem] ${
            isDark ? "text-white/75" : "text-[#4B5563]"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
