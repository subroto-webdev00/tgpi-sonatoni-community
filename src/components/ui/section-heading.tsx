import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "mb-10 max-w-3xl md:mb-14",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "mb-3 inline-block rounded-pill px-4 py-1 text-sm font-semibold",
            dark
              ? "bg-surface/10 text-gold-300 ring-1 ring-white/15"
              : "bg-gold-100 text-gold-800",
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "text-3xl font-bold leading-snug md:text-heading",
          dark ? "text-white" : "text-primary-900",
        )}
      >
        {title}
      </h2>
      <div
        className={cn(
          "mt-4 h-1 w-16 rounded-pill bg-gold-400",
          align === "center" && "mx-auto",
        )}
        aria-hidden="true"
      />
      {description && (
        <p className={cn("mt-4 text-base md:text-lg", dark ? "text-primary-100" : "text-muted")}>
          {description}
        </p>
      )}
    </div>
  );
}
