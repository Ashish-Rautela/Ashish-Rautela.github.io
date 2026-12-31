import { useEffect, useRef, useState } from "react";
import { asset } from "../asset";

// Each track provides audio and strictly non-overlapping [start, end) lyric windows.
export const SONGS = [
  {
    id: "raataan",
    title: "Raataan Lambiyan",
    src: asset("audio/raataan_lambiyan.mp4"),
    sections: [
      {
        from: 0,
        to: 82,
        left: [
          { id: "r0-l1", text: "Teri meri galaan hogi mashoor", windows: [[22.5, 27]] },
          { id: "r0-l2", text: "Kithhe chaliye tu, kithhe chaliye…", windows: [[30, 35.5], [41.5, 47.5]] },
          { id: "r0-l3", text: "Kaatun kaise raatan O Sawre", windows: [[47.5, 53.5]] },
          { id: "r0-l4", text: "Kay raataan lambiyan lambiyan re", windows: [[59.5, 63], [67.5, 71]] },
        ],
        right: [
          { id: "r0-r1", text: "Karna kabhi tu mujhe nazron se door", windows: [[27, 30]] },
          { id: "r0-r2", text: "Jaanda hai dil yeh toh, jaandi hai tu", windows: [[35.5, 41.5]] },
          { id: "r0-r3", text: "Jiya nahin jaata sun bawre", windows: [[53.5, 59.5]] },
          { id: "r0-r4", text: "Katey tere sangya sangya re…", windows: [[63, 67.5], [71, 82]] },
        ],
      },
      {
        from: 82,
        to: 141,
        left: [
          { id: "r1-l1", text: "Cham cham ambran de tare kendey ne sajna", windows: [[83, 89.5]] },
          { id: "r1-l2", text: "Tere bina mera hove na guzara", windows: [[95.5, 101]] },
          { id: "r1-l3", text: "Kaatun kaise raatan O Sawre", windows: [[107.5, 113.5]] },
          { id: "r1-l4", text: "Kay raataan lambiyan lambiyan re", windows: [[122.5, 127]] },
        ],
        right: [
          { id: "r1-r1", text: "Tu hi chann mere is dil da, mann le ve sajna", windows: [[89.5, 95.5]] },
          { id: "r1-r2", text: "Chad ke na jaavin mainu, tu hi hai sahara", windows: [[101, 107.5]] },
          { id: "r1-r3", text: "Jiya nahin jaata sun bawre", windows: [[113.5, 119]] },
          { id: "r1-r4", text: "Katey tere sangya sangya re…", windows: [[119, 122.5], [127, 141]] },
        ],
      },
      {
        from: 141,
        to: 999,
        left: [
          { id: "r2-l1", text: "Teri meri galaan hogi mashoor", windows: [[142, 145.5]] },
          { id: "r2-l2", text: "Pichhe chaliye tere, pichhe chaliye", windows: [[148, 154], [160, 166]] },
          { id: "r2-l3", text: "Kaatun kaise raatan O Sawre", windows: [[166, 172]] },
          { id: "r2-l4", text: "Kay raataan lambiyan lambiyan re", windows: [[177.5, 180.5], [183.5, 186.5], [212, 215], [218, 221]] },
        ],
        right: [
          { id: "r2-r1", text: "Karna kabhi tu mainu nazron se durr", windows: [[145.5, 148]] },
          { id: "r2-r2", text: "Tere bina main na rahoon, mere bina tu", windows: [[154, 160]] },
          { id: "r2-r3", text: "Jiya nahin jaata sun bawre", windows: [[172, 177.5]] },
          { id: "r2-r4", text: "Katey tere sangya sangya re…", windows: [[180.5, 183.5], [186.5, 192], [215, 218], [221, 228]] },
        ],
      },
    ],
  },
  {
    id: "channa",
    title: "Channa Ve",
    src: asset("audio/channa_ve.mp4"),
    sections: [
      {
        from: 0,
        to: 88,
        left: [
          { id: "c0-l1", text: "Mere ranjhna…", windows: [[1, 10], [16, 25]] },
          { id: "c0-l2", text: "Soch ke teri baatein hum muskurane lage", windows: [[35.5, 41], [45.5, 51]] },
          { id: "c0-l3", text: "Kaisi teri khumari hai, hum gungunane lage", windows: [[55.5, 60.5]] },
          { id: "c0-l4", text: "Kuch toh hai tere mere darmiyan", windows: [[64.5, 70.5], [74.5, 80.5]] },
        ],
        right: [
          { id: "c0-r1", text: "Kyun dikhe mujhe tu sirhaane mere", windows: [[30.5, 35.5], [41, 45.5]] },
          { id: "c0-r2", text: "Dil se nikal ke aahein lafzon pe aane lage", windows: [[51, 55.5]] },
          { id: "c0-r3", text: "Channa ve, channa ve", windows: [[60.5, 64.5], [70.5, 74.5]] },
          { id: "c0-r4", text: "Kyun lage, channa ve…", windows: [[80.5, 88]] },
        ],
      },
      {
        from: 88,
        to: 999,
        left: [
          { id: "c1-l1", text: "Bhool gaya jag saara, tere naal pyaar ae", windows: [[105.5, 111], [120, 125]] },
          { id: "c1-l2", text: "Akhiyon mein dekho meri, teri hi pukaar ae", windows: [[130.5, 136]] },
          { id: "c1-l3", text: "Dil se nikal ke aahein lafzon pe aane lage", windows: [[141.5, 146.5]] },
          { id: "c1-l4", text: "Channa ve, channa ve", windows: [[151.5, 155.5], [162, 166], [172, 180]] },
        ],
        right: [
          { id: "c1-r1", text: "Saari saari raat mujhe tera intezaar ae", windows: [[111, 119.5], [125, 130.5]] },
          { id: "c1-r2", text: "Tu meri dua mein basey, itni si guhaar ae", windows: [[136, 141.5]] },
          { id: "c1-r3", text: "Kaisi teri khumari hai, hum gungunane lage", windows: [[146.5, 151.5]] },
          { id: "c1-r4", text: "Kuch toh hai tere mere darmiyan, kyun lage…", windows: [[155.5, 162], [166, 172]] },
        ],
      },
    ],
  },
];

// Shared soundtrack state lifted into App so music keeps playing across Slideshow <-> Ticket.
export function useReelMusic(active) {
  const [songId, setSongId] = useState(SONGS[0].id);
  const [songPlaying, setSongPlaying] = useState(false);
  const [songNeedsTap, setSongNeedsTap] = useState(false);
  const [songTime, setSongTime] = useState(0);
  const audioRef = useRef(null);
  const manualPauseRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.55;

    const onPlay = () => {
      setSongPlaying(true);
      setSongNeedsTap(false);
    };
    const onPause = () => setSongPlaying(false);
    const onTime = () => setSongTime(audio.currentTime);

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("timeupdate", onTime);
    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("timeupdate", onTime);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!active) {
      audio.pause();
      audio.currentTime = 0;
      setSongTime(0);
      manualPauseRef.current = false;
      setSongNeedsTap(false);
      return;
    }

    const tryStart = () => {
      if (manualPauseRef.current) return;
      audio.play().catch(() => setSongNeedsTap(true));
    };

    window.addEventListener("pointerdown", tryStart, { passive: true });
    window.addEventListener("keydown", tryStart);
    tryStart();

    return () => {
      window.removeEventListener("pointerdown", tryStart);
      window.removeEventListener("keydown", tryStart);
    };
  }, [active]);

  const toggleSong = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      manualPauseRef.current = false;
      audio.play().catch(() => setSongNeedsTap(true));
    } else {
      manualPauseRef.current = true;
      setSongNeedsTap(false);
      audio.pause();
    }
  };

  const selectSong = (nextId) => {
    if (nextId === songId) return;
    const nextSong = SONGS.find((s) => s.id === nextId);
    const audio = audioRef.current;
    manualPauseRef.current = false;
    setSongTime(0);
    setSongId(nextId);
    if (audio && nextSong) {
      audio.pause();
      audio.src = nextSong.src;
      audio.currentTime = 0;
      audio.load();
      audio.play().catch(() => setSongNeedsTap(true));
    }
  };

  const activeSong = SONGS.find((s) => s.id === songId) || SONGS[0];

  return {
    audioRef,
    activeSong,
    songId,
    songPlaying,
    songNeedsTap,
    songTime,
    toggleSong,
    selectSong,
  };
}

export function MusicBar({ music, visible }) {
  return (
    <>
      <audio
        ref={music.audioRef}
        src={SONGS[0].src}
        loop
        preload="auto"
      />
      {visible && (
        <div className="t27-music-bar" role="group" aria-label="Background music controls">
          <div className="t27-song-tabs">
            {SONGS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`t27-song-tab ${music.songId === s.id ? "is-selected" : ""}`}
                onClick={() => music.selectSong(s.id)}
              >
                ♪ {s.title}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`t27-music-pill ${music.songNeedsTap ? "is-attention" : ""}`}
            onClick={music.toggleSong}
            aria-label={music.songPlaying ? "Pause song" : "Play song"}
          >
            {music.songPlaying ? "🔊 Pause" : music.songNeedsTap ? "▶ Tap Play 💗" : "▶ Play"}
          </button>
        </div>
      )}
    </>
  );
}
