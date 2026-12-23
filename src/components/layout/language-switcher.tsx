"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { locales, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";

const labels: Record<Locale, string> = { bn: "বাংলা", en: "EN" };

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.switchLanguage}
      className={cn(
        "inline-flex rounded-pill border border-primary-200 bg-surface p-0.5 text-sm",
        className,
      )}
    >
      {locales.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            onClick={() => setLocale(code)}
            className={cn(
              "min-h-10 min-w-10 whitespace-nowrap rounded-pill px-3 py-2 font-semibold transition-colors",
              code === "bn" && "text-base",
              active
                ? "bg-primary-700 text-white"
                : "text-primary-800 hover:bg-primary-50",
            )}
          >
            {labels[code]}
          </button>
        );
      })}
    </div>
  );
}
