import {
  BookOpen,
  CalendarDays,
  HeartHandshake,
  Images,
  Landmark,
  LayoutDashboard,
  Mail,
  Settings,
  ShieldCheck,
  UserPlus,
  UsersRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/config/site";

/**
 * Single source of truth for the Admin Panel: sidebar, top bar titles and the
 * list/form pages are all driven from here, so there are no duplicate pages.
 *
 * No records live here. Every module starts empty and shows an honest empty
 * state until a real API is connected (pass `rows` / `onSave` to the page).
 */

export type FieldType =
  | "text"
  | "textarea"
  | "select"
  | "date"
  | "number"
  | "email"
  | "url"
  | "tel"
  | "file";

export interface AdminField {
  name: string;
  label: string;
  type?: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  help?: string;
  /** Spans both columns on wide forms. */
  wide?: boolean;
  accept?: string;
}

export interface AdminColumn {
  key: string;
  label: string;
  /** Render the value as a status badge. */
  badge?: boolean;
}

export type AdminModuleKind = "dashboard" | "list" | "form";

export interface AdminModule {
  key: string;
  href: string;
  label: string;
  icon: LucideIcon;
  description: string;
  kind: AdminModuleKind;
  group: "main" | "content" | "people" | "system";
  /** Button label for adding a record (list modules). */
  addLabel?: string;
  /** Modal title for the add form. */
  formTitle?: string;
  fields?: AdminField[];
  columns?: AdminColumn[];
  /** Labels of the summary cards shown above the table. */
  stats?: string[];
  empty?: { title: string; description: string };
  /** Initial values for single-record forms (taken from real site config). */
  defaults?: Record<string, string>;
}

export const adminGroups: { id: AdminModule["group"]; label: string }[] = [
  { id: "main", label: "মূল" },
  { id: "content", label: "কনটেন্ট" },
  { id: "people", label: "শিক্ষার্থী ও আর্থিক" },
  { id: "system", label: "প্রশাসন" },
];

export const adminModules: AdminModule[] = [
  {
    key: "dashboard",
    href: "/admin",
    label: "ড্যাশবোর্ড",
    icon: LayoutDashboard,
    description: "কমিউনিটির সার্বিক চিত্র এক নজরে।",
    kind: "dashboard",
    group: "main",
  },
  {
    key: "committee",
    href: "/admin/committee",
    label: "কমিটি ব্যবস্থাপনা",
    icon: UsersRound,
    description: "কমিটির সদস্য, পদবি, ছবি ও ক্রম পরিচালনা করুন।",
    kind: "list",
    group: "content",
  },
  {
    key: "puja-organizers",
    href: "/admin/puja-organizers",
    label: "পূজা আয়োজকবৃন্দ",
    icon: CalendarDays,
    description: "বছর অনুযায়ী পূজা আয়োজকদের নাম, বিভাগ, সেশন, মোবাইল ও ছবি পরিচালনা করুন।",
    kind: "list",
    group: "content",
  },
  {
    key: "community",
    href: "/admin/community",
    label: "কমিউনিটি তথ্য",
    icon: Landmark,
    description: "ওয়েবসাইটে দেখানো কমিউনিটির পরিচিতি ও উদ্দেশ্য সম্পাদনা করুন।",
    kind: "form",
    group: "content",
    fields: [
      { name: "nameBn", label: "কমিউনিটির নাম (বাংলা)", required: true },
      { name: "nameEn", label: "কমিউনিটির নাম (ইংরেজি)", required: true },
      { name: "institute", label: "প্রতিষ্ঠানের নাম", wide: true },
      { name: "about", label: "পরিচিতি", type: "textarea", wide: true, placeholder: "কমিউনিটি সম্পর্কে সংক্ষেপে লিখুন…" },
      { name: "mission", label: "লক্ষ্য ও উদ্দেশ্য", type: "textarea", wide: true },
    ],
    defaults: {
      nameBn: siteConfig.name.bn,
      nameEn: siteConfig.name.en,
      institute: siteConfig.institute.bn,
    },
  },
  {
    key: "volunteers",
    href: "/admin/volunteers",
    label: "স্বেচ্ছাসেবক ও সদস্য",
    icon: UserPlus,
    description: "নিবন্ধিত সদস্য ও স্বেচ্ছাসেবকদের অনুমোদন, ফিল্টার ও রপ্তানি।",
    kind: "list",
    group: "people",
  },
  {
    key: "events",
    href: "/admin/events",
    label: "সরস্বতী পূজা ও ইভেন্ট",
    icon: CalendarDays,
    description: "পূজার সূচি, অনুষ্ঠান ও কমিউনিটি ইভেন্ট পরিচালনা করুন।",
    kind: "list",
    group: "content",
    addLabel: "নতুন ইভেন্ট",
    formTitle: "নতুন ইভেন্ট যোগ করুন",
    stats: ["মোট ইভেন্ট", "আসন্ন", "প্রকাশিত"],
    columns: [
      { key: "title", label: "শিরোনাম" },
      { key: "date", label: "তারিখ" },
      { key: "venue", label: "স্থান" },
      { key: "status", label: "অবস্থা", badge: true },
    ],
    fields: [
      { name: "title", label: "শিরোনাম", required: true, wide: true },
      { name: "date", label: "তারিখ", type: "date", required: true },
      { name: "venue", label: "স্থান" },
      { name: "status", label: "অবস্থা", type: "select", options: ["খসড়া", "প্রকাশিত"] },
      { name: "description", label: "বিবরণ", type: "textarea", wide: true },
    ],
    empty: {
      title: "এখনো কোনো ইভেন্ট নেই",
      description: "পূজা বা অনুষ্ঠান যোগ করলে এখানে তালিকা আকারে দেখা যাবে।",
    },
  },
  {
    key: "student-support",
    href: "/admin/student-support",
    label: "শিক্ষার্থী সহায়তা",
    icon: HeartHandshake,
    description: "শিক্ষার্থীদের সহায়তার আবেদন ও অগ্রগতি ট্র্যাক করুন।",
    kind: "list",
    group: "people",
    addLabel: "নতুন আবেদন",
    formTitle: "সহায়তার আবেদন যোগ করুন",
    stats: ["মোট আবেদন", "প্রক্রিয়াধীন", "সম্পন্ন"],
    columns: [
      { key: "name", label: "শিক্ষার্থী" },
      { key: "dept", label: "বিভাগ" },
      { key: "type", label: "সহায়তার ধরন" },
      { key: "date", label: "তারিখ" },
      { key: "status", label: "অবস্থা", badge: true },
    ],
    fields: [
      { name: "name", label: "শিক্ষার্থীর নাম", required: true },
      { name: "dept", label: "বিভাগ" },
      { name: "semester", label: "সেমিস্টার", type: "number" },
      { name: "type", label: "সহায়তার ধরন", type: "select", options: ["শিক্ষা উপকরণ", "ফি সহায়তা", "পরামর্শ", "অন্যান্য"] },
      { name: "details", label: "বিস্তারিত", type: "textarea", wide: true },
    ],
    empty: {
      title: "এখনো কোনো সহায়তার আবেদন নেই",
      description: "আবেদন যোগ হলে অবস্থা অনুযায়ী এখানে দেখা যাবে।",
    },
  },
  {
    key: "resources",
    href: "/admin/resources",
    label: "শিক্ষামূলক রিসোর্স",
    icon: BookOpen,
    description: "বই, নোট, ভিডিও ও দরকারি লিংক এক জায়গায় সাজিয়ে রাখুন।",
    kind: "list",
    group: "content",
    addLabel: "নতুন রিসোর্স",
    formTitle: "নতুন রিসোর্স যোগ করুন",
    stats: ["মোট রিসোর্স", "প্রকাশিত", "খসড়া"],
    columns: [
      { key: "title", label: "শিরোনাম" },
      { key: "type", label: "ধরন" },
      { key: "subject", label: "বিষয়" },
      { key: "status", label: "অবস্থা", badge: true },
    ],
    fields: [
      { name: "title", label: "শিরোনাম", required: true, wide: true },
      { name: "type", label: "ধরন", type: "select", options: ["বই", "নোট", "ভিডিও", "লিংক"] },
      { name: "subject", label: "বিষয়" },
      { name: "url", label: "লিংক", type: "url", placeholder: "https://", wide: true },
      { name: "description", label: "বিবরণ", type: "textarea", wide: true },
    ],
    empty: {
      title: "এখনো কোনো রিসোর্স নেই",
      description: "রিসোর্স যোগ করলে শিক্ষার্থীরা ওয়েবসাইটে দেখতে পাবে।",
    },
  },
  {
    key: "gallery",
    href: "/admin/gallery",
    label: "কার্যক্রম ও গ্যালারি",
    icon: Images,
    description: "কমিউনিটির কার্যক্রমের ছবি আপলোড ও সাজান।",
    kind: "list",
    group: "content",
    addLabel: "ছবি যোগ করুন",
    formTitle: "নতুন ছবি যোগ করুন",
    stats: ["মোট ছবি", "অ্যালবাম", "প্রকাশিত"],
    columns: [
      { key: "title", label: "শিরোনাম" },
      { key: "album", label: "অ্যালবাম" },
      { key: "date", label: "তারিখ" },
      { key: "status", label: "অবস্থা", badge: true },
    ],
    fields: [
      { name: "title", label: "শিরোনাম", required: true, wide: true },
      { name: "album", label: "অ্যালবাম / কার্যক্রম" },
      { name: "date", label: "তারিখ", type: "date" },
      { name: "image", label: "ছবি", type: "file", accept: "image/*", required: true, wide: true, help: "JPG বা PNG, সর্বোচ্চ ৫ MB।" },
    ],
    empty: {
      title: "গ্যালারিতে ছবি নেই",
      description: "ছবি আপলোড করলে এখানে তালিকা আকারে দেখা যাবে।",
    },
  },
  {
    key: "donations",
    href: "/admin/donations",
    label: "অনুদান ও খরচ",
    icon: Wallet,
    description: "অনুদান ও খরচের হিসাব রাখুন এবং স্বচ্ছতা বজায় রাখুন।",
    kind: "list",
    group: "people",
    addLabel: "অনুদান নথিভুক্ত করুন",
    formTitle: "অনুদান নথিভুক্ত করুন",
    stats: ["মোট অনুদান", "এই মাসে", "দাতার সংখ্যা"],
    columns: [
      { key: "date", label: "তারিখ" },
      { key: "donor", label: "দাতা" },
      { key: "amount", label: "পরিমাণ (৳)" },
      { key: "method", label: "মাধ্যম" },
      { key: "status", label: "অবস্থা", badge: true },
    ],
    fields: [
      { name: "donor", label: "দাতার নাম", required: true },
      { name: "amount", label: "পরিমাণ (৳)", type: "number", required: true },
      { name: "method", label: "মাধ্যম", type: "select", options: ["বিকাশ", "নগদ", "ব্যাংক", "সরাসরি"] },
      { name: "date", label: "তারিখ", type: "date", required: true },
      { name: "note", label: "মন্তব্য", type: "textarea", wide: true },
    ],
    empty: {
      title: "এখনো কোনো অনুদান নথিভুক্ত হয়নি",
      description: "অনুদান নথিভুক্ত করলে হিসাব এখানে দেখা যাবে।",
    },
  },
  {
    key: "messages",
    href: "/admin/messages",
    label: "যোগাযোগ বার্তা",
    icon: Mail,
    description: "ওয়েবসাইটের মাধ্যমে আসা বার্তা দেখুন ও সাড়া দিন।",
    kind: "list",
    group: "people",
    stats: ["মোট বার্তা", "অপঠিত", "পঠিত"],
    columns: [
      { key: "sender", label: "প্রেরক" },
      { key: "subject", label: "বিষয়" },
      { key: "date", label: "তারিখ" },
      { key: "status", label: "অবস্থা", badge: true },
    ],
    empty: {
      title: "কোনো বার্তা আসেনি",
      description: "যোগাযোগ ফর্ম থেকে বার্তা এলে এখানে দেখা যাবে।",
    },
  },
  {
    key: "users",
    href: "/admin/users",
    label: "অ্যাডমিন ব্যবহারকারী",
    icon: ShieldCheck,
    description: "কে অ্যাডমিন প্যানেলে প্রবেশ করতে পারবে তা নিয়ন্ত্রণ করুন।",
    kind: "list",
    group: "system",
    addLabel: "নতুন অ্যাডমিন",
    formTitle: "নতুন অ্যাডমিন যোগ করুন",
    stats: ["মোট অ্যাডমিন", "সক্রিয়", "নিষ্ক্রিয়"],
    columns: [
      { key: "name", label: "নাম" },
      { key: "username", label: "ইউজারনেম" },
      { key: "role", label: "ভূমিকা" },
      { key: "status", label: "অবস্থা", badge: true },
    ],
    fields: [
      { name: "name", label: "পূর্ণ নাম", required: true },
      { name: "username", label: "ইউজারনেম", required: true, help: "পাসওয়ার্ড এখানে নেওয়া হয় না; সার্ভার থেকে আলাদাভাবে সেট হবে।" },
      { name: "role", label: "ভূমিকা", type: "select", options: ["সুপার অ্যাডমিন", "সম্পাদক", "হিসাবরক্ষক"] },
    ],
    empty: {
      title: "অ্যাডমিন তালিকা লোড হয়নি",
      description: "সার্ভার সংযুক্ত হলে অ্যাডমিন ব্যবহারকারীরা এখানে দেখা যাবে।",
    },
  },
  {
    key: "settings",
    href: "/admin/settings",
    label: "ওয়েবসাইট সেটিংস",
    icon: Settings,
    description: "সাইটের নাম, যোগাযোগ ও সোশ্যাল লিংক পরিবর্তন করুন।",
    kind: "form",
    group: "system",
    fields: [
      { name: "siteName", label: "সাইটের নাম", required: true, wide: true },
      { name: "description", label: "সংক্ষিপ্ত বর্ণনা", type: "textarea", wide: true },
      { name: "email", label: "যোগাযোগের ইমেইল", type: "email", placeholder: "name@example.com" },
      { name: "phone", label: "ফোন", type: "tel", placeholder: "+880…" },
      { name: "facebook", label: "Facebook গ্রুপ লিংক", type: "url", placeholder: "https://" },
      { name: "messenger", label: "Messenger গ্রুপ লিংক", type: "url", placeholder: "https://" },
    ],
    defaults: {
      siteName: siteConfig.name.bn,
      description: siteConfig.description.bn,
    },
  },
];

export function findAdminModule(pathname: string): AdminModule | undefined {
  return adminModules.find((m) =>
    m.href === "/admin" ? pathname === m.href : pathname === m.href || pathname.startsWith(`${m.href}/`),
  );
}

export function getAdminModule(key: string): AdminModule {
  const found = adminModules.find((m) => m.key === key);
  if (!found) throw new Error(`Unknown admin module: ${key}`);
  return found;
}
