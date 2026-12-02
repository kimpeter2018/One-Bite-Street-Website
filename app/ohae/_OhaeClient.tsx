import { SITE_CONFIG } from "@/lib/metadata";
import Nav from "./_Nav";
import Photo from "./_Photo";
import Concept from "./_Concept";
import MenuCarousel from "./_MenuCarousel";

// ─── Editable content ────────────────────────────────────────────────────────
// Everything that may change (name, hours, address, photos) lives here.

const BRAND = "ohae";

const INTRO_TITLE = "Introducing";

const MENU_PDF = "/menu/ohae-menu.pdf";

const ADDRESS = {
  street: "Elisabethstraße 13",
  city: "35037 Marburg",
};

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Elisabethstra%C3%9Fe+13+35037+Marburg";

/**
 * Optional live map preview. Leave null to show a static image instead.
 * Note: an embedded Google map loads Google resources as soon as the page
 * opens, which in Germany normally needs consent first. A static screenshot
 * (IMAGES.map) avoids that. To enable the embed, set:
 *   "https://www.google.com/maps?q=Elisabethstra%C3%9Fe+13+35037+Marburg&output=embed"
 */
const MAP_EMBED_URL: string | null = null;

const INSTAGRAM_URL = "https://instagram.com/ohaecafe";
const INSTAGRAM_HANDLE = "@ohaecafe";

const CAFE_OPENS = "7 December";

/**
 * Photo paths (files in /public). Leave null until the designer's files
 * arrive; a labelled placeholder is drawn in the meantime.
 * e.g. hero: "/images/ohae-hero.jpeg"
 */
const IMAGES = {
  hero: "/images/ohae-hero.png" as string | null, // the single hero picture
  interior: "/images/ohae/room_light.jpeg" as string | null,
  conceptCafe: "/images/ohae/bo_image.png" as string | null,
  conceptWine: "/images/ohae/vin_image.png" as string | null,
  map: "/images/ohae/map_screenshot.png" as string | null, // map screenshot (only used while MAP_EMBED_URL is null)
};

const MENU_PHOTOS: Array<{ src: string; alt: string; label: string }> = [
  "banoffee.jpg",
  "bikini.jpg",
  "gambas.jpg",
  "jamon_brioche.jpg",
  "patatas.jpg",
  "salmon_brioche.jpg",
  "tiramisu.jpg",
  "yakitori.jpg",
].map((filename) => {
  const label = filename
    .replace(/\.[^.]+$/, "")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  return {
    src: `/images/ohae/${filename}`,
    alt: label,
    label,
  };
});

const HOURS: Array<{
  days: string;
  services: Array<{ name: string; time: string }> | null;
}> = [
  {
    days: "Monday to Wednesday",
    services: [{ name: "Café", time: "10:00 – 20:00" }],
  },
  {
    days: "Thursday to Saturday",
    services: [
      { name: "Café", time: "10:00 – 17:00" },
      { name: "Wine bar & bistro", time: "17:00 – 22:00" },
    ],
  },
  { days: "Sunday", services: null },
];

// ─── Small pieces ────────────────────────────────────────────────────────────

function HoursTable() {
  return (
    <table className="ohae-hours">
      <caption className="ohae-sr">Opening hours</caption>
      <tbody>
        {HOURS.map((row) => (
          <tr key={row.days}>
            <th scope="row">{row.days}</th>
            <td>
              {row.services ? (
                row.services.map((s) => (
                  <div key={s.name} className="ohae-hours-line">
                    <span>{s.name}</span>
                    <span>{s.time}</span>
                  </div>
                ))
              ) : (
                <span className="ohae-muted">Closed</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function OhaePageClient() {
  const year = new Date().getFullYear();

  return (
    <div className="ohae">
      <style>{css}</style>

      <Nav brand={BRAND} menuHref={MENU_PDF} />

      <main id="top">
        <h1 className="ohae-sr">{BRAND}, café and wine bar in Marburg</h1>

        {/* 0 · Hero: one fixed picture, nothing moves */}
        <section id="ohae-hero" className="ohae-hero">
          <Photo
            className="ohae-hero-photo"
            src={IMAGES.hero}
            alt="Hand-drawn illustration of the ohae shopfront"
            label="Hero: hand-drawn shop front (full screen)"
            sizes="100vw"
            priority
          />
        </section>

        {/* 1 · Intro: interior photo, short text, opening hours */}
        <section id="ohae-intro" className="ohae-intro">
          <div className="ohae-wrap ohae-intro-head">
            <h2 className="ohae-h2 ohae-intro-title">
              {INTRO_TITLE} <span className="ohae-accent">{BRAND}</span>
            </h2>
          </div>
          <div className="ohae-wrap ohae-intro-grid">
            <Photo
              className="ohae-intro-photo"
              src={IMAGES.interior}
              alt="Inside ohae"
              label="Interior photo"
              sizes="(max-width: 720px) 100vw, 45vw"
            />
            <div className="ohae-intro-text">
              <p>
                &quot;ohae&quot; was created with one simple idea in mind: to
                feel at home, wherever you are. <br />
                <br />A place where everyone is welcome, where strangers can
                become friends, and where you can feel a sense of belonging.
                Somewhere to feel comfortable, take your time, and always want
                to come back to.
              </p>
              <div className="ohae-intro-hours">
                <h3 className="ohae-h3">Opening hours</h3>
                <ul>
                  <li>
                    <span>Café, Monday to Wednesday</span>
                    <span>10:00 – 20:00</span>
                  </li>
                  <li>
                    <span>Café, Thursday to Saturday</span>
                    <span>10:00 – 17:00</span>
                  </li>
                  <li>
                    <span>Wine bar, Thursday to Saturday</span>
                    <span>17:00 – 22:00</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 2 · Concept: café / wine bar */}
        <section id="concept" className="ohae-section">
          <div className="ohae-wrap">
            <h2 className="ohae-h2 ohae-section-title">One room, two moods</h2>
            <Concept
              images={{ cafe: IMAGES.conceptCafe, wine: IMAGES.conceptWine }}
            />
          </div>
        </section>

        {/* 3 · Menu carousel */}
        <section id="menu" className="ohae-section ohae-section-alt">
          <div className="ohae-wrap">
            <h2 className="ohae-h2 ohae-section-title">Menu</h2>
          </div>
          <MenuCarousel items={MENU_PHOTOS} />
        </section>

        {/* 4 · Hours */}
        <section id="hours" className="ohae-section">
          <div className="ohae-wrap ohae-split">
            <h2 className="ohae-h2">Opening hours</h2>
            <div>
              <HoursTable />
              <p className="ohae-muted ohae-small">
                The wine bar is already open Thursday to Saturday. Café hours
                start on {CAFE_OPENS}.
              </p>
            </div>
          </div>
        </section>

        {/* 5 · Find us + map */}
        <section id="find-us" className="ohae-section ohae-section-alt">
          <div className="ohae-wrap ohae-split">
            <div className="ohae-prose">
              <h2 className="ohae-h2">Find us</h2>
              <address className="ohae-address">
                {BRAND}
                <br />
                {ADDRESS.street}
                <br />
                {ADDRESS.city}
              </address>
              <p>
                <a
                  className="ohae-link"
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Google Maps
                </a>
              </p>
              <p>
                Follow us on Instagram for news and photos of the space:{" "}
                <a
                  className="ohae-link"
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {INSTAGRAM_HANDLE}
                </a>
              </p>
            </div>

            <div className="ohae-map">
              {MAP_EMBED_URL ? (
                <iframe
                  className="ohae-map-frame"
                  src={MAP_EMBED_URL}
                  title={`Map: ${ADDRESS.street}, ${ADDRESS.city}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  tabIndex={-1}
                />
              ) : (
                <Photo
                  className="ohae-map-photo"
                  src={IMAGES.map}
                  alt={`Map showing ${ADDRESS.street}, ${ADDRESS.city}`}
                  label="Map screenshot"
                  sizes="(max-width: 720px) 100vw, 60vw"
                />
              )}
              <a
                className="ohae-map-link"
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open ohae in Google Maps"
              >
                <span className="ohae-map-pill">Open in Google Maps ↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* 6 · One Bite Street */}
        <section className="ohae-section">
          <div className="ohae-wrap ohae-split">
            <h2 className="ohae-h3">Behind {BRAND}</h2>
            <div className="ohae-prose">
              <p>
                {BRAND} is run by One Bite Street, a culinary and hospitality
                consulting company based in Marburg. We help food and
                hospitality businesses get started and grow, and {BRAND} is our
                own place.
              </p>
              <p>
                <a className="ohae-link" href={SITE_CONFIG.url}>
                  Visit One Bite Street
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="ohae-footer">
        <div className="ohae-wrap ohae-footer-row">
          <span>
            © {year} {BRAND}, {ADDRESS.street}, {ADDRESS.city}
          </span>
          <span className="ohae-footer-links">
            <a href="/impressum">Impressum</a>
            <a href="/datenschutz">Datenschutz</a>
          </span>
        </div>
      </footer>
    </div>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────
// Placeholder tokens. Swap these once the design guidelines arrive.

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&family=Fraunces:opsz,wght@9..144,400;9..144,500&display=swap');

/* globals.css sets overflow-x:hidden on html and body, which breaks
   position:sticky. "clip" hides sideways overflow without that side effect. */
html:has(.ohae), html:has(.ohae) body { overflow-x: clip; }

.ohae {
  --bg: #faf8f5;
  --bg-alt: #f1ece4;
  --ink: #2b2623;
  --ink-soft: #6b625b;
  --line: #ddd5ca;
  --accent: #1f4bd8; /* cobalt blue, placeholder: swap for the final brand blue */
  --accent-hover: #1a3fb3;
  --font-body: 'DM Sans', system-ui, sans-serif;
  --font-display: 'Fraunces', Georgia, serif;

  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 17px;
  line-height: 1.7;
  min-height: 100vh;
}
.ohae *, .ohae *::before, .ohae *::after { box-sizing: border-box; }
.ohae h1, .ohae h2, .ohae h3, .ohae p, .ohae address, .ohae ul { margin: 0; padding: 0; font-style: normal; }
.ohae ul { list-style: none; }
.ohae a { color: inherit; }
.ohae button { font-family: inherit; }
.ohae p { color: inherit; }

.ohae-wrap { max-width: 1040px; margin: 0 auto; padding: 0 1.5rem; }
.ohae-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
html { scroll-padding-top: 72px; }

/* ── Photo + placeholder ─────────────────────────────────────────────── */
.ohae-photo { position: relative; overflow: hidden; background: #e8e2d8; }
.ohae-photo-img { object-fit: cover; }
.ohae-ph {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  padding: 1rem; text-align: center; font-size: 13px; line-height: 1.4; color: var(--ink-soft);
  background:
    repeating-linear-gradient(45deg, rgba(0,0,0,.03) 0 12px, transparent 12px 24px),
    #e8e2d8;
}

/* ── Header ──────────────────────────────────────────────────────────── */
.ohae-header { position: fixed; top: 0; left: 0; right: 0; z-index: 50; opacity: 1; background: #fff; border-bottom: 1px solid transparent; transition: background-color .2s ease; }
.ohae-header[data-past="true"] { border-bottom-color: var(--line); }
.ohae-header-row { display: flex; align-items: center; justify-content: space-between; height: 72px; }
.ohae-wordmark { font-family: var(--font-display); font-size: 26px; text-decoration: none; }
.ohae-nav { display: flex; gap: 1.75rem; font-size: 15px; }
.ohae-nav a { text-decoration: none; color: var(--ink-soft); padding: 4px 0; border-bottom: 1px solid transparent; transition: color .15s, border-color .15s; }
.ohae-nav a:hover { color: var(--accent); border-bottom-color: var(--accent); }
.ohae-nav-btn { font: inherit; background: none; border: 0; border-bottom: 1px solid transparent; padding: 4px 0; color: var(--ink-soft); cursor: pointer; transition: color .15s, border-color .15s; }
.ohae-nav-btn:hover, .ohae-nav-btn[aria-expanded="true"] { color: var(--accent); border-bottom-color: var(--accent); }
.ohae-nav-res { position: relative; }
.ohae-nav-notice { position: absolute; top: calc(100% + 12px); right: 0; width: max-content; max-width: 230px; padding: .65rem .9rem; border-radius: 10px; background: var(--ink); color: #fff; font-size: 13px; line-height: 1.45; box-shadow: 0 6px 20px rgba(0,0,0,.18); animation: ohae-rise .25s ease both; }

/* ── Pinned hero → intro ─────────────────────────────────────────────── */
.ohae-hero { position: relative; width: 100%; height: 100vh; height: 100svh; overflow: hidden; background: #fff; }
.ohae-hero-photo { position: absolute; inset: 0; background: #fff; }
.ohae-hero-photo .ohae-photo-img { object-fit: contain; }
.ohae-hero .ohae-ph { background: repeating-linear-gradient(45deg, rgba(255,255,255,.05) 0 12px, transparent 12px 24px), #7c7268; color: rgba(255,255,255,.85); }

/* Intro */
.ohae-intro { position: relative; padding: clamp(72px, 9vw, 120px) 0 clamp(56px, 8vw, 96px); background: #fff; }
.ohae-intro-head { margin-bottom: clamp(2rem, 4vw, 3.5rem); }
.ohae-intro-title { font-size: clamp(34px, 5vw, 56px); }
.ohae-intro p { font-size: 18px; line-height: 1.75; color: var(--ink-soft); }
.ohae-intro-grid { display: grid; grid-template-columns: 5fr 6fr; gap: clamp(2rem, 5vw, 4.5rem); align-items: center; }
.ohae-intro-photo { aspect-ratio: 4 / 5; border-radius: 12px; }
.ohae-intro-text { display: flex; flex-direction: column; gap: 1.25rem; max-width: 34em; }
.ohae-intro-hours { margin-top: .5rem; border-top: 1px solid var(--line); padding-top: 1.25rem; }
.ohae-intro-hours .ohae-h3 { font-size: 22px; margin-bottom: .5rem; }
.ohae-intro-hours li { display: flex; justify-content: space-between; gap: 1rem; padding: .4rem 0; font-size: 16px; }

/* ── Sections ────────────────────────────────────────────────────────── */
.ohae-section { padding: clamp(56px, 8vw, 96px) 0; }
.ohae-section-alt { background: var(--bg-alt); }
.ohae .ohae-section-title { margin-bottom: clamp(2rem, 4vw, 2rem); } 
.ohae-split { display: grid; grid-template-columns: 1fr 2fr; gap: 3rem; align-items: start; }
.ohae-h2 { font-family: var(--font-display); font-weight: 400; font-size: clamp(28px, 3.6vw, 40px); line-height: 1.15; }
.ohae-h3 { font-family: var(--font-display); font-weight: 400; font-size: 24px; line-height: 1.25; margin-bottom: .75rem; }
.ohae-h2::after { content: ""; display: block; width: 40px; height: 2px; margin-top: .9rem; background: var(--accent); }
.ohae-accent { color: var(--accent); }
.ohae ::selection { background: var(--accent); color: #fff; }
.ohae-prose { max-width: 36em; display: flex; flex-direction: column; gap: 1.1rem; }
.ohae-muted { color: var(--ink-soft); }
.ohae-small { font-size: 14px; margin-top: 1rem; }

/* ── Concept: café / wine bar ────────────────────────────────────────── */
.ohae-concept { display: flex; gap: 8px; height: min(78vh, 680px); min-height: 480px; }
.ohae-panel { position: relative; flex: 1 1 0; min-width: 0; overflow: hidden; border-radius: 12px; color: #fff; transition: flex .6s cubic-bezier(.2,.7,.2,1); }
.ohae-panel[data-panel="cafe"] { color: var(--ink); background: #fff; }
.ohae-panel[data-panel="wine"] { background: #000; }
.ohae-panel[data-state="idle"]:hover, .ohae-panel[data-state="idle"]:focus-within { flex-grow: 1.18; }
.ohae-panel[data-state="collapsed"] { flex: 0 0 88px; }
.ohae-panel-photo { position: absolute; inset: 0; transition: transform .8s ease; }
.ohae-panel[data-state="idle"]:hover .ohae-panel-photo { transform: scale(1.04); }
.ohae-panel[data-state="open"] .ohae-panel-photo { transform: translateX(1rem); }
.ohae-panel::after { content: ""; position: absolute; inset: 0; pointer-events: none; }

.ohae-panel-hit { position: absolute; inset: 0; z-index: 2; display: flex; flex-direction: column; justify-content: flex-end; gap: .25rem; padding: 1.75rem; border: 0; background: none; color: inherit; text-align: left; cursor: pointer; }
.ohae-panel-kicker { font-size: 14px; opacity: .85; }
.ohae-panel-name { font-family: var(--font-display); font-size: clamp(30px, 4vw, 44px); line-height: 1.1; }
.ohae-panel-cue { display: inline-flex; align-items: center; gap: .6rem; margin-top: .75rem; font-size: 14px; opacity: 0; transform: translateX(-8px); transition: opacity .3s ease, transform .3s ease; }
.ohae-panel-arrow { display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 50%; border: 1px solid #fff; background: rgba(0,0,0,.28); color: #fff; font-size: 16px; }
.ohae-panel:hover .ohae-panel-cue, .ohae-panel-hit:focus-visible .ohae-panel-cue { opacity: 1; transform: none; }
.ohae-panel-hit:hover .ohae-panel-arrow, .ohae-panel-hit:focus-visible .ohae-panel-arrow { background: var(--accent); border-color: var(--accent); }
@media (hover: none) { .ohae-panel-cue { opacity: 1; transform: none; } }

.ohae-panel-strip { position: absolute; inset: 0; z-index: 2; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: .9rem; border: 0; background: none; color: inherit; cursor: pointer; font-size: 15px; }
.ohae-panel-strip > span:first-child { writing-mode: vertical-rl; transform: rotate(180deg); letter-spacing: .04em; }
.ohae-panel-strip:hover .ohae-panel-arrow { background: rgba(255,255,255,.18); }

.ohae-panel-back { position: absolute; top: 1rem; left: 1rem; z-index: 3; padding: .45rem .9rem; border: 0; border-radius: 999px; background: rgba(250,248,245,.92); color: var(--ink); font-size: 14px; cursor: pointer; }
.ohae-panel-back:hover { background: #fff; }
.ohae-panel-detail { position: absolute; left: 0; bottom: 0; z-index: 2; max-width: 34rem; padding: 2rem; display: flex; flex-direction: column; gap: .75rem; animation: ohae-rise .5s ease .25s both; }
.ohae-panel-title { color: inherit; font-family: var(--font-display); font-weight: 400; font-size: clamp(28px, 3.4vw, 40px); line-height: 1.15; }
.ohae-panel-body { color: inherit; font-size: 16px; line-height: 1.6; opacity: .92; }
.ohae-panel-hours { color: inherit; font-size: 15px; display: flex; flex-direction: column; gap: .15rem; margin-top: .25rem; }
.ohae-panel[data-panel="wine"][data-state="open"] .ohae-panel-back { background: rgba(0,0,0,.72); color: #fff; }
@keyframes ohae-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }

/* ── Menu carousel ───────────────────────────────────────────────────── */
.ohae-car { position: relative; overflow-x: auto; overflow-y: hidden; overscroll-behavior-x: contain; -webkit-overflow-scrolling: touch; scrollbar-width: none; cursor: grab; user-select: none; }
.ohae-car:active { cursor: grabbing; }
.ohae-car::-webkit-scrollbar { display: none; }
.ohae-car img { -webkit-user-drag: none; }
.ohae-car-track { display: flex; width: max-content; }
.ohae .ohae-car-group { display: flex; flex: 0 0 auto; gap: 16px; padding-right: 16px; }
.ohae-car-item { flex: 0 0 308px; }
.ohae-car-photo { aspect-ratio: 4 / 5; border-radius: 10px; }
.ohae-car:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }

/* ── Hours ───────────────────────────────────────────────────────────── */
.ohae-hours { width: 100%; max-width: 36em; border-collapse: collapse; }
.ohae-hours th, .ohae-hours td { padding: 1rem 0; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; font-weight: 400; }
.ohae-hours th { width: 45%; padding-right: 1rem; }
.ohae-hours-line { display: flex; justify-content: space-between; gap: 1rem; }
.ohae-hours-line + .ohae-hours-line { margin-top: .35rem; }

/* ── Map ─────────────────────────────────────────────────────────────── */
.ohae-address { font-size: 20px; line-height: 1.55; }
.ohae-link { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; transition: text-underline-offset .15s; }
.ohae-link:hover { text-underline-offset: 5px; color: var(--accent-hover); }
.ohae-map { position: relative; aspect-ratio: 16 / 10; overflow: hidden; border-radius: 12px; border: 1px solid var(--line); background: #e8e2d8; }
.ohae-map-frame { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; pointer-events: none; }
.ohae-map-photo { position: absolute; inset: 0; }
.ohae-map-link { position: absolute; inset: 0; z-index: 2; display: flex; align-items: flex-end; justify-content: flex-end; padding: 1rem; text-decoration: none; }
.ohae-map-pill { padding: .5rem 1rem; border-radius: 999px; background: rgba(250,248,245,.95); color: var(--ink); font-size: 14px; box-shadow: 0 2px 10px rgba(0,0,0,.15); transition: background .15s ease; }
.ohae-map-link:hover .ohae-map-pill { background: var(--accent); color: #fff; }

/* ── Footer ──────────────────────────────────────────────────────────── */
.ohae-footer { border-top: 1px solid var(--line); padding: 2rem 0; font-size: 14px; color: var(--ink-soft); }
.ohae-footer-row { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
.ohae-footer-links { display: flex; gap: 1.5rem; }
.ohae-footer a { text-decoration: none; transition: color .15s; }
.ohae-footer a:hover { color: var(--accent); }

.ohae a:focus-visible, .ohae button:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.ohae-panel-hit:focus-visible, .ohae-panel-strip:focus-visible { outline-color: #fff; outline-offset: -4px; }
.ohae-panel[data-panel="cafe"] .ohae-panel-hit:focus-visible,
.ohae-panel[data-panel="cafe"] .ohae-panel-strip:focus-visible { outline-color: var(--ink); }

/* ── Responsive ──────────────────────────────────────────────────────── */
@media (max-width: 900px) {
  .ohae-car-item { flex-basis: 280px; }
}
@media (max-width: 720px) {
  .ohae-hero { height: 100svh; }
  .ohae-split, .ohae-intro-grid { grid-template-columns: 1fr; gap: 1.5rem; }
  .ohae-wordmark { font-size: 22px; }
  .ohae-nav { gap: 1rem; font-size: 13px; }
  .ohae-intro-photo { aspect-ratio: 4 / 3; }

  .ohae-concept { flex-direction: column; height: 700px; min-height: 0; }
  .ohae-panel[data-state="collapsed"] { flex: 0 0 72px; }
  .ohae-panel[data-state="idle"]:hover { flex-grow: 1; }
  .ohae-panel-strip { flex-direction: row; }
  .ohae-panel-strip > span:first-child { writing-mode: horizontal-tb; transform: none; }
  .ohae-panel-detail { padding: 1.25rem; }
}
@media (max-width: 560px) {
  .ohae-car-item { flex-basis: calc((100vw - 3rem) * 0.78); }
}
@media (prefers-reduced-motion: reduce) {
  .ohae *, .ohae *::before, .ohae *::after { transition: none !important; animation: none !important; }
}
`;
