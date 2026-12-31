import { asset } from "../../../asset";
import "./styles/usThisYear.css";

export const Us = () => {
  const memories = [
    {
      img: asset("images/us/together.png"),
      text: "The year where everything felt a little more right, just because you were there.",
    },
    {
      img: asset("images/us/masti.jpg"),
      text: "Some days were ordinary, but with you, even those felt special.",
    },
    {
      img: asset("images/us/happy.png"),
      text: "We laughed a lot this year. Like… a lot. And I hope we never stop.",
    },
    {
      img: asset("images/us/cute.png"),
      text: "This was one of my favorite moments. Not because of where we were — but because it was with you.",
    },
    {
      img: asset("images/us/sus.png"),
      text: "If I had to relive this year again, I’d choose you every single time.",
    },
  ];

  return (
    <div className="us-page">
      <h1 className="us-title">Us, This Year 🤍</h1>

      <div className="timeline">
        {memories.map((m, i) => (
          <div key={i} className={`memory ${i % 2 === 0 ? "left" : "right"}`}>
            <div className="memory-text">
              <p>{m.text}</p>
            </div>

            <div className="memory-image">
              <img src={m.img} alt="us" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
