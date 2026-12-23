
"use client";

import { PhoneIcon, UserIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { useLanguage } from "@/components/providers/language-provider";
import { home } from "@/content/home";
import type { CommitteeMember } from "@/lib/db/committee";

function MemberCard({ member }: { member: CommitteeMember }) {
  const { locale } = useLanguage();
  const c = home.committee;
  const mobile = member.mobile.trim();

  return (
    <article className="relative flex h-full flex-col overflow-hidden border border-violet-400/20 bg-[#151020] shadow-[0_6px_18px_rgba(0,0,0,0.22)] transition-colors duration-300 hover:border-pink-400/60">
      <div className="h-[3px] w-full bg-gradient-to-r from-amber-300 via-pink-400 to-purple-500" />

      {/* Profile Image */}
      <div className="relative mx-3 mt-3 overflow-hidden border border-violet-300/20 bg-[#0d0818]">
        <div className="aspect-[4/3] w-full">
          {member.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={member.imageUrl}
              alt={member.name}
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

      {/* Member Information */}
      <div className="flex flex-1 flex-col p-3">
        {/* Name First */}
        <h3 className="min-h-[2.5rem] break-words text-base font-bold leading-snug text-white sm:text-lg">
          {member.name}
        </h3>

        {/* Designation Below Name */}
        <div className="mt-2 mb-2">
          <span className="inline-flex max-w-full border border-amber-300/35 bg-amber-300/[0.07] px-2.5 py-1 text-xs font-semibold leading-relaxed text-amber-200">
            {member.designation}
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

export function CommitteeCards({
  members,
  hideMembers = false,
}: {
  members: CommitteeMember[];
  hideMembers?: boolean;
}) {
  const { locale } = useLanguage();
  const c = home.committee;

  return (
    <Section
      id="committee"
      tone="soft"
      className="relative isolate overflow-hidden [padding-bottom:1.25rem] md:[padding-bottom:1.5rem]"
    >
      {/* Background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(48rem_26rem_at_15%_0%,rgba(126,34,206,0.28),transparent_65%),radial-gradient(40rem_24rem_at_90%_100%,rgba(219,39,119,0.16),transparent_70%),linear-gradient(180deg,#0a0613_0%,#0e0718_50%,#09060f_100%)]"
        aria-hidden="true"
      />

      {/* Main Heading */}
      <header className={hideMembers ? "mx-auto max-w-3xl text-center" : "mx-auto mb-7 max-w-3xl text-center md:mb-9"}>
        <div className="mb-3 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-pink-400/70" />

          <span className="border border-pink-400/40 bg-pink-500/10 px-4 py-2 text-sm font-semibold text-pink-300 sm:text-base">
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

        <div className="mx-auto mt-3 h-[2px] w-24 bg-gradient-to-r from-transparent via-pink-400 to-transparent" />

        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-300 md:text-base">
          {c.description[locale]}
        </p>
      </header>

      {/* Committee cards — same outer width and gap as the cards above */}
      {!hideMembers && members.length > 0 && (
        <div className="mx-auto grid w-full max-w-[58rem] grid-cols-1 justify-center gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {members.map((member) => (
            <div key={member.id} className="h-full">
              <MemberCard member={member} />
            </div>
          ))}
        </div>
      )}

      {!hideMembers && members.length === 0 && (
        <Reveal className="mx-auto max-w-2xl border border-dashed border-violet-400/40 bg-[#130b22]/70 p-6 text-center">
          <p className="font-semibold text-white">
            {c.namePending[locale]}
          </p>
          <p className="mt-1 text-sm text-muted">
            {c.pendingNote[locale]}
          </p>
        </Reveal>
      )}

    </Section>
  );
}
