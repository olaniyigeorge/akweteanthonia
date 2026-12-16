"use client";

import { useEffect, useState } from "react";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " site-header-scrolled" : ""}`}>
      <div className="site-header-inner">
        <a
          className="header-brand"
          href="#top"
          aria-label="Anthonia Akouete — Home"
        >
          <img
            src="/logo-mark-white.png"
            alt="Anthonia Akouete logo mark"
            width={773}
            height={538}
          />
        </a>
        <nav className="header-nav" aria-label="Primary navigation">
          <a href="#about">ABOUT</a>
          <a href="#work">WORK</a>
          <a href="#testimonials">TESTIMONIALS</a>
          <a href="#contact">CONTACT</a>
        </nav>
      </div>
    </header>
  );
}
