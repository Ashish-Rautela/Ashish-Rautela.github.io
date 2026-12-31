import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { asset } from "../asset";
import "./PortalHome.css";

const FLOATS = [
  { left: "8%", delay: "0s", dur: "16s", size: 13, symbol: "♥" },
  { left: "18%", delay: "4s", dur: "19s", size: 11, symbol: "✦" },
  { left: "30%", delay: "2s", dur: "17s", size: 15, symbol: "♥" },
  { left: "46%", delay: "6s", dur: "21s", size: 12, symbol: "✿" },
  { left: "64%", delay: "1s", dur: "18s", size: 14, symbol: "♥" },
  { left: "78%", delay: "5s", dur: "16s", size: 11, symbol: "✦" },
  { left: "90%", delay: "3s", dur: "20s", size: 14, symbol: "♥" },
];

const FILES = [
  {
    year: "2025",
    route: "/2025",
    sticker: "images/year.png",
    tag: "volume i",
    caption: "where our story began",
    variant: "cream",
  },
  {
    year: "2026",
    route: "/2026",
    sticker: "images/2026.png",
    tag: "volume ii",
    caption: "our next chapter together",
    variant: "rose",
  },
];

function CoquetteBow() {
  return (
    <svg viewBox="0 0 64 34" className="portal-bow-svg" aria-hidden="true">
      <path
        d="M32 16 C22 4, 6 4, 6 15 C6 24, 21 23, 30 18 M32 16 C42 4, 58 4, 58 15 C58 24, 43 23, 34 18"
        fill="#f7b7cd"
        stroke="#b84b70"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M29 19 L21 31 L27 28 L31 20 M35 19 L43 31 L37 28 L33 20"
        fill="#f29cb9"
        stroke="#b84b70"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="17" r="4.5" fill="#e87a9f" stroke="#b84b70" strokeWidth="2" />
    </svg>
  );
}

export function PortalHome() {
  const navigate = useNavigate();
  const btnSound = useRef(null);

  const openFile = (route) => {
    if (!btnSound.current) {
      btnSound.current = new Audio(asset("audio/btn.mp4"));
      btnSound.current.volume = 0.35;
    }
    btnSound.current.pause();
    btnSound.current.currentTime = 0;
    btnSound.current.play().catch(() => {});
    navigate(route);
  };

  return (
    <div className="portal-page">
      <div className="portal-gingham" aria-hidden="true" />

      <div className="portal-hearts" aria-hidden="true">
        {FLOATS.map((f, i) => (
          <span
            key={i}
            className="portal-heart"
            style={{
              left: f.left,
              animationDelay: f.delay,
              animationDuration: f.dur,
              fontSize: `${f.size}px`,
            }}
          >
            {f.symbol}
          </span>
        ))}
      </div>

      <main className="portal-main">
        <span className="portal-kicker">a little keepsake archive</span>
        <h1 className="portal-title">For My Piru</h1>
        <p className="portal-subtitle">
          two years of us — pick a volume to open
        </p>

        <section className="portal-files" aria-label="Year volumes">
          {FILES.map((file) => (
            <button
              key={file.year}
              type="button"
              className={`portal-card portal-card--${file.variant}`}
              onClick={() => openFile(file.route)}
            >
              <CoquetteBow />
              <div className="portal-card-mat">
                <span className="portal-card-tag">{file.tag}</span>

                <div className="portal-card-art">
                  <img
                    src={asset(file.sticker)}
                    alt={`${file.year} memories`}
                    draggable="false"
                  />
                </div>

                <h2 className="portal-card-year">{file.year}</h2>
                <p className="portal-card-caption">{file.caption}</p>
                <span className="portal-card-cta">open {file.year} →</span>
              </div>
            </button>
          ))}
        </section>

        <footer className="portal-footer">
          <img
            src={asset("images/letter.png")}
            alt=""
            className="portal-footer-letter"
            draggable="false"
          />
          <span>saved with love, always ♥</span>
        </footer>
      </main>
    </div>
  );
}
