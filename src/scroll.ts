import { useEffect } from "react";

/**
 * Where a page opens:
 * - at its top, never where a previous visit or reload left off (no scroll restoration);
 * - at the section named in the URL (e.g. index.html#work), once React has rendered it.
 * The #hash is then removed, so a copied or reloaded link opens at the top again.
 */
try {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
} catch {
  // Some sandboxed frames block history access; the page still opens at the top below.
}

export function useInitialScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
    if (window.location.hash) {
      try {
        history.replaceState(history.state, "", window.location.pathname + window.location.search);
      } catch {
        // URL stays as is where history is blocked; the scroll above still applies.
      }
    }
  }, []);
}

/**
 * Same-page links (#work, #about, #contact): scroll to the section without adding #… to the URL.
 * Smoothness follows the page's CSS scroll-behavior, which is off with "reduce motion".
 */
export function scrollToSection(event: { preventDefault: () => void }, href: string) {
  if (!href.startsWith("#")) return;
  const target = document.getElementById(href.slice(1));
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView();
}
