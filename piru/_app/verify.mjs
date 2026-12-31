import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const appDir = resolve(".");
const piruDir = resolve("..");

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

// 1. Verify every asset("...") call points to an existing file in ../
const assetRefs = new Set();
for (const file of walk(join(appDir, "src"))) {
  if (!/\.(js|jsx)$/.test(file)) continue;
  const src = readFileSync(file, "utf8");
  for (const m of src.matchAll(/asset\(["']([^"']+)["']\)/g)) {
    assetRefs.add(decodeURI(m[1]).replace(/^\.?\//, ""));
  }
}
const missingAssets = [...assetRefs].filter((rel) => !existsSync(join(piruDir, rel)));
if (missingAssets.length) throw new Error(`Missing assets: ${missingAssets.join(", ")}`);

// 2. Verify built ../index.html references /piru/assets/* files that exist on disk
const html = readFileSync(join(piruDir, "index.html"), "utf8");
const bundles = [...html.matchAll(/\/piru\/(assets\/[^"']+)/g)].map((m) => m[1]);
if (bundles.length < 2) throw new Error("Built index.html missing /piru/assets/* references");
const missingBundles = bundles.filter((rel) => !existsSync(join(piruDir, rel)));
if (missingBundles.length) throw new Error(`Missing build bundles: ${missingBundles.join(", ")}`);

console.log(`OK: ${assetRefs.size} assets and ${bundles.length} build bundles verified.`);

// 3. Verify every jungle level, background, postcard asset, and pixel sprite matrix
const { LEVELS, BEE_SPRITES, PALETTE } = await import("./src/pages/jungleGameData.js");
if (LEVELS.length !== 3) throw new Error(`Expected 3 levels, found ${LEVELS.length}`);
for (const reqImg of ["images/game/ashu_sheet.png", "images/game/piru_sheet.png", "images/game/enemy_boss_sheet.png"]) {
  if (!existsSync(join(piruDir, reqImg))) throw new Error(`Missing sprite: ${reqImg}`);
}
for (const lv of LEVELS) {
  if (!existsSync(join(piruDir, lv.bg))) throw new Error(`Missing bg: ${lv.bg}`);
  if (!existsSync(join(piruDir, lv.postcard))) throw new Error(`Missing postcard: ${lv.postcard}`);
  const goalGround = lv.platforms.some((p) => lv.goalX >= p.x && lv.goalX <= p.x + p.w && lv.goalY === p.y);
  if (!goalGround) throw new Error(`Level ${lv.id} goal not standing on platform`);
}
for (const mat of BEE_SPRITES) {
  const w = mat[0].length;
  for (const row of mat) {
    if (row.length !== w) throw new Error(`Ragged sprite row width ${row.length} != ${w}`);
    for (const ch of row) if (!(ch in PALETTE)) throw new Error(`Unknown palette key: ${ch}`);
  }
}
console.log(`OK: ${LEVELS.length} jungle levels, backgrounds, and sprites verified.`);

// 4. Verify Slideshow2026 includes every photo in 2026_images/
const slideshowSrc = readFileSync(join(appDir, "src/pages/Slideshow2026.jsx"), "utf8");
const photos2026 = readdirSync(join(piruDir, "2026_images")).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
const missingSlides = photos2026.filter((f) => !slideshowSrc.includes(f));
if (missingSlides.length) throw new Error(`Slideshow2026 missing 2026_images: ${missingSlides.join(", ")}`);
console.log(`OK: ${photos2026.length} slideshow photos in Slideshow2026 verified.`);
