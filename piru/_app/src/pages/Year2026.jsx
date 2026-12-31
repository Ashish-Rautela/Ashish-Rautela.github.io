import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { asset } from "../asset";
import "./PortalHome.css";

// Add future 2026 sections here as new options.
const OPTIONS = [
  {
    id: "our-story",
    tag: "memories",
    title: "Our Story",
    caption: "2026 photos, moments & notes",
    route: "/2026/our-story",
    image: "2026_images/WhatsApp Image 2026-12-30 at 16.54.12.jpeg",
  },
  {
    id: "fun",
    tag: "mini game",
    title: "Fun 🎮",
    caption: "cute jungle rescue adventure",
    route: "/2026/fun",
    image: "images/2026_smile.png",
  },
  {
    id: "letter",
    tag: "love letter",
    title: "For Piru",
    caption: "our 2026 love letter",
    route: "/2026/letter",
    image: "images/letter.png",
    contain: true,
  },
  {
    id: "slideshow",
    tag: "photo reel",
    title: "Slideshow",
    caption: "2026 photos & song lyrics",
    route: "/2026/slideshow",
    image: "2026_images/WhatsApp Image 2026-12-30 at 16.54.13 (1).jpeg",
  },
  {
    id: "ticket-2027",
    tag: "next chapter",
    title: "2027 🎫",
    caption: "our boarding pass ahead",
    route: "/2026/ticket-2027",
    svgTicket: true,
  },
];

function MiniTicket2027() {
  return (
    <svg viewBox="0 0 140 100" className="y2026-ticket-svg" aria-hidden="true">
      <path
        d="M14 14 H126 V38 A8 8 0 0 0 126 62 V86 H14 V62 A8 8 0 0 0 14 38 Z"
        fill="#fff7fb"
        stroke="#b84b70"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect
        x="22"
        y="22"
        width="96"
        height="56"
        rx="6"
        fill="none"
        stroke="#df87a6"
        strokeWidth="1.6"
        strokeDasharray="4 3"
      />
      <text
        x="70"
        y="44"
        textAnchor="middle"
        fill="#a6526d"
        fontSize="10"
        fontWeight="700"
        letterSpacing="2"
      >
        TICKET TO
      </text>
      <text
        x="70"
        y="69"
        textAnchor="middle"
        fill="#70223b"
        fontSize="24"
        fontWeight="800"
      >
        2027
      </text>
      <text x="31" y="38" fontSize="10" fill="#e56c96">♥</text>
      <text x="103" y="72" fontSize="10" fill="#e59b3c">✦</text>
    </svg>
  );
}

export function Year2026() {
  const navigate = useNavigate();
  const btnSound = useRef(null);

  const openOption = (route) => {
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
    <div className="y2026-hub">
      <div className="portal-gingham" aria-hidden="true" />
      <div className="y2026-floating-bg" aria-hidden="true">
        <img src={asset("images/2026_smile.png")} alt="" draggable="false" />
        <img src={asset("images/2026_hug.png")} alt="" draggable="false" />
        <img src={asset("images/2026.png")} alt="" draggable="false" />
      </div>

      <main className="y2026-hub-main">
        <span className="portal-kicker">volume ii</span>
        <h1 className="portal-title">2026</h1>
        <p className="portal-subtitle">choose a page to open</p>

        <section className="y2026-options" aria-label="2026 options">
          {OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className="portal-card portal-card--rose y2026-option-card"
              onClick={() => openOption(opt.route)}
            >
              <div className="portal-card-mat">
                <span className="portal-card-tag">{opt.tag}</span>
                <div className={`y2026-option-thumb ${opt.contain ? "y2026-option-thumb--contain" : ""}`}>
                  {opt.svgTicket ? (
                    <MiniTicket2027 />
                  ) : (
                    <img src={asset(opt.image)} alt={opt.title} draggable="false" />
                  )}
                </div>
                <h2 className="portal-card-year y2026-option-title">{opt.title}</h2>
                <p className="portal-card-caption">{opt.caption}</p>
                <span className="portal-card-cta">open →</span>
              </div>
            </button>
          ))}
        </section>

        <button
          type="button"
          className="y2026-back-btn"
          onClick={() => navigate("/")}
        >
          ← back to volumes
        </button>
      </main>
    </div>
  );
}
