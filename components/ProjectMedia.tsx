import Image from "next/image";
import type { MediaItem } from "@/lib/projects";

type Props = {
  items: MediaItem[];
};

/**
 * Renders a project's real media (photos, screenshots, and videos) on the
 * detail page. Each item sits in a rounded, dark-surface card consistent with
 * the project case-study aesthetic.
 *
 * - Images use next/image with `fill`; "contain" suits schematics/diagrams.
 * - Videos use a native <video> with controls, muted, playsInline, and loop —
 *   letterboxed inside an aspect-video frame so portrait clips never break the
 *   mobile layout.
 */
export default function ProjectMedia({ items }: Props) {
  if (!items.length) return null;

  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2">
      {items.map((item, i) => (
        <figure
          key={`${item.src}-${i}`}
          className={`overflow-hidden rounded-2xl border border-white/[0.10] bg-white/[0.03] ${
            item.wide ? "md:col-span-2" : ""
          }`}
        >
          <div className="relative aspect-video w-full overflow-hidden bg-[#01292c]">
            {item.kind === "image" ? (
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1000px"
                className={
                  item.fit === "contain"
                    ? "object-contain p-2"
                    : "object-cover"
                }
              />
            ) : (
              <video
                className="absolute inset-0 h-full w-full object-contain"
                controls
                muted
                loop
                playsInline
                preload="metadata"
                poster={item.poster}
                aria-label={item.alt}
              >
                <source src={item.src} />
                Your browser does not support embedded video. You can download
                the clip from the link instead.
              </video>
            )}
          </div>

          {item.caption && (
            <figcaption className="p-5 text-sm leading-relaxed text-white/70">
              {item.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
