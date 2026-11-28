"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Photo from "./_Photo";

interface MenuItem {
  src: string | null;
  alt: string;
  label: string;
}

interface MenuCarouselProps {
  items: MenuItem[];
}

/** How many photos one arrow click moves. */
const STEP_ITEMS = 1;

/**
 * Native horizontal scroll with scroll-snap, so trackpad scrolling, touch
 * swipe and keyboard arrows (when focused) work for free. The arrow buttons
 * just call scrollBy. Shows 4 photos on desktop, 2 on tablet, ~1.25 on phones
 * (see the .ohae-car-* rules in the page css).
 */
export default function MenuCarousel({ items }: MenuCarouselProps) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const first = el.querySelector("li");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step =
      (first ? first.getBoundingClientRect().width : el.clientWidth / 4) + gap;
    el.scrollBy({ left: dir * step * STEP_ITEMS, behavior: "smooth" });
  };

  return (
    <div
      className="ohae-car"
      role="region"
      aria-roledescription="carousel"
      aria-label="Menu photos"
    >
      <button
        type="button"
        className="ohae-car-btn ohae-car-prev"
        onClick={() => move(-1)}
        disabled={atStart}
        aria-label="Previous photos"
      >
        ←
      </button>

      <ul className="ohae-car-track" ref={track} tabIndex={0}>
        {items.map((item, i) => (
          <li key={i} className="ohae-car-item">
            <Photo
              className="ohae-car-photo"
              src={item.src}
              alt={item.alt}
              label={item.label}
              sizes="(max-width: 560px) 80vw, (max-width: 900px) 45vw, 25vw"
            />
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="ohae-car-btn ohae-car-next"
        onClick={() => move(1)}
        disabled={atEnd}
        aria-label="Next photos"
      >
        →
      </button>
    </div>
  );
}
