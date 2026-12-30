"use client";

import { useState, type FormEvent } from "react";
import { EyeIcon } from "@/components/ui/icons";
import { EyeOffIcon } from "@/components/admin/auth-icons";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import {
  CommunityActionFrame,
  communityActionFullClass,
} from "@/components/ui/community-action";

export default function ResetPasswordPage() {
  const { locale } = useLanguage();
  const bn = locale === "bn";
  const [email, setEmail] = useState("");
  const [roll, setRoll] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "error" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending" || state === "done") return;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const digits = whatsapp.replace(/\D/g, "");
    const phoneOk = /^(?:880)?01[3-9]\d{8}$/.test(digits);
    if (!emailOk || !roll.trim() || !phoneOk) {
      setState("error");
      setError(
        bn
          ? "সঠিক জিমেইল, রোল নম্বর ও হোয়াটসঅ্যাপ নম্বর দিন।"
          : "Enter a correct Gmail, roll number and WhatsApp number.",
      );
      return;
    }
    if (password.length < 8) {
      setState("error");
      setError(
        bn
          ? "নতুন পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।"
          : "The new password must be at least 8 characters.",
      );
      return;
    }
    if (password !== confirm) {
      setState("error");
      setError(bn ? "দুটি পাসওয়ার্ড মিলছে না।" : "The two passwords do not match.");
      return;
    }

    setState("sending");
    try {
      const response = await fetch("/api/member/password-reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          roll: roll.trim(),
          whatsapp: whatsapp.trim(),
          password,
        }),
      });
      if (response.ok) {
        setState("done");
        setError("");
        return;
      }
      const data = (await response.json().catch(() => null)) as
        | { error?: string }
        | null;
      setState("error");
      if (response.status === 429) {
        setError(
          bn
            ? "অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।"
            : "Too many attempts. Try again after a while.",
        );
      } else if (data?.error === "weak_password") {
        setError(
          bn
            ? "সহজ পাসওয়ার্ড নেওয়া যাবে না। নতুন পাসওয়ার্ড দিন।"
            : "This password is too simple. Choose a new password.",
        );
      } else if (data?.error === "verification_failed") {
        setError(
          bn
            ? "জিমেইল, রোল নম্বর ও হোয়াটসঅ্যাপ নম্বর মিলছে না।"
            : "The Gmail, roll number and WhatsApp number do not match.",
        );
      } else {
        setError(
          bn
            ? "পাসওয়ার্ড বদলানো যায়নি। আবার চেষ্টা করুন।"
            : "Could not reset the password. Try again.",
        );
      }
    } catch {
      setState("error");
      setError(bn ? "পাসওয়ার্ড বদলানো যায়নি। আবার চেষ্টা করুন।" : "Could not reset the password. Try again.");
    }
  }

  return (
    <main className="relative isolate flex flex-1 items-center justify-center overflow-hidden bg-[#0C0A12] px-4 py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-32 -top-24 size-[420px] rounded-full bg-[#A51C70]/20 blur-[120px]" />
        <div className="absolute -right-32 bottom-0 size-[400px] rounded-full bg-[#6D287B]/20 blur-[130px]" />
      </div>

      <div className="w-full max-w-md rounded-none border border-[#493044] bg-[#17151F] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.15)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-pink-300">
          {bn ? "সদস্য এলাকা" : "Member area"}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight text-white">
          {bn ? "পাসওয়ার্ড " : "Reset "}
          <span className="bg-gradient-to-r from-pink-300 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
            {bn ? "বদলান" : "password"}
          </span>
        </h1>
        <div className="mt-3 h-[2px] w-20 bg-gradient-to-r from-transparent via-pink-400 to-transparent" />
        <p className="mt-3 text-sm text-gray-300">
          {bn
            ? "রেজিস্ট্রেশনের সময় দেওয়া জিমেইল, রোল নম্বর ও হোয়াটসঅ্যাপ নম্বর দিন, তারপর নতুন পাসওয়ার্ড ঠিক করুন।"
            : "Enter the Gmail, roll number and WhatsApp number you gave at registration, then set a new password."}
        </p>

        {state === "done" ? (
          <div className="mt-6 space-y-4">
            <p role="status" className="text-sm text-green-300">
              {bn
                ? "পাসওয়ার্ড বদলানো হয়েছে। এখন নতুন পাসওয়ার্ড দিয়ে লগইন করুন।"
                : "Password changed. Now log in with the new password."}
            </p>
            <Link
              href="/login"
              className="inline-flex h-11 w-full items-center justify-center rounded-control border border-pink-400/60 text-sm font-semibold text-pink-200"
            >
              {bn ? "লগইনে যান" : "Go to log in"}
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label
                htmlFor="reset-email"
                className="mb-1.5 block text-sm font-medium text-primary-100"
              >
                {bn ? "জিমেইল" : "Gmail"} <span className="text-pink-300">*</span>
              </label>
              <input
                id="reset-email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (state === "error") setState("idle");
                }}
                placeholder="example@gmail.com"
                lang="en"
                className="h-11 w-full rounded-control border border-white/25 bg-white/5 px-3 text-base text-white placeholder:text-white/40 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400/30"
              />
            </div>
            <div>
              <label
                htmlFor="reset-roll"
                className="mb-1.5 block text-sm font-medium text-primary-100"
              >
                {bn ? "রোল নম্বর" : "Roll number"} <span className="text-pink-300">*</span>
              </label>
              <input
                id="reset-roll"
                type="text"
                autoComplete="off"
                value={roll}
                onChange={(event) => {
                  setRoll(event.target.value);
                  if (state === "error") setState("idle");
                }}
                className="h-11 w-full rounded-control border border-white/25 bg-white/5 px-3 text-base text-white focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400/30"
              />
            </div>
            <div>
              <label
                htmlFor="reset-whatsapp"
                className="mb-1.5 block text-sm font-medium text-primary-100"
              >
                {bn ? "হোয়াটসঅ্যাপ নম্বর" : "WhatsApp number"}{" "}
                <span className="text-pink-300">*</span>
              </label>
              <input
                id="reset-whatsapp"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={whatsapp}
                onChange={(event) => {
                  setWhatsapp(event.target.value);
                  if (state === "error") setState("idle");
                }}
                placeholder="01XXXXXXXXX"
                className="h-11 w-full rounded-control border border-white/25 bg-white/5 px-3 text-base text-white placeholder:text-white/40 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400/30"
              />
            </div>
            <div>
              <label
                htmlFor="reset-password"
                className="mb-1.5 block text-sm font-medium text-primary-100"
              >
                {bn ? "নতুন পাসওয়ার্ড" : "New password"}{" "}
                <span className="text-pink-300">*</span>
              </label>
              <div className="relative">
                <input
                  id="reset-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    if (state === "error") setState("idle");
                  }}
                  placeholder={bn ? "কমপক্ষে ৮ অক্ষর" : "At least 8 characters"}
                  className="h-11 w-full rounded-control border border-white/25 bg-white/5 px-3 pr-11 text-base text-white placeholder:text-white/40 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-white/60 transition-colors hover:text-white"
                >
                  {showPassword ? <EyeOffIcon className="size-5" /> : <EyeIcon className="size-5" />}
                </button>
              </div>
            </div>
            <div>
              <label
                htmlFor="reset-confirm"
                className="mb-1.5 block text-sm font-medium text-primary-100"
              >
                {bn ? "নতুন পাসওয়ার্ড আবার" : "New password again"}{" "}
                <span className="text-pink-300">*</span>
              </label>
              <input
                id="reset-confirm"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={confirm}
                onChange={(event) => {
                  setConfirm(event.target.value);
                  if (state === "error") setState("idle");
                }}
                className="h-11 w-full rounded-control border border-white/25 bg-white/5 px-3 text-base text-white focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400/30"
              />
            </div>

            <CommunityActionFrame className="w-full">
              <button
                type="submit"
                disabled={state === "sending"}
                className={communityActionFullClass}
              >
                {state === "sending"
                  ? bn
                    ? "বদলানো হচ্ছে…"
                    : "Changing…"
                  : bn
                    ? "পাসওয়ার্ড বদলান"
                    : "Reset password"}
              </button>
            </CommunityActionFrame>

            <p role="status" aria-live="polite" className="text-sm text-red-300">
              {error}
            </p>
          </form>
        )}

        <p className="mt-4 text-center text-sm text-gray-400">
          <Link href="/login" className="font-semibold text-pink-300 underline">
            {bn ? "লগইনে ফিরে যান" : "Back to log in"}
          </Link>
        </p>
      </div>
    </main>
  );
}
