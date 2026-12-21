"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/cn";

/** Lotus emblem: purple disc with golden petals. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("size-11 shrink-0", className)}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="23" fill="#562385" stroke="#e9b52c" strokeWidth="2" />
      {/* outer petals */}
      <path d="M24 12c4 5 5 11 0 18-5-7-4-13 0-18z" fill="#f4cd57" />
      <path d="M12 20c6 0 10 3 12 10-7 0-11-3-12-10z" fill="#e9b52c" />
      <path d="M36 20c-6 0-10 3-12 10 7 0 11-3 12-10z" fill="#e9b52c" />
      {/* base */}
      <path d="M13 32c5 5 17 5 22 0-4 1-8 1.5-11 1.5S17 33 13 32z" fill="#f4cd57" />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  /** Show the institute line under the community name. */
  showSubtitle?: boolean;
  /** Visibility classes for the subtitle (default: from the sm breakpoint). */
  subtitleClassName?: string;
  onClick?: () => void;
}

export function Logo({
  className,
  showSubtitle = true,
  subtitleClassName = "hidden sm:block",
  onClick,
}: LogoProps) {
  const { locale } = useLanguage();

  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("flex items-center gap-3", className)}
      aria-label={siteConfig.name[locale]}
    >
      <Image
        src="/images/logo.webp"
        alt=""
        width={900}
        height={600}
        priority
        sizes="(max-width: 640px) 66px, (max-width: 1280px) 72px, 84px"
        className="h-11 w-auto shrink-0 sm:h-12 xl:h-14"
      />
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="truncate text-lg font-bold text-primary-900 sm:text-xl">
          {siteConfig.name[locale]}
        </span>
        {showSubtitle && (
          <span className={cn("truncate text-xs text-muted", subtitleClassName)}>
            {siteConfig.institute[locale]}
          </span>
        )}
      </span>
    </Link>
  );
}
