import { useEffect } from "react";
import "./styles/loveLetter.css";

export const LoveLetter = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <div className="love-letter-page">
      <div className="hearts-bg">
        {Array.from({ length: 22 }).map((_, i) => (
          <span
            key={i}
            className="heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${14 + Math.random() * 10}s`,
              fontSize: `${18 + Math.random() * 16}px`,
            }}
          >
            ♥
          </span>
        ))}
      </div>

      <div className="letter-content">
        <h1 className="letter-title">A Letter For You 💗</h1>

        <p className="letter-text">
          My love,
          <br /><br />
          This year is so special to me because it’s the year I met you.
          I’m genuinely so grateful to have you in my life.
          <br /><br />
          You are cute, beautiful, caring, loving — honestly, everything I could
          ever ask for in a partner is you. And even though I sometimes make silly
          mistakes, my love for you has never been anything but real.
          <br /><br />
          It broke my heart every time I made you cry. Not willingly, never
          intentionally — but still, because of something I did. And that hurts
          me deeply.
          <br /><br />
          There were moments I wish I could take back. Like the night you came to
          my room and I promised I’d come drop you… but I fell asleep and didn’t
          come. I know that must have felt really bad, and I’m truly sorry for
          that.
          <br /><br />
          Because of me, you’ve cried four times. And every single time, my heart
          felt heavy knowing I was the reason. You are one of the most precious
          things in my life, and I never want to be the cause of your sadness.
          <br /><br />
          In the coming year, I promise to try harder — to be a better partner
          for you. I’ll do my best to take care of you, to show up for you, and to
          love you the way you deserve.
          <br /><br />
          All I ask from you is this: please take care of yourself. Eat well,
          sleep on time, and stay healthy — because I want you happy and strong
          for our bright future together.
          <br /><br />
          Every moment I’ve spent with you is precious to me. Right now, you’re
          in Dehradun and I’m in Haldwani, and I miss you sooooooo much.
          <br /><br />
          I don’t even know if I’m writing this perfectly — but this is exactly
          how I feel about you. I love you more than I can explain.
          <br /><br />
          Love you sooooo much, jaan.
          <br />
          My Piru.
          <br />
          Poori.
          <br />
          Motu.
          <br />
          Cutu.
          <br />
          Muahhhhhhhhhh 🤍
        </p>

        <p className="letter-footer">
          End of this chapter — but not our story ✨
        </p>
      </div>
    </div>
  );
};
