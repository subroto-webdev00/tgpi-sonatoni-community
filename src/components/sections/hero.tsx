
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { home } from "@/content/home";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { joinHref } from "@/config/navigation";
import { cn } from "@/lib/cn";

const slides = [
  {
    src: "/images/hero-slide-1.webp",
    alt: "শ্রীশ্রী রাধা মাধব",
    position: "center 45%",
  },
  {
    src: "/images/hero-slide-2.jpg",
    alt: "মা সরস্বতীর প্রতিমা",
    position: "60% 40%",
  },
  {
    src: "/images/hero-pandal.webp",
    alt: "সরস্বতী পূজার মণ্ডপ",
    position: "center 50%",
  },
];

const SLIDE_MS = 4000;
const TYPE_MS = 40;
const WAIT_MS = 4000;

type AnimationPhase = "heading" | "tagline";

export function Hero() {
  const { locale, t } = useLanguage();
  const c = home.hero;

  const [index, setIndex] = useState(0);

  const title = c.title[locale];
  const tagline = c.tagline[locale];

  const headingLetters = Array.from(title);
  const taglineLetters = Array.from(tagline);

  const firstPartText = locale === "bn" ? "টিজিপিআই সনাতনী" : "Welcome to";
  const firstPartLength = Array.from(firstPartText).length;

  const [phase, setPhase] = useState<AnimationPhase>("heading");
  const [shown, setShown] = useState(0);
  const [contentReady, setContentReady] = useState(false);

  const activeLetters = phase === "heading" ? headingLetters : taglineLetters;
  const typingDone = shown >= activeLetters.length;

  // Background Slideshow
  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, SLIDE_MS);

    return () => window.clearInterval(timer);
  }, []);

  // Reset animation when language changes
  useEffect(() => {
    const id = window.setTimeout(() => {
      setPhase("heading");
      setShown(0);
      setContentReady(false);
    }, 0);

    return () => window.clearTimeout(id);
  }, [title, tagline]);

  // Continuous Typing Animation
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduce) {
      const id = window.setTimeout(() => {
        setPhase("tagline");
        setShown(taglineLetters.length);
        setContentReady(true);
      }, 0);

      return () => window.clearTimeout(id);
    }

    if (!typingDone) {
      const timer = window.setTimeout(() => {
        setShown((n) => n + 1);
      }, TYPE_MS);

      return () => window.clearTimeout(timer);
    }

    // Heading finishes -> Tagline starts immediately
    if (phase === "heading") {
      const id = window.setTimeout(() => {
        setPhase("tagline");
        setShown(0);
      }, 0);

      return () => window.clearTimeout(id);
    }

    // Tagline completes -> Show buttons permanently
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setContentReady(true);

    // Wait -> Restart heading
    const timer = window.setTimeout(() => {
      setPhase("heading");
      setShown(0);
    }, WAIT_MS);

    return () => window.clearTimeout(timer);
  }, [shown, phase, typingDone, taglineLetters.length]);

  return (
    <section
      id="home"
      className="hero-screen relative isolate -mt-[4.5rem] flex items-center overflow-hidden text-left text-white xl:-mt-20"
    >
      {/* Background Slideshow */}
      {slides.map((slide, i) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={i === 0 ? slide.alt : ""}
          aria-hidden={i === 0 ? undefined : true}
          fill
          priority={i === 0}
          loading="eager"
          sizes="100vw"
          style={{ objectPosition: slide.position }}
          className={cn(
            "-z-30 object-cover transition-opacity duration-[1500ms] ease-in-out",
            i === index ? "opacity-100" : "opacity-0",
          )}
        />
      ))}

      {/* Dark Overlay */}
      <div
        className="absolute inset-0 -z-20 bg-gradient-to-r from-[#0B0710]/80 via-[#100916]/70 to-[#100916]/25"
        aria-hidden="true"
      />

      {/* Bottom Overlay */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#100916]/75 via-transparent to-[#100916]/15"
        aria-hidden="true"
      />

      {/* Pink Ambient Glow */}
      <div
        className="pointer-events-none absolute -left-40 top-1/4 -z-10 size-[450px] rounded-full bg-pink-600/15 blur-[140px]"
        aria-hidden="true"
      />

      <Container className="relative z-10 w-full py-4 sm:py-12 lg:py-14 xl:py-20">
        <div className="max-w-4xl">
          {/* Institute Label */}
          <p className="motion-safe:animate-fade-up mb-7 inline-flex max-w-full items-center gap-3 border-l-[3px] border-pink-400 bg-pink-500/10 px-5 py-3 text-[0.8125rem] font-semibold text-pink-200 backdrop-blur-md sm:text-sm">
            <span className="size-2 shrink-0 bg-pink-400 shadow-[0_0_12px_rgba(244,114,182,0.8)]" />
            {siteConfig.institute[locale]}
          </p>

          {/* Main Heading */}
          <h1
            className="motion-safe:animate-fade-up max-w-none whitespace-nowrap text-[clamp(1.25rem,4.2vw,3.25rem)] font-extrabold leading-[1.25] tracking-tight drop-shadow-[0_3px_12px_rgba(0,0,0,0.45)]"
            style={{ animationDelay: "120ms" }}
            aria-label={title}
          >
            <span className="relative inline-block" aria-hidden="true">
              {/* Invisible Text for Layout */}
              <span className="invisible">{title}</span>

              {/* Visible Heading */}
              <span className="absolute inset-0">
                {/* First Part - White */}
                <span className="text-white">
                  {headingLetters
                    .slice(
                      0,
                      phase === "heading"
                        ? Math.min(shown, firstPartLength)
                        : firstPartLength,
                    )
                    .join("")}
                </span>

                {/* Second Part - Pink Gradient */}
                {" "}
                <span className="bg-gradient-to-r from-pink-300 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
                  {phase === "heading"
                    ? headingLetters.slice(firstPartLength + 1, shown).join("")
                    : headingLetters.slice(firstPartLength + 1).join("")}
                </span>
              </span>

              {/* Moving Typing Cursor */}
              {phase === "heading" && !typingDone && (
                <span
                  className="absolute top-0 ml-1 inline-block h-[1em] w-[3px] animate-pulse rounded-full bg-pink-400 align-middle"
                  style={{
                    left: `${Math.min(
                      (shown / headingLetters.length) * 100,
                      100,
                    )}%`,
                  }}
                />
              )}
            </span>
          </h1>

          {/* Pink Divider */}
          <div className="mt-6 flex items-center gap-3">
            <span className="h-[3px] w-16 bg-pink-400" />
            <span className="h-[3px] w-5 bg-pink-400/40" />
          </div>

          {/* Tagline */}
          <p
            className={cn(
              "mt-7 min-h-[4.5rem] max-w-3xl text-base font-semibold leading-9 text-white drop-shadow-md sm:text-lg md:min-h-[5rem] md:text-xl lg:text-2xl",
              contentReady && "motion-safe:animate-fade-up",
            )}
            aria-live="polite"
          >
            {phase === "tagline" ? (
              <>
                {taglineLetters.slice(0, shown).join("")}

                {!typingDone && (
                  <span className="ml-1 inline-block h-[0.8em] w-[2px] animate-pulse bg-pink-400 align-middle" />
                )}
              </>
            ) : (
              <span className="invisible">{tagline}</span>
            )}
          </p>

          {/* Action Buttons */}
          <div
            className={cn(
              "mt-9 flex flex-col items-start gap-4 transition-all duration-700 sm:flex-row sm:items-center",
              contentReady
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-5 opacity-0",
            )}
          >
            {/* Join Community - Final Style */}
            <div className="group relative block w-full overflow-hidden p-[2px] sm:inline-block sm:w-auto">
          <div className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#ec4899_0deg_60deg,transparent_60deg_360deg)]" />
              <Button
              href={joinHref}
              size="lg"
              variant="primary"
              className="relative z-10 min-h-12 w-full rounded-none border-0 bg-pink-600 px-4 sm:px-7 text-sm font-normal text-white shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-transform duration-300 hover:scale-105 hover:bg-[#000000]! sm:w-auto sm:text-base"
            >
              {t.nav.joinCommunity}
            </Button>
            </div>

            {/* Explore Community */}
            <Button
              href="#about"
              size="lg"
              variant="primary"
              className="min-h-12 w-full rounded-none border border-white/70 bg-transparent! px-4 sm:px-7 text-sm font-bold text-white shadow-none transition-all duration-300 hover:border-pink-300 hover:bg-[#000000]! hover:text-white sm:w-auto sm:text-base"
            >
              {c.explore[locale]}
              <ArrowRightIcon className="size-5" />
            </Button>
          </div>

          {/* Slide Indicators */}
          <div className="mt-12 flex items-center justify-start gap-3">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`স্লাইড ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className="grid size-10 shrink-0 place-items-center rounded-full focus-visible:ring-2 focus-visible:ring-pink-300"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2 transition-all duration-300",
                    i === index
                      ? "w-10 bg-pink-400 shadow-[0_0_12px_rgba(244,114,182,0.6)]"
                      : "w-3 bg-white/40 hover:bg-pink-300",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
