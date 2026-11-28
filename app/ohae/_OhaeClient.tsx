import { SITE_CONFIG } from "@/lib/metadata";
import Image from "next/image";
import Nav from "./_Nav";
import Photo from "./_Photo";
import HeroStack from "./_HeroStack";
import Concept from "./_Concept";
import MenuCarousel from "./_MenuCarousel";

// ─── Editable content ────────────────────────────────────────────────────────
// Everything that may change (name, hours, address, photos) lives here.

const BRAND = "ohae";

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

const INSTAGRAM_URL = "https://instagram.com/ohae_cafe";
const INSTAGRAM_HANDLE = "@ohae_cafe";

const CAFE_OPENS = "7 December";

/**
 * Photo paths (files in /public). Leave null until the designer's files
 * arrive; a labelled placeholder is drawn in the meantime.
 * e.g. hero: "/images/ohae-hero.jpeg"
 */
const IMAGES = {
  hero: null as string | null, // hand-drawn shop front, WITHOUT the name
  interior: null as string | null, // intro section, left
  conceptCafe: null as string | null, // hand illustration, café
  conceptWine: null as string | null, // hand illustration, wine bar
  map: null as string | null, // map screenshot (only used while MAP_EMBED_URL is null)
};

/**
 * The shop name as its own transparent layer (SVG preferred, or PNG),
 * cropped tight to the lettering. Set width/height to the file's pixel size
 * so the ratio is right. While src is null the name is set as plain text.
 */
const NAME_IMAGE = { src: null as string | null, width: 1200, height: 400 };

const MENU_PHOTOS: Array<{ src: string | null; alt: string; label: string }> =
  Array.from({ length: 8 }, (_, i) => ({
    src: null,
    alt: `Menu photo ${i + 1}`,
    label: `Menu photo ${i + 1}`,
  }));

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

function Notice() {
  return (
    <p className="ohae-notice">
      <span className="ohae-notice-dot" aria-hidden="true" />
      Wine bar open now. Café opens Monday {CAFE_OPENS}.
    </p>
  );
}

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

  const nameNode = NAME_IMAGE.src ? (
    <Image
      className="ohae-name-img"
      src={NAME_IMAGE.src}
      alt={BRAND}
      width={NAME_IMAGE.width}
      height={NAME_IMAGE.height}
      priority
    />
  ) : (
    <span className="ohae-name-text">{BRAND}</span>
  );

  return (
    <div className="ohae">
      <style>{css}</style>

      <Nav
        brand={BRAND}
        links={[
          { label: "Concept", href: "#concept" },
          { label: "Menu", href: "#menu" },
          { label: "Hours", href: "#hours" },
          { label: "Find us", href: "#find-us" },
        ]}
      />

      <main id="top">
        <h1 className="ohae-sr">{BRAND}, café and wine bar in Marburg</h1>

        <HeroStack
          hero={
            <Photo
              className="ohae-hero-photo"
              src={IMAGES.hero}
              alt="Hand-drawn illustration of the ohae shopfront"
              label="Hero: hand-drawn shop front, without the name (full screen)"
              sizes="100vw"
              priority
            />
          }
          name={nameNode}
        >
          {/* 1 · Intro: interior photo, short text, opening hours */}
          <section id="about" className="ohae-intro">
            <div className="ohae-wrap ohae-intro-grid">
              <Photo
                className="ohae-intro-photo"
                src={IMAGES.interior}
                alt="Inside ohae"
                label="Interior photo"
                sizes="(max-width: 720px) 100vw, 45vw"
              />
              <div className="ohae-intro-text">
                <Notice />
                <h2 className="ohae-h2">A place to stay a while</h2>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat.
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
        </HeroStack>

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
  --accent: #2a6120;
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
.ohae-header { position: fixed; top: 0; left: 0; right: 0; z-index: 50; opacity: 0; background: transparent; border-bottom: 1px solid transparent; transition: opacity .2s ease, background-color .2s ease; }
.ohae-header:hover, .ohae-header:focus-within { opacity: 1; }
.ohae-header[data-scrolled="true"] { opacity: 1; }
.ohae-header[data-past="true"] { background: var(--bg); border-bottom-color: var(--line); }
@media (hover: none) { .ohae-header { opacity: 1; } }
.ohae-header-row { display: flex; align-items: center; justify-content: space-between; height: 72px; }
.ohae-wordmark { font-family: var(--font-display); font-size: 26px; text-decoration: none; opacity: 0; transition: opacity .3s ease; }
.ohae-header[data-past="true"] .ohae-wordmark { opacity: 1; }
.ohae-nav { display: flex; gap: 1.75rem; font-size: 15px; }
.ohae-nav a { text-decoration: none; color: var(--ink-soft); padding: 4px 0; border-bottom: 1px solid transparent; transition: color .15s, border-color .15s; }
.ohae-nav a:hover { color: var(--ink); border-bottom-color: var(--ink); }
.ohae-header:not([data-past="true"]) .ohae-nav a { color: var(--ink); }

/* ── Pinned hero → intro ─────────────────────────────────────────────── */
.ohae-stack { position: relative; background: var(--bg); }
.ohae-hero { position: relative; height: 100vh; height: 100svh; min-height: 360px; overflow: hidden; }
.ohae-hero-photo { position: absolute; inset: 0; }
.ohae-title-wrap { display: flex; justify-content: center; padding: clamp(72px, 14vh, 140px) 1.5rem 0; }
.ohae-name { display: block; margin: 0; font-family: var(--font-display); font-weight: 400; line-height: 1; letter-spacing: -0.02em; }
.ohae-name-text { display: block; font-size: clamp(56px, 9vw, 104px); }
.ohae-name-img { display: block; width: min(420px, 60vw); height: auto; }
.ohae-name-fixed { position: fixed; top: 0; left: 0; z-index: 40; visibility: hidden; pointer-events: none; transform-origin: center; will-change: transform; }
.ohae-intro { position: relative; z-index: 2; padding: clamp(40px, 6vw, 72px) 0 clamp(56px, 8vw, 96px); }
.ohae-intro-grid { display: grid; grid-template-columns: 5fr 6fr; gap: clamp(2rem, 5vw, 4.5rem); align-items: center; }
.ohae-intro-photo { aspect-ratio: 4 / 5; border-radius: 12px; }
.ohae-intro-text { display: flex; flex-direction: column; gap: 1.25rem; max-width: 34em; }
.ohae-intro-hours { margin-top: .5rem; border-top: 1px solid var(--line); padding-top: 1.25rem; }
.ohae-intro-hours .ohae-h3 { font-size: 20px; margin-bottom: .5rem; }
.ohae-intro-hours li { display: flex; justify-content: space-between; gap: 1rem; padding: .4rem 0; font-size: 15px; }

.ohae-notice { display: inline-flex; align-items: center; gap: .6rem; align-self: flex-start; padding: .35rem .85rem; border: 1px solid var(--line); border-radius: 999px; font-size: 13px; line-height: 1.4; background: rgba(250,248,245,.85); }
.ohae-notice-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); flex-shrink: 0; }

/* ── Sections ────────────────────────────────────────────────────────── */
.ohae-section { padding: clamp(56px, 8vw, 96px) 0; }
.ohae-section-alt { background: var(--bg-alt); }
.ohae-section-title { margin-bottom: 2rem; }
.ohae-split { display: grid; grid-template-columns: 1fr 2fr; gap: 3rem; align-items: start; }
.ohae-h2 { font-family: var(--font-display); font-weight: 400; font-size: clamp(28px, 3.6vw, 40px); line-height: 1.15; }
.ohae-h3 { font-family: var(--font-display); font-weight: 400; font-size: 24px; line-height: 1.25; margin-bottom: .75rem; }
.ohae-prose { max-width: 36em; display: flex; flex-direction: column; gap: 1.1rem; }
.ohae-muted { color: var(--ink-soft); }
.ohae-small { font-size: 14px; margin-top: 1rem; }

/* ── Concept: café / wine bar ────────────────────────────────────────── */
.ohae-concept { display: flex; gap: 8px; height: min(78vh, 680px); min-height: 480px; }
.ohae-panel { position: relative; flex: 1 1 0; min-width: 0; overflow: hidden; border-radius: 12px; color: #fff; transition: flex .6s cubic-bezier(.2,.7,.2,1); }
.ohae-panel[data-state="idle"]:hover, .ohae-panel[data-state="idle"]:focus-within { flex-grow: 1.18; }
.ohae-panel[data-state="collapsed"] { flex: 0 0 88px; }
.ohae-panel-photo { position: absolute; inset: 0; transition: transform .8s ease; }
.ohae-panel[data-state="idle"]:hover .ohae-panel-photo { transform: scale(1.04); }
.ohae-panel::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(to top, rgba(28,22,18,.72), rgba(28,22,18,0) 60%); }
.ohae-panel[data-state="collapsed"]::after { background: rgba(28,22,18,.5); }

.ohae-panel-hit { position: absolute; inset: 0; z-index: 2; display: flex; flex-direction: column; justify-content: flex-end; gap: .25rem; padding: 1.75rem; border: 0; background: none; color: inherit; text-align: left; cursor: pointer; }
.ohae-panel-kicker { font-size: 14px; opacity: .85; }
.ohae-panel-name { font-family: var(--font-display); font-size: clamp(30px, 4vw, 44px); line-height: 1.1; }
.ohae-panel-cue { display: inline-flex; align-items: center; gap: .6rem; margin-top: .75rem; font-size: 14px; opacity: 0; transform: translateX(-8px); transition: opacity .3s ease, transform .3s ease; }
.ohae-panel-arrow { display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 50%; border: 1px solid rgba(255,255,255,.8); font-size: 16px; }
.ohae-panel:hover .ohae-panel-cue, .ohae-panel-hit:focus-visible .ohae-panel-cue { opacity: 1; transform: none; }
@media (hover: none) { .ohae-panel-cue { opacity: 1; transform: none; } }

.ohae-panel-strip { position: absolute; inset: 0; z-index: 2; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: .9rem; border: 0; background: none; color: inherit; cursor: pointer; font-size: 15px; }
.ohae-panel-strip > span:first-child { writing-mode: vertical-rl; transform: rotate(180deg); letter-spacing: .04em; }
.ohae-panel-strip:hover .ohae-panel-arrow { background: rgba(255,255,255,.18); }

.ohae-panel-back { position: absolute; top: 1rem; left: 1rem; z-index: 3; padding: .45rem .9rem; border: 0; border-radius: 999px; background: rgba(250,248,245,.92); color: var(--ink); font-size: 14px; cursor: pointer; }
.ohae-panel-back:hover { background: #fff; }
.ohae-panel-detail { position: absolute; left: 0; bottom: 0; z-index: 2; max-width: 34rem; padding: 2rem; display: flex; flex-direction: column; gap: .75rem; animation: ohae-rise .5s ease .25s both; }
.ohae-panel-status { font-size: 14px; opacity: .9; }
.ohae-panel-title { font-family: var(--font-display); font-weight: 400; font-size: clamp(28px, 3.4vw, 40px); line-height: 1.15; }
.ohae-panel-body { font-size: 16px; line-height: 1.6; opacity: .92; }
.ohae-panel-hours { font-size: 15px; display: flex; flex-direction: column; gap: .15rem; margin-top: .25rem; }
@keyframes ohae-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }

/* ── Menu carousel ───────────────────────────────────────────────────── */
.ohae-car { position: relative; }
.ohae-car-track { --view: min(1040px, 100vw); --pad: max(1.5rem, calc((100% - 1040px) / 2 + 1.5rem)); padding-inline: var(--pad); scroll-padding-inline: var(--pad); display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; -webkit-overflow-scrolling: touch; scrollbar-width: none; padding-bottom: 2px; }
.ohae-car-track::-webkit-scrollbar { display: none; }
.ohae-car-item { flex: 0 0 calc((var(--view) - 3rem - 48px) / 4); scroll-snap-align: start; }
.ohae-car-photo { aspect-ratio: 4 / 5; border-radius: 10px; }
.ohae-car-btn { position: absolute; top: 50%; z-index: 2; width: 44px; height: 44px; margin-top: -22px; border: 0; border-radius: 50%; background: rgba(250,248,245,.95); color: var(--ink); font-size: 18px; cursor: pointer; box-shadow: 0 2px 10px rgba(0,0,0,.18); transition: opacity .2s ease, background .15s ease; }
.ohae-car-btn:hover:not(:disabled) { background: #fff; }
.ohae-car-btn:disabled { opacity: 0; pointer-events: none; }
.ohae-car-prev { left: 10px; }
.ohae-car-next { right: 10px; }
.ohae-car-track:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }

/* ── Hours ───────────────────────────────────────────────────────────── */
.ohae-hours { width: 100%; max-width: 36em; border-collapse: collapse; }
.ohae-hours th, .ohae-hours td { padding: 1rem 0; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; font-weight: 400; }
.ohae-hours th { width: 45%; padding-right: 1rem; }
.ohae-hours-line { display: flex; justify-content: space-between; gap: 1rem; }
.ohae-hours-line + .ohae-hours-line { margin-top: .35rem; }

/* ── Map ─────────────────────────────────────────────────────────────── */
.ohae-address { font-size: 20px; line-height: 1.55; }
.ohae-link { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; transition: text-underline-offset .15s; }
.ohae-link:hover { text-underline-offset: 5px; }
.ohae-map { position: relative; aspect-ratio: 16 / 10; overflow: hidden; border-radius: 12px; border: 1px solid var(--line); background: #e8e2d8; }
.ohae-map-frame { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; pointer-events: none; }
.ohae-map-photo { position: absolute; inset: 0; }
.ohae-map-link { position: absolute; inset: 0; z-index: 2; display: flex; align-items: flex-end; justify-content: flex-end; padding: 1rem; text-decoration: none; }
.ohae-map-pill { padding: .5rem 1rem; border-radius: 999px; background: rgba(250,248,245,.95); color: var(--ink); font-size: 14px; box-shadow: 0 2px 10px rgba(0,0,0,.15); transition: background .15s ease; }
.ohae-map-link:hover .ohae-map-pill { background: #fff; }

/* ── Footer ──────────────────────────────────────────────────────────── */
.ohae-footer { border-top: 1px solid var(--line); padding: 2rem 0; font-size: 14px; color: var(--ink-soft); }
.ohae-footer-row { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
.ohae-footer-links { display: flex; gap: 1.5rem; }
.ohae-footer a { text-decoration: none; transition: color .15s; }
.ohae-footer a:hover { color: var(--ink); }

.ohae a:focus-visible, .ohae button:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.ohae-panel-hit:focus-visible, .ohae-panel-strip:focus-visible { outline-color: #fff; outline-offset: -4px; }

/* ── Responsive ──────────────────────────────────────────────────────── */
@media (max-width: 900px) {
  .ohae-car-item { flex-basis: calc((var(--view) - 3rem - 16px) / 2); }
}
@media (max-width: 720px) {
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
  .ohae-car-btn { width: 38px; height: 38px; margin-top: -19px; font-size: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .ohae *, .ohae *::before, .ohae *::after { transition: none !important; animation: none !important; }
  .ohae-car-track { scroll-behavior: auto; }
}
`;
