import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Centers content to the site's max width with responsive gutters. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-page page-gutter", className)}
      {...props}
    />
  );
}
