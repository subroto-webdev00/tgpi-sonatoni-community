import type { ComponentProps } from "react";
import { Container } from "./container";
import { cn } from "@/lib/cn";

type Tone = "white" | "soft" | "blush" | "dark";

const tones: Record<Tone, string> = {
  white: "bg-background",
  soft: "bg-surface-2",
  blush:
    "relative isolate overflow-hidden bg-[radial-gradient(60rem_30rem_at_50%_-10%,rgba(236,72,153,0.16),transparent_70%)] bg-background",
  dark: "relative isolate overflow-hidden bg-[radial-gradient(50rem_26rem_at_15%_0%,rgba(236,72,153,0.3),transparent_65%),radial-gradient(40rem_24rem_at_95%_100%,rgba(219,39,119,0.22),transparent_70%)] bg-[#0b0b12] text-white",
};

interface SectionProps extends Omit<ComponentProps<"section">, "id"> {
  id: string;
  tone?: Tone;
}

/** Page section: anchor id, consistent vertical rhythm and container. */
export function Section({
  id,
  tone = "white",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("section-y", tones[tone], className)}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}
