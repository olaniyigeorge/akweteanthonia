"use client";

import { useEffect, useState } from "react";

interface LightboxImage {
  src: string;
  alt: string;
}

export function ImageLightbox() {
  const [active, setActive] = useState<LightboxImage | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const img = target?.closest<HTMLImageElement>("img[data-zoomable='true']");
      if (!img) return;
      event.preventDefault();
      setActive({ src: img.currentSrc || img.src, alt: img.alt || "" });
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(null);
      }
    };

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (!active) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={active.alt || "Expanded preview"}
      onClick={() => setActive(null)}
    >
      <button
        type="button"
        className="lightbox-close"
        onClick={() => setActive(null)}
        aria-label="Close preview"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
      <div
        className="lightbox-stage"
        onClick={(event) => event.stopPropagation()}
      >
        <img src={active.src} alt={active.alt} />
      </div>
    </div>
  );
}
