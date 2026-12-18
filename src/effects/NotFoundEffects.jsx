"use client";
// 404 page behaviour, from the "404 page" design export: cards fade up as they scroll into view,
// and the "404" picture plays while it is on screen. The rest of that export's script is for
// other pages' sections. Next.js ships the root not-found file with every page, so this stays small.
import { useEffect } from "react";

export default function NotFoundEffects() {
  useEffect(() => run(), []);
  return null;
}

function run() {
  const root = document.documentElement;
  root.classList.add("rvp");
  const els = Array.prototype.slice.call(document.querySelectorAll(".rv,.sv"));
  const show = (e) => e.classList.add("in");
  if (!("IntersectionObserver" in window)) {
    els.forEach(show);
    return () => root.classList.remove("rvp");
  }
  const io = new IntersectionObserver(
    (es) => {
      es.forEach((e) => {
        if (e.isIntersecting) {
          show(e.target);
          if (!e.target.classList.contains("sv")) io.unobserve(e.target);
        } else if (e.target.classList.contains("sv")) {
          e.target.classList.remove("in");
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
  );
  els.forEach((e) => io.observe(e));
  // Catch elements already on screen when the observer is slow to report them
  const sweep = () => {
    const h = window.innerHeight || 800;
    els.forEach((e) => {
      if (e.classList.contains("in")) return;
      const r = e.getBoundingClientRect();
      if (!r.width && !r.height) return;
      if (r.top < h * 0.94 || h > 2400) show(e);
    });
  };
  let n = 0;
  const tk = setInterval(() => {
    sweep();
    if (++n > 120) clearInterval(tk);
  }, 500);
  window.addEventListener("scroll", sweep, { passive: true, capture: true });
  window.addEventListener("resize", sweep);
  return () => {
    io.disconnect();
    clearInterval(tk);
    window.removeEventListener("scroll", sweep, { capture: true });
    window.removeEventListener("resize", sweep);
    root.classList.remove("rvp");
  };
}
