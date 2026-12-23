"use client";

import { useState } from "react";
import { PhoneIcon, UserIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { useLanguage } from "@/components/providers/language-provider";
import { home } from "@/content/home";
import type { PujaOrganizer, PujaOrganizerYear } from "@/lib/db/puja-organizers";

const YEARS: PujaOrganizerYear[] = [2025, 2026];

function OrganizerCard({ organizer }: { organizer: PujaOrganizer }) {
  const { locale } = useLanguage();
  const c = home.pujaOrganizers;
  const mobile = organizer.mobile.trim();

  return (
    <article className="relative flex h-full flex-col overflow-hidden border border-violet-400/20 bg-[#151020] shadow-[0_6px_18px_rgba(0,0,0,0.22)] transition-colors duration-300 hover:border-pink-400/60">
      <div className="h-[3px] w-full bg-gradient-to-r from-amber-300 via-pink-400 to-purple-500" />

      {/* Profile image */}
      <div className="relative mx-3 mt-3 overflow-hidden border border-violet-300/20 bg-[#0d0818]">
        <div className="aspect-[4/3] w-full">
          {organizer.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={organizer.imageUrl}
              alt={organizer.name}
              loading="lazy"
              className="h-full w-full object-contain object-center"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-violet-300/60">
              <UserIcon className="size-11" />
              <span className="text-xs font-medium text-muted">
                {c.photoPending[locale]}
              </span>
            </div>
          )}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/25 to-transparent" />
      </div>

      {/* Member Information — same style as the committee cards */}
      <div className="flex flex-1 flex-col p-3">
        {/* Name below the image */}
        <h3 className="min-h-[2.5rem] break-words text-base font-bold leading-snug text-white sm:text-lg">
          {organizer.name}
        </h3>

        {/* Department and session values, without labels */}
        <div className="mb-2 mt-2 flex flex-wrap gap-1.5">
          <span className="inline-flex max-w-full break-words border border-amber-300/35 bg-amber-300/[0.07] px-2.5 py-1 text-xs font-semibold leading-relaxed text-amber-200">
            {organizer.department || "—"}
          </span>
          <span className="inline-flex max-w-full break-words border border-violet-300/25 bg-violet-400/[0.06] px-2.5 py-1 text-xs font-semibold leading-relaxed text-violet-200">
            {organizer.session || "—"}
          </span>
        </div>

        <div className="my-2 h-px w-full bg-gradient-to-r from-violet-400/30 via-violet-300/10 to-transparent" />

        {/* Contact */}
        <div className="mt-auto">
          {mobile ? (
            <a
              href={`tel:${mobile.replace(/[^\d+]/g, "")}`}
              className="inline-flex min-h-8 w-full items-center gap-2 border border-violet-300/15 bg-violet-400/[0.04] px-2 py-1.5 text-xs text-violet-200"
              lang="en"
            >
              <span className="flex size-7 shrink-0 items-center justify-center border border-amber-300/25 bg-amber-300/[0.08]">
                <PhoneIcon className="size-3.5 text-amber-300" />
              </span>
              <span className="truncate">{mobile}</span>
            </a>
          ) : (
            <div className="min-h-8 border-t border-violet-300/10" />
          )}
        </div>
      </div>
    </article>
  );
}

export function PujaOrganizersCards({
  organizers,
}: {
  organizers: PujaOrganizer[];
}) {
  const { locale } = useLanguage();
  const c = home.pujaOrganizers;
  const [year, setYear] = useState<PujaOrganizerYear>(2026);

  const visible = organizers.filter((organizer) => organizer.year === year);

  return (
    <Section
      id="puja-organizers"
      tone="soft"
      className="relative isolate overflow-hidden [padding-top:1.5rem] md:[padding-top:2rem]"
    >
      {/* Dark purple background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(44rem_24rem_at_85%_0%,rgba(126,34,206,0.24),transparent_65%),radial-gradient(36rem_22rem_at_10%_100%,rgba(219,39,119,0.14),transparent_70%),linear-gradient(180deg,#09060f_0%,#110a1d_50%,#0a0613_100%)]"
        aria-hidden="true"
      />

      {/* Heading left, compact year dropdown right — aligned with the card grid */}
      <div className="mx-auto w-full max-w-4xl">
        <div className="flex items-center justify-between gap-3">
          <h2 className="min-w-0 text-xl font-extrabold leading-tight tracking-tight text-white sm:text-2xl md:text-3xl">
            পূজা{" "}
            <span className="bg-gradient-to-r from-pink-300 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
              আয়োজকবৃন্দ
            </span>
          </h2>

          <div className="relative shrink-0">
            <label htmlFor="puja-organizer-year" className="sr-only">
              {c.yearLabel[locale]}
            </label>
            <select
              id="puja-organizer-year"
              value={year}
              onChange={(event) =>
                setYear(Number(event.target.value) === 2025 ? 2025 : 2026)
              }
              className="h-9 appearance-none border border-violet-400/35 bg-[#151020] pl-3 pr-8 text-sm font-semibold text-amber-200 shadow-[0_4px_12px_rgba(0,0,0,0.25)] outline-none transition-colors hover:border-pink-400/60 focus:border-pink-400/70 focus:ring-2 focus:ring-pink-400/20"
            >
              {YEARS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-amber-300">
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </div>
        </div>

        <div
          className="mt-4 h-px w-full bg-gradient-to-r from-violet-400/35 via-violet-400/10 to-transparent"
          aria-hidden="true"
        />
      </div>

      {visible.length === 0 ? (
        <Reveal className="mx-auto mt-8 max-w-2xl border border-dashed border-violet-400/35 bg-[#130b22]/70 p-6 text-center">
          <p className="font-semibold text-white">
            {c.emptyTitle[locale].replace("{year}", String(year))}
          </p>
          <p className="mt-1 text-sm text-muted">{c.emptyNote[locale]}</p>
        </Reveal>
      ) : (
        <div className="mx-auto mt-6 grid w-full max-w-4xl grid-cols-1 justify-center gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((organizer) => (
            <div key={organizer.id} className="h-full">
              <OrganizerCard organizer={organizer} />
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}
