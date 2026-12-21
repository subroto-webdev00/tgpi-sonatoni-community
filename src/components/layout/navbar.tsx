"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { homeSectionIds, joinHref, navItems } from "@/config/navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const { locale, t, setLocale } = useLanguage();

  const [hideOnScroll, setHideOnScroll] = useState(false);
  const [open, setOpen] = useState(false);

  // Hide navbar on scroll down
  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;

      if (Math.abs(y - lastY) < 6) return;

      setHideOnScroll(y > lastY && y > 96);
      lastY = y;
    };

    const show = () => {
      lastY = window.scrollY;
      setHideOnScroll(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("tpi:nav-show", show);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("tpi:nav-show", show);
    };
  }, []);

  const activeSection = useActiveSection(homeSectionIds);

  const currentId = pathname === "/" ? (activeSection ?? "home") : null;

  const closeMenu = () => setOpen(false);

  // Mobile menu keyboard and scroll handling
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-5 z-50 mx-auto w-[calc(100%-1.5rem)] max-w-7xl",
        "navbar-glow-border relative isolate rounded-full border-2 border-transparent",
        "bg-background/95 backdrop-blur-xl",
        "shadow-[0_5px_25px_rgba(0,0,0,0.07)]",
        "transition-all duration-500 ease-in-out",
        hideOnScroll && !open
          ? "-translate-y-[150%] opacity-0"
          : "translate-y-0 opacity-100",
      )}
    >
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-control focus:bg-primary-700 focus:px-4 focus:py-2 focus:text-white"
      >
        {t.nav.skipToContent}
      </a>

      <Container className="flex h-[4.25rem] items-center justify-between gap-3 px-4 sm:px-6 xl:h-[4.75rem]">
        {/* Logo */}
        <Logo
          onClick={closeMenu}
          className="min-w-0 shrink-0"
          subtitleClassName="hidden sm:block xl:hidden 2xl:block"
        />

        {/* Desktop Navigation */}
        <nav aria-label={t.nav.mainNavigation} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navItems.map(({ id, href, labelKey }) => {
              const active = id === currentId;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "group relative flex items-center whitespace-nowrap",
                      "rounded-full px-3 py-2.5",
                      "text-[0.93rem] font-semibold",
                      "transition-colors duration-300",
                      active
                        ? "text-primary-800"
                        : "text-foreground/75 hover:text-primary-800",
                    )}
                  >
                    <span className="relative transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                      {t.nav[labelKey]}
                    </span>

                    {/* Animated pink underline */}
                    <span
                      className={cn(
                        "absolute bottom-1.5 left-1/2 h-[2px]",
                        "-translate-x-1/2 rounded-full",
                        "bg-gradient-to-r from-pink-400 to-rose-400",
                        "transition-all duration-300 ease-out",
                        active
                          ? "w-6 opacity-100"
                          : "w-0 opacity-0 group-hover:w-6 group-hover:opacity-100",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <button
            type="button"
            onClick={() => setLocale(locale === "bn" ? "en" : "bn")}
            className={cn(
              "hidden max-sm:hidden",
              "rounded-full border border-amber-300/80",
              "bg-amber-50 px-4 py-2",
              "text-sm font-bold text-amber-900",
              "transition-all duration-300",
              "hover:-translate-y-0.5 hover:border-amber-400",
              "hover:bg-amber-100 hover:shadow-md",
            )}
            aria-label="Change language"
          >
            {locale === "bn" ? "EN" : "বাংলা"}
          </button>

          {/* Desktop Join Community Button */}
          <Button
            href={joinHref}
            size="sm"
            variant="secondary"
            className={cn(
              "hidden max-xl:hidden",
              "!rounded-none !border !border-pink-500",
              "!bg-pink-500 !text-white",
              "!px-5 font-bold shadow-sm",
              "transition-all duration-300",
              "hover:-translate-y-0.5 hover:!border-black",
              "hover:!bg-black hover:!text-white",
              "hover:shadow-[0_6px_20px_rgba(0,0,0,0.35)]",
            )}
          >
            {t.nav.joinCommunity}
          </Button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className={cn(
              "inline-flex size-10 items-center justify-center",
              "rounded-full border border-pink-400",
              "bg-pink-50 text-pink-600",
              "transition-all duration-300",
              "hover:border-pink-600 hover:bg-pink-100",
              "hover:shadow-md xl:hidden",
            )}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <CloseIcon className="size-5" />
            ) : (
              <MenuIcon className="size-5" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation */}
      <div
        id="mobile-menu"
        hidden={!open}
        className={cn(
          "mx-2 mb-2 max-h-[calc(100dvh-7rem)] overflow-y-auto",
          "rounded-2xl border border-border/70",
          "bg-background/95 p-3 shadow-xl backdrop-blur-xl",
          "xl:hidden",
        )}
      >
        <nav aria-label={t.nav.mainNavigation}>
          <ul className="flex flex-col gap-1">
            {navItems.map(({ id, href, labelKey }) => {
              const active = id === currentId;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={closeMenu}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "group flex items-center justify-between",
                      "rounded-xl px-4 py-3",
                      "text-[0.95rem] font-semibold",
                      "transition-all duration-300 hover:translate-x-1",
                      active
                        ? "bg-amber-50 text-amber-950 ring-1 ring-amber-300"
                        : "text-foreground/80 hover:bg-amber-50 hover:text-amber-900",
                    )}
                  >
                    <span>{t.nav[labelKey]}</span>

                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full bg-amber-500",
                        "transition-all duration-300",
                        active
                          ? "scale-100 opacity-100"
                          : "scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Language Switcher */}
        <button
          type="button"
          onClick={() => setLocale(locale === "bn" ? "en" : "bn")}
          className={cn(
            "mt-3 w-full rounded-full border border-amber-300",
            "bg-amber-50 px-4 py-3",
            "text-sm font-bold text-amber-950",
            "transition-all duration-300 hover:bg-amber-100",
          )}
        >
          {locale === "bn" ? "English" : "বাংলা"}
        </button>

        {/* Mobile Join Community Button */}
        <Button
          href={joinHref}
          variant="secondary"
          fullWidth
          className={cn(
            "mt-3 !rounded-none",
            "!border !border-pink-500",
            "!bg-pink-500 !text-white",
            "font-bold transition-all duration-300",
            "hover:!bg-black hover:!border-black hover:!text-white",
            "hover:shadow-[0_6px_20px_rgba(0,0,0,0.35)]",
          )}
          onClick={closeMenu}
        >
          {t.nav.joinCommunity}
        </Button>
      </div>
    </header>
  );
}
