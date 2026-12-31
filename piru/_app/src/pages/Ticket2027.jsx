import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "../asset";
import "./Ticket2027.css";

export function Ticket2027() {
  const [stamped, setStamped] = useState(false);
  const clickAudioRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const prevTitle = document.title;
    document.title = "Ticket to 2027 🎫";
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

  return (
    <div className="t27-page">
      <div className="portal-gingham" aria-hidden="true" />

      <main className="t27-main">
        <section className="t27-ticket-stage" aria-label="Ticket to 2027">
          <span className="t27-kicker">boarding pass • destination forever</span>
          <h1 className="t27-title t27-title--big">
            Now going into 2027 together&nbsp;✨
          </h1>

          <div className="t27-ticket">
            <div className="t27-ticket-left">
              <span className="t27-stub-tag">ADMIT TWO</span>
              <div className="t27-stub-year">2027</div>
              <span className="t27-stub-route">2026 ✈ 2027</span>
              <p className="t27-stub-small">
                Non-stop flight for Ashu &amp; Piru
              </p>
            </div>

            <div className="t27-ticket-divider" aria-hidden="true" />

            <div className="t27-ticket-right">
              <div className="t27-pass-header">
                <div>
                  <p className="t27-pass-kicker">Ticket to</p>
                  <h2 className="t27-pass-heading">2027 Together</h2>
                </div>
                <img
                  src={asset("images/2026_hug.png")}
                  alt="Ashu and Piru"
                  className="t27-pass-avatar"
                  draggable="false"
                />
              </div>

              <div className="t27-details">
                <p>
                  <strong>Passengers:</strong> Ashu &amp; My Cutie Patootie Motu
                </p>
                <p>
                  <strong>Seat:</strong> Right by each other’s side
                </p>
                <p>
                  <strong>Destination:</strong> Every laugh, trip &amp; quiet night ahead
                </p>
                <p>
                  <strong>Valid Until:</strong> Forever (renews with every hug)
                </p>
              </div>

              {stamped && (
                <div className="t27-validated-stamp" aria-live="polite">
                  ✓ BOARDED TOGETHER • 2027
                </div>
              )}
            </div>
          </div>

          <blockquote className="t27-lovely-line">
            Every photo, every scooty ride, every fight we outgrew, and every hug that
            brought us home led right here — holding your hand tighter and stepping
            into 2027 side by side. Here’s to a thousand unlived memories still
            waiting for us, my Piru. 🤍✨
          </blockquote>

          <div className="t27-actions">
            <button
              type="button"
              className="t27-stamp-btn"
              onClick={() => {
                playPop();
                setStamped(true);
              }}
            >
              {stamped ? "Ticket Stamped for 2027 💗" : "Stamp Our Ticket 🎫💗"}
            </button>
            <Link to="/2026/slideshow" className="t27-replay-btn">
              🎞️ Watch 2026 Slideshow
            </Link>
          </div>

          <nav className="t27-links" aria-label="Other 2026 keepsakes">
            <Link to="/2026/our-story" className="t27-link-pill">
              📖 Our Story
            </Link>
            <Link to="/2026/letter" className="t27-link-pill">
              💌 Love Letter
            </Link>
            <Link to="/2026/fun" className="t27-link-pill">
              🎮 Rescue Game
            </Link>
          </nav>
        </section>
      </main>
    </div>
  );
}
