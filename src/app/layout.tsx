import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import { defaultLocale } from "@/lib/i18n";
import { LanguageProvider } from "@/components/providers/language-provider";
import "./globals.css";


// English / Latin font
const inter = localFont({
  src: "../fonts/Inter-latin-variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

// Bengali font: Atma
const atma = localFont({
  src: [
    { path: "../fonts/Atma-bengali-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Atma-bengali-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/Atma-bengali-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/Atma-bengali-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-atma",
  display: "swap",
});

const siteUrl = "https://tgpi-sonatoni.vercel.app";

// Main SEO description
const siteDescription =
  "টিজিপিআই সনাতনী কমিউনিটি হলো ঠাকুরগাঁও সরকারি পলিটেকনিক ইনস্টিটিউটের সনাতনী শিক্ষার্থীদের ঐক্য, সংস্কৃতি, ধর্মীয় ঐতিহ্য, পারস্পরিক সহযোগিতা ও শিক্ষার্থী কল্যাণের একটি ডিজিটাল প্ল্যাটফর্ম। সরস্বতী পূজা, কমিউনিটি কার্যক্রম, সদস্য নিবন্ধন, কমিটি, শিক্ষার্থী সহায়তা এবং অনুদানের স্বচ্ছ হিসাব সম্পর্কে জানুন।";

// Detailed Bengali description
const detailedDescriptionBn = `
টিজিপিআই সনাতনী কমিউনিটি (TGPI Sonatoni Community) হলো
ঠাকুরগাঁও সরকারি পলিটেকনিক ইনস্টিটিউটে অধ্যয়নরত সনাতনী ও হিন্দু
শিক্ষার্থীদের ঐক্য, ভ্রাতৃত্ব, সম্প্রীতি, সহযোগিতা এবং সাংস্কৃতিক
চর্চার একটি শিক্ষার্থীভিত্তিক কমিউনিটি ও ডিজিটাল প্ল্যাটফর্ম।

আমাদের মূল লক্ষ্য হলো ইনস্টিটিউটে অধ্যয়নরত সকল সনাতনী শিক্ষার্থীর
মধ্যে পারস্পরিক সম্পর্ক সুদৃঢ় করা, একে অপরের প্রতি শ্রদ্ধা ও
সহমর্মিতার মনোভাব তৈরি করা এবং একটি সুন্দর, নিরাপদ ও সহযোগিতাপূর্ণ
শিক্ষার্থী সমাজ গড়ে তোলা।

ধর্মীয় ও সাংস্কৃতিক ঐতিহ্য সংরক্ষণের অংশ হিসেবে কমিউনিটির অন্যতম
প্রধান আয়োজন শ্রীশ্রী সরস্বতী পূজা। এই আয়োজনকে কেন্দ্র করে পূজা
পরিচালনা, দেবী সরস্বতীর আরাধনা, পুষ্পাঞ্জলি, প্রসাদ বিতরণ,
সাংস্কৃতিক অনুষ্ঠান, সাজসজ্জা, স্বেচ্ছাসেবী কার্যক্রম এবং
শিক্ষার্থীদের সম্মিলিত অংশগ্রহণের সুযোগ তৈরি করা হয়।

কমিউনিটির ওয়েবসাইটে শিক্ষার্থীরা আমাদের পরিচিতি, উদ্দেশ্য,
কমিটির সদস্যবৃন্দ, পূজার আয়োজন, বিগত বছরের পূজার ছবি ও ভিডিও,
পূজা আয়োজকদের পরিচিতি এবং বিভিন্ন গুরুত্বপূর্ণ ঘোষণা সম্পর্কে
জানতে পারবেন।

নতুন শিক্ষার্থীদের জন্য রয়েছে অনলাইন সদস্য নিবন্ধন ব্যবস্থা।
নিবন্ধনের মাধ্যমে শিক্ষার্থীরা নিজেদের পরিচিতি প্রদান করে
কমিউনিটির সঙ্গে যুক্ত হতে এবং সদস্য ড্যাশবোর্ড ব্যবহার করতে পারবেন।
এছাড়া ফেসবুক, মেসেঞ্জার ও হোয়াটসঅ্যাপ গ্রুপের মাধ্যমে
কমিউনিটির খবর, ঘোষণা এবং কার্যক্রমের আপডেট পাওয়া যায়।

শিক্ষার্থীদের কল্যাণ আমাদের অন্যতম অগ্রাধিকার। কোনো শিক্ষার্থী
বিপদে পড়লে, জরুরি প্রয়োজনে বা ব্যক্তিগত কোনো সমস্যায় পড়লে
কমিউনিটির সঙ্গে যোগাযোগ করে সহায়তা চাইতে পারবেন।
পারস্পরিক সহযোগিতা, মানবিকতা ও সহমর্মিতার মাধ্যমে
শিক্ষার্থীদের পাশে দাঁড়ানোই আমাদের অঙ্গীকার।

কমিউনিটির বিভিন্ন ধর্মীয় ও সাংস্কৃতিক আয়োজন পরিচালনায়
অনুদান ও সহযোগিতার গুরুত্বপূর্ণ ভূমিকা রয়েছে।
এজন্য রয়েছে অনুদান প্রদানের তথ্য, বিকাশ ও নগদের মাধ্যমে
সহযোগিতার ব্যবস্থা এবং নিবন্ধিত সদস্যদের জন্য অনুদানের
বিস্তারিত হিসাব দেখার সুবিধা। আর্থিক কার্যক্রমে স্বচ্ছতা,
জবাবদিহিতা ও দায়িত্বশীলতা বজায় রাখাকে আমরা গুরুত্ব দিই।

এছাড়াও কমিটির কার্যক্রম, পূজা আয়োজকদের তথ্য, সদস্যদের মতামত,
যোগাযোগের মাধ্যম এবং কমিউনিটির বিভিন্ন উদ্যোগ সম্পর্কে
জানার সুযোগ রয়েছে এই প্ল্যাটফর্মে।

আমরা বিশ্বাস করি, ঐক্য, ভ্রাতৃত্ব, ধর্মীয় মূল্যবোধ,
সংস্কৃতি, শিক্ষা, মানবিকতা ও পারস্পরিক সহযোগিতার সমন্বয়ে
একটি সুন্দর ও সমৃদ্ধ শিক্ষার্থী সমাজ গড়ে তোলা সম্ভব।

টিজিপিআই সনাতনী কমিউনিটি শুধু একটি ওয়েবসাইট নয়;
এটি সনাতনী শিক্ষার্থীদের পরিচয়, ঐতিহ্য, সম্প্রীতি,
স্মৃতি এবং সম্মিলিত পথচলার একটি ডিজিটাল ঠিকানা।

আমাদের প্রত্যাশা, বর্তমান ও ভবিষ্যৎ প্রজন্মের শিক্ষার্থীরা
এই কমিউনিটির ঐতিহ্য ও কার্যক্রমকে সংরক্ষণ করবে,
আরও সমৃদ্ধ করবে এবং ঐক্য ও সহযোগিতার এই ধারাকে
আগামী দিনগুলোতে এগিয়ে নিয়ে যাবে।
`;

// Detailed English description
const detailedDescriptionEn = `
TGPI Sonatoni Community is a student-focused Hindu and Sanatani
community at Thakurgaon Government Polytechnic Institute,
Bangladesh. It is a digital platform dedicated to promoting unity,
brotherhood, mutual respect, cultural heritage, religious values,
student welfare and social cooperation among Sanatani students.

The community aims to build strong relationships among students,
encourage mutual support, preserve cultural traditions and create
a welcoming, respectful and supportive student environment.

One of its major activities is the annual Saraswati Puja celebration.
The event includes worship of Goddess Saraswati, Pushpanjali,
Prasad distribution, cultural programs, decorations, volunteer
participation and collective student involvement.

The website provides information about the community, its objectives,
committee members, religious and cultural activities, Saraswati Puja,
event organizers, photo galleries, videos and important announcements.

Students can apply for community membership through the online
registration system and access their member dashboard. Social
communication channels also help members stay informed about
community announcements, events and activities.

Student welfare is another important priority. Students facing
difficulties or urgent situations can contact the community
through its student support system to seek assistance and guidance.

The platform also provides donation information, mobile financial
payment options through bKash and Nagad, and access to detailed
donation records for registered members. Transparency,
accountability and responsible financial management are important
principles of the community.

TGPI Sonatoni Community represents more than a website.
It is a digital home for student identity, cultural heritage,
shared memories, friendship, cooperation and collective growth.
`;

// SEO keywords
const keywords = [
  "TGPI Sonatoni Community",
  "TGPI Sanatani Community",
  "TGPI Hindu Community",
  "TGPI",
  "TPI Sonatoni Community",
  "Thakurgaon Government Polytechnic Institute",
  "Thakurgaon Polytechnic Hindu Community",
  "Thakurgaon Sonatoni Community",
  "Sanatani Students Bangladesh",
  "Hindu Students Community",
  "Saraswati Puja TGPI",
  "TGPI Saraswati Puja 2027",
  "Student Support TGPI",
  "Sanatani Cultural Activities",
  "Hindu Cultural Community",
  "Sanatani Student Organization",
  "TGPI Community Registration",
  "TGPI Donation",
  "TGPI Committee",
  "TGPI Student Welfare",
  "ঠাকুরগাঁও হিন্দু কমিউনিটি",
  "ঠাকুরগাঁও পলিটেকনিক হিন্দু কমিউনিটি",
  "ঠাকুরগাঁও পলিটেকনিক সনাতনী কমিউনিটি",
  "ঠাকুরগাঁও সরকারি পলিটেকনিক ইনস্টিটিউট",
  "টিজিপিআই সনাতনী কমিউনিটি",
  "টিজিপিআই সনাতনী শিক্ষার্থী",
  "টিজিপিআই হিন্দু শিক্ষার্থী",
  "টিজিপিআই",
  "সনাতনী কমিউনিটি",
  "হিন্দু শিক্ষার্থী কমিউনিটি",
  "সনাতনী শিক্ষার্থী সংগঠন",
  "সরস্বতী পূজা",
  "টিজিপিআই সরস্বতী পূজা",
  "সনাতন সংস্কৃতি",
  "ধর্মীয় ও সাংস্কৃতিক অনুষ্ঠান",
  "শিক্ষার্থী সহায়তা",
  "শিক্ষার্থী ঐক্য",
  "সামাজিক সম্প্রীতি",
  "অনুদানের স্বচ্ছতা",
  "সনাতনী শিক্ষার্থীদের সংগঠন",
];

// Organization structured data
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteConfig.name[defaultLocale],
  alternateName: [
    "TGPI Sonatoni Community",
    "TGPI Sanatani Community",
    "TGPI Hindu Community",
    "TPI Sonatoni Community",
    "Thakurgaon Polytechnic Hindu Community",
    "Thakurgaon Polytechnic Sonatoni Community",
    "টিজিপিআই সনাতনী কমিউনিটি",
  ],
  url: siteUrl,
  sameAs: Array.from(
    new Set([
      siteConfig.links.facebookGroup,
      siteConfig.links.messengerGroup,
      siteConfig.links.whatsappGroup,
      siteConfig.links.whatsappJoin,
    ]),
  ),
  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}/images/logo.webp`,
  },
  image: `${siteUrl}/images/logo.webp`,
  description: detailedDescriptionBn,
  slogan: "ঐক্য, শ্রদ্ধা ও সেবার বন্ধনে সনাতনী শিক্ষার্থীদের একসাথে পথচলা।",
  areaServed: {
    "@type": "Place",
    name: "Thakurgaon, Bangladesh",
  },
  knowsAbout: [
    "Sanatani Culture",
    "Hindu Religious Heritage",
    "Saraswati Puja",
    "Religious and Cultural Events",
    "Student Support",
    "Student Welfare",
    "Social Cooperation",
    "Community Development",
    "Donation Transparency",
    "Cultural Preservation",
  ],
  subjectOf: {
    "@type": "WebSite",
    name: "TGPI Sonatoni Community",
    url: siteUrl,
  },
};

// Website structured data
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: siteConfig.name[defaultLocale],
  alternateName: "TGPI Sonatoni Community",
  url: siteUrl,
  description: detailedDescriptionBn,
  inLanguage: ["bn-BD", "en"],
  publisher: {
    "@id": `${siteUrl}/#organization`,
  },
  about: {
    "@id": `${siteUrl}/#organization`,
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteConfig.name[defaultLocale],
    template: `%s | ${siteConfig.name[defaultLocale]}`,
  },

  description: siteDescription,
  keywords,

  applicationName: "TGPI Sonatoni Community",

  category: "Community",

  authors: [
    {
      name: "TGPI Sonatoni Community",
      url: siteUrl,
    },
  ],

  creator: "TGPI Sonatoni Community",
  publisher: "TGPI Sonatoni Community",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: siteConfig.name[defaultLocale],
    title: `${siteConfig.name[defaultLocale]} | TGPI Sonatoni Community`,
    description: siteDescription,
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    images: [
      {
        url: "/images/logo.webp",
        width: 1200,
        height: 630,
        alt: "TGPI Sonatoni Community - ঠাকুরগাঁও সরকারি পলিটেকনিক ইনস্টিটিউট",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name[defaultLocale]} | TGPI Sonatoni Community`,
    description: siteDescription,
    images: ["/images/logo.webp"],
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  other: {
    "content-language": "bn-BD, en",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={defaultLocale} className={`${inter.variable} ${atma.variable}`}>
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground antialiased">
        <LanguageProvider>{children}</LanguageProvider>

        {/* Organization and Website Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationSchema, websiteSchema]).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />
        <Analytics />
      </body>
    </html>
  );
}
