"use client";

import {
  CommunityActionFrame,
  communityActionFullClass,
} from "@/components/ui/community-action";


import { useState, type FormEvent } from "react";
import { EyeIcon } from "@/components/ui/icons";
import { EyeOffIcon } from "@/components/admin/auth-icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/language-provider";

export default function LoginPage() {
  const router = useRouter();
  const { locale } = useLanguage();
  const bn = locale === "bn";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailOk || password.length < 8) {
      setState("error");
      setError(
        bn
          ? "সঠিক জিমেইল ও কমপক্ষে ৮ অক্ষরের পাসওয়ার্ড দিন।"
          : "Enter a valid Gmail and a password of at least 8 characters.",
      );
      return;
    }

    setState("sending");
    try {
      const response = await fetch("/api/member/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      if (!response.ok) {
        setState("error");
        setError(
          bn
            ? "জিমেইল বা পাসওয়ার্ড সঠিক নয়।"
            : "Gmail or password is not correct.",
        );
        return;
      }
      router.push("/member");
    } catch {
      setState("error");
      setError(bn ? "লগইন করা যায়নি। আবার চেষ্টা করুন।" : "Could not log in. Try again.");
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
          {bn ? "লগইন " : "Log "}
          <span className="bg-gradient-to-r from-pink-300 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
            {bn ? "করুন" : "in"}
          </span>
        </h1>
        <div className="mt-3 h-[2px] w-20 bg-gradient-to-r from-transparent via-pink-400 to-transparent" />
        <p className="mt-3 text-sm text-gray-300">
          {bn
            ? "রেজিস্ট্রেশনের সময় দেওয়া জিমেইল ও পাসওয়ার্ড দিন।"
            : "Enter the Gmail and password you used to register."}
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor="login-email"
              className="mb-1.5 block text-sm font-medium text-primary-100"
            >
              {bn ? "জিমেইল" : "Gmail"} <span className="text-pink-300">*</span>
            </label>
            <input
              id="login-email"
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
              htmlFor="login-password"
              className="mb-1.5 block text-sm font-medium text-primary-100"
            >
              {bn ? "পাসওয়ার্ড" : "Password"} <span className="text-pink-300">*</span>
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (state === "error") setState("idle");
                }}
                className="h-11 w-full rounded-control border border-white/25 bg-white/5 px-3 pr-11 text-base text-white focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400/30"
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

          <p className="text-right text-sm">
            <Link href="/reset-password" className="font-semibold text-pink-300 underline">
              {bn ? "পাসওয়ার্ড ভুলে গেছেন?" : "Forgot password?"}
            </Link>
          </p>

          <CommunityActionFrame className="w-full">
            <button
              type="submit"
              disabled={state === "sending"}
              className={communityActionFullClass}
            >
            {state === "sending"
              ? bn
                ? "লগইন হচ্ছে…"
                : "Logging in…"
              : bn
                ? "লগইন করুন"
                : "Log in"}
            </button>
          </CommunityActionFrame>

          <p role="status" aria-live="polite" className="text-sm text-red-300">
            {error}
          </p>
        </form>

        <p className="mt-4 text-center text-sm text-gray-400">
          {bn ? "এখনো নিবন্ধন করেননি?" : "Not registered yet?"}{" "}
          <Link href="/#join-form" className="font-semibold text-pink-300 underline">
            {bn ? "নিবন্ধন করুন" : "Register"}
          </Link>
        </p>
      </div>
    </main>
  );
}
