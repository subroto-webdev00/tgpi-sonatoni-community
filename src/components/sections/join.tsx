"use client";

import {
  CommunityActionFrame,
  communityActionClass,
  communityActionFullClass,
} from "@/components/ui/community-action";


import { useState, type ChangeEvent, type FormEvent } from "react";
import { saveRegistrationRemote } from "@/lib/registration";
import { siteConfig } from "@/config/site";
import { home } from "@/content/home";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { EyeIcon, FacebookIcon, MessengerIcon, WhatsAppIcon } from "@/components/ui/icons";
import { EyeOffIcon } from "@/components/admin/auth-icons";
import { LogoMark } from "@/components/ui/logo";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

type Fields = {
  name: string;
  roll: string;
  department: string;
  semester: string;
  shift: string;
  group: string;
  whatsapp: string;
  email: string;
  password: string;
};

const EMPTY: Fields = {
  name: "",
  roll: "",
  department: "",
  semester: "",
  shift: "",
  group: "",
  whatsapp: "",
  email: "",
  password: "",
};

const inputClass =
  "h-11 w-full rounded-control border border-white/25 bg-surface/10 px-3 text-base text-white shadow-none transition placeholder:text-white/40 hover:border-white/40 focus:border-gold-300 focus:outline-none focus:ring-2 focus:ring-gold-300/40";
const labelClass = "mb-1.5 block text-sm font-medium text-primary-100";

export function Join() {
  const { locale } = useLanguage();
  const c = home.join;
  const [values, setValues] = useState<Fields>(EMPTY);
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "saving" | "ok" | "error" | "duplicate" | "save_error"
  >("idle");

  function handleChange(key: keyof Fields) {
    return (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const value = event.target.value;
      setValues((prev) => ({ ...prev, [key]: value }));
      if (status !== "idle") setStatus("idle");
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "saving") return;

    const filled = Object.values(values).every((value) => value.trim().length > 0);
    const digits = values.whatsapp.replace(/\D/g, "");
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim());
    if (!filled || digits.length !== 11 || !emailOk || values.password.length < 12) {
      setStatus("error");
      return;
    }

    const record = {
      name: values.name.trim(),
      roll: values.roll.trim(),
      department: values.department.trim(),
      semester: values.semester,
      shift: values.shift,
      group: values.group.trim(),
      whatsapp: values.whatsapp.trim(),
      email: values.email.trim(),
    };

    // Save to the database first. The success notice shows only when the
    // row is really stored.
    setStatus("saving");
    const saved = await saveRegistrationRemote(record, values.password);
    if (saved === "duplicate") {
      setStatus("duplicate");
      return;
    }
    if (saved === "error") {
      setStatus("save_error");
      return;
    }

    // Session cookie is the only member credential; localStorage keeps no PII.
    setStatus("ok");
  }

  return (
    <Section id="join" tone="dark" className="pb-0">
      <LogoMark className="pointer-events-none absolute -left-16 -top-16 -z-10 size-72 opacity-10" />
      <LogoMark className="pointer-events-none absolute -bottom-20 -right-10 -z-10 size-80 opacity-10" />
      <div
        className="pointer-events-none absolute -left-24 top-1/3 -z-10 size-80 rounded-full bg-blush-500/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 -top-10 -z-10 size-72 rounded-full bg-blush-400/20 blur-3xl"
        aria-hidden="true"
      />

      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="text-[2.125rem] font-extrabold leading-tight tracking-tight text-white sm:text-[2.875rem] md:text-[3.625rem]">
          {c.titleFirst[locale]}
          <span className="bg-gradient-to-r from-pink-300 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
            {c.titleHighlight[locale]}
          </span>
        </h2>
        <div className="mx-auto mt-5 h-1 w-16 rounded-pill bg-gold-400" aria-hidden="true" />
        <p className="mt-5 text-lg text-primary-100">{c.description[locale]}</p>

        <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <CommunityActionFrame><Button href={siteConfig.links.facebookGroup} variant="secondary" size="lg" className={communityActionClass}>
            <FacebookIcon className="size-5" />
            {c.facebook[locale]}
          </Button></CommunityActionFrame>
          <CommunityActionFrame><Button href={siteConfig.links.messengerGroup} variant="light" size="lg" className={communityActionClass}>
            <MessengerIcon className="size-5" />
            {c.messenger[locale]}
          </Button></CommunityActionFrame>
          <CommunityActionFrame>
            <Button
              href={siteConfig.links.whatsappJoin}
              variant="primary"
              size="lg"
              className={communityActionClass}
            >
              <WhatsAppIcon className="size-5" />
              {c.whatsapp[locale]}: {c.whatsappNumber[locale]}
            </Button>
          </CommunityActionFrame>
        </div>
      </Reveal>

      {/* Join request form */}
      <Reveal
        id="join-form"
        className="mx-auto mt-12 max-w-3xl scroll-mt-24 rounded-card border border-white/15 bg-surface/5 p-6 text-left shadow-card backdrop-blur-sm sm:p-8"
      >
        {status === "ok" ? (
          <div className="py-6 text-center" role="status" aria-live="polite">
            <h3 className="text-subheading font-bold text-white">
              {c.formSuccess[locale]}
            </h3>
            <CommunityActionFrame><Button href="/login" variant="secondary" size="lg" className={communityActionClass}>
              {c.formDashboard[locale]}
            </Button></CommunityActionFrame>
          </div>
        ) : (
          <>
        <h3 className="text-subheading font-bold text-white">{c.formTitle[locale]}</h3>
        <p className="mt-2 text-sm text-primary-100">{c.formNote[locale]}</p>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2" noValidate>
          <div>
            <label className={labelClass} htmlFor="join-name">
              {c.formLabels.name[locale]} <span className="text-gold-300">*</span>
            </label>
            <input
              id="join-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={values.name}
              onChange={handleChange("name")}
              placeholder={c.formPlaceholders.name[locale]}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="join-roll">
              {c.formLabels.roll[locale]} <span className="text-gold-300">*</span>
            </label>
            <input
              id="join-roll"
              name="roll"
              type="text"
              required
              inputMode="numeric"
              value={values.roll}
              onChange={handleChange("roll")}
              placeholder={c.formPlaceholders.roll[locale]}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="join-department">
              {c.formLabels.department[locale]} <span className="text-gold-300">*</span>
            </label>
            <select
              id="join-department"
              name="department"
              required
              value={values.department}
              onChange={handleChange("department")}
              className={inputClass}
            >
              <option value="" className="bg-[#17151F] text-white">
                {c.formPlaceholders.select?.[locale] ?? c.formPlaceholders.department[locale]}
              </option>
              {[
                "কম্পিউটার সায়েন্স অ্যান্ড টেকনোলজি",
                "ফুড টেকনোলজি",
                "রেফ্রিজারেশন অ্যান্ড এয়ার কন্ডিশনিং বা আরএসি টেকনোলজি",
                "মেকাট্রনিক্স টেকনোলজি",
                "আর্কিটেকচার টেকনোলজি",
              ].map((dept) => (
                <option key={dept} value={dept} className="bg-[#17151F] text-white">
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="join-group">
              {c.formLabels.group[locale]} <span className="text-gold-300">*</span>
            </label>
            <select
              id="join-group"
              name="group"
              required
              value={values.group}
              onChange={handleChange("group")}
              className={inputClass}
            >
              <option value="" className="bg-[#17151F] text-white">
                {c.formPlaceholders.select[locale]}
              </option>
              {["A", "B", "A+B"].map((group) => (
                <option key={group} value={group} className="bg-[#17151F] text-white">
                  {group}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="join-semester">
              {c.formLabels.semester[locale]} <span className="text-gold-300">*</span>
            </label>
            <select
              id="join-semester"
              name="semester"
              required
              value={values.semester}
              onChange={handleChange("semester")}
              className={inputClass}
            >
              <option value="" className="bg-[#17151F] text-white">
                {c.formPlaceholders.select[locale]}
              </option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={`${n}`} className="bg-[#17151F] text-white">
                  {n}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="join-shift">
              {c.formLabels.shift[locale]} <span className="text-gold-300">*</span>
            </label>
            <select
              id="join-shift"
              name="shift"
              required
              value={values.shift}
              onChange={handleChange("shift")}
              className={inputClass}
            >
              <option value="" className="bg-[#17151F] text-white">
                {c.formPlaceholders.select[locale]}
              </option>
              {c.shifts.map((shift) => (
                <option key={shift.bn} value={shift[locale]} className="bg-[#17151F] text-white">
                  {shift[locale]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="join-email">
              {c.formLabels.email[locale]} <span className="text-gold-300">*</span>
            </label>
            <input
              id="join-email"
              name="email"
              type="email"
              required
              inputMode="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange("email")}
              placeholder={c.formPlaceholders.email[locale]}
              className={inputClass}
              lang="en"
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="join-password">
              {c.formLabels.password[locale]} <span className="text-gold-300">*</span>
            </label>
            <div className="relative">
              <input
                id="join-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                minLength={12}
                autoComplete="new-password"
                value={values.password}
                onChange={handleChange("password")}
                placeholder={c.formPlaceholders.password[locale]}
                className={`${inputClass} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword
                    ? locale === "bn" ? "পাসওয়ার্ড লুকান" : "Hide password"
                    : locale === "bn" ? "পাসওয়ার্ড দেখুন" : "Show password"
                }
                aria-pressed={showPassword}
                className="absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-control text-white/70 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
              >
                {showPassword ? <EyeOffIcon className="size-5" /> : <EyeIcon className="size-5" />}
              </button>
            </div>
          </div>

          <div className="flex items-end">
            <CommunityActionFrame className="w-full">
              <Button
                type="submit"
                variant="secondary"
                size="lg"
                disabled={status === "saving"}
                className={communityActionFullClass}
              >
                {status === "saving" ? c.formSaving[locale] : c.formSubmit[locale]}
              </Button>
            </CommunityActionFrame>
          </div>

          <div>
            <label className={labelClass} htmlFor="join-whatsapp">
              {c.formLabels.whatsapp[locale]} <span className="text-gold-300">*</span>
            </label>
            <input
              id="join-whatsapp"
              name="whatsapp"
              type="tel"
              required
              inputMode="tel"
              autoComplete="tel"
              value={values.whatsapp}
              onChange={handleChange("whatsapp")}
              placeholder={c.formPlaceholders.whatsapp[locale]}
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <p role="status" aria-live="polite" className="text-sm">
              {status === "error" ? (
                <span className="text-red-300">{c.formError[locale]}</span>
              ) : null}
              {status === "duplicate" ? (
                <span className="text-red-300">{c.formDuplicate[locale]}</span>
              ) : null}
              {status === "save_error" ? (
                <span className="text-red-300">{c.formSaveError[locale]}</span>
              ) : null}
            </p>
          </div>
        </form>
          </>
        )}
      </Reveal>

    </Section>
  );
}
