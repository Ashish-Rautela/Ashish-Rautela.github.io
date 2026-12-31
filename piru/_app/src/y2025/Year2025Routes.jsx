import { Route, Routes } from "react-router-dom";
import { Home2025 } from "./pages/Home";
import { Second } from "./pages/Second";
import { End } from "./pages/End";
import { Bouquet } from "./pages/end_pages/Bouquet";
import { Us } from "./pages/end_pages/Us";
import { MySunflower } from "./pages/end_pages/MySunflower";
import { Ticket2026 } from "./pages/end_pages/Ticket2026";
import { LoveLetter } from "./pages/end_pages/LoveLetter";

export function Year2025Routes() {
  return (
    <Routes>
      <Route path="/" element={<Home2025 />} />
      <Route path="/second" element={<Second />} />
      <Route path="/end" element={<End />} />
      <Route path="/bouquet" element={<Bouquet />} />
      <Route path="/us" element={<Us />} />
      <Route path="/sunflower" element={<MySunflower />} />
      <Route path="/ticket" element={<Ticket2026 />} />
      <Route path="/letter" element={<LoveLetter />} />
    </Routes>
  );
}
