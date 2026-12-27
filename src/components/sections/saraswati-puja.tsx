"use client";

import { CommunityActionFrame, communityActionClass } from "@/components/ui/community-action";

import { useEffect, useState } from "react";

import { siteConfig } from "@/config/site";
import { home } from "@/content/home";
import { useLanguage } from "@/components/providers/language-provider";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/ui/icon-badge";
import {
  CalendarIcon,
  FlameIcon,
  MapPinIcon,
  StarIcon,
  CheckIcon,
  ImageIcon,
  PlayIcon,
} from "@/components/ui/icons";
import { MediaTile } from "@/components/ui/media-tile";
import { Reveal } from "@/components/ui/reveal";
import { Container } from "@/components/ui/container";
import { VolunteerCta } from "@/components/sections/volunteer-cta";

export function SaraswatiPuja() {
  const { locale } = useLanguage();
  const c = home.puja;

  const [selectedYear, setSelectedYear] = useState("2026");
  const [showAll, setShowAll] = useState(false);

  const yearTiles = c.tiles.filter(
    (tile) => tile.year === Number(selectedYear)
  );

  // The left image is fixed; the two right positions change.
  const fixedTile =
    yearTiles.find((tile) => tile.src.includes("saraswati-idol")) ??
    yearTiles[0];
  const sideTiles = yearTiles.filter((tile) => tile !== fixedTile);

  const [slotIndexes, setSlotIndexes] = useState([0, 1]);
  const [activeSlot, setActiveSlot] = useState(0);

  // Pick two different random images when the year changes.
  useEffect(() => {
    const id = window.setTimeout(() => {
      setShowAll(false);
      setActiveSlot(0);

      if (sideTiles.length < 2) {
        setSlotIndexes([0, 1]);
        return;
      }

      const first = Math.floor(Math.random() * sideTiles.length);
      let second = Math.floor(Math.random() * sideTiles.length);
      while (second === first) {
        second = Math.floor(Math.random() * sideTiles.length);
      }
      setSlotIndexes([first, second]);
    }, 0);
    return () => window.clearTimeout(id);
  }, [selectedYear, sideTiles.length]);

  useEffect(() => {
    if (sideTiles.length < 2) return;

    const timer = window.setInterval(() => {
      setSlotIndexes((previous) => {
        const otherSlot = activeSlot === 0 ? 1 : 0;
        const otherIndex = previous[otherSlot] % sideTiles.length;
        const currentIndex = previous[activeSlot] % sideTiles.length;

        const pool = sideTiles
          .map((_, index) => index)
          .filter((index) => index !== otherIndex && index !== currentIndex);

        const choices =
          pool.length > 0
            ? pool
            : sideTiles
                .map((_, index) => index)
                .filter((index) => index !== otherIndex);

        const nextIndex =
          choices[Math.floor(Math.random() * choices.length)];

        return previous.map((value, slot) =>
          slot === activeSlot ? nextIndex : value
        );
      });

      setActiveSlot((previous) => (previous + 1) % 2);
    }, 2000);

    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSlot, sideTiles.length]);

  const galleryItems = [
    fixedTile,
    sideTiles[slotIndexes[0] % sideTiles.length],
    sideTiles[slotIndexes[1] % sideTiles.length],
  ];

  const darkCard =
    "!rounded-none border border-[#493044] bg-[#17151F] text-white shadow-[0_4px_20px_rgba(0,0,0,0.15)] transition-all duration-300 hover:border-[#D946A5] hover:shadow-[0_0_22px_rgba(217,70,165,0.12)]";

  const imageStyle =
    "!rounded-none border border-[#493044] transition-all duration-500 hover:border-pink-500";

  return (
    <section
      id="saraswati-puja"
      className="relative isolate overflow-hidden bg-[#0C0A12] py-12 md:py-16"
    >
      {/* Ambient Pink and Purple Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -left-32 -top-24 size-[420px] rounded-full bg-[#A51C70]/20 blur-[120px]" />
          <div className="absolute -right-32 top-[35%] size-[400px] rounded-full bg-[#6D287B]/20 blur-[130px]" />
          <div className="absolute bottom-0 left-1/3 size-[300px] rounded-full bg-[#C02678]/10 blur-[110px]" />
        </div>

      <Container className="relative">
        {/* Section Heading */}
        <header className="relative mx-auto mb-10 max-w-3xl text-center md:mb-12">
          <div className="mb-4 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-pink-400/70" />

            <span className="border border-pink-400/40 bg-pink-500/10 px-4 py-2 text-sm font-semibold text-pink-300">
              {c.eyebrow[locale]}
            </span>

            <span className="h-px w-10 bg-pink-400/70" />
          </div>

          <h2 className="text-[2.125rem] font-extrabold leading-tight tracking-tight text-white sm:text-[2.875rem] md:text-[3.625rem]">
            {c.titleFirst[locale]}{" "}
            <span className="bg-gradient-to-r from-pink-300 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
              {c.titleHighlight[locale]}
            </span>
          </h2>

          <div className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-pink-400 to-transparent" />

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-400 md:text-base">
            {c.intro[locale]}
          </p>
        </header>

        {/* Information and Activities */}
        <div className="grid gap-5 md:grid-cols-2">

          {/* Puja Information */}
          <Reveal>
            <Card className={`group h-full p-5 sm:p-7 ${darkCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <IconBadge tone="pink">
                    <FlameIcon />
                  </IconBadge>

                  <h3 className="text-lg font-bold text-white">
                    {c.infoTitle[locale]}
                  </h3>
                </div>

                {/* Volunteer button */}
                <CommunityActionFrame>
                  <VolunteerCta
                    className={communityActionClass}
                    label={locale === "bn" ? "স্বেচ্ছাসেবক হিসেবে যুক্ত হোন" : "Become a Volunteer"}
                    icon={false}
                  />
                </CommunityActionFrame>
              </div>

              <div className="mt-6 space-y-5 border-t border-white/10 pt-5">
                <div className="flex items-start gap-3">
                  <CalendarIcon className="mt-1 size-5 shrink-0 text-pink-400" />

                  <div>
                    <dt className="text-sm text-gray-400">
                      {c.dateLabel[locale]}
                    </dt>
                    <dd className="mt-1 font-semibold text-gray-100">
                      {c.dateValue[locale]}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPinIcon className="mt-1 size-5 shrink-0 text-pink-400" />

                  <div>
                    <dt className="text-sm text-gray-400">
                      {c.locationLabel[locale]}
                    </dt>
                    <dd className="mt-1 font-semibold leading-relaxed text-gray-100">
                      {siteConfig.institute[locale]}
                    </dd>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>

          {/* Puja Activities */}
          <Reveal delay={120}>
            <Card className={`group h-full p-5 sm:p-7 ${darkCard}`}>
              <div className="flex items-center gap-3">
                <IconBadge tone="purple">
                  <StarIcon />
                </IconBadge>

                <h3 className="text-lg font-bold text-white">
                  {c.activitiesTitle[locale]}
                </h3>
              </div>

              <ul className="mt-6 space-y-4">
                {c.activities.map((activity) => (
                  <li
                    key={activity.en}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center border border-pink-400/30 bg-pink-500/10 text-pink-400">
                      <CheckIcon className="size-3.5" />
                    </span>

                    <span className="text-sm leading-relaxed text-gray-300">
                      {activity[locale]}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>

        {/* Gallery Section */}
        <Reveal className="mt-12 md:mt-16">
          <div id="puja-gallery">

            {/* Gallery Heading and Year Dropdown */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  {c.galleryTitle[locale]}
                </h3>

                <p className="mt-2 text-sm font-semibold text-pink-300 sm:text-base">
                  {locale === "bn"
                    ? "বিগত বছরের পূজার কিছু স্মৃতি"
                    : "Memories from past pujas"}
                </p>
              </div>

              <div className="relative">
                <select
                  value={selectedYear}
                  onChange={(event) => setSelectedYear(event.target.value)}
                  aria-label="Select gallery year"
                  className="min-w-[90px] appearance-none border border-pink-400/40 bg-[#17121F] py-2 pl-3 pr-9 text-sm font-semibold text-pink-300 outline-none transition-colors hover:border-pink-400 focus:border-pink-400 focus:ring-1 focus:ring-pink-400/30"
                >
                  <option value="2026">2026</option>
                  <option value="2025">2025</option>
                </select>

                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-pink-400">
                  ▾
                </span>
              </div>
            </div>

            {/* Asymmetric Image Gallery */}
            {yearTiles.length > 0 ? (
              <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">

                {/* Main Image */}
                <div className="min-w-0">
                  <MediaTile
                    key={`main-${galleryItems[0]?.src}`}
                    src={galleryItems[0]?.src}
                    alt={galleryItems[0]?.caption[locale] ?? ""}
                    caption={galleryItems[0]?.caption[locale] ?? ""}
                    placeholderLabel={home.gallery.placeholder[locale]}
                    tone={0}
                    zoom={false}
                    className={`h-[420px] w-full sm:h-[500px] md:h-[600px] ${imageStyle}`}
                  />
                </div>

                {/* Two Side Images */}
                <div className="grid h-[420px] min-w-0 grid-rows-2 gap-5 sm:h-[500px] md:h-[600px]">
                  <MediaTile
                    key={`top-${galleryItems[1]?.src}`}
                    src={galleryItems[1]?.src}
                    alt={galleryItems[1]?.caption[locale] ?? ""}
                    caption={galleryItems[1]?.caption[locale] ?? ""}
                    placeholderLabel={home.gallery.placeholder[locale]}
                    tone={1}
                    zoom={false}
                    className={`h-full w-full ${imageStyle}`}
                  />

                  <MediaTile
                    key={`bottom-${galleryItems[2]?.src}`}
                    src={galleryItems[2]?.src}
                    alt={galleryItems[2]?.caption[locale] ?? ""}
                    caption={galleryItems[2]?.caption[locale] ?? ""}
                    placeholderLabel={home.gallery.placeholder[locale]}
                    tone={3}
                    zoom={false}
                    className={`h-full w-full ${imageStyle}`}
                  />
                </div>
              </div>
            ) : (
              <div className="grid min-h-40 place-items-center border border-dashed border-[#493044] bg-[#0C0A12] px-4 text-center">
                <p className="text-sm text-gray-400">
                  {c.galleryEmpty[locale]}
                </p>
              </div>
            )}

            <p className="mt-3 text-xs text-gray-500">
              {locale === "bn"
                ? "পূজার সুন্দর মুহূর্তগুলো ছবির মাধ্যমে দেখুন।"
                : "Explore beautiful moments from our Puja celebrations."}
            </p>

            {/* Show All Images Button */}
            {yearTiles.length > 0 && (
              <div className="mt-6 flex justify-center">
              <CommunityActionFrame><button
                type="button"
                onClick={() => setShowAll((previous) => !previous)}
                aria-expanded={showAll}
                className={communityActionClass}
              >
                <ImageIcon className="size-4" />

                {showAll
                  ? locale === "bn"
                    ? "ছবি লুকান"
                    : "Show Less"
                  : locale === "bn"
                    ? "সব ছবি দেখুন"
                    : "Show All Images"}

                <span aria-hidden="true">
                  {showAll ? "↑" : "→"}
                </span>
              </button></CommunityActionFrame>
            </div>
            )}

            {/* Expanded Gallery */}
            {showAll && yearTiles.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {yearTiles.map((tile, index) => (
                  <MediaTile
                    key={`gallery-${tile.src}`}
                    src={tile.src}
                    alt={tile.caption[locale]}
                    caption={tile.caption[locale]}
                    placeholderLabel={home.gallery.placeholder[locale]}
                    tone={([0, 1, 3] as const)[index % 3]}
                    zoom={false}
                    className={`aspect-[4/3] ${imageStyle}`}
                  />
                ))}
              </div>
            )}
          </div>
        </Reveal>

        {/* Puja Video */}
        <Reveal className="mt-8 md:mt-10">
          <div className="border border-[#493044] bg-[#17151F] p-5 sm:p-7">
            <div className="mb-4 flex items-center gap-3">
              <IconBadge tone="pink">
                <PlayIcon />
              </IconBadge>

              <h3 className="text-xl font-bold text-white sm:text-2xl">
                {c.videoTitle[locale]}
              </h3>
            </div>

            {c.videoSrc ? (
              c.videoSrc.includes("youtube.com/embed") ? (
                <iframe
                  src={c.videoSrc}
                  title={c.videoTitle[locale]}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="aspect-video w-full border border-[#493044] bg-black"
                />
              ) : (
                <video
                  src={c.videoSrc}
                  controls
                  playsInline
                  className="aspect-video w-full border border-[#493044] bg-black"
                />
              )
            ) : (
              <div className="grid aspect-video w-full place-items-center border border-dashed border-[#493044] bg-[#0C0A12] px-4 text-center">
                <div className="flex flex-col items-center gap-3 text-gray-400">
                  <PlayIcon className="size-12 text-pink-400" />
                  <p className="text-sm">
                    {home.gallery.videoPlaceholder[locale]}
                  </p>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
