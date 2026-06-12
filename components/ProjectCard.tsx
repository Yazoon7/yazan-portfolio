import type { Project } from "@/lib/projects";
import InteractiveCard from "@/components/InteractiveCard";
import ProjectPreview from "@/components/ProjectPreview";

type Props = {
  project: Project;
};

/**
 * White / light project card with an aspect-video engineering preview at
 * the top and editorial text content below. The entire card is a single
 * keyboard-focusable link. InteractiveCard handles the mouse spotlight
 * and subtle 3D tilt.
 *
 * The preview area renders the in-house engineering SVG (or `coverImage`
 * if one is set in `lib/projects.ts`). No external stock imagery.
 */
export default function ProjectCard({ project }: Props) {
  return (
    <InteractiveCard
      className={[
        "h-full rounded-2xl border border-black/[0.07] bg-white",
        "shadow-[0_1px_2px_rgba(2,60,64,0.04),0_12px_28px_-18px_rgba(2,60,64,0.18)]",
        "transition-[transform,box-shadow,border-color] duration-300",
        "hover:-translate-y-0.5 hover:border-[#023C40]/30",
        "hover:shadow-[0_2px_4px_rgba(2,60,64,0.06),0_24px_48px_-22px_rgba(2,60,64,0.30)]",
      ].join(" ")}
    >
      <a
        href={`/projects/${project.slug}`}
        aria-label={`${project.title} — ${project.category}`}
        className="flex h-full flex-col rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#023C40]"
      >
        {/* ── Visual preview ─────────────────────────────────────────────── */}
        <div className="relative aspect-video w-full overflow-hidden rounded-t-2xl border-b border-black/[0.05] bg-[#F3F7F6]">
          <ProjectPreview
            type={project.previewType}
            coverImage={project.coverImage}
            coverAlt={project.coverAlt}
            coverFit={project.coverFit}
          />
        </div>

        {/* ── Text content ───────────────────────────────────────────────── */}
        <div className="flex flex-1 flex-col p-6 md:p-7">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#023C40]">
            {project.category}
          </p>
          <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[#0B1115] md:text-xl">
            {project.title}
          </h3>
          <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#4B5563]">
            {project.description}
          </p>
          <p className="mt-6 flex items-center gap-1.5 text-sm font-medium text-[#023C40]">
            View project
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover/card:translate-x-1"
            >
              →
            </span>
          </p>
        </div>
      </a>
    </InteractiveCard>
  );
}
