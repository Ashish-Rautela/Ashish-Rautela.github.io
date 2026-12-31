import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { asset } from "../asset";
import "./Ticket2027.css";

const SLIDES = [
  {
    src: asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.12 (1).jpeg"),
    caption: "Above the misty mountains together",
  },
  {
    src: asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.09.jpeg"),
    caption: "Cozy ride selfies on the road",
  },
  {
    src: asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.10.jpeg"),
    caption: "Just looking at you across the table",
  },
  {
    src: asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.10 (1).jpeg"),
    caption: "Soft skies & hills beside you",
  },
  {
    src: asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.11.jpeg"),
    caption: "Dressed up together at night",
  },
  {
    src: asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.11 (1).jpeg"),
    caption: "Always laughing over silly things",
  },
  {
    src: asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.11 (2).jpeg"),
    caption: "Matching in black, holding close",
  },
  {
    src: asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.12.jpeg"),
    caption: "Smiling beneath the palms",
  },
  {
    src: asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.13.jpeg"),
    caption: "Holding hands every mile",
  },
  {
    src: asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.13 (1).jpeg"),
    caption: "Warm smiles under pink blossoms",
  },
  {
    src: asset("2026_images/WhatsApp Image 2026-12-30 at 16.54.13 (2).jpeg"),
    caption: "Cozy winter warmth to end the year",
  },
];

const SLIDE_MS = 4500;

export function Slideshow2026({ music }) {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const clickAudioRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const prevTitle = document.title;
    document.title = "2026 Slideshow 🎞️";
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const playPop = () => {
    if (!clickAudioRef.current) {
      clickAudioRef.current = new Audio(asset("audio/btn.mp4"));
      clickAudioRef.current.volume = 0.35;
    }
    clickAudioRef.current.pause();
    clickAudioRef.current.currentTime = 0;
    clickAudioRef.current.play().catch(() => {});
  };

  useEffect(() => {
    const img = new Image();
    img.src = SLIDES[(index + 1) % SLIDES.length].src;
  }, [index]);

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [paused, index]);

  const { activeSong, songPlaying, songTime } = music;
  const currentSlide = SLIDES[index];
  const activeSection =
    activeSong.sections.find((s) => songTime >= s.from && songTime < s.to) ||
    activeSong.sections[0];

  const renderLyricLine = (item, side, idx) => {
    const isActive =
      songPlaying &&
      item.windows.some(([start, end]) => songTime >= start && songTime < end);
    return (
      <p
        key={`${side}-${item.id}`}
        className={`t27-lyric-line ${isActive ? "is-active" : ""}`}
        style={{ "--tilt": `${(idx % 2 === 0 ? -1 : 1) * (side === "left" ? 1.4 : -1.4)}deg` }}
      >
        <span className="t27-lyric-note" aria-hidden="true">♪</span>
        {item.text}
      </p>
    );
  };

  return (
    <div className="t27-page">
      <div className="portal-gingham" aria-hidden="true" />

      <main className="t27-main">
        <section className="t27-stage" aria-label="2026 memory slideshow">
          <span className="t27-kicker">before we board • our 2026 reel</span>
          <h1 className="t27-title">Every Memory That Brought Us Here</h1>

          <div className="t27-stage-grid">
            <aside className="t27-lyrics-col t27-lyrics-col--left" aria-label="Song lyrics left">
              <span className="t27-lyrics-tag">♪ now playing</span>
              {activeSection.left.map((item, i) => renderLyricLine(item, "left", i))}
            </aside>

            <div className="t27-center-col">
              <div className="t27-frame-card">
                <div className="t27-photo-box">
                  <img
                    src={currentSlide.src}
                    alt=""
                    className="t27-photo-backdrop"
                    aria-hidden="true"
                    draggable="false"
                  />
                  <img
                    key={currentSlide.src}
                    src={currentSlide.src}
                    alt={currentSlide.caption}
                    className="t27-photo"
                    draggable="false"
                  />
                </div>

                <p className="t27-caption">{currentSlide.caption}</p>
              </div>

              <div className="t27-controls">
                <button
                  type="button"
                  className="t27-ctrl-btn"
                  onClick={() => {
                    playPop();
                    setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
                  }}
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  className="t27-ctrl-btn"
                  onClick={() => {
                    playPop();
                    setPaused((p) => !p);
                  }}
                >
                  {paused ? "▶ Play" : "⏸ Pause"}
                </button>
                <button
                  type="button"
                  className="t27-ctrl-btn t27-ctrl-btn--primary"
                  onClick={() => {
                    playPop();
                    navigate("/2026/ticket-2027");
                  }}
                >
                  Ticket to 2027 🎫 →
                </button>
              </div>
            </div>

            <aside className="t27-lyrics-col t27-lyrics-col--right" aria-label="Song lyrics right">
              <span className="t27-lyrics-tag">{activeSong.title} ✦</span>
              {activeSection.right.map((item, i) => renderLyricLine(item, "right", i))}
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
}
