"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, ExternalLink, House, Menu, UserRound, X } from "lucide-react";
import { LogoMark } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { adminGroups, adminModules, findAdminModule } from "@/config/admin";
import SignOutButton from "./SignOutButton";

export default function AdminShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile drawer with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // The login page is standalone: no sidebar, header or dashboard chrome.
  if (pathname === "/admin/login") return <>{children}</>;

  const current = findAdminModule(pathname);

  return (
    <div className="min-h-dvh bg-primary-50 lg:pl-64">
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-control focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-800 focus:shadow-card"
      >
        মূল কনটেন্টে যান
      </a>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-primary-950/50 backdrop-blur-[1px] lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        id="admin-sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-primary-950 text-primary-100 shadow-lift transition-transform duration-300 lg:translate-x-0 lg:shadow-none ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="অ্যাডমিন মেনু"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5">
          <Link href="/admin" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <LogoMark className="size-9" />
            <span className="font-bold leading-tight text-white">
              TGPI সনাতনী
              <span className="block text-xs font-normal text-gold-300">অ্যাডমিন প্যানেল</span>
            </span>
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-control text-primary-200 transition-colors hover:bg-surface/10 lg:hidden"
            onClick={() => setOpen(false)}
            aria-label="মেনু বন্ধ করুন"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5" aria-label="অ্যাডমিন নেভিগেশন">
          {adminGroups.map((group) => (
            <div key={group.id}>
              <p className="px-3 pb-1.5 text-xs font-medium text-primary-300/70">{group.label}</p>
              <ul className="space-y-0.5">
                {adminModules
                  .filter((m) => m.group === group.id)
                  .map(({ href, label, icon: Icon }) => {
                    const active = findAdminModule(pathname)?.href === href;
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`relative flex items-center gap-3 rounded-control px-3 py-2.5 text-sm font-medium transition-colors ${
                            active
                              ? "bg-surface/10 text-white"
                              : "text-primary-200 hover:bg-surface/5 hover:text-white"
                          }`}
                        >
                          {active && (
                            <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r bg-gold-400" />
                          )}
                          <Icon className={`size-5 shrink-0 ${active ? "text-gold-300" : ""}`} />
                          <span className="truncate">{label}</span>
                        </Link>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t border-white/10 p-3">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-control px-3 py-2.5 text-sm text-primary-200 transition-colors hover:bg-surface/5 hover:text-white"
          >
            <House className="size-5" />
            ওয়েবসাইটে ফিরুন
          </Link>
        </div>
      </aside>

      <div className="flex min-h-dvh flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-gold-200/80 bg-surface/90 px-4 backdrop-blur sm:px-6">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid size-10 place-items-center rounded-control text-primary-800 transition-colors hover:bg-primary-50 lg:hidden"
            aria-label="মেনু খুলুন"
            aria-expanded={open}
            aria-controls="admin-sidebar"
          >
            <Menu className="size-6" />
          </button>

          <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
            <Link href="/admin" className="text-muted transition-colors hover:text-primary-700">
              অ্যাডমিন
            </Link>
            {current && current.href !== "/admin" && (
              <>
                <ChevronRight className="size-4 shrink-0 text-primary-300" aria-hidden="true" />
                <span className="truncate font-semibold text-primary-900" aria-current="page">
                  {current.label}
                </span>
              </>
            )}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <span className="hidden sm:block">
              <Button href="/" variant="outline" size="sm">
                <ExternalLink className="size-4" /> ওয়েবসাইট দেখুন
              </Button>
            </span>
            <SignOutButton />
            <span
              className="grid size-9 place-items-center rounded-full bg-primary-700 text-gold-200 ring-2 ring-gold-300/60"
              role="img"
              aria-label="অ্যাডমিন"
            >
              <UserRound className="size-5" />
            </span>
          </div>
        </header>

        <main id="admin-main" className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
