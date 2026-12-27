"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { MessengerIcon } from "@/components/ui/icons";
import {
  CommunityActionFrame,
  communityActionClass,
} from "@/components/ui/community-action";

type Fields = {
  name: string;
  department: string;
  semester: string;
  shift: string;
  group: string;
  whatsapp: string;
};

const EMPTY: Fields = {
  name: "",
  department: "",
  semester: "",
  shift: "",
  group: "",
  whatsapp: "",
};

const control =
  "h-11 w-full rounded-control border border-border bg-surface px-3 text-base text-foreground transition placeholder:text-muted/60 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30";
const label = "mb-1.5 block text-sm font-medium text-foreground";

export function VolunteerForm() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [status, setStatus] = useState<"idle" | "saving" | "ok" | "invalid" | "error">("idle");
  const [message, setMessage] = useState("");

  function change(key: keyof Fields, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (status !== "idle") setStatus("idle");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "saving") return;

    const digits = values.whatsapp.replace(/\D/g, "");
    if (
      !values.name.trim() ||
      !values.department.trim() ||
      !values.semester ||
      !values.shift ||
      !values.group.trim() ||
      digits.length !== 11
    ) {
      setStatus("invalid");
      setMessage("সব ঘর পূরণ করুন, ১১ সংখ্যার হোয়াটসঅ্যাপ নম্বর দিন।");
      return;
    }

    setStatus("saving");
    try {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          roll: "",
          department: values.department.trim(),
          semester: values.semester,
          shift: values.shift,
          group: values.group.trim(),
          whatsapp: values.whatsapp.trim(),
          email: "",
          volunteer: true,
        }),
      });

      if (response.status === 409) {
        setStatus("error");
        setMessage("এই তথ্য আগে থেকেই আছে। কমিটি আপনার আবেদন পেয়েছে।");
        return;
      }
      if (!response.ok) throw new Error("failed");


      setStatus("ok");
      setMessage("ধন্যবাদ! আপনার স্বেচ্ছাসেবক আবেদন সংরক্ষণ হয়েছে। কমিটি যোগাযোগ করবে।");
      setValues(EMPTY);
    } catch {
      setStatus("error");
      setMessage("আবেদন সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className={label} htmlFor="volunteer-name">
          পূর্ণ নাম <span className="text-primary-500">*</span>
        </label>
        <input
          id="volunteer-name"
          value={values.name}
          onChange={(event) => change("name", event.target.value)}
          autoComplete="name"
          className={control}
        />
      </div>
      <div>
        <label className={label} htmlFor="volunteer-department">
          বিভাগ <span className="text-primary-500">*</span>
        </label>
        <select
          id="volunteer-department"
          value={values.department}
          onChange={(event) => change("department", event.target.value)}
          className={control}
        >
          <option value="">বেছে নিন</option>
          {[
            "কম্পিউটার সায়েন্স অ্যান্ড টেকনোলজি",
            "ফুড টেকনোলজি",
            "রেফ্রিজারেশন অ্যান্ড এয়ার কন্ডিশনিং বা আরএসি টেকনোলজি",
            "মেকাট্রনিক্স টেকনোলজি",
            "আর্কিটেকচার টেকনোলজি",
          ].map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={label} htmlFor="volunteer-semester">
          সেমিস্টার <span className="text-primary-500">*</span>
        </label>
        <select
          id="volunteer-semester"
          value={values.semester}
          onChange={(event) => change("semester", event.target.value)}
          className={control}
        >
          <option value="">বেছে নিন</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <option key={n} value={String(n)}>
              {n}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={label} htmlFor="volunteer-shift">
          শিফট <span className="text-primary-500">*</span>
        </label>
        <select
          id="volunteer-shift"
          value={values.shift}
          onChange={(event) => change("shift", event.target.value)}
          className={control}
        >
          <option value="">বেছে নিন</option>
          <option value="প্রথম শিফট">প্রথম শিফট</option>
          <option value="দ্বিতীয় শিফট">দ্বিতীয় শিফট</option>
        </select>
      </div>
      <div>
        <label className={label} htmlFor="volunteer-group">
          গ্রুপ <span className="text-primary-500">*</span>
        </label>
        <select
          id="volunteer-group"
          value={values.group}
          onChange={(event) => change("group", event.target.value)}
          className={control}
        >
          <option value="">বেছে নিন</option>
          {["A", "B", "A+B"].map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className={label} htmlFor="volunteer-whatsapp">
          হোয়াটসঅ্যাপ নম্বর <span className="text-primary-500">*</span>
        </label>
        <input
          id="volunteer-whatsapp"
          value={values.whatsapp}
          onChange={(event) => change("whatsapp", event.target.value)}
          inputMode="tel"
          autoComplete="tel"
          placeholder="01XXXXXXXXX"
          className={control}
        />
        <p className="mt-1 text-xs text-muted">
          নম্বরটি শুধু কমিটি দেখবে, ওয়েবসাইটে প্রকাশ হবে না।
        </p>
      </div>
      <div>
        <p className="mb-1.5 text-sm font-medium text-foreground opacity-0" aria-hidden="true">
          জমা
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={status === "saving"}
          className={communityActionClass}
        >
          {status === "saving" ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Send className="size-4" />
          )}
          {status === "saving" ? "পাঠানো হচ্ছে…" : "জমা দিন"}
        </Button>
      </div>
      <div>
        <p className="mb-1.5 text-sm font-medium text-foreground">গ্রুপ লিংক</p>
        <CommunityActionFrame className="w-full">
          <Button
            href={siteConfig.links.volunteerMessengerGroup}
            size="lg"
            className={communityActionClass}
          >
            <MessengerIcon className="size-5" />
            মেসেঞ্জার গ্রুপে যোগ দিন
          </Button>
        </CommunityActionFrame>
      </div>

      <div className="sm:col-span-2">
        <p
          role="status"
          aria-live="polite"
          className={`mt-3 text-sm ${
            status === "ok"
              ? "text-emerald-300"
              : status === "invalid" || status === "error"
                ? "text-red-300"
                : "text-muted"
          }`}
        >
          {message}
        </p>
      </div>
    </form>
  );
}
