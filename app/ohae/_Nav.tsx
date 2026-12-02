"use client";

import { useEffect, useState } from "react";

interface NavProps {
  brand: string;
  /** PDF menu, opened in a new browser tab */
  menuHref: string;
}

/** Stays fixed at the top and matches the background of the current section. */
export default function Nav({ brand, menuHref }: NavProps) {
  const [past, setPast] = useState(false);
  const [sectionBg, setSectionBg] = useState("");
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    const onScroll = () => {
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
            background === "rgba(0, 0, 0, 0)" || background === "transparent"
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

  // Hide the "coming soon" note after a few seconds
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(false), 3000);
    return () => clearTimeout(t);
  }, [notice]);

  return (
    <header
      className="ohae-header"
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
          <a href={menuHref} target="_blank" rel="noopener noreferrer">
            Menu
          </a>

          <div className="ohae-nav-res">
            <button
              type="button"
              className="ohae-nav-btn"
              aria-expanded={notice}
              onClick={() => setNotice((v) => !v)}
            >
              Reservation
            </button>
            {notice && (
              <div role="status" className="ohae-nav-notice">
                Online reservations are not ready yet. Coming soon!
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
