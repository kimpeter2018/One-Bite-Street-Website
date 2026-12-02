"use client";

import { useEffect, useState } from "react";

interface NavProps {
  brand: string;
  links: Array<{ label: string; href: string }>;
}

/**
 * Hidden over the hero until the visitor hovers the top edge, tabs into it
 * or scrolls. The logo sits top left; it appears as soon as the visitor
 * starts scrolling. Below the hero, the bar matches the current section.
 * On touch screens (no hover) it is always visible.
 */
export default function Nav({ brand, links }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [past, setPast] = useState(false);
  const [sectionBg, setSectionBg] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 2);
      // "past" = the intro or another lower section reaches the header
      const intro = document.getElementById("ohae-intro");
      const hasPassedIntro = intro
        ? intro.getBoundingClientRect().top <= 72
        : window.scrollY > window.innerHeight * 1.5;
      setPast(hasPassedIntro);

      if (hasPassedIntro) {
        const candidates = Array.from(
          document.querySelectorAll<HTMLElement>(
            ".ohae-intro, .ohae-section, .ohae-footer",
          ),
        );
        const current = candidates.find((element) => {
          const rect = element.getBoundingClientRect();
          return rect.top <= 72 && rect.bottom > 72;
        });

        if (current) {
          const background = window.getComputedStyle(current).backgroundColor;
          setSectionBg(
            background === "rgba(0, 0, 0, 0)" ||
              background === "transparent"
              ? "#faf8f5"
              : background,
          );
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="ohae-header"
      data-scrolled={scrolled}
      data-past={past}
      style={{
        backgroundColor: past && sectionBg ? sectionBg : "#fff",
      }}
    >
      <div className="ohae-wrap ohae-header-row">
        <a href="#top" className="ohae-wordmark">
          {brand}
        </a>
        <nav aria-label="Main" className="ohae-nav">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
