import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type CardVariant = "default" | "elevated" | "outlined" | "highlight" | "blush";

interface CardProps extends ComponentProps<"div"> {
  variant?: CardVariant;
  /** Adds a hover lift effect (for clickable / featured cards). */
  interactive?: boolean;
}

const variants: Record<CardVariant, string> = {
  default: "bg-surface border border-border shadow-soft",
  elevated: "bg-surface shadow-card border border-border/70",
  outlined: "bg-transparent border border-primary-200",
  highlight: "bg-gold-50 border border-gold-400/40 shadow-soft",
  blush: "bg-blush-50 border border-blush-200 shadow-soft",
};

export function Card({
  variant = "default",
  interactive,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card",
        variants[variant],
        interactive &&
          "transition-all duration-300 hover:-translate-y-1 hover:border-primary-500/50 hover:shadow-lift",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1.5 p-5 sm:p-6", className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      className={cn("text-subheading font-bold text-primary-900", className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-muted", className)} {...props} />;
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("px-5 pb-5 sm:px-6 sm:pb-6", className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex items-center gap-3 px-5 pb-5 sm:px-6 sm:pb-6", className)}
      {...props}
    />
  );
}
