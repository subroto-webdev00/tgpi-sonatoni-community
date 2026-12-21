"use client";

import { useState } from "react";

/**
 * মা সরস্বতীর ছবি: public/images/saraswati-hero.jpg নামে ছবি রাখুন।
 * ছবি না পেলে সুন্দর ফলব্যাক ব্যাকগ্রাউন্ড দেখা যাবে।
 */
export default function HeroImage({
  src = "/images/saraswati-hero.jpg",
  alt = "মা সরস্বতী",
}: {
  src?: string;
  alt?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="absolute inset-0 h-full w-full object-cover object-center"
    />
  );
}
