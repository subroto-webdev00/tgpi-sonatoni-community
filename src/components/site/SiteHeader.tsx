"use client";

import { useState } from "react";
import Link from "next/link";
import { Flower2, Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "আমাদের কথা" },
  { href: "#puja", label: "সরস্বতী পূজা" },
  { href: "#support", label: "শিক্ষার্থী সহায়তা" },
  { href: "#gallery", label: "গ্যালারি" },
  { href: "#donation", label: "স্বচ্ছতা" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/25 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 text-gold-soft">
            <Flower2 className="h-5 w-5" />
          </span>
          <span className="font-serif text-lg font-semibold leading-none text-brand-900">
            TGPI সনাতনী
            <span className="block text-[11px] font-normal tracking-widest text-gold-deep">
              COMMUNITY
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="প্রধান মেনু">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-brand-900/80 transition-colors hover:text-brand-600"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#join"
            className="hidden rounded-full bg-brand-700 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-brand-800 sm:inline-block"
          >
            যোগ দিন
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-brand-800 hover:bg-brand-50 lg:hidden"
            aria-label="মেনু খুলুন"
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-gold/25 bg-cream px-4 py-3 lg:hidden"
          aria-label="মোবাইল মেনু"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-brand-900 hover:bg-brand-50"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#join"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-brand-700 px-5 py-3 text-center font-medium text-white"
              >
                কমিউনিটিতে যোগ দিন
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
