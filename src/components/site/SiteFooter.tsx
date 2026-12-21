import { Flower2 } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="bg-brand-950 text-brand-100">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-10 text-center sm:px-6">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 text-gold">
          <Flower2 className="h-5 w-5" />
        </span>
        <p className="font-serif text-lg text-white">TGPI সনাতনী কমিউনিটি</p>
        <p className="text-sm text-brand-200/80">
          জ্ঞান, সংস্কৃতি ও সম্প্রীতির বন্ধনে একসাথে পথচলা
        </p>
        <p className="mt-2 text-xs text-brand-300/70">
          © {new Date().getFullYear()} TGPI Sanatani Community. সর্বস্বত্ব সংরক্ষিত।
        </p>
      </div>
    </footer>
  );
}
