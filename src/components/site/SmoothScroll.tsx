"use client";
// Smooth, eased page scrolling for mouse wheels and trackpads (Lenis).
// Touch scrolling on phones and tablets stays native. Lenis turns itself off for visitors
// who ask for reduced motion. It moves the real window scroll, so position: sticky,
// IntersectionObserver and the pages' scroll listeners keep working.
// Same-page "#section" links (article contents, "See the guides") glide with the same easing.
// To let an inner box scroll on its own (like the phone menu), give it data-lenis-prevent.
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: true, stopInertiaOnNavigate: true });
    lenisRef.current = lenis;

    // Lenis scrolls to "#section" itself; stop the browser's own jump so the two don't fight,
    // and still put the hash in the address bar.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (lenis.isStopped) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href);
      if (!url.hash || url.origin !== location.origin || url.pathname !== location.pathname) return;
      if (!document.getElementById(decodeURIComponent(url.hash.slice(1)))) return;
      e.preventDefault();
      if (url.hash !== location.hash) history.pushState(history.state, "", url.hash);
    };
    window.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener("click", onClick, true);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // A new page has a new height.
  useEffect(() => {
    lenisRef.current?.resize();
  }, [pathname]);

  return null;
}
