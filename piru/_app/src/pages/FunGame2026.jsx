import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { asset } from "../asset";
import { BEE_SPRITES, LEVELS, PALETTE } from "./jungleGameData";
import "./FunGame2026.css";

const VW = 480;
const VH = 270;
const SCALE = 2; // Render canvas at 960x540 for crisp 16-bit sprites & backgrounds
const PW = 16;
const PH = 24;
const GRAVITY = 960;
const JUMP_V = -350;
const BOUNCE_V = -475;
const MOVE_SPEED = 155;

function beep(audioCtxRef, muted, freq, dur = 0.09, type = "square", slideTo = null) {
  if (muted) return;
  try {
    if (!audioCtxRef.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtxRef.current = new Ctx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch {
    // Ignore blocked audio contexts cleanly.
  }
}

function drawMatrix(ctx, matrix, x, y, scale, flipX = false) {
  const cols = matrix[0].length;
  const rows = matrix.length;
  ctx.save();
  ctx.translate(Math.round(x + (flipX ? cols * scale : 0)), Math.round(y));
  if (flipX) ctx.scale(-1, 1);
  for (let r = 0; r < rows; r++) {
    const row = matrix[r];
    for (let c = 0; c < cols; c++) {
      const color = PALETTE[row[c]];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(c * scale, r * scale, scale, scale);
    }
  }
  ctx.restore();
}

function drawHeart(ctx, cx, cy, size, color = "#e75470") {
  ctx.fillStyle = color;
  const s = size;
  ctx.fillRect(cx - 2 * s, cy - s, s, s);
  ctx.fillRect(cx + s, cy - s, s, s);
  ctx.fillRect(cx - 3 * s, cy, 2 * s, s);
  ctx.fillRect(cx, cy, s, s);
  ctx.fillRect(cx + s, cy, 2 * s, s);
  ctx.fillRect(cx - 3 * s, cy + s, 6 * s, s);
  ctx.fillRect(cx - 2 * s, cy + 2 * s, 4 * s, s);
  ctx.fillRect(cx - s, cy + 3 * s, 2 * s, s);
  ctx.fillStyle = "#ffe5ec";
  ctx.fillRect(cx - 2 * s, cy, s * 0.8, s * 0.8);
}

const SHEET_FW = 96;
const SHEET_FH = 168;
const ENEMY_FW = 88;
const ENEMY_FH = 160;

// Draws frame from 8-frame character sprite sheet (0=idle, 1..4=walk, 5=jump, 6..7=wave)
function drawCharacterSprite(ctx, sheetImg, cx, bottomY, targetH, facing, mode, t, alpha = 1) {
  if (!sheetImg || !sheetImg.complete || sheetImg.naturalWidth === 0) return;
  const drawH = targetH;
  const drawW = drawH * (SHEET_FW / SHEET_FH);

  let frame = 0;
  let sy = 1;
  if (mode === "jump") {
    frame = 5;
  } else if (mode === "run") {
    frame = 1 + (Math.floor(t * 10) % 4);
  } else if (mode === "wave") {
    frame = 6 + (Math.floor(t * 3.5) % 2);
  } else {
    sy = 1 + Math.sin(t * 3) * 0.015;
  }

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "rgba(42, 27, 22, 0.24)";
  ctx.fillRect(Math.round(cx - 8), Math.round(bottomY - 1), 16, 2);

  ctx.translate(cx, bottomY + 1);
  ctx.scale(facing < 0 ? -1 : 1, sy);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(sheetImg, frame * SHEET_FW, 0, SHEET_FW, SHEET_FH, -drawW / 2, -drawH, drawW, drawH);
  ctx.restore();
}

function drawEnemyBoss(ctx, sheetImg, cx, bottomY, targetH, facing, t, squished = false) {
  if (!sheetImg || !sheetImg.complete || sheetImg.naturalWidth === 0) return;
  const drawH = targetH;
  const drawW = drawH * (ENEMY_FW / ENEMY_FH);
  const frame = squished ? 0 : 1 + (Math.floor(t * 8) % 4);

  ctx.save();
  ctx.fillStyle = "rgba(42, 27, 22, 0.24)";
  ctx.fillRect(Math.round(cx - 8), Math.round(bottomY - 1), 16, 2);
  ctx.translate(cx, bottomY + 1);
  ctx.scale(facing < 0 ? -1 : 1, squished ? 0.24 : 1);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(sheetImg, frame * ENEMY_FW, 0, ENEMY_FW, ENEMY_FH, -drawW / 2, -drawH, drawW, drawH);
  ctx.restore();
}

function drawDetailedPlatform(ctx, p, def) {
  const px = Math.round(p.x);
  const py = Math.round(p.y);
  const w = p.w;
  const h = p.h;

  if (p.kind === "wood" || p.kind === "leaf") {
    const isLeaf = p.kind === "leaf";
    ctx.fillStyle = "#3a2518";
    ctx.fillRect(px, py, w, h);
    ctx.fillStyle = isLeaf ? "#2d6a4f" : "#6f4528";
    ctx.fillRect(px + 1, py + 1, w - 2, h - 2);
    ctx.fillStyle = isLeaf ? "#52b788" : "#a87043";
    ctx.fillRect(px + 2, py + 2, w - 4, h - 5);
    ctx.fillStyle = isLeaf ? "#95d5b2" : "#d49b6a";
    ctx.fillRect(px + 2, py + 2, w - 4, 3);
    // Bamboo joints / rope lashings
    ctx.fillStyle = isLeaf ? "#b7e4c7" : "#f3d58d";
    for (let j = px + 14; j < px + w - 10; j += 24) {
      ctx.fillRect(j, py + 1, 2, h - 2);
    }
    return;
  }

  // Ground or mossy stone ledge with multi-shade pixel brick earth & lush overhanging grass
  ctx.fillStyle = "#3a2316";
  ctx.fillRect(px, py + 4, w, h - 4);
  ctx.fillStyle = def.dirt;
  ctx.fillRect(px + 1, py + 5, w - 2, h - 6);

  // Textured pixel pebbles & shading bands (clamped within platform height)
  ctx.fillStyle = def.dirtMid;
  for (let bx = px + 4; bx < px + w - 8; bx += 16) {
    if (h >= 18) ctx.fillRect(bx, py + 10, 8, Math.min(4, h - 12));
    if (h >= 28) ctx.fillRect(bx + 6, py + 20, 9, 5);
  }
  ctx.fillStyle = def.dirtDark;
  for (let bx = px + 8; bx < px + w - 6; bx += 14) {
    if (h >= 18) ctx.fillRect(bx, py + 12, 3, 2);
    if (h >= 28) ctx.fillRect(bx - 3, py + 23, 4, 2);
  }

  // 4-shade grassy turf cap with organic overhanging blades
  ctx.fillStyle = def.turfMid;
  ctx.fillRect(px, py + 1, w, 7);
  ctx.fillStyle = def.turf;
  ctx.fillRect(px + 1, py, w - 2, 5);
  ctx.fillStyle = def.turfLight;
  ctx.fillRect(px + 2, py, w - 4, 2);

  // Hanging grass teeth along the dirt edge + tiny butter-cream flowers
  for (let gx = px + 3; gx < px + w - 6; gx += 9) {
    const drop = (gx % 2 === 0) ? 4 : 2;
    ctx.fillStyle = def.turf;
    ctx.fillRect(gx, py + 6, 4, drop);
    ctx.fillStyle = def.turfMid;
    ctx.fillRect(gx + 1, py + 6 + drop, 2, 1);
  }
  for (let fx = px + 14; fx < px + w - 12; fx += 38) {
    ctx.fillStyle = "#40916c";
    ctx.fillRect(fx, py - 2, 2, 2);
    ctx.fillStyle = fx % 76 === 0 ? "#ff9ec4" : "#fff3b0";
    ctx.fillRect(fx - 1, py - 4, 4, 3);
    ctx.fillStyle = "#f4a261";
    ctx.fillRect(fx, py - 3, 2, 1);
  }
}

function makeLevelState(levelIdx) {
  const def = LEVELS[levelIdx];
  return {
    levelIdx,
    x: 34,
    y: 190,
    vx: 0,
    vy: 0,
    facing: 1,
    onGround: false,
    coyote: 0,
    jumpBuf: 0,
    invuln: 0,
    animT: 0,
    camX: 0,
    respawnX: 34,
    respawnY: 190,
    checkpointHit: false,
    ended: false,
    moving: def.moving.map((m) => ({ ...m, dir: 1, prevX: m.x })),
    enemies: def.enemies.map((e) => ({ ...e, dir: 1, alive: true, squishT: 0, baseY: e.y })),
    collectibles: def.collectibles.map((c) => ({ ...c, taken: false })),
    particles: [],
  };
}

export function FunGame2026() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const keysRef = useRef({ left: false, right: false, jump: false, jumpPressed: false });
  const imgsRef = useRef({});

  const [phase, setPhase] = useState("select"); // select | playing | cleared | gameover | won
  const [hero, setHero] = useState(null); // "ashu" | "piru"
  const [levelIdx, setLevelIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [muted, setMuted] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [giftClaimed, setGiftClaimed] = useState(false);

  const stateRef = useRef(null);
  const metaRef = useRef({ hero: "ashu", lives: 3, score: 0, muted: false, phase: "select" });
  metaRef.current = { hero: hero || "ashu", lives, score, muted, phase };

  const partnerName = hero === "piru" ? "Ashu" : "Piru";
  const heroName = hero === "piru" ? "Piru" : "Ashu";

  // Preload animated sprite sheets, 3 pixel jungle backgrounds, and decorative pixel flowers
  useEffect(() => {
    const entries = {
      ashu: "images/game/ashu_sheet.png",
      piru: "images/game/piru_sheet.png",
      enemyBoss: "images/game/enemy_boss_sheet.png",
      bg1: "images/game/bg_level1.png",
      bg2: "images/game/bg_level2.png",
      bg3: "images/game/bg_level3.png",
      sunflower: "images/flowers/sunflower.png",
      rose: "images/flowers/rose.png",
    };
    for (const [k, path] of Object.entries(entries)) {
      const im = new Image();
      im.src = asset(path);
      imgsRef.current[k] = im;
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const prevTitle = document.title;
    document.title = "Fun — Jungle Rescue 🎮";
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const startLevel = useCallback((idx, chosenHero, resetLives = false) => {
    keysRef.current = { left: false, right: false, jump: false, jumpPressed: false };
    if (chosenHero) {
      setHero(chosenHero);
      metaRef.current.hero = chosenHero;
    }
    setLevelIdx(idx);
    if (resetLives) {
      setLives(3);
      metaRef.current.lives = 3;
      setGiftOpen(false);
      setGiftClaimed(false);
    }
    stateRef.current = makeLevelState(idx);
    setPhase("playing");
  }, []);

  const handleChoose = (choice) => {
    beep(audioRef, muted, 520, 0.08, "square", 780);
    setScore(0);
    startLevel(0, choice, true);
  };

  useEffect(() => {
    if (phase !== "playing") return;
    const onDown = (e) => {
      if (["ArrowLeft", "ArrowRight", "ArrowUp", " ", "KeyA", "KeyD", "KeyW"].includes(e.key) ||
          ["ArrowLeft", "ArrowRight", "ArrowUp", "Space", "KeyA", "KeyD", "KeyW"].includes(e.code)) {
        e.preventDefault();
      }
      if (e.code === "ArrowLeft" || e.code === "KeyA") keysRef.current.left = true;
      if (e.code === "ArrowRight" || e.code === "KeyD") keysRef.current.right = true;
      if (e.code === "ArrowUp" || e.code === "KeyW" || e.code === "Space") {
        if (!keysRef.current.jump) keysRef.current.jumpPressed = true;
        keysRef.current.jump = true;
      }
    };
    const onUp = (e) => {
      if (e.code === "ArrowLeft" || e.code === "KeyA") keysRef.current.left = false;
      if (e.code === "ArrowRight" || e.code === "KeyD") keysRef.current.right = false;
      if (e.code === "ArrowUp" || e.code === "KeyW" || e.code === "Space") keysRef.current.jump = false;
    };
    const onBlur = () => {
      keysRef.current = { left: false, right: false, jump: false, jumpPressed: false };
    };
    window.addEventListener("keydown", onDown, { passive: false });
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
      keysRef.current = { left: false, right: false, jump: false, jumpPressed: false };
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "playing") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf = 0;
    let last = performance.now();

    const spawnBurst = (st, cx, cy, color, count = 8) => {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count;
        st.particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * (40 + Math.random() * 55),
          vy: Math.sin(ang) * (40 + Math.random() * 55) - 30,
          life: 0.55,
          color,
        });
      }
    };

    const hurtPlayer = (st) => {
      if (st.invuln > 0 || st.ended) return;
      beep(audioRef, metaRef.current.muted, 240, 0.16, "sawtooth", 110);
      spawnBurst(st, st.x + PW / 2, st.y + PH / 2, "#e75470", 10);
      const nextLives = metaRef.current.lives - 1;
      metaRef.current.lives = nextLives;
      setLives(nextLives);
      if (nextLives <= 0) {
        st.ended = true;
        setPhase("gameover");
        return;
      }
      st.x = st.respawnX;
      st.y = st.respawnY;
      st.vx = 0;
      st.vy = 0;
      st.invuln = 1.4;
    };

    const step = (now) => {
      const dt = Math.max(0, Math.min(0.035, (now - last) / 1000));
      last = now;
      const st = stateRef.current;
      const def = LEVELS[st.levelIdx];
      const keys = keysRef.current;

      st.animT += dt;
      if (st.invuln > 0) st.invuln = Math.max(0, st.invuln - dt);

      for (const m of st.moving) {
        m.prevX = m.x;
        m.x += m.dir * m.speed * dt;
        if (m.x <= m.minX) {
          m.x = m.minX;
          m.dir = 1;
        } else if (m.x >= m.maxX) {
          m.x = m.maxX;
          m.dir = -1;
        }
      }

      const moveDir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      st.vx = moveDir * MOVE_SPEED;
      if (moveDir !== 0) st.facing = moveDir;

      if (st.onGround) st.coyote = 0.1;
      else st.coyote = Math.max(0, st.coyote - dt);

      if (keys.jumpPressed) {
        st.jumpBuf = 0.11;
        keys.jumpPressed = false;
      } else {
        st.jumpBuf = Math.max(0, st.jumpBuf - dt);
      }

      if (st.jumpBuf > 0 && st.coyote > 0) {
        st.vy = JUMP_V;
        st.onGround = false;
        st.coyote = 0;
        st.jumpBuf = 0;
        beep(audioRef, metaRef.current.muted, 380, 0.1, "square", 640);
      }

      st.vy = Math.min(540, st.vy + GRAVITY * dt);

      const allPlatforms = [
        ...def.platforms,
        ...st.moving.map((m) => ({ x: m.x, y: m.y, w: m.w, h: 14, kind: "leaf", dx: m.x - m.prevX })),
      ];

      st.x = Math.max(0, Math.min(def.width - PW, st.x + st.vx * dt));
      for (const p of allPlatforms) {
        if (st.x + PW > p.x && st.x < p.x + p.w && st.y + PH > p.y + 2 && st.y < p.y + p.h - 2) {
          if (st.vx > 0) st.x = p.x - PW;
          else if (st.vx < 0) st.x = p.x + p.w;
        }
      }

      const prevBottom = st.y + PH;
      st.y += st.vy * dt;
      st.onGround = false;
      for (const p of allPlatforms) {
        if (st.x + PW > p.x + 2 && st.x < p.x + p.w - 2) {
          if (st.vy >= 0 && prevBottom <= p.y + 6 && st.y + PH >= p.y) {
            st.y = p.y - PH;
            st.vy = 0;
            st.onGround = true;
            if (p.dx) st.x += p.dx;
          } else if (st.vy < 0 && st.y <= p.y + p.h && st.y + PH > p.y + p.h) {
            st.y = p.y + p.h;
            st.vy = 0;
          }
        }
      }

      if (st.y > VH + 18) {
        hurtPlayer(st);
        if (st.ended) return;
      }

      for (const sp of def.springs) {
        if (st.x + PW > sp.x && st.x < sp.x + 18 && st.y + PH >= sp.y && st.y + PH <= sp.y + 14 && st.vy >= 0) {
          st.vy = BOUNCE_V;
          st.onGround = false;
          beep(audioRef, metaRef.current.muted, 420, 0.14, "triangle", 860);
          spawnBurst(st, sp.x + 9, sp.y, "#ff9ec4", 6);
        }
      }

      for (const sk of def.spikes) {
        if (st.x + PW - 3 > sk.x && st.x + 3 < sk.x + sk.w && st.y + PH > sk.y + 2 && st.y < sk.y + 12) {
          hurtPlayer(st);
          if (st.ended) return;
        }
      }

      if (!st.checkpointHit && st.x >= def.checkpointX) {
        st.checkpointHit = true;
        st.respawnX = def.checkpointX;
        st.respawnY = 190;
        beep(audioRef, metaRef.current.muted, 580, 0.12, "triangle", 880);
        spawnBurst(st, def.checkpointX + 6, 210, "#ffd166", 10);
      }

      for (const c of st.collectibles) {
        if (c.taken) continue;
        if (st.x + PW > c.x - 4 && st.x < c.x + 14 && st.y + PH > c.y - 4 && st.y < c.y + 14) {
          c.taken = true;
          if (c.kind === "heart") {
            setLives((lv) => Math.min(3, lv + 1));
            setScore((sc) => sc + 25);
            beep(audioRef, metaRef.current.muted, 660, 0.14, "triangle", 990);
            spawnBurst(st, c.x + 5, c.y + 5, "#e75470", 8);
          } else {
            setScore((sc) => sc + 10);
            beep(audioRef, metaRef.current.muted, 720, 0.07, "square", 980);
            spawnBurst(st, c.x + 5, c.y + 5, "#ffd166", 6);
          }
        }
      }

      for (const e of st.enemies) {
        if (!e.alive) {
          if (e.squishT > 0) e.squishT = Math.max(0, e.squishT - dt);
          continue;
        }
        e.x += e.dir * e.speed * dt;
        if (e.x <= e.minX) {
          e.x = e.minX;
          e.dir = 1;
        } else if (e.x >= e.maxX) {
          e.x = e.maxX;
          e.dir = -1;
        }
        if (e.type === "bee") {
          e.y = e.baseY + Math.sin(st.animT * 4 + e.x * 0.04) * 8;
        }

        const isBee = e.type === "bee";
        const ew = 16;
        const eh = isBee ? 12 : 26;
        const ey = isBee ? e.y : e.y + 12 - eh;
        if (st.x + PW > e.x + 2 && st.x < e.x + ew - 2 && st.y + PH > ey + 2 && st.y < ey + eh) {
          if (st.vy > 0 && st.y + PH - st.vy * dt <= ey + 10) {
            e.alive = false;
            e.squishT = 0.35;
            st.vy = -260;
            setScore((sc) => sc + 20);
            beep(audioRef, metaRef.current.muted, 300, 0.09, "square", 560);
            spawnBurst(st, e.x + 8, ey + 6, "#ffeaa7", 8);
          } else {
            hurtPlayer(st);
            if (st.ended) return;
          }
        }
      }

      if (Math.abs(st.x + PW / 2 - def.goalX) < 22 && Math.abs(st.y + PH - def.goalY) < 30) {
        st.ended = true;
        beep(audioRef, metaRef.current.muted, 523, 0.12, "triangle", 784);
        setTimeout(() => beep(audioRef, metaRef.current.muted, 784, 0.18, "triangle", 1046), 110);
        setScore((sc) => sc + 50);
        setPhase(st.levelIdx === LEVELS.length - 1 ? "won" : "cleared");
        return;
      }

      st.particles = st.particles.filter((pt) => {
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 260 * dt;
        pt.life -= dt;
        return pt.life > 0;
      });

      const targetCam = Math.max(0, Math.min(def.width - VW, st.x - VW * 0.36));
      st.camX += (targetCam - st.camX) * Math.min(1, dt * 8);

      // ===== 1. HIGH-RES 16-BIT PIXEL PARALLAX BACKGROUND (960x540) =====
      ctx.imageSmoothingEnabled = false;
      const bgImg = imgsRef.current[`bg${def.id}`];
      const bufW = VW * SCALE;
      const bufH = VH * SCALE;
      if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
        // Mirror-tile horizontally so scrolling is 100% seamless with zero edges
        const scroll = Math.round(st.camX * 0.35 * SCALE) % (bufW * 2);
        const drawMirrored = (xPos, flipped) => {
          ctx.save();
          ctx.translate(xPos + (flipped ? bufW : 0), 0);
          if (flipped) ctx.scale(-1, 1);
          ctx.drawImage(bgImg, 0, 0, bufW, bufH);
          ctx.restore();
        };
        drawMirrored(-scroll, false);
        drawMirrored(bufW - scroll, true);
        drawMirrored(bufW * 2 - scroll, false);
      } else {
        ctx.fillStyle = "#fff7d6";
        ctx.fillRect(0, 0, bufW, bufH);
      }

      // ===== 2. FOREGROUND PIXEL WORLD AT 2X SCALE =====
      ctx.save();
      ctx.scale(SCALE, SCALE);
      ctx.translate(-Math.round(st.camX), 0);

      // Warm glowing jungle fireflies / sun motes
      for (let i = 0; i < 16; i++) {
        const fx = ((i * 170 + Math.sin(st.animT * 1.4 + i) * 18) % def.width);
        const fy = 60 + ((i * 47) % 135) + Math.cos(st.animT * 2 + i) * 6;
        if (fx < st.camX - 10 || fx > st.camX + VW + 10) continue;
        ctx.fillStyle = def.fireflyColor;
        ctx.fillRect(Math.round(fx), Math.round(fy), 2, 2);
      }

      // Sparkling water at pit level
      ctx.fillStyle = def.water;
      ctx.fillRect(Math.round(st.camX), 252, VW + 8, 18);
      ctx.fillStyle = "rgba(255, 250, 224, 0.52)";
      for (let wx = Math.floor(st.camX / 24) * 24; wx < st.camX + VW + 24; wx += 24) {
        ctx.fillRect(wx + (Math.floor(st.animT * 6) % 10), 255, 11, 2);
      }

      // Detailed pixel-art platforms
      for (const p of allPlatforms) {
        if (p.x + p.w < st.camX - 12 || p.x > st.camX + VW + 12) continue;
        drawDetailedPlatform(ctx, p, def);
      }

      // Checkpoint heart flag
      ctx.fillStyle = "#5e3821";
      ctx.fillRect(def.checkpointX - 1, 198, 4, 36);
      ctx.fillStyle = "#fff8dc";
      ctx.fillRect(def.checkpointX, 198, 2, 36);
      drawHeart(ctx, def.checkpointX + 10, 202, 2, st.checkpointHit ? "#e75470" : "#ffd166");

      // Bouncy pink jungle mushrooms
      for (const sp of def.springs) {
        ctx.fillStyle = "#3a2316";
        ctx.fillRect(sp.x + 5, sp.y + 6, 8, 6);
        ctx.fillStyle = "#fff8e7";
        ctx.fillRect(sp.x + 6, sp.y + 6, 6, 6);
        ctx.fillStyle = "#c9184a";
        ctx.fillRect(sp.x, sp.y + 1, 18, 6);
        ctx.fillStyle = "#ff5d9e";
        ctx.fillRect(sp.x + 1, sp.y, 16, 5);
        ctx.fillStyle = "#fff8dc";
        ctx.fillRect(sp.x + 4, sp.y + 2, 3, 2);
        ctx.fillRect(sp.x + 11, sp.y + 2, 3, 2);
      }

      // Spiky coral thorns
      for (const sk of def.spikes) {
        for (let sx = sk.x; sx < sk.x + sk.w; sx += 8) {
          ctx.fillStyle = "#6b1d2f";
          ctx.fillRect(sx + 1, sk.y + 2, 6, 10);
          ctx.fillStyle = "#e63946";
          ctx.fillRect(sx + 2, sk.y + 1, 4, 10);
          ctx.fillRect(sx + 3, sk.y, 2, 12);
          ctx.fillStyle = "#ffd6de";
          ctx.fillRect(sx + 3, sk.y + 2, 1, 4);
        }
      }

      // Collectibles (berries & hearts)
      for (const c of st.collectibles) {
        if (c.taken) continue;
        const bob = Math.round(Math.sin(st.animT * 5 + c.x * 0.05) * 2);
        if (c.kind === "heart") {
          drawHeart(ctx, c.x + 5, c.y + bob + 3, 2, "#e75470");
        } else {
          ctx.fillStyle = "#2d6a4f";
          ctx.fillRect(c.x + 2, c.y + bob - 2, 6, 3);
          ctx.fillStyle = "#e63946";
          ctx.fillRect(c.x + 1, c.y + bob + 1, 8, 8);
          ctx.fillStyle = "#ffb3c1";
          ctx.fillRect(c.x + 3, c.y + bob + 2, 2, 2);
          ctx.fillStyle = "#fff3b0";
          ctx.fillRect(c.x + 6, c.y + bob + 5, 1, 1);
        }
      }

      // Enemies
      for (const e of st.enemies) {
        if (!e.alive) {
          if (e.squishT > 0) {
            if (e.type === "slime") {
              drawEnemyBoss(ctx, imgsRef.current.enemyBoss, e.x + 8, e.y + 12, 38, e.dir, st.animT, true);
            } else {
              ctx.fillStyle = "#ffd166";
              ctx.fillRect(Math.round(e.x), Math.round(e.y + 8), 16, 4);
            }
          }
          continue;
        }
        const f = Math.floor(st.animT * 6) % 2;
        if (e.type === "slime") {
          drawEnemyBoss(ctx, imgsRef.current.enemyBoss, e.x + 8, e.y + 12, 38, e.dir, st.animT, false);
        } else {
          drawMatrix(ctx, BEE_SPRITES[f], e.x, e.y, 1.15, e.dir < 0);
        }
      }

      // Goal Flower Arch & Waiting Partner (high-res pixel sprite!)
      const gx = def.goalX;
      const gy = def.goalY;
      ctx.fillStyle = "#5e3821";
      ctx.fillRect(gx - 26, gy - 52, 6, 52);
      ctx.fillRect(gx + 20, gy - 52, 6, 52);
      ctx.fillStyle = "#8d5b3e";
      ctx.fillRect(gx - 25, gy - 52, 3, 52);
      ctx.fillRect(gx + 21, gy - 52, 3, 52);
      ctx.fillStyle = "#3a7d44";
      ctx.fillRect(gx - 30, gy - 58, 60, 10);
      ctx.fillStyle = "#66bb6a";
      ctx.fillRect(gx - 28, gy - 58, 56, 5);

      const sunImg = imgsRef.current.sunflower;
      const roseImg = imgsRef.current.rose;
      if (sunImg && sunImg.complete && sunImg.naturalWidth > 0) {
        ctx.drawImage(sunImg, gx - 34, gy - 72, 18, 22);
      }
      if (roseImg && roseImg.complete && roseImg.naturalWidth > 0) {
        ctx.drawImage(roseImg, gx + 16, gy - 70, 18, 22);
      }

      drawHeart(ctx, gx, gy - 64 + Math.round(Math.sin(st.animT * 4) * 2), 2, "#e75470");

      const partnerImg = metaRef.current.hero === "piru" ? imgsRef.current.ashu : imgsRef.current.piru;
      drawCharacterSprite(ctx, partnerImg, gx, gy, 46, -1, "wave", st.animT, 1);

      // Player animated sprite (flashes translucent when invulnerable, never invisible)
      const heroImg = metaRef.current.hero === "piru" ? imgsRef.current.piru : imgsRef.current.ashu;
      const mode = !st.onGround ? "jump" : Math.abs(st.vx) > 5 ? "run" : "idle";
      const alpha = st.invuln > 0 && Math.floor(st.animT * 14) % 2 === 0 ? 0.45 : 1;
      drawCharacterSprite(ctx, heroImg, st.x + PW / 2, st.y + PH, 46, st.facing, mode, st.animT, alpha);

      for (const pt of st.particles) {
        ctx.fillStyle = pt.color;
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), 3, 3);
      }

      ctx.restore();
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const setTouchKey = (key, down) => (e) => {
    e.preventDefault();
    if (key === "jump" && down && !keysRef.current.jump) {
      keysRef.current.jumpPressed = true;
    }
    keysRef.current[key] = down;
  };

  const curLevel = LEVELS[levelIdx];

  return (
    <div className="fun-page">
      {phase === "select" && (
        <div className="fun-select-wrap">
          <div className="fun-badge">🌿 Jungle Rescue · 3 Levels</div>
          <h1 className="fun-title">Wanna Play? 🎮</h1>
          <p className="fun-subtitle">Choose the character you wanna play:</p>

          <div className="fun-char-grid">
            <button type="button" className="fun-char-card" onClick={() => handleChoose("ashu")}>
              <div className="fun-avatar-ring">
                <img src={asset("images/game/ashu_card.png")} alt="Ashu" draggable="false" />
              </div>
              <h2>Ashu</h2>
              <p>Jump through the jungle to save Piru 💗</p>
              <span className="fun-play-pill">Play as Ashu →</span>
            </button>

            <button type="button" className="fun-char-card" onClick={() => handleChoose("piru")}>
              <div className="fun-avatar-ring fun-avatar-ring--warm">
                <img src={asset("images/game/piru_card.png")} alt="Piru" draggable="false" />
              </div>
              <h2>Piru</h2>
              <p>Jump through the jungle to save Ashu 💗</p>
              <span className="fun-play-pill">Play as Piru →</span>
            </button>
          </div>

          <p className="fun-controls-hint">
            Move: <strong>← →</strong> or <strong>A D</strong> · Jump: <strong>Space / W / ↑</strong> · Stomp slimes &amp; bees from above!
          </p>
        </div>
      )}

      {phase !== "select" && (
        <div className="fun-arena">
          <div className="fun-hud">
            <div className="fun-hud-left">
              <span className="fun-hearts" aria-label={`${lives} lives`}>
                {"❤️".repeat(Math.max(0, lives))}
                {"🤍".repeat(Math.max(0, 3 - lives))}
              </span>
              <span className="fun-level-pill">
                Lv {curLevel.id}/3 · {curLevel.name}
              </span>
            </div>

            <div className="fun-hud-right">
              <span className="fun-score-pill">🍓 {score}</span>
              <span className="fun-mission-pill">Save {partnerName} 💗</span>
              <button
                type="button"
                className="fun-icon-btn"
                onClick={(e) => {
                  e.currentTarget.blur();
                  setMuted((m) => !m);
                }}
                title={muted ? "Unmute" : "Mute"}
              >
                {muted ? "🔇" : "🔊"}
              </button>
              <button
                type="button"
                className="fun-icon-btn"
                onClick={(e) => {
                  e.currentTarget.blur();
                  startLevel(levelIdx, hero, true);
                }}
                title="Restart level"
              >
                ↺
              </button>
              <button
                type="button"
                className="fun-icon-btn"
                onClick={(e) => {
                  e.currentTarget.blur();
                  setPhase("select");
                }}
                title="Switch character"
              >
                ⇄
              </button>
            </div>
          </div>

          <div className="fun-stage">
            <canvas ref={canvasRef} width={VW * SCALE} height={VH * SCALE} className="fun-canvas" />

            {phase === "cleared" && (
              <div className="fun-overlay">
                <div className="fun-modal">
                  <div className="fun-postcard">
                    <img src={asset(curLevel.postcard)} alt={curLevel.postcardNote} />
                  </div>
                  <h2>Level {curLevel.id} Clear! 💗</h2>
                  <p>
                    {heroName} reached {partnerName}! Unlocked: <em>{curLevel.postcardNote}</em>
                  </p>
                  <button
                    type="button"
                    className="fun-primary-btn"
                    onClick={() => startLevel(levelIdx + 1, hero, false)}
                  >
                    Next Level ({levelIdx + 2}/3) →
                  </button>
                </div>
              </div>
            )}

            {phase === "gameover" && (
              <div className="fun-overlay">
                <div className="fun-modal">
                  <h2>Oops! Out of Hearts 💔</h2>
                  <p>{partnerName} is still waiting in {curLevel.name}!</p>
                  <div className="fun-modal-actions">
                    <button
                      type="button"
                      className="fun-primary-btn"
                      onClick={() => startLevel(levelIdx, hero, true)}
                    >
                      Try Level {curLevel.id} Again ↺
                    </button>
                    <button
                      type="button"
                      className="fun-secondary-btn"
                      onClick={() => setPhase("select")}
                    >
                      Switch Character
                    </button>
                  </div>
                </div>
              </div>
            )}

            {phase === "won" && (
              <div className="fun-overlay">
                <div className="fun-modal fun-modal--win">
                  {!giftOpen ? (
                    <>
                      <img
                        src={asset("images/2026_hug.png")}
                        alt="Reunited"
                        className="fun-win-hug"
                      />
                      <h2>{heroName} Saved {partnerName}! 🎉💗</h2>
                      <p>
                        All 3 jungle levels cleared with <strong>{score}</strong> points!
                        <br />
                        {partnerName} has a little surprise waiting for you:
                      </p>
                      <button
                        type="button"
                        className="fun-gift-box"
                        onClick={() => {
                          beep(audioRef, muted, 523, 0.1, "triangle", 784);
                          setTimeout(() => beep(audioRef, muted, 784, 0.16, "triangle", 1046), 95);
                          setGiftOpen(true);
                        }}
                      >
                        <span className="fun-gift-lid" aria-hidden="true">🎀</span>
                        <span className="fun-gift-icon" aria-hidden="true">🎁</span>
                        <span className="fun-gift-label">Tap to Open Your Gift!</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="fun-voucher">
                        <div className="fun-voucher-head">
                          <img src={asset("images/rose.png")} alt="Bouquet" className="fun-voucher-rose" />
                          <div>
                            <span className="fun-voucher-kicker">RESCUE REWARD VOUCHER</span>
                            <h3>For {heroName}, From {partnerName} 💗</h3>
                          </div>
                        </div>
                        <ul className="fun-voucher-perks">
                          <li>🍫 Unlimited warm hugs &amp; your favorite treat</li>
                          <li>🌹 One sweet date night — redeemable anytime</li>
                          <li>✨ All 3 unlocked pixel memories below</li>
                        </ul>
                        <button
                          type="button"
                          className={`fun-claim-btn ${giftClaimed ? "claimed" : ""}`}
                          onClick={() => {
                            if (!giftClaimed) {
                              beep(audioRef, muted, 660, 0.12, "triangle", 990);
                              setGiftClaimed(true);
                            }
                          }}
                        >
                          {giftClaimed ? "Claimed ✓ Forever Valid 💝" : "Claim This Gift 💝"}
                        </button>
                      </div>

                      <div className="fun-win-postcards">
                        {LEVELS.map((lv) => (
                          <img key={lv.id} src={asset(lv.postcard)} alt={lv.postcardNote} />
                        ))}
                      </div>
                    </>
                  )}

                  <div className="fun-modal-actions">
                    <button
                      type="button"
                      className="fun-primary-btn"
                      onClick={() => {
                        setScore(0);
                        startLevel(0, hero, true);
                      }}
                    >
                      Play Again ↺
                    </button>
                    <button
                      type="button"
                      className="fun-secondary-btn"
                      onClick={() => setPhase("select")}
                    >
                      Switch Character
                    </button>
                    <button
                      type="button"
                      className="fun-secondary-btn"
                      onClick={() => navigate("/2026")}
                    >
                      Back to 2026
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="fun-touch-bar">
            <div className="fun-dpad">
              <button
                type="button"
                className="fun-pad-btn"
                onPointerDown={setTouchKey("left", true)}
                onPointerUp={setTouchKey("left", false)}
                onPointerLeave={setTouchKey("left", false)}
                onPointerCancel={setTouchKey("left", false)}
              >
                ◀
              </button>
              <button
                type="button"
                className="fun-pad-btn"
                onPointerDown={setTouchKey("right", true)}
                onPointerUp={setTouchKey("right", false)}
                onPointerLeave={setTouchKey("right", false)}
                onPointerCancel={setTouchKey("right", false)}
              >
                ▶
              </button>
            </div>
            <button
              type="button"
              className="fun-pad-btn fun-pad-jump"
              onPointerDown={setTouchKey("jump", true)}
              onPointerUp={setTouchKey("jump", false)}
              onPointerLeave={setTouchKey("jump", false)}
              onPointerCancel={setTouchKey("jump", false)}
            >
              JUMP ⬆
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
