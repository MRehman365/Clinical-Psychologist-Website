"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/** Smooth scrolling, plus the trigger for every `.rise` and `.reveal` element. */
export function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ autoRaf: true, lerp: 0.085, anchors: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const passed = entry.boundingClientRect.bottom < 0;
          if (!entry.isIntersecting && !passed) continue;
          entry.target.setAttribute("data-shown", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document
      .querySelectorAll(".rise, .reveal")
      .forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      lenis.destroy();
    };
  }, []);

  return null;
}
