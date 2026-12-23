"use client";

import type { ComponentType, SVGProps } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/ui/icon-badge";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { VolunteerCta } from "@/components/sections/volunteer-cta";
import {
  EyeIcon,
  FlameIcon,
  LifeBuoyIcon,
  UsersIcon,
} from "@/components/ui/icons";

type PurposeCard = {
  key: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
  action?: "group" | "volunteer" | "support";
};

const cards: PurposeCard[] = [
  {
    key: "unity",
    icon: UsersIcon,
    title: "একতা",
    text: "পলিটেকনিকে অধ্যয়নরত সকল সনাতনী শিক্ষার্থীদের মধ্যে ঐক্য ও ভ্রাতৃত্ববোধ গড়ে তোলা আমাদের প্রধান উদ্দেশ্য।",
    action: "group",
  },
  {
    key: "puja",
    icon: FlameIcon,
    title: "পূজা পরিচালনা",
    text: "আমাদের পলিটেকনিকের সনাতনী শিক্ষার্থীদের সবচেয়ে বড় আয়োজন সরস্বতী পূজা সুন্দর ও সুশৃঙ্খলভাবে পরিচালনা করা।",
    action: "volunteer",
  },
  {
    key: "support",
    icon: LifeBuoyIcon,
    title: "শিক্ষার্থী সহায়তা",
    text: "কোনো সনাতনী শিক্ষার্থী জরুরি প্রয়োজনে বা বিপদে পড়লে তার পাশে দাঁড়ানো এবং যথাসাধ্য সহযোগিতা করা।",
    action: "support",
  },
  {
    key: "dream",
    icon: EyeIcon,
    title: "আমাদের স্বপ্ন",
    text: "একটি সুস্থ, সহমর্মী ও সাংস্কৃতিকভাবে সমৃদ্ধ কমিউনিটি গড়ে তোলা, যেখানে প্রতিটি শিক্ষার্থী নিজেকে নিরাপদ ও মূল্যবান মনে করবে।",
  },
];

const CARD_CLASS =
  "group relative flex h-full flex-col overflow-hidden rounded-none border border-pink-400/30 bg-[#191421] p-3.5 shadow-[0_8px_35px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 sm:p-4 md:p-5";

function CardAction({
  action,
}: {
  action: NonNullable<PurposeCard["action"]>;
}) {
  switch (action) {
    case "group":
      return (
        <div className="group relative block w-full overflow-hidden p-[2px] sm:inline-block sm:w-auto">
          <div className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#ec4899_0deg_60deg,transparent_60deg_360deg)]" />
          <Button
            href="/#join"
            variant="primary"
            size="sm"
            className="relative z-10 min-h-12 w-full rounded-none border-0 bg-pink-600 px-4 sm:px-7 text-sm font-normal text-white shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-transform duration-300 hover:scale-105 hover:bg-[#000000]! sm:w-auto sm:text-base"
          >
            কমিউনিটিতে যোগ দিন
          </Button>
        </div>
      );

    case "volunteer":
      return (
        <div className="group relative block w-full overflow-hidden p-[2px] sm:inline-block sm:w-auto">
          <div className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#ec4899_0deg_60deg,transparent_60deg_360deg)]" />
          <VolunteerCta
            className="relative z-10 inline-flex min-h-12 items-center justify-center gap-2 w-full rounded-none border-0 bg-pink-600 px-4 sm:px-7 text-sm font-normal text-white shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-transform duration-300 hover:scale-105 hover:bg-[#000000]! sm:w-auto sm:text-base"
            label="স্বেচ্ছাসেবক হিসেবে যুক্ত হোন"
            icon={false}
          />
        </div>
      );

    case "support":
      return (
        <div className="group relative block w-full overflow-hidden p-[2px] sm:inline-block sm:w-auto">
          <div className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#ec4899_0deg_60deg,transparent_60deg_360deg)]" />
          <Button
            href="/#contact"
            variant="primary"
            size="sm"
            className="relative z-10 min-h-12 w-full rounded-none border-0 bg-pink-600 px-4 sm:px-7 text-sm font-normal text-white shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-transform duration-300 hover:scale-105 hover:bg-[#000000]! sm:w-auto sm:text-base"
          >
            যোগাযোগ করুন
          </Button>
        </div>
      );
  }
}

export function About() {
  return (
    <Section id="about" tone="dark" className="py-10! md:py-12!">
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute -left-28 top-10 -z-10 size-80 rounded-full bg-pink-500/10 blur-[100px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 size-80 rounded-full bg-fuchsia-500/10 blur-[110px]"
        aria-hidden="true"
      />

      {/* Section Heading */}
      <header className="mx-auto mb-7 max-w-3xl text-center md:mb-9">
        <div className="mb-4 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-pink-400/70" />

          <span className="border border-pink-400/40 bg-pink-500/10 px-5 py-2.5 text-sm font-semibold text-pink-300 sm:text-base">
            আমাদের পরিচয়
          </span>

          <span className="h-px w-10 bg-pink-400/70" />
        </div>

        <h2 className="text-[2.125rem] font-extrabold leading-tight tracking-tight text-white sm:text-[2.875rem] md:text-[3.625rem]">
          আমাদের{" "}
          <span className="bg-gradient-to-r from-pink-300 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
            উদ্দেশ্য
          </span>
        </h2>

        <div className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-pink-400 to-transparent" />
      </header>

      {/* Purpose Cards */}
      <div className="mx-auto grid max-w-[58rem] gap-4 md:grid-cols-2 md:gap-5">
        {cards.map((card, i) => {
          const Icon = card.icon;

          return (
            <Reveal key={card.key} delay={i * 100} className="h-full">
              <Card className={CARD_CLASS}>
                {/* Top Accent Border */}
                <div
                  className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-transparent via-pink-400 to-transparent opacity-70"
                  aria-hidden="true"
                />

                {/* Icon and Number */}
                <div className="flex items-center justify-between">
                  <IconBadge
                    tone="pink"
                    className="size-12 rounded-none border border-pink-400/40 bg-pink-500/15 text-xl text-pink-300 ring-0"
                  >
                    <Icon />
                  </IconBadge>

                  <span className="text-sm font-bold tracking-widest text-pink-300/70 sm:text-base">
                    0{i + 1}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="mt-4 inline-flex w-fit border-l-[3px] border-pink-400 pl-3.5 text-lg font-bold text-white sm:text-xl">
                  {card.title}
                </h3>

                {/* Card Description */}
                <p className="mt-1.5 flex-1 text-xs leading-5 text-gray-200 sm:mt-2 sm:text-[0.8125rem] sm:leading-6 md:text-sm">
                  {card.text}
                </p>

                {/* Card Action */}
                {card.action && (
                  <div className="mt-3 border-t border-pink-400/20 pt-3">
                    <CardAction action={card.action} />
                  </div>
                )}
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
