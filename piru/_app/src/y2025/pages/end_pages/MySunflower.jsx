import { useEffect } from "react";
import { asset } from "../../../asset";
import "./styles/mySunflower.css";

export const MySunflower = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const photos = [
    {
      img: asset("images/her/3.jpeg"),
      caption: "You, being effortlessly beautiful.",
    },
    {
      img: asset("images/her/2.jpeg"),
      caption: "Every time I look at you, I feel calm.",
    },
    {
      img: asset("images/her/1.jpeg"),
      caption: "My favorite smile in the world.",
    },
    {
      img: asset("images/her/4.jpeg"),
      caption: "This moment lives rent free in my heart.",
    },
    {
      img: asset("images/her/5.jpeg"),
      caption: "Being the Cutest.",
    },
  ];

  return (
    <div className="sunflower-page">
      <h1 className="sunflower-title">My Sunflower 🌻</h1>

      <p className="sunflower-subtitle">
        No matter where I am, my heart always turns toward you.
      </p>

      <div className="sunflower-grid">
        {photos.map((p, i) => (
          <div key={i} className="sunflower-card">
            <img src={p.img} alt="her" />
            <p className="caption">{p.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
