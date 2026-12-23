"use client";

import { Suspense, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Footer } from "./footer";
import { HashScroll } from "./hash-scroll";
import { Navbar } from "./navbar";

/**
 * Wraps public pages with the site Navbar + Footer.
 * The Admin Panel (/admin/**) is a separate area and gets none of the public chrome.
 */
export function PublicChrome({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <Chrome>{children}</Chrome>
    </Suspense>
  );
}

function Chrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return <>{children}</>;
  }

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
