
"use client";

import { home } from "@/content/home";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";
import { FacebookIcon, WhatsAppIcon } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/reveal";

export function DeveloperSection() {
  const { locale } = useLanguage();
  const c = home.developer;

  return (
    <section
      id="developer"
      className="relative isolate overflow-hidden bg-[#0C0A12] py-12 md:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-32 -top-24 size-[420px] rounded-full bg-[#A51C70]/20 blur-[120px]" />
        <div className="absolute -right-32 top-[35%] size-[400px] rounded-full bg-[#6D287B]/20 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 size-[300px] rounded-full bg-[#C02678]/10 blur-[110px]" />
      </div>

      <Container className="relative">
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
        </header>

        <div className="mx-auto grid max-w-6xl items-start gap-5 md:grid-cols-[280px_minmax(0,1fr)] md:gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">

          {/* Creator Card */}
          <Reveal className="h-full">
            <article className="relative flex h-full flex-col overflow-hidden border border-violet-400/20 bg-[#151020] shadow-[0_6px_18px_rgba(0,0,0,0.22)] transition-colors duration-300 hover:border-pink-400/60">

              <div className="h-[3px] w-full bg-gradient-to-r from-amber-300 via-pink-400 to-purple-500" />

              <div className="relative mx-3 mt-3 overflow-hidden border border-violet-300/20 bg-[#0d0818]">
                <div className="aspect-[4/3] w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.image}
                    alt={c.name[locale]}
                    loading="lazy"
                    className="h-full w-full object-contain object-center"
                  />
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/25 to-transparent" />
              </div>

              <div className="flex flex-1 flex-col p-3">
                <h3 className="min-h-[2.5rem] break-words text-base font-bold leading-snug text-white sm:text-lg">
                  {c.name[locale]}
                </h3>

                <div className="mb-2 mt-2 flex flex-wrap gap-1.5">
                  <span className="inline-flex max-w-full border border-pink-300/35 bg-pink-400/[0.08] px-2.5 py-1 text-xs font-semibold leading-relaxed text-pink-200">
                    {c.role[locale]}
                  </span>

                  <span className="inline-flex max-w-full break-words border border-amber-300/35 bg-amber-300/[0.07] px-2.5 py-1 text-xs font-semibold leading-relaxed text-amber-200">
                    {c.department}
                  </span>

                  <span className="inline-flex max-w-full break-words border border-violet-300/25 bg-violet-400/[0.06] px-2.5 py-1 text-xs font-semibold leading-relaxed text-violet-200">
                    {c.session}
                  </span>
                </div>

                <div className="my-2 h-px w-full bg-gradient-to-r from-violet-400/30 via-violet-300/10 to-transparent" />

                <div className="mt-auto">
                  <div className="mt-2 flex items-center gap-2">
                    <a
                      href={siteConfig.links.facebookGroup}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="inline-flex min-h-8 flex-1 items-center justify-center gap-1.5 border border-blue-400/30 bg-blue-500/10 px-2 py-1.5 text-xs font-semibold text-blue-200 transition-colors hover:border-blue-400/70 hover:bg-blue-500/20"
                    >
                      <FacebookIcon className="size-4" />
                      Facebook
                    </a>

                    <a
                      href={`https://wa.me/88${c.phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      className="inline-flex min-h-8 flex-1 items-center justify-center gap-1.5 border border-emerald-400/30 bg-emerald-500/10 px-2 py-1.5 text-xs font-semibold text-emerald-200 transition-colors hover:border-emerald-400/70 hover:bg-emerald-500/20"
                    >
                      <WhatsAppIcon className="size-4" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Developer's Words */}
          <Reveal delay={100} className="h-full">
            <article className="flex h-full min-h-[280px] flex-col justify-center border border-[#493044] bg-[#17151F] p-5 text-white shadow-[0_4px_20px_rgba(0,0,0,0.15)] transition-all duration-300 hover:border-[#D946A5] hover:shadow-[0_0_22px_rgba(217,70,165,0.12)] sm:p-7 md:min-h-[420px]">

              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-pink-400/70" />

                <h3 className="text-xl font-bold text-pink-300 sm:text-2xl">
                  {c.messageTitle[locale]}
                </h3>
              </div>

              <p className="text-lg leading-relaxed text-gray-100 sm:text-xl">
                {c.message[locale]}
              </p>

              <p className="mt-4 text-base leading-relaxed text-gray-200 sm:text-lg">
                {c.messageSecond[locale]}
              </p>

              <p className="mt-4 text-base leading-relaxed text-gray-200 sm:text-lg">
                {c.messageThird[locale]}
              </p>

              <p className="mt-5 text-base font-semibold leading-relaxed text-pink-200 sm:text-lg">
                {c.messageClosing[locale]}
              </p>

              {/* Premium Learn More Button */}
              <a
                href={c.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={c.learnMore[locale]}
                className="group relative mt-5 inline-flex w-fit items-center gap-3 overflow-hidden border border-pink-400/50 bg-gradient-to-r from-pink-500/15 to-violet-500/15 px-6 py-3 text-sm font-bold text-pink-100 shadow-[0_0_15px_rgba(236,72,153,0.08)] transition-all duration-300 hover:border-pink-400 hover:from-pink-500/25 hover:to-violet-500/25 hover:shadow-[0_0_22px_rgba(236,72,153,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#17151F]"
              >
                <span className="relative z-10">
                  {c.learnMore[locale]}
                </span>

                <span
                  aria-hidden="true"
                  className="relative z-10 flex size-6 items-center justify-center border border-pink-300/30 bg-pink-400/10 transition-all duration-300 group-hover:translate-x-1 group-hover:border-pink-300/60 group-hover:bg-pink-400/20"
                >
                  →
                </span>
              </a>

            </article>
          </Reveal>

        </div>
      </Container>
    </section>
  );
}
