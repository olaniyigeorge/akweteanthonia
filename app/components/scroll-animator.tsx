"use client";

import { useEffect } from "react";

export function ScrollAnimator() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main > section:not(.hero-frame), main > footer.site-end, [data-reveal='card']"
      )
    );

    if (targets.length === 0) {
      return;
    }

    const viewportH = window.innerHeight || 800;
    const toObserve: HTMLElement[] = [];

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportH * 0.92) {
        el.dataset.inView = "true";
      } else {
        toObserve.push(el);
      }
    }

    document.documentElement.dataset.scrollAnim = "ready";

    if (toObserve.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.dataset.inView = "true";
            observer.unobserve(target);
          }
        }
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    for (const el of toObserve) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
}
