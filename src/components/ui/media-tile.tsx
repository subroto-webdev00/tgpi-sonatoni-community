import Image from "next/image";
import type { ReactNode } from "react";
import { ImageIcon, PlayIcon } from "./icons";
import { LogoMark } from "./logo";
import { cn } from "@/lib/cn";

const tones = [
  "from-primary-900 via-primary-700 to-primary-500",
  "from-primary-800 via-primary-700 to-gold-600",
  "from-primary-950 via-primary-800 to-primary-600",
  "from-gold-700 via-primary-700 to-primary-900",
] as const;

interface MediaTileProps {
  kind?: "image" | "video";
  /** Real photo/video poster. When omitted, a clearly-marked placeholder is shown. */
  src?: string;
  alt: string;
  caption: string;
  /** Text shown on placeholders, e.g. "Photo coming soon" */
  placeholderLabel: string;
  tone?: 0 | 1 | 2 | 3;
  icon?: ReactNode;
  className?: string;
  /** How the image fits the tile. */
  fit?: "cover" | "contain";
  /** Enable the hover zoom effect. */
  zoom?: boolean;
}

/** Gallery tile. Pass `src` to show a real image; otherwise shows a placeholder. */
export function MediaTile({
  kind = "image",
  src,
  alt,
  caption,
  placeholderLabel,
  tone = 0,
  icon,
  className,
  fit = "cover",
  zoom = true,
}: MediaTileProps) {
  return (
    <figure
      className={cn(
        "group relative isolate overflow-hidden rounded-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 33vw, 50vw"
          className={cn(
            fit === "contain" ? "object-contain" : "object-cover",
            zoom && "transition-transform duration-500 group-hover:scale-105",
          )}
        />
      ) : (
        <div
          className={cn("absolute inset-0 bg-linear-to-br", tones[tone])}
          role="img"
          aria-label={`${alt} — ${placeholderLabel}`}
        >
          <LogoMark className="absolute -right-6 -top-6 size-32 opacity-15 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
          {kind === "video" ? (
            // The play button owns the centre, so the label sits top-left.
            <span className="absolute left-3 top-3 rounded-pill bg-black/25 px-3 py-0.5 text-xs text-white/90">
              {placeholderLabel}
            </span>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white/90">
              <span className="text-4xl text-gold-300">{icon ?? <ImageIcon />}</span>
              <span className="rounded-pill bg-black/25 px-3 py-0.5 text-xs">
                {placeholderLabel}
              </span>
            </div>
          )}
        </div>
      )}

      {kind === "video" && (
        <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold-400 pl-1 text-2xl text-primary-950 shadow-gold transition-transform duration-300 group-hover:scale-110">
          <PlayIcon />
        </span>
      )}

      <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-4 pb-3 pt-8 text-sm font-medium text-white">
        {caption}
      </figcaption>
    </figure>
  );
}
