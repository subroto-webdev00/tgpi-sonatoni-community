import { Suspense } from "react";
import type { Metadata } from "next";
import {
  CalendarIcon,
  CheckIcon,
  FlameIcon,
  MapPinIcon,
  StarIcon,
} from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { VolunteerCta } from "@/components/sections/volunteer-cta";
import { VolunteerForm } from "@/components/sections/volunteer-form";
import { home } from "@/content/home";
import { siteConfig } from "@/config/site";
import { listGalleryMedia } from "@/lib/db/gallery";

export const metadata: Metadata = {
  title: "সরস্বতী পূজা",
  description:
    "টিজিপিআই সনাতনী কমিউনিটির সরস্বতী পূজার তথ্য, আয়োজন ও স্বেচ্ছাসেবক নিবন্ধন।",
};

async function PujaGallery() {
  const media = (await listGalleryMedia()).filter((item) => item.kind === "image").slice(0, 3);
  if (media.length === 0) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {media.map((item) => (
        <figure
          key={item.id}
          className="overflow-hidden rounded-card border border-border bg-surface"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.url}
            alt={item.title}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
          <figcaption className="px-4 py-3 text-sm text-muted">{item.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}

const c = home.puja;
const bn = true; // the page copy is written in Bengali
const t = (value: { bn: string; en: string }) => (bn ? value.bn : value.en);

export default function SaraswatiPujaPage() {
  return (
    <>
      {/* Page hero */}
      <section className="relative isolate overflow-hidden border-b border-border bg-[radial-gradient(50rem_26rem_at_15%_-10%,rgba(236,72,153,0.35),transparent_65%),radial-gradient(40rem_24rem_at_95%_100%,rgba(219,39,119,0.25),transparent_70%)] py-16 sm:py-20">
        <Container className="text-center">
          <p className="inline-block rounded-pill border border-primary-500/40 bg-primary-500/10 px-4 py-1.5 text-sm font-semibold text-primary-500">
            {t(c.eyebrow)}
          </p>
          <h1 className="mx-auto mt-5 max-w-3xl text-balance text-3xl font-bold leading-tight text-white sm:text-5xl">
            {t(c.title)}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">{t(c.intro)}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <VolunteerCta />
            <a
              href="#activities"
              className="inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-control border border-white/30 bg-white/5 px-4 py-2.5 text-center text-sm font-semibold leading-tight whitespace-normal text-white transition-colors hover:bg-white/10 sm:h-13 sm:min-h-13 sm:px-7 sm:text-lg"
            >
              পূজার আয়োজন দেখুন
            </a>
          </div>
        </Container>
      </section>

      {/* Event information */}
      <section className="section-y">
        <Container>
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-card border border-border bg-surface p-6 shadow-soft sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-control bg-primary-500/15 text-xl text-primary-500">
                  <FlameIcon />
                </span>
                <h2 className="text-xl font-bold text-primary-900">{t(c.infoTitle)}</h2>
              </div>
              <dl className="mt-6 space-y-5">
                <div className="flex items-start gap-3">
                  <CalendarIcon className="mt-1 size-5 shrink-0 text-primary-500" />
                  <div>
                    <dt className="text-sm text-muted">{t(c.dateLabel)}</dt>
                    <dd className="font-semibold text-primary-900">{t(c.dateValue)}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPinIcon className="mt-1 size-5 shrink-0 text-primary-500" />
                  <div>
                    <dt className="text-sm text-muted">{t(c.locationLabel)}</dt>
                    <dd className="font-semibold text-primary-900">
                      {siteConfig.institute.bn}
                    </dd>
                  </div>
                </div>
              </dl>
              <p className="mt-6 rounded-control border border-primary-500/25 bg-primary-500/10 px-4 py-3 text-sm text-muted">
                আগামী শ্রীশ্রী সরস্বতী পূজা — বৃহস্পতিবার, ১১ ফেব্রুয়ারি ২০২৭। সময়সূচি শীঘ্রই জানানো হবে।
              </p>
            </div>

            <div id="activities" className="scroll-mt-24 rounded-card border border-border bg-surface p-6 shadow-soft sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-control bg-primary-500/15 text-xl text-primary-500">
                  <StarIcon />
                </span>
                <h2 className="text-xl font-bold text-primary-900">{t(c.activitiesTitle)}</h2>
              </div>
              <ul className="mt-6 space-y-3">
                {c.activities.map((activity) => (
                  <li key={activity.en} className="flex items-start gap-3">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-primary-500/20 text-[11px] text-primary-500">
                      <CheckIcon className="size-3.5" />
                    </span>
                    <span className="text-foreground/90">{activity.bn}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="mb-4 text-xl font-bold text-primary-900">{t(c.galleryTitle)}</h2>
            <Suspense
              fallback={
                <div className="grid gap-4 sm:grid-cols-3">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div key={index} className="aspect-[4/3] rounded-card bg-primary-100" />
                  ))}
                </div>
              }
            >
              <PujaGallery />
            </Suspense>
          </div>
        </Container>
      </section>

      {/* Volunteer registration */}
      <section
        id="volunteer"
        className="section-y scroll-mt-24 border-t border-border bg-[radial-gradient(40rem_22rem_at_50%_0%,rgba(236,72,153,0.22),transparent_70%)]"
      >
        <Container className="max-w-3xl">
          <div className="text-center">
            <p className="inline-block rounded-pill bg-primary-500/15 px-4 py-1 text-sm font-semibold text-primary-500">
              স্বেচ্ছাসেবক নিবন্ধন
            </p>
            <h2 className="mt-4 text-2xl font-bold text-primary-900 sm:text-3xl">
              স্বেচ্ছাসেবক হিসেবে যুক্ত হন
            </h2>
            <p className="mt-3 text-muted">
              পূজার প্রস্তুতি, সাজসজ্জা ও আয়োজনে অংশ নিতে তথ্য দিন। কমিটি যাচাই করে
              যোগাযোগ করবে।
            </p>
          </div>
          <div className="mt-8 rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
            <VolunteerForm />
          </div>
        </Container>
      </section>
    </>
  );
}
