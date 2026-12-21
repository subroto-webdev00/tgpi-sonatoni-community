"use client";

import { home } from "@/content/home";
import { useLanguage } from "@/components/providers/language-provider";
import { Card } from "@/components/ui/card";
import { ImageIcon, UserIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function Community() {
  const { locale } = useLanguage();
  const c = home.committee;

  return (
    <Section id="community" tone="soft">
      <SectionHeading
        eyebrow={c.eyebrow[locale]}
        title={c.title[locale]}
        description={c.description[locale]}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {c.members.map((member, i) => (
          <Reveal key={member.key} delay={i * 80}>
            <Card interactive className="group h-full overflow-hidden p-0">
              {/* Photo area — replace with the member photo when available */}
              <div className="relative flex aspect-[4/3] items-center justify-center bg-linear-to-br from-blush-100 via-surface to-primary-100">
                <span className="grid size-16 place-items-center rounded-full bg-surface/70 text-3xl text-blush-400 shadow-soft">
                  <UserIcon />
                </span>
                <span className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-pill bg-surface/85 px-3 py-1 text-xs font-medium text-muted">
                  <ImageIcon className="size-3.5" />
                  {c.photoPending[locale]}
                </span>
              </div>

              <div className="p-5">
                <span className="inline-block rounded-pill bg-gold-100 px-3 py-0.5 text-xs font-semibold text-gold-800">
                  {member.role[locale]}
                </span>
                <p className="mt-2 text-subheading font-bold text-primary-900">
                  {c.namePending[locale]}
                </p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8">
        <p className="rounded-card border border-dashed border-primary-200 bg-surface/70 px-4 py-3 text-center text-sm text-muted">
          {c.pendingNote[locale]}
        </p>
      </Reveal>
    </Section>
  );
}
