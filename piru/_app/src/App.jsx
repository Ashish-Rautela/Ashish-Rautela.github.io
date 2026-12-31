import { Link, Route, Routes, useLocation } from "react-router-dom";
import { PortalHome } from "./pages/PortalHome";
import { Year2026 } from "./pages/Year2026";
import { OurStory2026 } from "./pages/OurStory2026";
import { FunGame2026 } from "./pages/FunGame2026";
import { Letter2026 } from "./pages/Letter2026";
import { Slideshow2026 } from "./pages/Slideshow2026";
import { Ticket2027 } from "./pages/Ticket2027";
import { MusicBar, useReelMusic } from "./pages/songs2026";
import { Year2025Routes } from "./y2025/Year2025Routes";

export default function App() {
  const { pathname } = useLocation();
  const in2026Sub = pathname.startsWith("/2026/");
  const isFun = pathname === "/2026/fun";
  const inReel = pathname === "/2026/slideshow" || pathname === "/2026/ticket-2027";
  const music = useReelMusic(inReel);

  return (
    <>
      {pathname !== "/" && (
        <Link
          to={in2026Sub ? "/2026" : "/"}
          className={`piru-files-pill ${isFun ? "piru-files-pill--cream" : ""}`}
        >
          {in2026Sub ? "← 2026" : "🎀 Files"}
        </Link>
      )}
      <MusicBar music={music} visible={inReel} />
      <Routes>
        <Route path="/" element={<PortalHome />} />
        <Route path="/2025/*" element={<Year2025Routes />} />
        <Route path="/2026" element={<Year2026 />} />
        <Route path="/2026/our-story" element={<OurStory2026 />} />
        <Route path="/2026/fun" element={<FunGame2026 />} />
        <Route path="/2026/letter" element={<Letter2026 />} />
        <Route path="/2026/slideshow" element={<Slideshow2026 music={music} />} />
        <Route path="/2026/ticket-2027" element={<Ticket2027 />} />
      </Routes>
    </>
  );
}
