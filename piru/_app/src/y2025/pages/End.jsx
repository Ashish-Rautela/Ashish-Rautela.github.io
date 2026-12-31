import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { asset } from "../../asset";
import "./styles/end.css";

export const End = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);
  const navigate = useNavigate();
  const header = "Okay, now the good stuff...";

  return (
    <div className="end-container">
      <h1 className="end-header">{header}</h1>

      <div className="icon-layout">
        <div className="icon-row">
          <FloatingIcon img={asset("images/rose.png")} onClick={() => navigate("/2025/bouquet")} />
          <FloatingIcon img={asset("images/year.png")} onClick={() => navigate("/2025/us")} delay="0.6s" />
        </div>

        <div className="icon-row">
          <FloatingIcon img={asset("images/cutie.png")} onClick={() => navigate("/2025/sunflower")} delay="1.2s" />
          <FloatingIcon img={asset("images/ticket.png")} onClick={() => navigate("/2025/ticket")} delay="1.8s" />
        </div>

        <div className="icon-row center">
          <FloatingIcon
            img={asset("images/letter.png")}
            big
            onClick={() => navigate("/2025/letter")}
            delay="0.9s"
          />
        </div>
      </div>
    </div>
  );
};

const FloatingIcon = ({ img, onClick, delay = "0s", big = false }) => {
  return (
    <div
      className={`floating-icon ${big ? "big" : ""}`}
      style={{ animationDelay: delay }}
      onClick={onClick}
    >
      <img src={img} alt="" className="floating-image" draggable="false" />
    </div>
  );
};
