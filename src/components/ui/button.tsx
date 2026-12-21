import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  /** Solid white, for dark backgrounds */
  | "light"
  /** White outline, for dark backgrounds */
  | "onDark";
export type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  Omit<ComponentProps<"button">, keyof BaseProps> & { href?: undefined };

type ButtonAsLink = BaseProps &
  Omit<ComponentProps<typeof Link>, keyof BaseProps> & {
    href: ComponentProps<typeof Link>["href"];
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-700 text-white shadow-soft hover:bg-primary-800 hover:shadow-card active:bg-primary-900",
  secondary:
    "bg-gold-400 text-primary-950 shadow-soft hover:bg-gold-300 hover:shadow-gold active:bg-gold-500",
  outline:
    "border border-primary-700 bg-transparent text-primary-700 hover:bg-primary-50 active:bg-primary-100",
  ghost: "bg-transparent text-primary-800 hover:bg-primary-50 active:bg-primary-100",
  light:
    "bg-surface text-primary-800 shadow-soft hover:bg-primary-50 hover:shadow-card active:bg-primary-100",
  onDark:
    "border border-white/70 bg-surface/5 text-white backdrop-blur-sm hover:bg-surface/15 active:bg-surface/25",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-base",
  lg: "h-13 px-7 text-lg",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    fullWidth,
    className,
    children,
    ...rest
  } = props;

  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  );

  if ("href" in rest && rest.href !== undefined) {
    const linkProps = rest as Omit<ButtonAsLink, keyof BaseProps>;
    // Absolute http(s) links open in a new tab.
    const external =
      typeof linkProps.href === "string" && /^https?:\/\//.test(linkProps.href);
    const externalProps = external
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};
    return (
      <Link className={classes} {...externalProps} {...linkProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as Omit<ButtonAsButton, keyof BaseProps>;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
