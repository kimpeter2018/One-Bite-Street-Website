"use client";

import { useEffect, useState } from "react";

interface NavProps {
  brand: string;
  links: Array<{ label: string; href: string }>;
}

/**
 * Hidden over the hero until the visitor hovers the top edge, tabs into it
 * or scrolls. The logo sits top left; it appears once the name has turned
 * into the section title and scrolled away (data-past), when the bar also
 * gets a solid background.
 * On touch screens (no hover) it is always visible.
 */
export default function Nav({ brand, links }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // "past" = the section title (the shop name) has scrolled out of view
      const title = document.getElementById("ohae-title");
      setPast(
        title
          ? title.getBoundingClientRect().bottom < 72
          : window.scrollY > window.innerHeight * 1.5,
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="ohae-header" data-scrolled={scrolled} data-past={past}>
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
