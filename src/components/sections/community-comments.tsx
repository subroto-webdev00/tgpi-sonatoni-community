"use client";

import { CommunityActionFrame, communityActionClass } from "@/components/ui/community-action";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { MessageSquareQuote } from "lucide-react";
import type { MemberComment } from "@/lib/db/comments";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const fieldClass =
  "mt-2 min-h-11 w-full border border-white/25 bg-black/25 px-3 py-2 text-sm text-white placeholder:text-gray-400 focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-300/20";
const fieldLabelClass = "block text-sm font-semibold text-white";

export function CommunityComments({
  comments,
  showMemberDashboard,
}: {
  comments: MemberComment[];
  showMemberDashboard: boolean;
}) {
  const { locale } = useLanguage();
  const bn = locale === "bn";
  const router = useRouter();
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<"success" | "error" | "invalid" | "limited" | "duplicate" | null>(null);

  async function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (
      name.trim().length < 2 ||
      roll.trim().length < 1 ||
      !emailOk ||
      mobile.replace(/\D/g, "").length < 11 ||
      message.trim().length < 3
    ) {
      setNotice("invalid");
      return;
    }
    setSending(true);
    setNotice(null);
    try {
      const response = await fetch("/api/comments/public", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, roll, email, mobile, message }),
      });
      if (response.status === 429) {
        setNotice("limited");
      } else if (response.status === 409) {
        setNotice("duplicate");
      } else if (!response.ok) {
        setNotice("error");
      } else {
        setName("");
        setRoll("");
        setEmail("");
        setMobile("");
        setMessage("");
        setNotice("success");
        router.refresh();
      }
    } catch {
      setNotice("error");
    } finally {
      setSending(false);
    }
  }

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
            {bn ? "মন্তব্য " : "Leave a "}
            <span className="bg-gradient-to-r from-pink-300 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
              {bn ? "করুন" : "comment"}
            </span>
          </h2>

          <div className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-pink-400 to-transparent" />
        </header>

        {comments.length > 0 && (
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
        )}

        {/* Public comment form */}
        <Reveal className="mx-auto mt-10 max-w-3xl">
          <div className="border border-[#493044] bg-[#17151F] p-6 text-left text-white shadow-[0_4px_20px_rgba(0,0,0,0.15)] sm:p-8">
            <p className="text-base leading-relaxed text-gray-200 md:text-lg">
              {bn
                ? "আমাদের ওয়েবসাইট অথবা আমাদের কার্যক্রম সম্পর্কে আপনার কোনো মন্তব্য থাকলে জানাতে পারেন।"
                : "If you have any comment about our website or our activities, you can share it here."}
            </p>

            <form onSubmit={submitComment} noValidate className="mt-5">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label htmlFor="comment-name" className={fieldLabelClass}>
                    {bn ? "নাম" : "Name"} <span className="text-pink-300">*</span>
                  </label>
                  <input
                    id="comment-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={120}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={bn ? "পূর্ণ নাম" : "Full name"}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="comment-roll" className={fieldLabelClass}>
                    {bn ? "রোল" : "Roll"} <span className="text-pink-300">*</span>
                  </label>
                  <input
                    id="comment-roll"
                    name="roll"
                    type="text"
                    inputMode="numeric"
                    required
                    maxLength={40}
                    value={roll}
                    onChange={(event) => setRoll(event.target.value)}
                    placeholder={bn ? "রোল নম্বর" : "Roll number"}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="comment-email" className={fieldLabelClass}>
                    {bn ? "ইমেইল" : "Email"} <span className="text-pink-300">*</span>
                  </label>
                  <input
                    id="comment-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="example@gmail.com"
                    className={fieldClass}
                    lang="en"
                  />
                </div>
                <div>
                  <label htmlFor="comment-mobile" className={fieldLabelClass}>
                    {bn ? "মোবাইল নম্বর" : "Mobile number"} <span className="text-pink-300">*</span>
                  </label>
                  <input
                    id="comment-mobile"
                    name="mobile"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    maxLength={20}
                    value={mobile}
                    onChange={(event) => setMobile(event.target.value)}
                    placeholder="01XXXXXXXXX"
                    className={fieldClass}
                  />
                </div>
              </div>
              <p className="mt-2 text-xs text-gray-300">
                {bn ? "যোগাযোগের তথ্য শুধু অ্যাডমিন দেখতে পারবেন।" : "Only admins can see your contact details."}
              </p>

              <label htmlFor="comment-message" className={`${fieldLabelClass} mt-4`}>
                {bn ? "আপনার মন্তব্য" : "Your comment"}{" "}
                <span className="text-pink-300">*</span>
              </label>
              <textarea
                id="comment-message"
                name="message"
                required
                minLength={3}
                maxLength={500}
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={
                  bn
                    ? "আপনার মন্তব্য এখানে লিখুন…"
                    : "Write your comment here…"
                }
                className={`${fieldClass} min-h-28 resize-y leading-7`}
              />
              <div className="mt-1 text-right text-xs text-gray-300">
                <span>{message.length}/500</span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-4">
                <CommunityActionFrame className="w-fit">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={sending}
                    className={communityActionClass}
                  >
                    {sending
                      ? bn
                        ? "পাঠানো হচ্ছে…"
                        : "Sending…"
                      : bn
                        ? "জমা দিন"
                        : "Submit"}
                  </Button>
                </CommunityActionFrame>
                {notice && (
                  <p
                    role={notice === "success" ? "status" : "alert"}
                    className={
                      notice === "success"
                        ? "text-sm text-emerald-300"
                        : "text-sm text-amber-200"
                    }
                  >
                    {notice === "success"
                      ? bn
                        ? "ধন্যবাদ! আপনার মন্তব্য জমা হয়েছে। অনুমোদনের পর তা প্রকাশ হবে।"
                        : "Thank you! Your comment was submitted. It will appear after approval."
                      : notice === "invalid"
                        ? bn
                          ? "নাম, রোল, সঠিক ইমেইল, মোবাইল নম্বর ও মন্তব্য লিখুন।"
                          : "Write your name, roll, a valid email, mobile number and comment."
                        : notice === "limited"
                          ? bn
                            ? "৬০ মিনিটে সর্বোচ্চ ৭টি বার্তা পাঠানো যাবে। পরে আবার চেষ্টা করুন।"
                            : "You can send up to 7 messages in 60 minutes. Please try later."
                          : notice === "duplicate"
                            ? bn
                              ? "একই মন্তব্য অল্প সময়ের মধ্যে আবার পাঠানো হয়েছে।"
                              : "The same comment was sent recently."
                        : bn
                          ? "মন্তব্য জমা হয়নি। আবার চেষ্টা করুন।"
                          : "The comment was not submitted. Please try again."}
                  </p>
                )}
              </div>
            </form>
          </div>
        </Reveal>

        {showMemberDashboard && (
          <div className="mt-8 text-center">
            <CommunityActionFrame>
              <Button href="/member" size="lg" className={communityActionClass}>
                {bn ? "সদস্য ড্যাশবোর্ডে যান" : "Go to member dashboard"}
              </Button>
            </CommunityActionFrame>
          </div>
        )}
      </Container>
    </section>
  );
}
