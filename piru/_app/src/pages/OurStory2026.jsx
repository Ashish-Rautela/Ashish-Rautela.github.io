import { useEffect, useState } from "react";
import { asset } from "../asset";
import "./OurStory2026.css";

const STARBURSTS = Array.from({ length: 8 });

const EXTRA_SNAPS = [
  {
    src: "2026_images/WhatsApp Image 2026-12-30 at 16.54.10.jpeg",
    alt: "Cafe moment",
    tone: "burgundy",
    caption: "just looking at you",
    pos: "center 25%",
  },
  {
    src: "2026_images/WhatsApp Image 2026-12-30 at 16.54.10 (1).jpeg",
    alt: "Hills portrait",
    tone: "gold",
    caption: "hills & soft skies",
    pos: "center 35%",
  },
  {
    src: "2026_images/WhatsApp Image 2026-12-30 at 16.54.11 (2).jpeg",
    alt: "Matching black outfits",
    tone: "burgundy",
    caption: "dressed up together",
    pos: "center 28%",
  },
  {
    src: "2026_images/WhatsApp Image 2026-12-30 at 16.54.11 (1).jpeg",
    alt: "Silly night selfie",
    tone: "gold",
    caption: "always laughing",
    pos: "62% 22%",
  },
];

// Generates a crisp SVG scalloped stamp perimeter around a 200x250 frame.
function buildScallopPath(w = 200, h = 250, r = 9) {
  const nx = Math.round((w - r * 2) / (r * 2));
  const ny = Math.round((h - r * 2) / (r * 2));
  const dx = (w - r * 2) / nx;
  const dy = (h - r * 2) / ny;
  let d = `M ${r},${r}`;
  for (let i = 0; i < nx; i++) d += ` A ${dx / 2},${r} 0 0,1 ${r + (i + 1) * dx},${r}`;
  for (let i = 0; i < ny; i++) d += ` A ${r},${dy / 2} 0 0,1 ${w - r},${r + (i + 1) * dy}`;
  for (let i = 0; i < nx; i++) d += ` A ${dx / 2},${r} 0 0,1 ${w - r - (i + 1) * dx},${h - r}`;
  for (let i = 0; i < ny; i++) d += ` A ${r},${dy / 2} 0 0,1 ${r},${h - r - (i + 1) * dy}`;
  return d + " Z";
}

const STAMP_PATH = buildScallopPath();

function ScallopedStamp({ src, alt, tone = "burgundy", pos = "center 25%" }) {
  return (
    <div className={`story-stamp story-stamp--${tone}`}>
      <svg viewBox="0 0 200 250" className="story-stamp-svg" aria-hidden="true">
        <path d={STAMP_PATH} className="story-stamp-bg" />
      </svg>
      <img
        src={asset(src)}
        alt={alt}
        className="story-stamp-img"
        style={{ objectPosition: pos }}
        draggable="false"
      />
    </div>
  );
}

function Starburst() {
  return (
    <svg viewBox="0 0 32 32" className="story-starburst" aria-hidden="true">
      <path d="M16 1 L18.2 12.2 L26.6 5.4 L19.8 13.8 L31 16 L19.8 18.2 L26.6 26.6 L18.2 19.8 L16 31 L13.8 19.8 L5.4 26.6 L12.2 18.2 L1 16 L12.2 13.8 L5.4 5.4 L13.8 12.2 Z" />
    </svg>
  );
}

function StarIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 1.8 L14.9 8.7 L22.3 9.3 L16.6 14.2 L18.4 21.5 L12 17.5 L5.6 21.5 L7.4 14.2 L1.7 9.3 L9.1 8.7 Z" />
    </svg>
  );
}

export function OurStory2026() {
  const [showGallery, setShowGallery] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const prevTitle = document.title;
    document.title = "Our Story";
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const jumpToMoments = () => {
    setShowGallery(true);
    setTimeout(() => {
      document.getElementById("story-moments")?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  return (
    <div className="story-backdrop">
      <article className="story-sheet">
        {/* 1. HERO PHOTO WITH CENTERED SCRIPT TITLE */}
        <header className="story-hero">
          <img
            src={asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.12 (1).jpeg")}
            alt="Looking out at the mountains together"
            className="story-hero-img"
            draggable="false"
          />
          <div className="story-hero-overlay" />
          <h1 className="story-hero-title">Our Story</h1>
        </header>

        {/* 2. BURGUNDY STARBURST DIVIDER */}
        <div className="story-divider-strip" aria-hidden="true">
          {STARBURSTS.map((_, i) => (
            <Starburst key={i} />
          ))}
        </div>

        {/* 3. STORY TEXT + PORTRAIT PHOTO */}
        <section className="story-intro">
          <div className="story-intro-copy">
            <h2 className="story-script-heading">2026, Together</h2>
            <p>
              Another year with you arrived faster than we could blink, and somehow
              every small, ordinary day turned into something worth remembering.
            </p>
            <p>
              Between endless talks, random plans, late smiles, and figuring out life
              side by side, you made every season feel lighter just by being there.
            </p>
            <p>
              From quiet cafes and mountain breezes to dressed-up nights and silly
              selfies, we collected moments that were completely ours.
            </p>
            <p>It wasn’t just a good year — it was our favorite chapter yet.</p>
          </div>

          <div className="story-intro-photo">
            <img
              src={asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.12.jpeg")}
              alt="Us smiling under the palms"
              draggable="false"
            />
          </div>
        </section>

        {/* 4. FULL-WIDTH COUPLE BANNER */}
        <section className="story-mid-banner">
          <img
            src={asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.11.jpeg")}
            alt="Night out selfie in black"
            draggable="false"
          />
        </section>

        {/* 5. PINSTRIPE DETAILS WITH TWO SCALLOPED STAMPS */}
        <section className="story-pinstripe">
          <ScallopedStamp
            src="2026_images/WhatsApp Image 2026-12-30 at 16.54.09.jpeg"
            alt="Cozy ride selfie"
            tone="burgundy"
            pos="center 22%"
          />

          <div className="story-details-center">
            <div className="story-detail-block">
              <h3>When</h3>
              <p>all through 2026</p>
              <p>one moment at a time</p>
            </div>

            <div className="story-detail-block">
              <h3>Where</h3>
              <p>hills, cafes &amp; roads</p>
              <p>wherever we walked together</p>
            </div>

            <div className="story-detail-block">
              <h3>Always:</h3>
              <p>soft laughs &amp; warm hearts</p>
            </div>
          </div>

          <ScallopedStamp
            src="2026_images/WhatsApp Image 2026-12-30 at 16.54.13 (1).jpeg"
            alt="Smiling under pink flowers"
            tone="gold"
            pos="center 22%"
          />
        </section>

        {/* 6. SAGE-GOLD NOTE LEFT + PHOTO RIGHT */}
        <section className="story-split-block">
          <div className="story-split-left">
            <h2 className="story-script-heading">Little Note</h2>
            <p>
              No matter how busy the days got, you stayed my favorite part of every
              single one.
            </p>
            <p>
              And here’s a gentle reminder: there are still a hundred more places,
              rides, and memories waiting for us next.
            </p>
            <button type="button" className="story-outline-pill" onClick={jumpToMoments}>
              our moments
            </button>
          </div>

          <div className="story-split-right">
            <img
              src={asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.13.jpeg")}
              alt="Matching helmets holding hands"
              draggable="false"
            />
          </div>
        </section>

        {/* 7. BURGUNDY SCALLOPED AWNING BORDER */}
        <div className="story-awning" aria-hidden="true">
          <div className="story-awning-bar" />
          <div className="story-awning-scallops" />
        </div>

        {/* 8. STARRED FEATURE SECTION + EXPANDABLE SNAPSHOTS */}
        <section className="story-guide" id="story-moments">
          <div className="story-guide-hero">
            <StarIcon className="story-star story-star-1" />
            <StarIcon className="story-star story-star-2" />
            <StarIcon className="story-star story-star-3" />
            <StarIcon className="story-star story-star-4" />
            <StarIcon className="story-star story-star-5" />
            <StarIcon className="story-star story-star-6" />
            <StarIcon className="story-star story-star-7" />

            <h2 className="story-guide-title">Our 2026 Highlights</h2>
            <p className="story-guide-sub">
              Every laugh, road trip, and snapshot from this year —<br />
              all saved right here for us.
            </p>

            <button
              type="button"
              className="story-solid-pill"
              onClick={() => setShowGallery((prev) => !prev)}
            >
              {showGallery ? "hide extra snapshots" : "view all snapshots"}
            </button>
          </div>

          {showGallery && (
            <div className="story-extra-grid">
              {EXTRA_SNAPS.map((snap) => (
                <figure key={snap.src} className="story-extra-item">
                  <ScallopedStamp src={snap.src} alt={snap.alt} tone={snap.tone} pos={snap.pos} />
                  <figcaption>{snap.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>

        {/* 9. CLOSING FULL-WIDTH PHOTO BANNER */}
        <footer className="story-closing">
          <img
            src={asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.13 (2).jpeg")}
            alt="Cozy winter selfie together"
            draggable="false"
          />
          <div className="story-closing-overlay" />
          <p className="story-closing-quote">
            We can’t wait for all the<br />
            memories still ahead of us
          </p>
        </footer>
      </article>
    </div>
  );
}
