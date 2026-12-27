import {
  CalendarDays,
  HeartHandshake,
  LayoutDashboard,
  Mail,
  UserPlus,
  UsersRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";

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
    key: "volunteers",
    href: "/admin/volunteers",
    label: "স্বেচ্ছাসেবক ও সদস্য",
    icon: UserPlus,
    description: "নিবন্ধিত সদস্য ও স্বেচ্ছাসেবকদের অনুমোদন, ফিল্টার ও রপ্তানি।",
    kind: "list",
    group: "people",
  },
  {
    key: "student-support",
    href: "/admin/student-support",
    label: "শিক্ষার্থী সহায়তা",
    icon: HeartHandshake,
    description: "ওয়েবসাইটের শিক্ষার্থী সহায়তা ফর্মে পাঠানো সমস্যাগুলো দেখুন।",
    kind: "list",
    group: "people",
    columns: [
      { key: "name", label: "নাম" },
      { key: "roll", label: "রোল" },
      { key: "mobile", label: "মোবাইল নম্বর" },
      { key: "submittedAt", label: "জমার সময়" },
      { key: "message", label: "শিক্ষার্থীর সমস্যা" },
    ],
    empty: {
      title: "এখনো কোনো বার্তা জমা পড়েনি",
      description: "ওয়েবসাইটের “আমরা আপনার পাশে আছি” ফর্মে শিক্ষার্থীরা বার্তা পাঠালে এখানে দেখা যাবে।",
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
    description: "ওয়েবসাইটে কমিউনিটি সম্পর্কে জমা দেওয়া মন্তব্য দেখুন।",
    kind: "list",
    group: "people",
    columns: [
      { key: "name", label: "নাম" },
      { key: "roll", label: "রোল" },
      { key: "email", label: "ইমেইল" },
      { key: "mobile", label: "মোবাইল" },
      { key: "message", label: "মন্তব্য" },
      { key: "submittedAt", label: "জমার সময়" },
    ],
    empty: {
      title: "কোনো মন্তব্য আসেনি",
      description: "ওয়েবসাইটের মন্তব্য ফর্মে কেউ বার্তা পাঠালে এখানে তার পরিচয় ও মন্তব্য দেখা যাবে।",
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
