import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const communityActionBase =
  "relative z-10 inline-flex min-h-12 min-w-0 max-w-full items-center justify-center gap-2 rounded-none border-0 bg-pink-600! px-4 text-center text-sm font-normal leading-tight whitespace-normal text-white! shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-transform duration-300 hover:scale-105 hover:bg-black! disabled:opacity-60 sm:px-7 sm:text-base motion-reduce:transition-none motion-reduce:hover:scale-100";
export const communityActionClass = `${communityActionBase} w-full sm:w-auto`;
export const communityActionFullClass = `${communityActionBase} w-full`;
export function CommunityActionFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("group relative flex w-full min-w-0 overflow-hidden p-[2px] sm:w-auto", className)}>
      <span aria-hidden="true" className="community-border-spin pointer-events-none absolute inset-[-100%] bg-[conic-gradient(from_90deg_at_50%_50%,#f472b6_0deg,#ec4899_45deg,transparent_80deg_360deg)]" />
      {children}
    </div>
  );
}
