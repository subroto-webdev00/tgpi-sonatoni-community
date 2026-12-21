"use client";

import { CommunityActionFrame, communityActionClass } from "@/components/ui/community-action";

import { MessageSquareQuote } from "lucide-react";
import type { MemberComment } from "@/lib/db/comments";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function CommunityComments({ comments }: { comments: MemberComment[] }) {
  const { locale } = useLanguage();
  const bn = locale === "bn";

  return (
    <section
      id="comments"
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
              {bn ? "সদস্যদের কথা" : "Member voices"}
            </span>

            <span className="h-px w-10 bg-pink-400/70" />
          </div>

          <h2 className="text-[2.125rem] font-extrabold leading-tight tracking-tight text-white sm:text-[2.875rem] md:text-[3.625rem]">
            {bn ? "সদস্যরা কী" : "What our members"}{" "}
            <span className="bg-gradient-to-r from-pink-300 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
              {bn ? "বলছেন" : "say"}
            </span>
          </h2>

          <div className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-pink-400 to-transparent" />

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white md:text-base">
            {bn
              ? "টিজিপিআই সনাতনী পরিবারের সদস্যরা আমাদের ওয়েবসাইট সম্পর্কে যা লিখেছেন।"
              : "What the members of the TGPI Sonatoni family wrote about our website."}
          </p>
        </header>

        {comments.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {comments.map((comment, index) => (
              <Reveal key={comment.id} delay={index * 60}>
                <figure className="h-full rounded-none border border-[#493044] bg-[#17151F] p-5 text-white shadow-[0_4px_20px_rgba(0,0,0,0.15)] transition-all duration-300 hover:border-[#D946A5] hover:shadow-[0_0_22px_rgba(217,70,165,0.12)]">
                  <MessageSquareQuote className="size-6 text-pink-400" aria-hidden="true" />
                  <blockquote className="mt-3 text-gray-200">{comment.message}</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-pink-300">
                    {comment.name}
                    <span className="mt-0.5 block text-xs font-normal text-gray-400">
                      {new Date(comment.createdAt).toLocaleDateString(
                        bn ? "bn-BD" : "en-GB",
                        { day: "numeric", month: "long", year: "numeric" },
                      )}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="rounded-none border border-dashed border-[#493044] bg-[#17151F] p-8 text-center text-gray-400">
            {bn
              ? "এখনো কোনো মন্তব্য নেই। নিবন্ধিত সদস্যরা প্রথম মন্তব্যটি লিখতে পারেন।"
              : "No comments yet. Registered members can write the first one."}
          </Reveal>
        )}

        <div className="mt-8 text-center">
          <CommunityActionFrame><Button href="/member" size="lg" className={communityActionClass}>
            {bn ? "সদস্য ড্যাশবোর্ডে যান" : "Go to member dashboard"}
          </Button></CommunityActionFrame>
        </div>
      </Container>
    </section>
  );
}
