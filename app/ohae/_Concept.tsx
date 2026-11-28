"use client";

import { useState } from "react";
import Photo from "./_Photo";

type PanelKey = "cafe" | "wine";

interface ConceptProps {
  images: Record<PanelKey, string | null>;
}

const PANELS: Array<{
  key: PanelKey;
  name: string;
  seeLabel: string;
  kicker: string;
  title: string;
  body: string;
  hours: string[];
  status: string;
  imageLabel: string;
}> = [
  {
    key: "cafe",
    name: "Café",
    seeLabel: "See café",
    kicker: "By day",
    title: "Coffee, from the morning on",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    hours: ["Mon–Wed 10:00–20:00", "Thu–Sat 10:00–17:00"],
    status: "Opens 7 December",
    imageLabel: "Hand illustration: café",
  },
  {
    key: "wine",
    name: "Wine bar",
    seeLabel: "See wine bar",
    kicker: "Thu–Sat evenings",
    title: "Wine and small plates",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    hours: ["Thu–Sat 17:00–22:00"],
    status: "Open now",
    imageLabel: "Hand illustration: wine bar",
  },
];

export default function Concept({ images }: ConceptProps) {
  const [active, setActive] = useState<PanelKey | null>(null);

  return (
    <div className="ohae-concept" data-active={active ?? "none"}>
      {PANELS.map((p) => {
        const state =
          active === null ? "idle" : active === p.key ? "open" : "collapsed";

        return (
          <div key={p.key} className="ohae-panel" data-state={state}>
            <Photo
              className="ohae-panel-photo"
              src={images[p.key]}
              alt={p.imageLabel}
              label={p.imageLabel}
              sizes="(max-width: 720px) 100vw, 60vw"
            />

            {state === "idle" && (
              <button
                type="button"
                className="ohae-panel-hit"
                onClick={() => setActive(p.key)}
                aria-label={`${p.seeLabel}: ${p.title}`}
              >
                <span className="ohae-panel-kicker">{p.kicker}</span>
                <span className="ohae-panel-name">{p.name}</span>
                <span className="ohae-panel-cue" aria-hidden="true">
                  <span className="ohae-panel-arrow">→</span>
                  <span>Take a look</span>
                </span>
              </button>
            )}

            {state === "collapsed" && (
              <button
                type="button"
                className="ohae-panel-strip"
                onClick={() => setActive(p.key)}
              >
                <span>{p.seeLabel}</span>
                <span className="ohae-panel-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            )}

            {state === "open" && (
              <>
                <button
                  type="button"
                  className="ohae-panel-back"
                  onClick={() => setActive(null)}
                >
                  <span aria-hidden="true">←</span> Back to both
                </button>
                <div className="ohae-panel-detail">
                  <p className="ohae-panel-status">{p.status}</p>
                  <h3 className="ohae-panel-title">{p.title}</h3>
                  <p className="ohae-panel-body">{p.body}</p>
                  <ul className="ohae-panel-hours">
                    {p.hours.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
