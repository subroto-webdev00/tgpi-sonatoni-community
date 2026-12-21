"use client";

import { useEffect } from "react";

/** Space between the navbar and the section content after a jump (px). */
const GAP = 16;

/** Height of the sticky navbar plus its top offset (px). */
function headerHeight() {
  const header = document.querySelector("header");
  if (!header) return 0;
  const top = Number.parseFloat(window.getComputedStyle(header).top) || 0;
  return header.getBoundingClientRect().height + top;
}

/**
 * Scrolls so the top of the section (past its own top padding) sits just
 * below the navbar. Returns false when the section is not on the page yet.
 */
function jumpTo(id: string): boolean {
  if (id === "home") {
    window.scrollTo({ top: 0, behavior: "auto" });
  } else {
    const el = document.getElementById(id);
    if (!el) return false;
    const paddingTop = Number.parseFloat(window.getComputedStyle(el).paddingTop) || 0;
    const top = el.getBoundingClientRect().top + window.scrollY + paddingTop;
    const y = Math.max(0, Math.round(top - headerHeight() - GAP));
    window.scrollTo({ top: y, behavior: "auto" });
  }
  // The navbar hides while scrolling down; bring it back after a jump.
  window.dispatchEvent(new Event("tpi:nav-show"));
  return true;
}

/**
 * Anchor links land exactly on their section. The browser's own smooth scroll
 * is replaced by an instant jump, so no empty space shows on the way.
 */
export function HashScroll() {
  useEffect(() => {
    // Take scroll restoration into our own hands so a refresh does not
    // land in the middle of the page (e.g. on the About section).
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    let timers: number[] = [];
    let pending: string | null = null;

    const clearTimers = () => {
      timers.forEach((t) => window.clearTimeout(t));
      timers = [];
    };

    // Content below the fold can load late (database sections), so realign.
    const jump = (id: string) => {
      pending = id;
      clearTimers();
      jumpTo(id);
      [120, 350, 700].forEach((ms) => {
        timers.push(
          window.setTimeout(() => {
            if (pending === id) jumpTo(id);
          }, ms),
        );
      });
    };

    const cancel = () => {
      pending = null;
      clearTimers();
    };

    const onLoad = () => {
      const navEntry = performance.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined;
      const isReload = navEntry?.type === "reload";

      // On a full refresh always start at the top of the page, even if the
      // URL still carries a section hash from a previous click.
      if (isReload) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }

      const id = window.location.hash.replace(/^#/, "");
      if (!id) {
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }
      let tries = 0;
      const attempt = () => {
        if (jumpTo(id)) {
          jump(id);
          return;
        }
        if (tries++ < 25) window.setTimeout(attempt, 100);
      };
      attempt();
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a[href*='#']");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const href = anchor.getAttribute("href") ?? "";
      const [path, rawHash = ""] = href.split("#");
      if (!rawHash) return;
      // Links to another page keep their normal navigation.
      if (path && path !== window.location.pathname) return;

      const id = decodeURIComponent(rawHash);
      if (!document.getElementById(id)) return;

      event.preventDefault();
      window.history.replaceState(null, "", `#${id}`);
      jump(id);
    };

    const onHashChange = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (id) jump(id);
    };

    onLoad();
    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("keydown", cancel);
    return () => {
      clearTimers();
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", cancel);
    };
  }, []);

  return null;
}
