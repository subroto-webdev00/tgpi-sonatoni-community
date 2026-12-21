import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/ui/logo";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: { absolute: "Admin Login | TGPI Sanatani Community" },
  description: "TGPI Sanatani Community Administration",
  // Keep the admin entry point out of search engines.
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main
      lang="en"
      className="relative flex min-h-dvh flex-1 items-center justify-center overflow-hidden bg-primary-50 px-4 py-10 sm:py-16"
    >
      {/* soft background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 size-80 rounded-full bg-primary-300/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-32 size-80 rounded-full bg-gold-300/30 blur-3xl"
      />

      <div className="relative w-full max-w-md">
        <div className="overflow-hidden rounded-card border border-border bg-surface shadow-lift">
          {/* golden accent line */}
          <div className="h-1 w-full bg-linear-to-r from-gold-300 via-gold-500 to-gold-300" />

          <div className="px-6 py-8 sm:px-10 sm:py-10">
            <div className="flex flex-col items-center text-center">
              <LogoMark className="size-16 drop-shadow-md" />
              <h1 className="mt-5 text-3xl font-bold tracking-tight text-primary-900">
                Admin Login
              </h1>
              <p className="mt-2 text-sm text-muted">
                TGPI Sanatani Community Administration
              </p>
            </div>

            <LoginForm />
          </div>
        </div>

        <p className="mt-6 text-center">
          <Link
            href="/"
            className="text-sm text-muted transition-colors hover:text-primary-700"
          >
            ← Back to website
          </Link>
        </p>
      </div>
    </main>
  );
}
