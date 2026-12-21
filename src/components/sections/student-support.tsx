"use client";

import { CommunityActionFrame, communityActionClass } from "@/components/ui/community-action";


import { siteConfig } from "@/config/site";
import { home } from "@/content/home";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { LifeBuoyIcon, PhoneIcon } from "@/components/ui/icons";

export function StudentSupport() {
  const { locale } = useLanguage();
  const isBangla = locale === "bn";
  const phone = siteConfig.contact.phone;

  return (
    <section
      id="student-support"
      className="relative isolate overflow-hidden bg-[#0C0A12] py-12 md:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-32 -top-24 size-[420px] rounded-full bg-[#A51C70]/20 blur-[120px]" />
        <div className="absolute -right-32 top-[35%] size-[400px] rounded-full bg-[#6D287B]/20 blur-[130px]" />
      </div>

      <Container className="relative">
        <header className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <div className="mb-4 flex items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px w-10 bg-pink-400/70" />
            <span className="border border-pink-400/40 bg-pink-500/10 px-4 py-2 text-sm font-semibold text-pink-300">
              {home.support.eyebrow[locale]}
            </span>
            <span aria-hidden="true" className="h-px w-10 bg-pink-400/70" />
          </div>

          <h2 className="text-[2.125rem] font-extrabold leading-tight tracking-tight text-white sm:text-[2.875rem] md:text-[3.625rem]">
            {isBangla ? "আমরা আপনার" : "We Are Here"}{" "}
            <span className="bg-gradient-to-r from-pink-300 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
              {isBangla ? "পাশে আছি" : "for You"}
            </span>
          </h2>
          <div aria-hidden="true" className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-pink-400 to-transparent" />
        </header>

        <Reveal className="mx-auto max-w-3xl">
          <article className="relative overflow-hidden border border-pink-400/30 bg-gradient-to-br from-[#221528] to-[#17151F] p-6 text-white shadow-[0_8px_35px_rgba(0,0,0,0.25)] sm:p-8">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-pink-400 via-fuchsia-400 to-violet-500" />
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-5">
              <span className="flex size-12 shrink-0 items-center justify-center border border-pink-400/35 bg-pink-500/10 text-pink-300">
                <LifeBuoyIcon className="size-6" />
              </span>
              <div className="min-w-0">
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  {isBangla ? "বিপদে পড়লে যোগাযোগ করুন" : "Reach out when you need help"}
                </h3>
                <p className="mt-3 text-base leading-8 text-gray-200">
                  {isBangla
                    ? "যেকোনো সময় বিপদে পড়লে বা সহায়তার প্রয়োজন হলে নির্দ্বিধায় আমার সঙ্গে যোগাযোগ করুন। আপনার কথা শুনতে ও সাধ্য অনুযায়ী পাশে দাঁড়াতে আমি প্রস্তুত।"
                    : "If you find yourself in trouble or need support at any time, please feel free to contact me. I am here to listen and help where I can."}
                </p>
                <CommunityActionFrame className="mt-5 w-fit"><a
                  href={"tel:" + phone.replace(/[^+\d]/g, "")}
                 className={communityActionClass}>
                  <PhoneIcon className="size-4" />
                  {isBangla ? "কল করুন" : "Call"} <span lang="en">{phone}</span>
                </a></CommunityActionFrame>
              </div>
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  );
}