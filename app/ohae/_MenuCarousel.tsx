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

/** Auto-scrolls menu photos while allowing manual horizontal scrolling. */
export default function MenuCarousel({ items }: MenuCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLUListElement>(null);
  const interactingRef = useRef(false);
  const pauseUntilRef = useRef(0);

  useEffect(() => {
    const viewport = viewportRef.current;
    const firstGroup = firstGroupRef.current;
    if (!viewport || !firstGroup) return;

    let frame = 0;
    let previousTime = 0;
    let groupWidth = firstGroup.getBoundingClientRect().width;
    viewport.scrollLeft = groupWidth;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animate = (time: number) => {
      if (!previousTime) previousTime = time;
      const elapsed = Math.min(time - previousTime, 50);
      previousTime = time;

      if (!interactingRef.current && time >= pauseUntilRef.current) {
        viewport.scrollLeft += (elapsed * groupWidth) / 120_000;
      }

      frame = window.requestAnimationFrame(animate);
    };

    const onResize = () => {
      const previousWidth = groupWidth;
      groupWidth = firstGroup.getBoundingClientRect().width;
      if (previousWidth > 0) {
        viewport.scrollLeft =
          groupWidth + ((viewport.scrollLeft % previousWidth) / previousWidth) * groupWidth;
      }
    };

    frame = window.requestAnimationFrame(animate);
    window.addEventListener("resize", onResize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const handleScroll = () => {
    const viewport = viewportRef.current;
    const firstGroup = firstGroupRef.current;
    if (!viewport || !firstGroup) return;

    const groupWidth = firstGroup.getBoundingClientRect().width;
    const scrollLeft = viewport.scrollLeft;
    if (scrollLeft < groupWidth || scrollLeft >= groupWidth * 2) {
      const offset = (scrollLeft - groupWidth) % groupWidth;
      viewport.scrollLeft = groupWidth + (offset < 0 ? offset + groupWidth : offset);
    }
  };

  const pauseAfterInteraction = () => {
    pauseUntilRef.current = performance.now() + 1800;
  };

  return (
    <div
      ref={viewportRef}
      className="ohae-car"
      role="region"
      aria-roledescription="carousel"
      aria-label="Menu photos"
      tabIndex={0}
      onScroll={handleScroll}
      onPointerDown={() => {
        interactingRef.current = true;
      }}
      onPointerUp={() => {
        interactingRef.current = false;
        pauseAfterInteraction();
      }}
      onPointerCancel={() => {
        interactingRef.current = false;
        pauseAfterInteraction();
      }}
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
                  sizes="(max-width: 560px) 104vw, (max-width: 900px) 58.5vw, 32.5vw"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
