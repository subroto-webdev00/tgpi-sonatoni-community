"use client";

import { home } from "@/content/home";
import { useLanguage } from "@/components/providers/language-provider";

/** Scrolling line of short notices, below the hero. */
export function NoticeTicker() {
  const { locale } = useLanguage();
  const items = home.notices.map((notice) => notice[locale]);

  const row = (ariaHidden: boolean) => (
    <div
      className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
      aria-hidden={ariaHidden || undefined}
    >
      {items.map((text) => (
        <span key={text} className="flex items-center gap-2 whitespace-nowrap">
          <span className="font-bold text-gold-400">: :</span>
          {text}
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-y border-gold-400/70 bg-primary-950 py-2 text-[13px] text-white sm:py-2.5 sm:text-sm md:text-base">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
