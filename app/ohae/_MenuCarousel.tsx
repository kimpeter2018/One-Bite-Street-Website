"use client";

import { useEffect, useRef } from "react";
import Photo from "./_Photo";

interface MenuItem {
  src: string | null;
  alt: string;
  label: string;
}

interface MenuCarouselProps {
  items: MenuItem[];
}

/** Auto-scroll speed in px per second */
const SPEED = 40;

/**
 * Infinite carousel: three identical groups side by side. The viewport always
 * stays inside the middle group; when it drifts out (auto-scroll, touch,
 * trackpad, drag or keys) it is moved by exactly one group width.
 */
export default function MenuCarousel({ items }: MenuCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLUListElement>(null);
  const interactingRef = useRef(false);
  const pauseUntilRef = useRef(0);
  const dragRef = useRef<{ x: number; left: number } | null>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const firstGroup = firstGroupRef.current;
    if (!viewport || !firstGroup) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let groupWidth = firstGroup.getBoundingClientRect().width;
    // Float position. scrollLeft drops fractions, so progress is kept here.
    let pos = groupWidth;
    viewport.scrollLeft = pos;

    const wrap = () => {
      if (groupWidth <= 0) return;
      const sl = viewport.scrollLeft;
      if (sl < groupWidth || sl >= groupWidth * 2) {
        const offset =
          (((sl - groupWidth) % groupWidth) + groupWidth) % groupWidth;
        pos = groupWidth + offset;
        viewport.scrollLeft = pos;
      }
    };

    const onScroll = () => {
      // Our own assignments differ from pos by < 1px; anything bigger is the user.
      if (Math.abs(viewport.scrollLeft - pos) > 1.5) pos = viewport.scrollLeft;
      wrap();
    };

    const onResize = () => {
      const previous = groupWidth;
      groupWidth = firstGroup.getBoundingClientRect().width;
      if (previous > 0 && groupWidth > 0) {
        const ratio =
          ((((viewport.scrollLeft - previous) % previous) + previous) %
            previous) /
          previous;
        pos = groupWidth + ratio * groupWidth;
        viewport.scrollLeft = pos;
      }
    };

    let frame = 0;
    let prev = 0;
    const tick = (time: number) => {
      if (!prev) prev = time;
      const dt = Math.min(time - prev, 50);
      prev = time;

      if (
        !reduceMotion &&
        !interactingRef.current &&
        time >= pauseUntilRef.current
      ) {
        pos += (SPEED * dt) / 1000;
        viewport.scrollLeft = pos;
      }
      frame = window.requestAnimationFrame(tick);
    };

    viewport.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      viewport.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const pauseAfterInteraction = () => {
    pauseUntilRef.current = performance.now() + 1800;
  };

  const endInteraction = () => {
    dragRef.current = null;
    interactingRef.current = false;
    pauseAfterInteraction();
  };

  return (
    <div
      ref={viewportRef}
      className="ohae-car"
      role="region"
      aria-roledescription="carousel"
      aria-label="Menu photos"
      tabIndex={0}
      onPointerDown={(e) => {
        interactingRef.current = true;
        // Touch scrolls natively; mouse needs manual drag
        if (e.pointerType === "mouse") {
          dragRef.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
          e.currentTarget.setPointerCapture(e.pointerId);
        }
      }}
      onPointerMove={(e) => {
        const d = dragRef.current;
        if (!d) return;
        e.currentTarget.scrollLeft = d.left - (e.clientX - d.x);
      }}
      onPointerUp={endInteraction}
      onPointerCancel={endInteraction}
      onWheel={pauseAfterInteraction}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        pauseAfterInteraction();
        viewportRef.current?.scrollBy({
          left: event.key === "ArrowRight" ? 240 : -240,
        });
      }}
    >
      <div className="ohae-car-track">
        {[0, 1, 2].map((groupIndex) => (
          <ul
            key={groupIndex}
            ref={groupIndex === 0 ? firstGroupRef : undefined}
            className="ohae-car-group"
            aria-hidden={groupIndex !== 1 || undefined}
          >
            {items.map((item, i) => (
              <li key={`${item.src}-${i}`} className="ohae-car-item">
                <Photo
                  className="ohae-car-photo"
                  src={item.src}
                  alt={item.alt}
                  label={item.label}
                  sizes="(max-width: 560px) 78vw, 320px"
                  priority={groupIndex === 1}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
