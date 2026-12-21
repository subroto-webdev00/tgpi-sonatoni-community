import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "gold" | "purple" | "pink" | "onDark";

const tones: Record<Tone, string> = {
  gold: "bg-gold-100 text-gold-700",
  purple: "bg-primary-100 text-primary-700",
  pink: "bg-blush-100 text-blush-600",
  onDark: "bg-surface/10 text-gold-300 ring-1 ring-white/15",
};

/** Rounded square that holds an icon. */
export function IconBadge({
  children,
  tone = "gold",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "grid size-12 shrink-0 place-items-center rounded-control text-2xl transition-transform duration-200 group-hover:scale-110",
        tones[tone],
        className,
      )}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
