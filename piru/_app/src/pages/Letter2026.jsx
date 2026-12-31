import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "../asset";
import "./Letter2026.css";

const FLOATING_HEARTS = [
  { left: "7%", delay: "0s", dur: "17s", size: 13, sym: "♥" },
  { left: "19%", delay: "3s", dur: "19s", size: 11, sym: "✦" },
  { left: "34%", delay: "6s", dur: "16s", size: 14, sym: "♥" },
  { left: "58%", delay: "2s", dur: "20s", size: 12, sym: "✿" },
  { left: "75%", delay: "5s", dur: "18s", size: 14, sym: "♥" },
  { left: "90%", delay: "1s", dur: "17s", size: 11, sym: "✦" },
];

const CHAPTERS = [
  {
    label: "01 · january · our first trip",
    text: "It started back in January, when we went to Surkanda Devi — our very first trip together. Riding there together on the scooty was honestly so lovely; I loved every single second of it and had so much fun with you.",
  },
  {
    label: "02 · all those days & events",
    text: "After that, we spent so much time together — going on little outings, attending fests and campus events side by side, roaming around, and turning ordinary days into favorite memories. I had the best time with you there; this whole year felt so bright whenever you were around.",
  },
  {
    label: "03 · birthdays",
    text: "When your birthday came around, we had something planned too, though you went out with your friends — and honestly, no worries at all, I just wanted you to have the happiest day. Then during my birthday, we celebrated together, had so much fun, and spent the sweetest time side by side.",
  },
  {
    label: "04 · summer break & coming back to you",
    text: "Then came our summer break — almost 1.5 months long, full of treats, outings, and hanging out together whenever we could. Shortly after our trips together, we hit our first break. Almost immediately, it hit me just how deeply I love you. I reached out, apologized from my heart, and of course, we found our way right back together.",
  },
  {
    label: "05 · storms & our anniversary temple",
    text: "Right after that, another rough patch came up and we ended up fighting a lot — even around our anniversary. Yet on our anniversary, we went to a temple together, and being there with you was one of the most peaceful, mesmerizing experiences ever. We laughed, slowed down, and spent such good time together afterwards.",
  },
  {
    label: "06 · living close & taking care of you",
    text: "Then came a chapter I’ll always hold closest to my heart: when you moved into my building. We cooked so many meals together, stayed up talking, and spent countless days and nights together. Even when you broke your hand during that time, taking care of you and helping you with every little thing gave me so much peace — I truly loved being there for you.",
  },
  {
    label: "07 · end of the year",
    text: "We did go through a really bad fight after that, and I know this year had its tough moments right alongside the magic. Now the year is coming to an end, and after everything we’ve shared, one thing hasn’t changed even a little bit — I still love you so, so much.",
  },
];

export function Letter2026() {
  const [isOpen, setIsOpen] = useState(false);
  const [hugCount, setHugCount] = useState(0);
  const clickAudioRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const prevTitle = document.title;
    document.title = "Letter For Piru 💌";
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

  const handleOpen = () => {
    playPop();
    setIsOpen(true);
  };

  const handleHug = () => {
    playPop();
    setHugCount((c) => c + 1);
  };

  return (
    <div className="letter26-page">
      <div className="portal-gingham" aria-hidden="true" />

      <div className="letter26-bg-floats" aria-hidden="true">
        {FLOATING_HEARTS.map((f, idx) => (
          <span
            key={idx}
            className="letter26-bg-heart"
            style={{
              left: f.left,
              animationDelay: f.delay,
              animationDuration: f.dur,
              fontSize: `${f.size}px`,
            }}
          >
            {f.sym}
          </span>
        ))}
      </div>

      <main className="letter26-main">
        <span className="letter26-kicker">2026 • year-end letter</span>
        <h1 className="letter26-title">For My Piru</h1>

        {!isOpen ? (
          <section className="letter26-envelope-stage" aria-label="Sealed love letter">
            <div className="letter26-envelope" onClick={handleOpen} role="button" tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpen();
                }
              }}
            >
              <div className="letter26-env-flap" aria-hidden="true" />

              <div className="letter26-env-inner">
                <img
                  src={asset("images/letter.png")}
                  alt="To Piru envelope sticker"
                  className="letter26-env-sticker"
                  draggable="false"
                />

                <p className="letter26-env-to">
                  <span>To:</span> My Cutie Patootie Motu
                </p>
                <p className="letter26-env-from">
                  <span>From:</span> Ashu • End of 2026
                </p>

                <button
                  type="button"
                  className="letter26-seal-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpen();
                  }}
                >
                  <span className="letter26-wax-heart" aria-hidden="true">♥</span>
                  <span>Tap seal to read</span>
                </button>
              </div>
            </div>
          </section>
        ) : (
          <article className="letter26-paper-wrap" aria-label="Love letter for Piru">
            <div className="letter26-paper">
              <div className="letter26-paper-top">
                <span className="letter26-date-pill">✨ december 2026 • all of us</span>
                <button
                  type="button"
                  className="letter26-fold-btn"
                  onClick={() => {
                    playPop();
                    setIsOpen(false);
                  }}
                >
                  close envelope
                </button>
              </div>

              <figure className="letter26-polaroid">
                <span className="letter26-tape" aria-hidden="true" />
                <img
                  src={asset("images/2026_hug.png")}
                  alt="Ashu hugging Piru"
                  draggable="false"
                />
              </figure>

              <p className="letter26-salutation">Hello my cutie,</p>

              <p className="letter26-intro">
                I’m writing this letter for you — basically all about everything we
                did, felt, and lived through together this year.
              </p>

              <div className="letter26-chapters">
                {CHAPTERS.map((ch) => (
                  <section key={ch.label} className="letter26-chapter">
                    <span className="letter26-chapter-tag">{ch.label}</span>
                    <p>{ch.text}</p>
                  </section>
                ))}
              </div>

              <footer className="letter26-signoff">
                <p className="letter26-petname">
                  I love you so much, my cutie patootie Motu&nbsp;💗
                </p>
                <p className="letter26-sig">— Forever yours, Ashu</p>

                <div className="letter26-hug-box">
                  <img
                    src={asset("images/rose.png")}
                    alt="Rose bouquet"
                    className="letter26-rose-icon"
                    draggable="false"
                  />
                  <div className="letter26-hug-actions">
                    <button
                      type="button"
                      className="letter26-hug-btn"
                      onClick={handleHug}
                    >
                      {hugCount > 0 ? `Hug Sent! (${hugCount}) 🫂💗` : "Send a Squeeze Hug 🫂"}
                    </button>
                    {hugCount > 0 && (
                      <span className="letter26-hug-note">
                        Warmth delivered straight to Ashu ✨
                      </span>
                    )}
                  </div>
                </div>
              </footer>
            </div>

            <nav className="letter26-bottom-nav" aria-label="More 2026 pages">
              <Link to="/2026/our-story" className="letter26-nav-link">
                📖 Our Story
              </Link>
              <Link to="/2026/fun" className="letter26-nav-link">
                🎮 Rescue Game
              </Link>
              <Link to="/2026/slideshow" className="letter26-nav-link">
                🎞️ Slideshow
              </Link>
              <Link to="/2026/ticket-2027" className="letter26-nav-link">
                🎫 Ticket to 2027
              </Link>
            </nav>
          </article>
        )}
      </main>
    </div>
  );
}
