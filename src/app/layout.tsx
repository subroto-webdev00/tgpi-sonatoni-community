import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import { defaultLocale } from "@/lib/i18n";
import { PublicChrome } from "@/components/layout/public-chrome";
import { LanguageProvider } from "@/components/providers/language-provider";
import "./globals.css";

// English / Latin font (self-hosted variable font)
const inter = localFont({
  src: "../fonts/Inter-latin-variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

// Bengali font: Atma (self-hosted, Bengali glyph range)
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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.name[defaultLocale],
    template: `%s | ${siteConfig.name[defaultLocale]}`,
  },
  description:
    "টিজিপিআই সনাতনী কমিউনিটি — ঠাকুরগাঁও সরকারি পলিটেকনিক ইনস্টিটিউটের সনাতনী/হিন্দু শিক্ষার্থীদের কমিউনিটির অফিসিয়াল ওয়েবসাইট। TGPI Sonatoni Community, Thakurgaon Polytechnic Hindu Community.",
  keywords: [
    "TGPI Sonatoni Community",
    "TGPI Sanatani Community",
    "TGPI",
    "TPI Sonatoni Community",
    "TPI Sonatoni",
    "Thakurgaon Hindu Community",
    "Thakurgaon Polytechnic Hindu Community",
    "Thakurgaon Polytechnic Sonatoni Community",
    "Thakurgaon Government Polytechnic Institute",
    "ঠাকুরগাঁও হিন্দু কমিউনিটি",
    "ঠাকুরগাঁও পলিটেকনিক হিন্দু কমিউনিটি",
    "ঠাকুরগাঁও পলিটেকনিক সনাতনী কমিউনিটি",
    "ঠাকুরগাঁও সরকারি পলিটেকনিক ইনস্টিটিউট",
    "টিজিপিআই সনাতনী কমিউনিটি",
    "টিজিপিআই",
    "সনাতনী কমিউনিটি",
    "হিন্দু কমিউনিটি",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: siteConfig.name[defaultLocale],
    title: siteConfig.name[defaultLocale],
    description: siteConfig.description[defaultLocale],
    locale: "bn_BD",
    images: [{ url: "/images/logo.webp", alt: siteConfig.name[defaultLocale] }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name[defaultLocale],
    description: siteConfig.description[defaultLocale],
    images: ["/images/logo.webp"],
  },
  icons: {
    icon: [{ url: "/images/logo.webp", type: "image/webp" }],
    shortcut: ["/images/logo.webp"],
    apple: [{ url: "/images/logo.webp", type: "image/webp" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={defaultLocale}
      className={`${inter.variable} ${atma.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground antialiased">
        <LanguageProvider>
          <PublicChrome>{children}</PublicChrome>
        </LanguageProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: siteConfig.name[defaultLocale],
              alternateName: [
                "TGPI Sonatoni Community",
                "TGPI Sanatani Community",
                "TPI Sonatoni Community",
                "Thakurgaon Polytechnic Hindu Community",
                "Thakurgaon Polytechnic Sonatoni Community",
              ],
              url: siteUrl,
              logo: `${siteUrl}/images/logo.webp`,
              description: siteConfig.description[defaultLocale],
            }),
          }}
        />
      </body>
    </html>
  );
}
