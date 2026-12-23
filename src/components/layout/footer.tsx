"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { navItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";
import {
  FacebookIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
  YoutubeIcon,
} from "@/components/ui/icons";
import Image from "next/image";
import AdminPanelLink from "./AdminPanelLink";

const socialIcons = {
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
  whatsapp: WhatsAppIcon,
} as const;

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 flex items-center gap-2.5 text-base font-bold text-white">
      <span aria-hidden="true" className="h-5 w-1 rounded-full bg-pink-400" />
      {children}
    </h2>
  );
}

function LotusDecoration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 180"
      fill="none"
      className="pointer-events-none absolute -right-16 -top-12 w-64 text-pink-300/15 sm:w-80 lg:w-96"
    >
      <g stroke="currentColor" strokeWidth="1.2">
        <path d="M120 128C82 99 91 48 120 15c29 33 38 84 0 113Z" />
        <path d="M120 128C75 121 48 83 49 39c39 12 70 42 71 89Z" />
        <path d="M120 128c45-7 72-45 71-89-39 12-70 42-71 89Z" />
        <path d="M120 128C67 137 29 113 15 73c45-2 83 14 105 55Z" />
        <path d="M120 128c53 9 91-15 105-55-45-2-83 14-105 55Z" />
        <path d="M38 138c42 25 122 25 164 0M58 151c32 17 92 17 124 0" />
      </g>
    </svg>
  );
}

const linkClass =
  "rounded-sm text-sm text-white/75 transition-colors hover:text-pink-200 focus-visible:ring-2 focus-visible:ring-pink-300 focus-visible:ring-offset-4 focus-visible:ring-offset-[#171020]";

const contactIconClass =
  "flex size-9 shrink-0 items-center justify-center rounded-xl border border-pink-300/20 bg-pink-300/10 text-pink-200";

export function Footer() {
  const { locale, t } = useLanguage();
  const { contact, developer } = siteConfig;
  const backToTop = locale === "bn" ? "উপরে যান" : "Back to top";

  return (
    <footer
      id="contact"
      className="relative mt-auto overflow-hidden border-t border-pink-300/25 bg-[#100d17] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,rgba(157,45,111,0.22),transparent_48%),radial-gradient(ellipse_at_100%_10%,rgba(91,51,134,0.25),transparent_45%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent"
      />
      <LotusDecoration />

      <Container className="relative grid gap-10 py-12 sm:grid-cols-2 sm:py-16 lg:grid-cols-12 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-5">
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-xl focus-visible:ring-2 focus-visible:ring-pink-300"
          >
            <Image src="/images/logo.webp" alt="" width={900} height={600} sizes="84px" className="h-14 w-auto shrink-0" />
            <span className="flex flex-col">
              <span className="text-xl font-bold leading-snug text-white sm:text-2xl">
                {siteConfig.name[locale]}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-pink-200/80 sm:text-sm">
                {siteConfig.institute[locale]}
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
            {t.footer.about}
          </p>
          <div className="mt-6">
            <p className="mb-3 text-xs font-semibold tracking-wide text-pink-200">
              {t.footer.socialLinks}
            </p>
            <ul className="flex flex-wrap gap-2">
              {siteConfig.socials.map(({ key, label, href }) => {
                const Icon = socialIcons[key];
                return (
                  <li key={key}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex size-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-lg text-white/85 transition-colors hover:border-pink-300/60 hover:bg-pink-300/15 hover:text-pink-100 focus-visible:ring-2 focus-visible:ring-pink-300"
                    >
                      <Icon />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-4">
          <FooterHeading>{t.footer.contact}</FooterHeading>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <span className={contactIconClass}>
                <MailIcon className="size-4" />
              </span>
              <a href={"mailto:" + contact.email} className={linkClass} lang="en">
                {contact.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className={contactIconClass}>
                <PhoneIcon className="size-4" />
              </span>
              <a
                href={"tel:" + contact.phone.replace(/[^+\d]/g, "")}
                className={linkClass}
                lang="en"
              >
                {contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className={contactIconClass}>
                <WhatsAppIcon className="size-4" />
              </span>
              <a
                href={"https://wa.me/" + contact.whatsapp.replace(/[^\d]/g, "")}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
                lang="en"
              >
                {contact.phone}
              </a>
            </li>
          </ul>
        </div>
        <nav aria-label={t.footer.quickLinks} className="lg:col-span-3">
          <FooterHeading>{t.footer.quickLinks}</FooterHeading>
          <ul className="space-y-3">
            {navItems.map(({ href, labelKey }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {t.nav[labelKey]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

      </Container>

      <div className="relative border-t border-white/10 bg-black/20">
        <Container className="flex flex-col gap-4 py-5 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <p>
              © {siteConfig.copyrightYear} {siteConfig.name[locale]}. {t.footer.rights}
            </p>
            <AdminPanelLink label={t.footer.adminPanel} />
            <p className="text-white/45">
              TPI Sonatoni Community · TGPI Sonatoni Community · Thakurgaon Hindu Community · Thakurgaon Polytechnic Hindu Community
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p>
              {t.footer.developedBy}{" "}
              <Link href={developer.href} className="inline-flex items-center gap-1 font-semibold text-pink-200 hover:text-white focus-visible:ring-2 focus-visible:ring-pink-300">
                {developer.name}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 font-semibold text-white/85 transition-colors hover:border-pink-300/60 hover:text-pink-200 focus-visible:ring-2 focus-visible:ring-pink-300"
            >
              {backToTop}
              <ArrowUp aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
