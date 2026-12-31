import { useState, useRef } from "react";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import { useNavigate } from "react-router-dom";
import { asset } from "../../asset";
import "./styles/second.css";

export const Second = () => {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    annoying: 40,
    loved: 80,
    missed: 70,
    silly: 60,
    future: 85,
  });

  const sadRef = useRef(null);
  const cheerRef = useRef(null);
  const btnRef = useRef(null);

  const initAudio = () => {
    if (!sadRef.current) {
      sadRef.current = new Audio(asset("audio/sad.mp4"));
      sadRef.current.volume = 0.25;
    }
    if (!cheerRef.current) {
      cheerRef.current = new Audio(asset("audio/cheer.mp4"));
      cheerRef.current.volume = 0.25;
    }
    if (!btnRef.current) {
      btnRef.current = new Audio(asset("audio/btn.mp4"));
      btnRef.current.volume = 0.25;
    }
  };

  const play = (sound) => {
    if (!sound) return;
    sound.pause();
    sound.currentTime = 0;
    sound.play().catch(() => {});
  };

  const onSubmitclick = () => {
    initAudio();
    play(btnRef.current);
    navigate("/2025/end");
  };

  const updateValue = (key) => (_, value) =>
    setValues((v) => ({ ...v, [key]: value }));

  const thresholdPlay = (prev, value, low, high) => {
    if (prev >= low && value < low) play(cheerRef.current);
    if (prev <= high && value > high) play(sadRef.current);
  };
  const thresholdPlayr = (prev, value, low, high) => {
    if (prev >= low && value < low) play(sadRef.current);
    if (prev <= high && value > high) play(cheerRef.current);
  };

  const prev = useRef({ ...values });

  const commit = (key, low, high, c) => (_, value) => {
    initAudio();
    if (c) thresholdPlay(prev.current[key], value, low, high);
    else thresholdPlayr(prev.current[key], value, low, high);
    prev.current[key] = value;
  };

  return (
    <div className="second-container">
      <div className="floating-bg">
        <img src={asset("images/cuddle.png")} alt="" />
        <img src={asset("images/kiss.png")} alt="" />
        <img src={asset("images/hugg.png")} alt="" />
      </div>

      <h1 className="title">Few Questions For You 💖</h1>

      <Box className="question-card">
        <h3>How annoying was I this year?</h3>
        <p className="subtitle">
          {values.annoying > 70
            ? "Okay… I’ll behave 😔"
            : values.annoying < 30
            ? "I knew it 😌"
            : "Fair enough 😼"}
        </p>

        <Slider
          value={values.annoying}
          onChange={updateValue("annoying")}
          onChangeCommitted={commit("annoying", 30, 70, true)}
          valueLabelDisplay="off"
          sx={pink}
        />
      </Box>

      <Box className="question-card glow">
        <h3>How loved did you feel with me?</h3>
        <p className="subtitle">
          {values.loved < 50
            ? "I’ll do better, always 💗"
            : "That means everything to me 💞"}
        </p>

        <Slider
          value={values.loved}
          onChange={updateValue("loved")}
          onChangeCommitted={commit("loved", 40, 85, false)}
          valueLabelDisplay="off"
          sx={purple}
        />
      </Box>

      <Box className="question-card">
        <h3>How much did you miss us?</h3>
        <p className="subtitle">
          {values.missed > 70
            ? "Same… every day 🥺"
            : "More memories coming 💫"}
        </p>

        <Slider
          value={values.missed}
          onChange={updateValue("missed")}
          onChangeCommitted={commit("missed", 60, 90, false)}
          valueLabelDisplay="off"
          sx={blue}
        />
      </Box>

      <Box className="question-card bounce">
        <h3>How cute was my silly side?</h3>
        <p className="subtitle">
          {values.silly > 70 ? "Mission successful 😏" : "I’ll try harder 😆"}
        </p>

        <Slider
          value={values.silly}
          onChange={updateValue("silly")}
          valueLabelDisplay="off"
          sx={pink}
        />
      </Box>

      <Box className="question-card locked">
        <h3>How cute are we together?</h3>
        <p className="subtitle">(This was never a question)</p>

        <Slider value={100} disabled valueLabelDisplay="off" sx={green} />
      </Box>

      <Box className="question-card glow">
        <h3>How excited are you for our next year?</h3>
        <p className="subtitle">
          {values.future > 80
            ? "I’m already excited with you 💖"
            : "We’ll make it beautiful 🌸"}
        </p>

        <Slider
          value={values.future}
          onChange={updateValue("future")}
          onChangeCommitted={commit("future", 30, 70, false)}
          valueLabelDisplay="off"
          sx={green}
        />
      </Box>

      <button className="finish-btn" onClick={onSubmitclick}>
        Lock These Answers 💝
      </button>
    </div>
  );
};

const pink = { color: "#ff6fae" };
const purple = { color: "#a55eea" };
const blue = { color: "#54a0ff" };
const green = { color: "#2ed573" };
