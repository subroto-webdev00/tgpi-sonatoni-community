"use client";

import { useState, type FormEvent } from "react";
import { communityActionClass } from "@/components/ui/community-action";
import { siteConfig } from "@/config/site";
import { home } from "@/content/home";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { LifeBuoyIcon, PhoneIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";

export function StudentSupport() {
  const { locale } = useLanguage();
  const isBangla = locale === "bn";
  const phone = siteConfig.contact.phone;
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<"success" | "error" | "limited" | "duplicate" | null>(null);

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setNotice(null);
    try {
      const response = await fetch("/api/student-support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, roll, mobile, message }),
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
        setMobile("");
        setMessage("");
        setNotice("success");
      }
    } catch {
      setNotice("error");
    } finally {
      setSending(false);
    }
  }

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
                    ? "যেকোনো সময় বিপদে পড়লে বা সহায়তার প্রয়োজন হলে নির্দ্বিধায় আমাদের সঙ্গে যোগাযোগ করুন। আপনার কথা শুনতে ও সাধ্য অনুযায়ী পাশে দাঁড়াতে আমরা প্রস্তুত।"
                    : "If you find yourself in trouble or need support at any time, please feel free to contact us. We are here to listen and help where we can."}
                </p>
                <form onSubmit={submitMessage} className="mt-5 max-w-xl">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="student-support-name"
                        className="block text-sm font-semibold text-white"
                      >
                        {isBangla ? "আপনার নাম" : "Your name"}
                      </label>
                      <input
                        id="student-support-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        minLength={2}
                        maxLength={120}
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        className="mt-2 min-h-11 w-full border border-white/20 bg-black/20 px-3 py-2 text-sm text-white focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-300/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="student-support-roll"
                        className="block text-sm font-semibold text-white"
                      >
                        {isBangla ? "রোল নম্বর" : "Roll number"}
                      </label>
                      <input
                        id="student-support-roll"
                        name="roll"
                        type="text"
                        inputMode="numeric"
                        required
                        maxLength={40}
                        value={roll}
                        onChange={(event) => setRoll(event.target.value)}
                        className="mt-2 min-h-11 w-full border border-white/20 bg-black/20 px-3 py-2 text-sm text-white focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-300/20"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="student-support-mobile"
                        className="block text-sm font-semibold text-white"
                      >
                        {isBangla ? "মোবাইল নম্বর" : "Mobile number"}
                      </label>
                      <input
                        id="student-support-mobile"
                        name="mobile"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        maxLength={20}
                        value={mobile}
                        onChange={(event) => setMobile(event.target.value)}
                        placeholder="01XXXXXXXXX"
                        className="mt-2 min-h-11 w-full border border-white/20 bg-black/20 px-3 py-2 text-sm text-white focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-300/20"
                      />
                    </div>
                  </div>
                  <label
                    htmlFor="student-support-message"
                    className="mt-4 block text-sm font-semibold text-white"
                  >
                    {isBangla ? "আপনার সমস্যাটি লিখুন" : "Tell us what you need help with"}
                  </label>
                  <textarea
                    id="student-support-message"
                    name="message"
                    required
                    minLength={3}
                    maxLength={1000}
                    rows={3}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder={
                      isBangla
                        ? "সমস্যাটি সংক্ষেপে লিখুন…"
                        : "Briefly describe your problem…"
                    }
                    className="mt-2 min-h-24 w-full resize-y border border-white/20 bg-black/20 px-3 py-2.5 text-sm leading-6 text-white placeholder:text-gray-400 focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-300/20"
                  />
                  <div className="mt-1 text-right text-xs text-gray-300">
                    <span>{message.length}/1000</span>
                  </div>
                  <div className="mt-3 w-fit">
                    <Button
                      type="submit"
                      disabled={sending || message.trim().length < 3}
                      className={communityActionClass}
                    >
                      {sending
                        ? isBangla
                          ? "পাঠানো হচ্ছে…"
                          : "Sending…"
                        : isBangla
                          ? "সমস্যাটি পাঠান"
                          : "Send message"}
                    </Button>
                  </div>
                  {notice && (
                    <p
                      role={notice === "error" || notice === "limited" ? "alert" : "status"}
                      className={
                        notice === "success"
                          ? "mt-2 text-sm text-emerald-300"
                          : "mt-2 text-sm text-amber-200"
                      }
                    >
                      {notice === "success"
                        ? isBangla
                          ? "আপনার বার্তা পাঠানো হয়েছে।"
                          : "Your message has been sent."
                        : notice === "limited"
                          ? isBangla
                            ? "৬০ মিনিটে সর্বোচ্চ ৭টি বার্তা পাঠানো যাবে। পরে আবার চেষ্টা করুন।"
                            : "You can send up to 7 messages in 60 minutes. Please try later."
                          : notice === "duplicate"
                            ? isBangla
                              ? "একই বার্তা অল্প সময়ের মধ্যে আবার পাঠানো হয়েছে।"
                              : "The same message was sent recently."
                          : isBangla
                            ? "বার্তা পাঠানো যায়নি। আবার চেষ্টা করুন।"
                            : "The message could not be sent. Please try again."}
                    </p>
                  )}
                </form>
                <div className="mt-5 w-fit"><a
                  href={"tel:" + phone.replace(/[^+\d]/g, "")}
                 className={communityActionClass}>
                  <PhoneIcon className="size-4" />
                  {isBangla ? "কল করুন" : "Call"} <span lang="en">{phone}</span>
                </a></div>
              </div>
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  );
}
