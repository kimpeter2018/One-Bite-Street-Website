"use client";

import { useEffect, useRef } from "react";

interface HeroStackProps {
  /** Full-screen hand-drawn illustration, WITHOUT the shop name */
  hero: React.ReactNode;
  /** The shop name as its own layer (image or text). Rendered twice: once
   *  as the fixed floating copy, once as the in-page section title. */
  name: React.ReactNode;
  /** Intro section etc., placed after the title */
  children: React.ReactNode;
}

/**
 * How it works
 * 1. The illustration is a normal 100svh block: it scrolls away as usual.
 * 2. The name floats above it (position: fixed) and stays at the vertical
 *    centre of the screen while the illustration moves.
 * 3. A title slot (<h2 id="ohae-title">) sits at the top of the intro. While
 *    the slot is below the centre line, the floating name stays put and
 *    shrinks toward the slot's size. Once the slot reaches the centre line,
 *    the floating copy is hidden and the real title takes over, so from then
 *    on it scrolls with the page like any heading.
 * Positions are written straight to the elements (no React re-render per scroll).
 */
export default function HeroStack({ hero, name, children }: HeroStackProps) {
  const slotRef = useRef<HTMLHeadingElement>(null);
  const fixedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slot = slotRef.current;
    const fixed = fixedRef.current;
    if (!slot || !fixed) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const r = slot.getBoundingClientRect();
      const pinY = vh * 0.5; // where the name rests in the hero
      const d = r.top + r.height / 2 - pinY; // slot centre below the pin line

      if (d <= 0) {
        // Handed over: the real title is in charge
        fixed.style.visibility = "hidden";
        slot.style.opacity = "1";
        return;
      }

      const heroWidth = Math.min(vw * 0.62, 900); // name width on the hero screen
      const k = Math.max(1, heroWidth / r.width); // start scale (relative to title size)
      const t = 1 - Math.min(1, d / (vh * 0.6)); // 0 → 1 while the slot approaches
      const s = k + (1 - k) * t;

      fixed.style.width = `${r.width}px`;
      fixed.style.height = `${r.height}px`;
      fixed.style.transform = `translate3d(${r.left}px, ${pinY - r.height / 2}px, 0) scale(${s})`;
      fixed.style.visibility = "visible";
      slot.style.opacity = "0";
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("load", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="ohae-stack">
      <div className="ohae-hero">{hero}</div>

      {/* Floating copy of the name (decorative; the h2 below is the real one) */}
      <div
        ref={fixedRef}
        className="ohae-name ohae-name-fixed"
        aria-hidden="true"
      >
        {name}
      </div>

      <div className="ohae-title-wrap">
        <h2 ref={slotRef} id="ohae-title" className="ohae-name">
          {name}
        </h2>
      </div>

      {children}
    </div>
  );
}
