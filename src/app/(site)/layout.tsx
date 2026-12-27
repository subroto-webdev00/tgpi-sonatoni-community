import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { HashScroll } from "@/components/layout/hash-scroll";
import { Navbar } from "@/components/layout/navbar";

/**
 * Layout for the public pages: site Navbar + Footer.
 * The Admin Panel (/admin/**) lives outside this group and gets none of it.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <HashScroll />
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
