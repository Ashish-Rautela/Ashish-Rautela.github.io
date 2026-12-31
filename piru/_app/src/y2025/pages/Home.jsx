import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { asset } from "../../asset";
import "./styles/home.css";

export const Home2025 = () => {
  const navigate = useNavigate();

  const [noClicks, setNoClicks] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [forceYes, setForceYes] = useState(false);

  const btnSound = useRef(null);

  const initAudio = () => {
    if (!btnSound.current) {
      btnSound.current = new Audio(asset("audio/btn.mp4"));
      btnSound.current.volume = 0.35;
    }
  };

  const play = (sound) => {
    if (!sound) return;
    sound.pause();
    sound.currentTime = 0;
    sound.play().catch(() => {});
  };

  const onYesClick = () => {
    initAudio();
    play(btnSound.current);
    navigate("/2025/second");
  };

  const onNoClick = () => {
    initAudio();
    play(btnSound.current);
    if (noClicks < 2) {
      setNoClicks((prev) => prev + 1);
    } else if (noClicks === 2) {
      setNoClicks((prev) => prev + 1);
    } else {
      setForceYes(true);
      setTimeout(() => navigate("/2025/second"), 1200);
    }
  };

  const runAway = () => {
    if (noClicks < 2) return;

    const x = Math.random() * 220 - 110;
    const y = Math.random() * 160 - 80;

    setNoPos({ x, y });
  };

  const getText = () => {
    switch (noClicks) {
      case 1:
        return "Excuse me? Try again.";
      case 2:
        return "Misclick, right? RIGHT?";
      case 3:
        return "You can't run from the truth!";
      default:
        return "Are you ready to say goodbye to this year?";
    }
  };

  const stickers = [
    asset("images/greet.png"),
    asset("images/irritate.png"),
    asset("images/angry.png"),
    asset("images/chaos.png"),
    asset("images/irritate.png"),
  ];

  const currentSticker = forceYes ? stickers[4] : stickers[noClicks];

  return (
    <div className={`y2025-home container ${noClicks === 2 ? "shake" : ""}`}>
      <div className="sticker">
        <img src={currentSticker} alt="cute sticker" draggable="false" />
      </div>

      <h1>{getText()}</h1>

      <div className="buttons">
        <button className="yes-btn" onClick={onYesClick}>
          YES!
        </button>

        {!forceYes ? (
          <button
            className="no-btn"
            onClick={onNoClick}
            onMouseEnter={runAway}
            style={{
              transform: `translate(${noPos.x}px, ${noPos.y}px)`,
            }}
          >
            No
          </button>
        ) : (
          <button className="yes-btn forced" onClick={onYesClick}>
            YES 🎉
          </button>
        )}
      </div>
    </div>
  );
};
