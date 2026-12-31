import React, { useState } from "react";
import { asset } from "../../../asset";
import "./styles/bouquet.css";

export const Bouquet = () => {
  const [selectedFlower, setSelectedFlower] = useState(null);
  const [hoveredFlower, setHoveredFlower] = useState(null);

  const flowers = [
    {
      id: 1,
      name: "Rose",
      message: "You make my heart bloom like this beautiful rose 🌹",
      image: asset("images/flowers/rose.png"),
      color: "#ff6b9d",
    },
    {
      id: 2,
      name: "Daisy",
      message: "Your smile lights up my world like this daisy 🌼",
      image: asset("images/flowers/daisy.png"),
      color: "#ffd93d",
    },
    {
      id: 3,
      name: "Tulip",
      message: "Every moment with you is as sweet as spring 🌷",
      image: asset("images/flowers/tulip.png"),
      color: "#c6a9ff",
    },
    {
      id: 4,
      name: "Lily",
      message: "You bring grace and beauty to my life 🌸",
      image: asset("images/flowers/lily.png"),
      color: "#ffb3d9",
    },
    {
      id: 5,
      name: "Sunflower",
      message: "You are my sunshine, my only sunshine 🌻",
      image: asset("images/flowers/sunflower.png"),
      color: "#ffdb4d",
    },
  ];

  return (
    <div className="bouquet-page">
      <div className="sparkles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="sparkle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          >
            ✨
          </div>
        ))}
      </div>

      <div className="butterflies">
        <div className="butterfly">🦋</div>
        <div className="butterfly">🦋</div>
        <div className="butterfly">🦋</div>
      </div>

      <div className="content-container">
        <div className="header-ribbon">
          <div className="ribbon-left">🎀</div>
          <h1 className="main-title">For My Beautiful Love</h1>
          <div className="ribbon-right">🎀</div>
        </div>

        <div className="subtitle-box">
          <span className="heart-icon">💖</span>
          <p className="subtitle">Tap each flower to unlock a sweet message</p>
          <span className="heart-icon">💖</span>
        </div>

        <div className="bouquet-holder">
          <div className="flower-bunch">
            {flowers.map((flower, index) => (
              <div
                key={flower.id}
                className={`flower-item flower-${index + 1} ${hoveredFlower === flower.id ? "hovered" : ""}`}
                onMouseEnter={() => setHoveredFlower(flower.id)}
                onMouseLeave={() => setHoveredFlower(null)}
                onClick={() => setSelectedFlower(flower)}
              >
                <img src={flower.image} alt={flower.name} className="flower-full-image" />
                <div className="flower-sparkle">{flower.petals}</div>
                <div className="flower-name-tag">{flower.name}</div>
              </div>
            ))}
          </div>

          <div className="pot-container">
            <div className="pot">
              <div className="pot-pattern">
                <span>💕</span>
                <span>💗</span>
                <span>💕</span>
              </div>
            </div>
          </div>
        </div>

        <div className="ground-decorations">
          <span className="ground-flower">🌺</span>
          <span className="ground-flower">🌺</span>
          <span className="ground-flower">🌺</span>
        </div>
      </div>

      {selectedFlower && (
        <div className="message-overlay" onClick={() => setSelectedFlower(null)}>
          <div className="message-envelope" onClick={(e) => e.stopPropagation()}>
            <div className="message-letter">
              <button className="close-button" onClick={() => setSelectedFlower(null)}>
                ✕
              </button>

              <div className="letter-header">
                <div className="wax-seal">
                  <img src={selectedFlower.image} alt={selectedFlower.name} />
                </div>
              </div>

              <div className="letter-content">
                <h2 className="letter-title">{selectedFlower.name}</h2>
                <div className="letter-divider">
                  <span>❀</span>
                  <span>✿</span>
                  <span>❀</span>
                </div>
                <p className="letter-message">{selectedFlower.message}</p>
              </div>

              <div className="letter-footer">
                <div className="footer-hearts">
                  <span>💕</span>
                  <span>💖</span>
                  <span>💗</span>
                  <span>💖</span>
                  <span>💕</span>
                </div>
                <p className="letter-sign">With all my love 💌</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
