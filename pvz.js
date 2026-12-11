/* =========================================================================
   PLANTZ vs ZOMBOZ — Bootleg 2D PvZ Engine (100% Self-Contained Canvas)
   ========================================================================= */
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const W = canvas.width;  // 980
const H = canvas.height; // 560

// Lawn Grid Constants (5 lanes x 9 columns)
const ROWS = 5;
const COLS = 9;
const GRID_X = 124;
const GRID_Y = 76;
const CELL_W = 86;
const CELL_H = 86;

// Plant Definitions
const PLANT_TYPES = [
  {
    id: "sunbud",
    name: "Sunbud",
    emoji: "🌻",
    cost: 50,
    cooldown: 5.5,
    hp: 100,
    hotkey: "1",
    desc: "Generates +25 sun every 10.5s",
  },
  {
    id: "peaguy",
    name: "Pea Guy",
    emoji: "🟢",
    cost: 100,
    cooldown: 4.5,
    hp: 100,
    hotkey: "2",
    desc: "Fires green peas (25 dmg)",
  },
  {
    id: "snowpea",
    name: "Snow Pea",
    emoji: "❄️",
    cost: 175,
    cooldown: 6.5,
    hp: 100,
    hotkey: "3",
    desc: "Fires icy peas that slow Zomboz by 50%",
  },
  {
    id: "nutwall",
    name: "Nut Wall",
    emoji: "🥜",
    cost: 50,
    cooldown: 13,
    hp: 680,
    hotkey: "4",
    desc: "High-HP shield that blocks Zomboz",
  },
  {
    id: "cherryboom",
    name: "Cherry Boom",
    emoji: "🍒",
    cost: 150,
    cooldown: 20,
    hp: 999,
    hotkey: "5",
    desc: "Explodes in a 3x3 area for massive damage",
  },
  {
    id: "doublepea",
    name: "Double Pea",
    emoji: "🔫",
    cost: 200,
    cooldown: 7,
    hp: 110,
    hotkey: "6",
    desc: "Fires 2 peas every volley",
  },
];

// Zombie Definitions
const ZOMBIE_TYPES = {
  basic: {
    name: "Basic Zombo",
    hp: 125,
    armorHp: 0,
    speed: 20,
    dps: 22,
    scale: 1,
    shirt: "#6b4f3a",
    skin: "#7cb369",
  },
  cone: {
    name: "Conehead",
    hp: 125,
    armorHp: 160,
    speed: 19.5,
    dps: 22,
    scale: 1,
    shirt: "#5b4a68",
    skin: "#7cb369",
  },
  bucket: {
    name: "Buckethead",
    hp: 125,
    armorHp: 415,
    speed: 18.5,
    dps: 24,
    scale: 1.02,
    shirt: "#374151",
    skin: "#74a862",
  },
  runner: {
    name: "Sprinter Zombo",
    hp: 145,
    armorHp: 0,
    speed: 41,
    dps: 26,
    scale: 0.96,
    shirt: "#dc2626",
    skin: "#84cc16",
  },
  garg: {
    name: "Big Boi Zombo",
    hp: 1250,
    armorHp: 0,
    speed: 13.5,
    dps: 90,
    scale: 1.38,
    shirt: "#312e81",
    skin: "#65a30d",
  },
};

// 10 Handcrafted Waves
const WAVES = [
  { label: "Wave 1", list: ["basic", "basic", "basic", "basic"], gap: 5.5 },
  { label: "Wave 2", list: ["basic", "basic", "cone", "basic", "basic", "basic"], gap: 4.8 },
  { label: "Wave 3", list: ["basic", "cone", "basic", "cone", "basic", "cone", "basic", "basic"], gap: 4.2 },
  { label: "Wave 4", list: ["basic", "runner", "cone", "basic", "cone", "runner", "cone", "basic", "basic"], gap: 3.8 },
  {
    label: "Wave 5 — HUGE WAVE!",
    huge: true,
    list: ["basic", "cone", "basic", "bucket", "runner", "cone", "basic", "basic", "cone", "bucket", "runner", "basic", "cone", "basic", "basic"],
    gap: 2.3,
  },
  { label: "Wave 6", list: ["cone", "runner", "basic", "bucket", "cone", "runner", "basic", "bucket", "cone", "runner", "basic", "cone", "basic", "basic"], gap: 3.1 },
  { label: "Wave 7", list: ["bucket", "cone", "runner", "basic", "bucket", "cone", "bucket", "runner", "basic", "cone", "bucket", "runner", "cone", "basic", "basic", "basic"], gap: 2.7 },
  { label: "Wave 8", list: ["runner", "bucket", "cone", "runner", "bucket", "cone", "runner", "bucket", "runner", "cone", "bucket", "cone", "runner", "basic", "basic", "basic", "cone", "basic"], gap: 2.3 },
  { label: "Wave 9", list: ["cone", "bucket", "runner", "garg", "basic", "bucket", "runner", "cone", "bucket", "runner", "cone", "bucket", "runner", "cone", "bucket", "runner", "basic", "cone"], gap: 2.1 },
  {
    label: "FINAL WAVE — HUGE WAVE!",
    huge: true,
    list: ["bucket", "runner", "cone", "garg", "bucket", "runner", "cone", "basic", "bucket", "runner", "cone", "bucket", "runner", "garg", "bucket", "cone", "runner", "basic", "bucket", "cone", "runner", "cone", "basic", "basic"],
    gap: 1.65,
  },
];

// =========================================================================
// Web Audio API Sound Synthesizer (No external audio files needed)
// =========================================================================
let audioCtx = null;
let sfxEnabled = true;

function ensureAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

function playTone(freq, endFreq, duration, type = "sine", gainVal = 0.12) {
  if (!sfxEnabled || !audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== freq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
  }
  gain.gain.setValueAtTime(gainVal, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

function playNoise(duration, gainVal = 0.2, filterFreq = 600) {
  if (!sfxEnabled || !audioCtx) return;
  const bufferSize = Math.floor(audioCtx.sampleRate * duration);
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const noise = audioCtx.createBufferSource();
  noise.buffer = buffer;
  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = filterFreq;
  const gain = audioCtx.createGain();
  const now = audioCtx.currentTime;
  gain.gain.setValueAtTime(gainVal, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  noise.start(now);
}

const SFX = {
  shoot: () => playTone(520, 290, 0.08, "triangle", 0.08),
  splat: () => playTone(210, 90, 0.07, "square", 0.06),
  sun: () => {
    playTone(660, 880, 0.09, "sine", 0.11);
    setTimeout(() => playTone(880, 1175, 0.12, "sine", 0.1), 65);
  },
  plant: () => playTone(220, 340, 0.1, "triangle", 0.11),
  shovel: () => playTone(320, 140, 0.11, "sawtooth", 0.07),
  boom: () => {
    playNoise(0.55, 0.28, 420);
    playTone(130, 32, 0.5, "sawtooth", 0.2);
  },
  mower: () => {
    playNoise(0.65, 0.18, 900);
    playTone(110, 190, 0.6, "sawtooth", 0.11);
  },
  wave: () => {
    playTone(165, 155, 0.45, "sawtooth", 0.1);
    setTimeout(() => playTone(130, 118, 0.55, "sawtooth", 0.1), 220);
  },
  win: () => {
    [523, 659, 784, 1046].forEach((f, idx) =>
      setTimeout(() => playTone(f, f, 0.22, "triangle", 0.12), idx * 120)
    );
  },
  lose: () => {
    [320, 280, 240, 160].forEach((f, idx) =>
      setTimeout(() => playTone(f, f * 0.9, 0.26, "sawtooth", 0.1), idx * 190)
    );
  },
};

// =========================================================================
// Game State
// =========================================================================
let state = "start"; // "start" | "playing" | "paused" | "victory" | "gameover"
let endlessMode = false;
let gameSpeed = 1;
let autoSun = false;

let sun = 100;
let selectedPlantId = null;
let shovelActive = false;
let cooldowns = {};

let plants = [];
let zombies = [];
let projectiles = [];
let suns = [];
let mowers = [];
let particles = [];
let floatingTexts = [];
let debris = [];

let waveIndex = 0; // 0-based
let spawnQueue = [];
let spawnTimer = 0;
let waveBreakTimer = 0;
let skySunTimer = 5;
let bannerText = "";
let bannerTimer = 0;
let bannerColor = "#fde047";
let screenShake = 0;
let elapsed = 0;

let stats = { kills: 0, sunCollected: 0, totalWaveZombies: 0, spawnedInWave: 0 };
let mouse = { x: -100, y: -100, row: -1, col: -1, inside: false };

// UI Elements
const sunDisplay = document.getElementById("sun-display");
const seedPacketsEl = document.getElementById("seed-packets");
const shovelBtn = document.getElementById("shovel-btn");
const wavePill = document.getElementById("wave-pill");
const speedBtn = document.getElementById("speed-btn");
const autoSunBtn = document.getElementById("autosun-btn");
const muteBtn = document.getElementById("mute-btn");
const pauseBtn = document.getElementById("pause-btn");
const restartBtn = document.getElementById("restart-btn");
const waveBarFill = document.getElementById("wave-bar-fill");
const waveProgressLabel = document.getElementById("wave-progress-label");

const overlay = document.getElementById("overlay");
const overlayCard = document.getElementById("overlay-card");
const overlayTitle = document.getElementById("overlay-title");
const overlaySub = document.getElementById("overlay-sub");
const overlayStats = document.getElementById("overlay-stats");
const overlayBtns = document.getElementById("overlay-btns");
const statKills = document.getElementById("stat-kills");
const statSun = document.getElementById("stat-sun");
const statWave = document.getElementById("stat-wave");

// Build Seed Packet UI
const seedCardEls = {};
function buildSeedPackets() {
  seedPacketsEl.innerHTML = "";
  PLANT_TYPES.forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seed-card";
    btn.title = `${p.name} (${p.cost} Sun) — ${p.desc}`;
    btn.innerHTML = `
      <span class="seed-hotkey">[${p.hotkey}]</span>
      <span class="seed-emoji">${p.emoji}</span>
      <span class="seed-name">${p.name}</span>
      <span class="seed-cost">☀️ ${p.cost}</span>
      <div class="seed-cd-overlay"></div>
    `;
    btn.addEventListener("click", () => selectPlant(p.id));
    seedPacketsEl.appendChild(btn);
    seedCardEls[p.id] = {
      btn,
      cdOverlay: btn.querySelector(".seed-cd-overlay"),
    };
  });
}

function selectPlant(id) {
  if (state !== "playing") return;
  const def = PLANT_TYPES.find((p) => p.id === id);
  if (!def) return;
  if (sun < def.cost || (cooldowns[id] || 0) > 0) return;

  if (selectedPlantId === id) {
    selectedPlantId = null;
  } else {
    selectedPlantId = id;
    shovelActive = false;
  }
  updateSeedUI();
}

function toggleShovel() {
  if (state !== "playing") return;
  shovelActive = !shovelActive;
  if (shovelActive) selectedPlantId = null;
  updateSeedUI();
}

function clearSelection() {
  selectedPlantId = null;
  shovelActive = false;
  updateSeedUI();
}

function updateSeedUI() {
  sunDisplay.textContent = String(sun);
  PLANT_TYPES.forEach((p) => {
    const { btn, cdOverlay } = seedCardEls[p.id];
    const cd = cooldowns[p.id] || 0;
    const pct = cd > 0 ? Math.min(100, (cd / p.cooldown) * 100) : 0;
    cdOverlay.style.height = pct + "%";

    const unavailable = sun < p.cost || cd > 0;
    btn.classList.toggle("disabled", unavailable);
    btn.classList.toggle("selected", selectedPlantId === p.id && !unavailable);
    if (selectedPlantId === p.id && unavailable) {
      selectedPlantId = null;
    }
  });
  shovelBtn.classList.toggle("selected", shovelActive);
}

// =========================================================================
// Wave Management
// =========================================================================
function generateEndlessWave(num) {
  const count = 14 + (num - 10) * 4;
  const list = [];
  for (let i = 0; i < count; i++) {
    const r = Math.random();
    if (r < 0.14) list.push("garg");
    else if (r < 0.42) list.push("bucket");
    else if (r < 0.68) list.push("runner");
    else if (r < 0.88) list.push("cone");
    else list.push("basic");
  }
  return {
    label: `Endless Wave ${num}`,
    huge: num % 5 === 0,
    list,
    gap: Math.max(0.75, 1.5 - (num - 10) * 0.06),
  };
}

function startWave(idx) {
  waveIndex = idx;
  const waveObj = idx < WAVES.length ? WAVES[idx] : generateEndlessWave(idx + 1);
  spawnQueue = waveObj.list.slice();
  stats.totalWaveZombies = spawnQueue.length;
  stats.spawnedInWave = 0;
  spawnTimer = idx === 0 ? 9.5 : 2.8;

  wavePill.textContent = endlessMode
    ? `Endless Wave ${idx + 1}`
    : `Wave ${idx + 1} / ${WAVES.length}`;

  showBanner(
    waveObj.huge ? `⚠️ ${waveObj.label}` : waveObj.label,
    waveObj.huge ? "#f87171" : "#fde047",
    waveObj.huge ? 3.4 : 2.2
  );

  if (waveObj.huge) {
    SFX.wave();
  }
  updateProgressUI();
}

function showBanner(text, color = "#fde047", duration = 2.4) {
  bannerText = text;
  bannerColor = color;
  bannerTimer = duration;
}

function updateProgressUI() {
  let pct;
  if (endlessMode) {
    const done = stats.spawnedInWave - zombies.length;
    pct = stats.totalWaveZombies > 0 ? Math.max(0, Math.min(100, Math.round((done / stats.totalWaveZombies) * 100))) : 0;
    waveProgressLabel.textContent = `Endless W${waveIndex + 1}: ${pct}%`;
  } else {
    const waveFraction =
      stats.totalWaveZombies > 0
        ? Math.max(0, (stats.spawnedInWave - zombies.length) / stats.totalWaveZombies)
        : 0;
    pct = Math.min(100, Math.round(((waveIndex + waveFraction) / WAVES.length) * 100));
    waveProgressLabel.textContent = `Progress: ${pct}%`;
  }
  waveBarFill.style.width = pct + "%";
}

// =========================================================================
// Reset / Start Game
// =========================================================================
function resetGame() {
  endlessMode = false;
  sun = 100;
  selectedPlantId = null;
  shovelActive = false;
  cooldowns = {};
  PLANT_TYPES.forEach((p) => {
    cooldowns[p.id] = p.id === "cherryboom" ? 8 : 0;
  });

  plants = [];
  zombies = [];
  projectiles = [];
  suns = [];
  particles = [];
  floatingTexts = [];
  debris = [];

  mowers = [];
  for (let r = 0; r < ROWS; r++) {
    mowers.push({
      row: r,
      x: 82,
      y: GRID_Y + r * CELL_H + CELL_H * 0.56,
      active: false,
      gone: false,
    });
  }

  skySunTimer = 5.5;
  waveBreakTimer = 0;
  screenShake = 0;
  elapsed = 0;
  stats = { kills: 0, sunCollected: 0, totalWaveZombies: 0, spawnedInWave: 0 };

  startWave(0);
  state = "playing";
  overlay.classList.add("hidden");
  pauseBtn.textContent = "Pause";
  updateSeedUI();
}

function showOverlay(mode) {
  overlay.classList.remove("hidden");
  overlayCard.classList.remove("danger");
  overlayStats.style.display = "none";
  overlayBtns.innerHTML = "";

  if (mode === "paused") {
    overlayTitle.textContent = "PAUSED";
    overlayTitle.style.color = "#93c5fd";
    overlaySub.textContent = "Take a breather. The Zomboz will politely wait.";
    const resumeBtn = document.createElement("button");
    resumeBtn.className = "primary-action";
    resumeBtn.textContent = "Resume";
    resumeBtn.onclick = togglePause;
    overlayBtns.appendChild(resumeBtn);
  } else if (mode === "gameover") {
    overlayCard.classList.add("danger");
    overlayTitle.textContent = "THE ZOMBOZ ATE YOUR BRAINZ!";
    overlayTitle.style.color = "#f87171";
    overlaySub.textContent = "A Zombo slipped past your defenses. Plant more Sunbuds early and guard lanes with Nut Walls!";
    overlayStats.style.display = "grid";
    statKills.textContent = stats.kills;
    statSun.textContent = stats.sunCollected;
    statWave.textContent = waveIndex + 1;

    const retryBtn = document.createElement("button");
    retryBtn.className = "primary-action";
    retryBtn.textContent = "Try Again";
    retryBtn.onclick = () => {
      ensureAudio();
      resetGame();
    };
    overlayBtns.appendChild(retryBtn);
  } else if (mode === "victory") {
    overlayTitle.textContent = "🏆 LAWN SAVED!";
    overlayTitle.style.color = "#fde047";
    overlaySub.textContent = "You survived all 10 waves of Zomboz! Ready to push your defense to the limit in Endless Mode?";
    overlayStats.style.display = "grid";
    statKills.textContent = stats.kills;
    statSun.textContent = stats.sunCollected;
    statWave.textContent = waveIndex + 1;

    const endlessBtn = document.createElement("button");
    endlessBtn.className = "primary-action";
    endlessBtn.textContent = "Continue Endless Mode";
    endlessBtn.onclick = () => {
      endlessMode = true;
      state = "playing";
      overlay.classList.add("hidden");
      startWave(waveIndex + 1);
    };

    const replayBtn = document.createElement("button");
    replayBtn.className = "secondary-action";
    replayBtn.textContent = "Play Again";
    replayBtn.onclick = () => {
      ensureAudio();
      resetGame();
    };

    overlayBtns.appendChild(endlessBtn);
    overlayBtns.appendChild(replayBtn);
  }
}

function togglePause() {
  if (state === "playing") {
    state = "paused";
    pauseBtn.textContent = "Resume";
    showOverlay("paused");
  } else if (state === "paused") {
    state = "playing";
    pauseBtn.textContent = "Pause";
    overlay.classList.add("hidden");
  }
}

// =========================================================================
// Helpers & Spawners
// =========================================================================
function getPlantAt(row, col) {
  return plants.find((p) => p.row === row && p.col === col && !p.dead);
}

function spawnSun(x, y, targetY, fromPlant = false) {
  suns.push({
    x,
    y,
    vx: fromPlant ? (Math.random() - 0.5) * 45 : 0,
    vy: fromPlant ? -115 : 44,
    targetY,
    fromPlant,
    landed: false,
    life: 11,
    age: 0,
    collecting: false,
    value: 25,
  });
}

function spawnZombie(typeKey) {
  const def = ZOMBIE_TYPES[typeKey] || ZOMBIE_TYPES.basic;
  const row = Math.floor(Math.random() * ROWS);
  zombies.push({
    type: typeKey,
    row,
    x: W + 24 + Math.random() * 28,
    y: GRID_Y + row * CELL_H + CELL_H * 0.54,
    hp: def.hp + def.armorHp,
    maxHp: def.hp + def.armorHp,
    bodyHp: def.hp,
    hasArmor: def.armorHp > 0,
    speed: def.speed * (0.94 + Math.random() * 0.12),
    dps: def.dps,
    scale: def.scale,
    shirt: def.shirt,
    skin: def.skin,
    chillTimer: 0,
    hitFlash: 0,
    biteAnim: 0,
    walkPhase: Math.random() * Math.PI * 2,
    dead: false,
  });
}

function spawnParticles(x, y, color, count = 8, speed = 110) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const spd = speed * (0.3 + Math.random() * 0.85);
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd - 25,
      size: 2.5 + Math.random() * 4,
      color,
      life: 0.35 + Math.random() * 0.35,
      maxLife: 0.7,
    });
  }
}

function spawnFloatingText(x, y, text, color = "#fde047", size = 18) {
  floatingTexts.push({
    x,
    y,
    text,
    color,
    size,
    life: 0.95,
    maxLife: 0.95,
  });
}

function triggerCherryExplosion(plant) {
  SFX.boom();
  screenShake = 0.35;
  const cx = GRID_X + plant.col * CELL_W + CELL_W / 2;
  const cy = GRID_Y + plant.row * CELL_H + CELL_H / 2;

  spawnParticles(cx, cy, "#ef4444", 24, 240);
  spawnParticles(cx, cy, "#facc15", 20, 190);
  spawnParticles(cx, cy, "#fb923c", 16, 150);
  spawnFloatingText(cx, cy - 10, "KABOOM!", "#fef08a", 28);

  zombies.forEach((z) => {
    if (z.dead) return;
    if (Math.abs(z.row - plant.row) <= 1 && Math.abs(z.x - cx) <= CELL_W * 1.65) {
      damageZombie(z, 950, false);
    }
  });
  plant.dead = true;
}

function damageZombie(z, amount, applyChill) {
  if (z.dead) return;
  const hadArmor = z.hasArmor;
  z.hp -= amount;
  z.hitFlash = 0.12;
  if (applyChill) z.chillTimer = 4.5;

  if (hadArmor && z.hp <= z.bodyHp) {
    z.hasArmor = false;
    debris.push({
      x: z.x,
      y: z.y - 34 * z.scale,
      vx: 40 + Math.random() * 50,
      vy: -140,
      rot: 0,
      vrot: 7,
      kind: z.type === "cone" ? "cone" : "bucket",
      life: 1.0,
    });
  }

  if (z.hp <= 0) {
    z.dead = true;
    stats.kills++;
    spawnParticles(z.x, z.y - 10, z.skin, 12, 130);
    spawnParticles(z.x, z.y, z.shirt, 8, 95);
    updateProgressUI();
  }
}

// =========================================================================
// Update Simulation
// =========================================================================
function update(dt) {
  if (state !== "playing") return;

  const simDt = dt * gameSpeed;
  elapsed += simDt;

  if (screenShake > 0) screenShake = Math.max(0, screenShake - dt);
  if (bannerTimer > 0) bannerTimer = Math.max(0, bannerTimer - dt);

  // Cooldowns
  let uiNeedsUpdate = false;
  PLANT_TYPES.forEach((p) => {
    if (cooldowns[p.id] > 0) {
      cooldowns[p.id] = Math.max(0, cooldowns[p.id] - simDt);
      uiNeedsUpdate = true;
    }
  });

  // Sky Sun Drops
  skySunTimer -= simDt;
  if (skySunTimer <= 0) {
    skySunTimer = 7.8 + Math.random() * 2.5;
    const sx = GRID_X + 40 + Math.random() * (COLS * CELL_W - 80);
    const sy = GRID_Y + 45 + Math.random() * (ROWS * CELL_H - 90);
    spawnSun(sx, -25, sy, false);
  }

  // Wave Spawning
  if (waveBreakTimer > 0) {
    waveBreakTimer -= simDt;
    if (waveBreakTimer <= 0) {
      startWave(waveIndex + 1);
    }
  } else if (spawnQueue.length > 0) {
    spawnTimer -= simDt;
    if (spawnTimer <= 0) {
      const nextType = spawnQueue.shift();
      spawnZombie(nextType);
      stats.spawnedInWave++;
      const curWave =
        waveIndex < WAVES.length ? WAVES[waveIndex] : generateEndlessWave(waveIndex + 1);
      spawnTimer = curWave.gap * (0.75 + Math.random() * 0.5);
      updateProgressUI();
    }
  } else if (zombies.length === 0) {
    // Wave cleared!
    if (!endlessMode && waveIndex === WAVES.length - 1) {
      state = "victory";
      SFX.win();
      showOverlay("victory");
      return;
    }
    waveBreakTimer = 4.2;
    showBanner(`Wave ${waveIndex + 1} Cleared! Get ready...`, "#86efac", 2.8);
  }

  // Update Plants
  plants.forEach((p) => {
    if (p.dead) return;
    p.age += simDt;
    if (p.recoil > 0) p.recoil = Math.max(0, p.recoil - simDt * 5);
    if (p.hitFlash > 0) p.hitFlash = Math.max(0, p.hitFlash - simDt);

    if (p.id === "sunbud") {
      p.actionTimer -= simDt;
      if (p.actionTimer <= 0) {
        p.actionTimer = 10.5;
        const px = GRID_X + p.col * CELL_W + CELL_W / 2;
        const py = GRID_Y + p.row * CELL_H + CELL_H / 2 - 12;
        spawnSun(px, py, py + 24, true);
        spawnParticles(px, py, "#fde047", 6, 70);
      }
    } else if (p.id === "cherryboom") {
      p.fuseTimer -= simDt;
      if (p.fuseTimer <= 0) {
        triggerCherryExplosion(p);
      }
    } else if (p.id === "peaguy" || p.id === "snowpea" || p.id === "doublepea") {
      const px = GRID_X + p.col * CELL_W + CELL_W / 2;
      const hasTarget = zombies.some(
        (z) => !z.dead && z.row === p.row && z.x > px - 12 && z.x < W + 15
      );

      if (p.burstRemaining > 0) {
        p.burstDelay -= simDt;
        if (p.burstDelay <= 0) {
          firePea(p);
          p.burstRemaining--;
          p.burstDelay = 0.17;
        }
      }

      p.actionTimer -= simDt;
      if (hasTarget && p.actionTimer <= 0) {
        firePea(p);
        if (p.id === "doublepea") {
          p.burstRemaining = 1;
          p.burstDelay = 0.17;
        }
        p.actionTimer = p.id === "snowpea" ? 1.45 : 1.4;
      }
    }
  });
  plants = plants.filter((p) => !p.dead);

  // Update Projectiles
  projectiles.forEach((proj) => {
    if (proj.dead) return;
    proj.x += proj.vx * simDt;
    if (proj.x > W + 30) {
      proj.dead = true;
      return;
    }
    for (const z of zombies) {
      if (z.dead || z.row !== proj.row) continue;
      if (Math.abs(proj.x - z.x) < 22 * z.scale) {
        proj.dead = true;
        SFX.splat();
        damageZombie(z, proj.damage, proj.ice);
        spawnParticles(proj.x, proj.y, proj.ice ? "#7dd3fc" : "#86efac", 6, 95);
        break;
      }
    }
  });
  projectiles = projectiles.filter((p) => !p.dead);

  // Update Zombies
  for (const z of zombies) {
    if (z.dead) continue;
    if (z.hitFlash > 0) z.hitFlash = Math.max(0, z.hitFlash - simDt);
    if (z.chillTimer > 0) z.chillTimer = Math.max(0, z.chillTimer - simDt);

    const slowFactor = z.chillTimer > 0 ? 0.5 : 1;

    // Check plant collision in front of zombie
    let blockingPlant = null;
    for (const p of plants) {
      if (p.dead || p.row !== z.row || p.id === "cherryboom") continue;
      const px = GRID_X + p.col * CELL_W + CELL_W / 2;
      if (z.x > px - 14 && z.x < px + 34) {
        blockingPlant = p;
        break;
      }
    }

    if (blockingPlant) {
      z.biteAnim += simDt * 8 * slowFactor;
      blockingPlant.hp -= z.dps * slowFactor * simDt;
      blockingPlant.hitFlash = 0.08;
      if (blockingPlant.hp <= 0) {
        blockingPlant.dead = true;
        spawnParticles(
          GRID_X + blockingPlant.col * CELL_W + CELL_W / 2,
          GRID_Y + blockingPlant.row * CELL_H + CELL_H / 2,
          "#4ade80",
          10,
          100
        );
      }
    } else {
      z.x -= z.speed * slowFactor * simDt;
      z.walkPhase += simDt * (z.speed / 5.5) * slowFactor;
    }

    // Check Lawnmower trigger
    const mower = mowers[z.row];
    if (z.x < GRID_X - 8) {
      if (mower && !mower.active && !mower.gone) {
        mower.active = true;
        SFX.mower();
        screenShake = 0.2;
        showBanner("🚜 LAWNMOWER DEPLOYED!", "#fb923c", 1.8);
      } else if (z.x < 34) {
        state = "gameover";
        SFX.lose();
        showOverlay("gameover");
        return;
      }
    }
  }

  // Update Lawnmowers
  mowers.forEach((m) => {
    if (!m.active || m.gone) return;
    m.x += 430 * simDt;
    if (Math.random() < 0.6) {
      spawnParticles(m.x - 18, m.y + 8, "#d1d5db", 1, 50);
    }
    zombies.forEach((z) => {
      if (!z.dead && z.row === m.row && Math.abs(z.x - m.x) < 34) {
        damageZombie(z, 9999, false);
        spawnParticles(z.x, z.y, "#fca5a5", 10, 160);
      }
    });
    if (m.x > W + 50) {
      m.active = false;
      m.gone = true;
    }
  });
  zombies = zombies.filter((z) => !z.dead);

  // Update Suns
  suns.forEach((s) => {
    s.age += simDt;
    if (s.collecting) {
      const dx = 40 - s.x;
      const dy = -20 - s.y;
      s.x += dx * Math.min(1, simDt * 11);
      s.y += dy * Math.min(1, simDt * 11);
      if (Math.hypot(dx, dy) < 26 || s.age > 2.5) {
        s.dead = true;
      }
      return;
    }

    if (!s.landed) {
      if (s.fromPlant) {
        s.x += s.vx * simDt;
        s.y += s.vy * simDt;
        s.vy += 290 * simDt;
        if (s.y >= s.targetY && s.vy > 0) {
          s.y = s.targetY;
          s.landed = true;
        }
      } else {
        s.y += s.vy * simDt;
        if (s.y >= s.targetY) {
          s.y = s.targetY;
          s.landed = true;
        }
      }
    } else {
      s.life -= simDt;
      if (autoSun && s.age > 1.0) {
        collectSun(s);
      }
      if (s.life <= 0) s.dead = true;
    }
  });
  suns = suns.filter((s) => !s.dead);

  // Update Particles
  particles.forEach((pt) => {
    pt.x += pt.vx * simDt;
    pt.y += pt.vy * simDt;
    pt.vy += 260 * simDt;
    pt.life -= simDt;
  });
  particles = particles.filter((pt) => pt.life > 0);

  // Update Armor Debris
  debris.forEach((d) => {
    d.x += d.vx * simDt;
    d.y += d.vy * simDt;
    d.vy += 420 * simDt;
    d.rot += d.vrot * simDt;
    d.life -= simDt;
  });
  debris = debris.filter((d) => d.life > 0);

  // Update Floating Texts
  floatingTexts.forEach((ft) => {
    ft.y -= 36 * simDt;
    ft.life -= simDt;
  });
  floatingTexts = floatingTexts.filter((ft) => ft.life > 0);

  if (uiNeedsUpdate) updateSeedUI();
}

function firePea(plant) {
  const px = GRID_X + plant.col * CELL_W + CELL_W * 0.72;
  const py = GRID_Y + plant.row * CELL_H + CELL_H * 0.42;
  plant.recoil = 1;
  SFX.shoot();
  projectiles.push({
    row: plant.row,
    x: px,
    y: py,
    vx: 380,
    damage: 25,
    ice: plant.id === "snowpea",
    dead: false,
  });
}

function collectSun(s) {
  if (s.collecting) return;
  s.collecting = true;
  s.age = 0;
  sun += s.value;
  stats.sunCollected += s.value;
  SFX.sun();
  spawnFloatingText(s.x, s.y - 12, `+${s.value}`, "#fef08a", 18);
  updateSeedUI();
}

// =========================================================================
// Rendering (Crisp Vector 2D Art)
// =========================================================================
function draw() {
  ctx.save();
  if (screenShake > 0) {
    const mag = screenShake * 18;
    ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
  }

  drawBackdropAndLawn();
  drawHoverPreview();
  drawMowers();

  // Draw plants & zombies row by row for natural depth overlap
  for (let r = 0; r < ROWS; r++) {
    plants.filter((p) => p.row === r).forEach(drawPlant);
    zombies.filter((z) => z.row === r).forEach(drawZombie);
  }

  drawProjectiles();
  drawDebris();
  drawParticles();
  drawSuns();
  drawFloatingTexts();
  drawBanner();

  ctx.restore();
}

function drawBackdropAndLawn() {
  // Sky / Top Hedge Strip
  const skyGrad = ctx.createLinearGradient(0, 0, 0, GRID_Y);
  skyGrad.addColorStop(0, "#1e3a28");
  skyGrad.addColorStop(1, "#2f5e39");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, GRID_Y);

  // Decorative bushes along top & bottom
  ctx.fillStyle = "#1f4d2b";
  for (let x = 110; x < W; x += 58) {
    ctx.beginPath();
    ctx.arc(x, GRID_Y - 12, 26, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bottom dirt/hedge border
  ctx.fillStyle = "#264d2f";
  ctx.fillRect(0, GRID_Y + ROWS * CELL_H, W, H - (GRID_Y + ROWS * CELL_H));

  // Left House Porch
  const porchGrad = ctx.createLinearGradient(0, 0, GRID_X, 0);
  porchGrad.addColorStop(0, "#4a2e1b");
  porchGrad.addColorStop(0.75, "#6b4226");
  porchGrad.addColorStop(1, "#8c5935");
  ctx.fillStyle = porchGrad;
  ctx.fillRect(0, 0, GRID_X, H);

  // Porch planks
  ctx.strokeStyle = "rgba(0,0,0,0.28)";
  ctx.lineWidth = 2;
  for (let x = 22; x < GRID_X; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  // "HOUSE" vertical label
  ctx.save();
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.font = "900 18px sans-serif";
  ctx.textAlign = "center";
  ctx.translate(28, H / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText("YOUR HOUSE", 0, 0);
  ctx.restore();

  // Right Street / Spawn Curb
  const rightX = GRID_X + COLS * CELL_W;
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(rightX, GRID_Y, 12, ROWS * CELL_H);
  ctx.fillStyle = "#334155";
  ctx.fillRect(rightX + 12, GRID_Y, W - rightX - 12, ROWS * CELL_H);

  // Dashed street lines
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 3;
  ctx.setLineDash([16, 14]);
  ctx.beginPath();
  ctx.moveTo(rightX + 46, GRID_Y + 10);
  ctx.lineTo(rightX + 46, GRID_Y + ROWS * CELL_H - 10);
  ctx.stroke();
  ctx.setLineDash([]);

  // 5x9 Checkerboard Grass Grid
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = GRID_X + c * CELL_W;
      const y = GRID_Y + r * CELL_H;
      ctx.fillStyle = (r + c) % 2 === 0 ? "#4fa83d" : "#449635";
      ctx.fillRect(x, y, CELL_W, CELL_H);
    }
  }

  // Subtle grid border
  ctx.strokeStyle = "rgba(0,0,0,0.22)";
  ctx.lineWidth = 2;
  ctx.strokeRect(GRID_X, GRID_Y, COLS * CELL_W, ROWS * CELL_H);
}

function drawHoverPreview() {
  if (state !== "playing" || !mouse.inside) return;
  if (mouse.row < 0 || mouse.col < 0) return;

  const x = GRID_X + mouse.col * CELL_W;
  const y = GRID_Y + mouse.row * CELL_H;
  const existing = getPlantAt(mouse.row, mouse.col);

  if (shovelActive) {
    ctx.fillStyle = existing ? "rgba(239, 68, 68, 0.38)" : "rgba(255,255,255,0.12)";
    ctx.fillRect(x, y, CELL_W, CELL_H);
    ctx.strokeStyle = existing ? "#f87171" : "rgba(255,255,255,0.4)";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(x + 2, y + 2, CELL_W - 4, CELL_H - 4);
  } else if (selectedPlantId) {
    ctx.fillStyle = existing ? "rgba(239, 68, 68, 0.35)" : "rgba(255, 255, 255, 0.22)";
    ctx.fillRect(x, y, CELL_W, CELL_H);
    if (!existing) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      drawPlant({
        id: selectedPlantId,
        row: mouse.row,
        col: mouse.col,
        hp: 100,
        maxHp: 100,
        age: elapsed,
        recoil: 0,
        hitFlash: 0,
        actionTimer: 5,
        fuseTimer: 0.65,
      });
      ctx.restore();
    }
  }
}

function drawMowers() {
  mowers.forEach((m) => {
    if (m.gone) return;
    ctx.save();
    ctx.translate(m.x, m.y);
    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath();
    ctx.ellipse(0, 14, 22, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    // Handle
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-14, 2);
    ctx.lineTo(-26, -18);
    ctx.lineTo(-18, -22);
    ctx.stroke();
    // Mower body
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.roundRect(-18, -8, 34, 18, 5);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.fillRect(-10, -14, 16, 8);
    // Wheels
    ctx.fillStyle = "#111827";
    ctx.beginPath();
    ctx.arc(-11, 10, 7, 0, Math.PI * 2);
    ctx.arc(11, 10, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.arc(-11, 10, 2.5, 0, Math.PI * 2);
    ctx.arc(11, 10, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function drawPlant(p) {
  const cx = GRID_X + p.col * CELL_W + CELL_W / 2;
  const cy = GRID_Y + p.row * CELL_H + CELL_H / 2 + 4;
  const bob = Math.sin(p.age * 4 + p.col) * 2.5;

  ctx.save();
  ctx.translate(cx, cy);

  // Ground shadow
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.beginPath();
  ctx.ellipse(0, 24, 22, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  if (p.hitFlash > 0) {
    ctx.filter = "brightness(1.5)";
  }

  if (p.id === "sunbud") {
    // Glow before producing sun
    if (p.actionTimer < 1.3) {
      ctx.fillStyle = "rgba(253, 224, 71, 0.32)";
      ctx.beginPath();
      ctx.arc(0, -6 + bob, 32, 0, Math.PI * 2);
      ctx.fill();
    }
    // Stem & leaves
    ctx.strokeStyle = "#15803d";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.quadraticCurveTo(4, 8, 0, -4 + bob);
    ctx.stroke();
    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.ellipse(-12, 18, 11, 5, -0.3, 0, Math.PI * 2);
    ctx.ellipse(12, 18, 11, 5, 0.3, 0, Math.PI * 2);
    ctx.fill();
    // Petals
    ctx.save();
    ctx.translate(0, -8 + bob);
    ctx.rotate(p.age * 0.45);
    ctx.fillStyle = "#facc15";
    for (let i = 0; i < 12; i++) {
      ctx.rotate((Math.PI * 2) / 12);
      ctx.beginPath();
      ctx.ellipse(19, 0, 8, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    // Face
    ctx.fillStyle = "#854d0e";
    ctx.beginPath();
    ctx.arc(0, -8 + bob, 15, 0, Math.PI * 2);
    ctx.fill();
    // Eyes & smile
    ctx.fillStyle = "#111827";
    ctx.beginPath();
    ctx.arc(-5, -10 + bob, 2.3, 0, Math.PI * 2);
    ctx.arc(5, -10 + bob, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -7 + bob, 6, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (p.id === "peaguy" || p.id === "snowpea" || p.id === "doublepea") {
    const isIce = p.id === "snowpea";
    const isDouble = p.id === "doublepea";
    const mainColor = isIce ? "#38bdf8" : isDouble ? "#16a34a" : "#4ade80";
    const darkColor = isIce ? "#0284c7" : "#15803d";
    const rx = -p.recoil * 5;

    // Stem & base leaves
    ctx.strokeStyle = darkColor;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.lineTo(rx * 0.4, -2 + bob);
    ctx.stroke();
    ctx.fillStyle = mainColor;
    ctx.beginPath();
    ctx.ellipse(-11, 20, 12, 5, -0.25, 0, Math.PI * 2);
    ctx.ellipse(11, 20, 12, 5, 0.25, 0, Math.PI * 2);
    ctx.fill();

    // Back crest (ice spikes / double leaves)
    if (isIce) {
      ctx.fillStyle = "#bae6fd";
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(-14 + rx, -10 + bob + i * 6);
        ctx.lineTo(-28 + rx, -14 + bob + i * 8);
        ctx.lineTo(-14 + rx, -4 + bob + i * 6);
        ctx.fill();
      }
    } else if (isDouble) {
      ctx.fillStyle = "#15803d";
      ctx.beginPath();
      ctx.ellipse(-19 + rx, -15 + bob, 9, 4, -0.5, 0, Math.PI * 2);
      ctx.ellipse(-19 + rx, -5 + bob, 9, 4, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Head
    ctx.fillStyle = mainColor;
    ctx.beginPath();
    ctx.arc(rx, -10 + bob, 17, 0, Math.PI * 2);
    ctx.fill();
    // Snout
    ctx.beginPath();
    ctx.roundRect(8 + rx, -17 + bob, 18, 13, 5);
    ctx.fill();
    ctx.fillStyle = "#052e16";
    ctx.beginPath();
    ctx.ellipse(24 + rx, -10.5 + bob, 3.5, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Eye
    ctx.fillStyle = "#111827";
    ctx.beginPath();
    ctx.arc(5 + rx, -14 + bob, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(6 + rx, -15 + bob, 1.1, 0, Math.PI * 2);
    ctx.fill();
    // Angry eyebrow for Double Pea
    if (isDouble) {
      ctx.strokeStyle = "#052e16";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0 + rx, -19 + bob);
      ctx.lineTo(10 + rx, -16 + bob);
      ctx.stroke();
    }
  } else if (p.id === "nutwall") {
    const hpRatio = p.hp / p.maxHp;
    // Body
    ctx.fillStyle = "#b47b44";
    ctx.beginPath();
    ctx.ellipse(0, 0 + bob * 0.4, 21, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#78491f";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    // Eyes
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-6, -5 + bob * 0.4, 4.5, 0, Math.PI * 2);
    ctx.arc(7, -5 + bob * 0.4, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#111827";
    ctx.beginPath();
    ctx.arc(-5, -5 + bob * 0.4, 2.2, 0, Math.PI * 2);
    ctx.arc(8, -5 + bob * 0.4, 2.2, 0, Math.PI * 2);
    ctx.fill();
    // Mouth & Cracks based on HP
    ctx.strokeStyle = "#451a03";
    ctx.lineWidth = 2;
    if (hpRatio > 0.66) {
      ctx.beginPath();
      ctx.arc(1, 5 + bob * 0.4, 6, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-6, 9 + bob * 0.4);
      ctx.lineTo(8, 9 + bob * 0.4);
      ctx.stroke();
      // Cracks
      ctx.beginPath();
      ctx.moveTo(-14, -14);
      ctx.lineTo(-6, -10);
      ctx.lineTo(-11, -3);
      ctx.stroke();
      if (hpRatio < 0.35) {
        ctx.beginPath();
        ctx.moveTo(14, 12);
        ctx.lineTo(6, 15);
        ctx.lineTo(10, 21);
        ctx.stroke();
      }
    }
  } else if (p.id === "cherryboom") {
    const swell = 1 + (0.65 - p.fuseTimer) * 0.65;
    ctx.scale(swell, swell);
    // Stems
    ctx.strokeStyle = "#166534";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-11, -2);
    ctx.quadraticCurveTo(0, -28, 12, -2);
    ctx.stroke();
    // Two angry cherries
    const flashRed = Math.floor(p.fuseTimer * 24) % 2 === 0;
    ctx.fillStyle = flashRed ? "#ef4444" : "#b91c1c";
    ctx.beginPath();
    ctx.arc(-11, 6, 13, 0, Math.PI * 2);
    ctx.arc(12, 8, 13, 0, Math.PI * 2);
    ctx.fill();
    // Angry eyes
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(-16, 2, 4, 3);
    ctx.fillRect(-9, 2, 4, 3);
    ctx.fillRect(7, 4, 4, 3);
    ctx.fillRect(14, 4, 4, 3);
  }

  // Mini HP bar if damaged (except cherryboom)
  if (p.id !== "cherryboom" && p.hp < p.maxHp) {
    const bw = 42;
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    ctx.fillRect(-bw / 2, 29, bw, 5);
    ctx.fillStyle = p.hp / p.maxHp > 0.4 ? "#4ade80" : "#ef4444";
    ctx.fillRect(-bw / 2, 29, bw * Math.max(0, p.hp / p.maxHp), 5);
  }

  ctx.restore();
}

function drawZombie(z) {
  ctx.save();
  ctx.translate(z.x, z.y);
  const s = z.scale;
  const waddle = Math.sin(z.walkPhase) * 0.08;
  ctx.rotate(waddle);
  ctx.scale(s, s);

  // Ground shadow
  ctx.fillStyle = "rgba(0,0,0,0.26)";
  ctx.beginPath();
  ctx.ellipse(0, 26, 18, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  if (z.hitFlash > 0) {
    ctx.filter = "brightness(1.65)";
  } else if (z.chillTimer > 0) {
    ctx.filter = "hue-rotate(120deg) saturate(1.4) brightness(1.1)";
  }

  const legSwing = Math.sin(z.walkPhase) * 6;

  // Legs
  ctx.strokeStyle = "#1e293b";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-4, 8);
  ctx.lineTo(-6 + legSwing, 25);
  ctx.moveTo(5, 8);
  ctx.lineTo(7 - legSwing, 25);
  ctx.stroke();

  // Torso
  ctx.fillStyle = z.shirt;
  ctx.beginPath();
  ctx.roundRect(-13, -15, 26, 26, 6);
  ctx.fill();

  // Red tie for basic/cone
  if (z.type === "basic" || z.type === "cone") {
    ctx.fillStyle = "#b91c1c";
    ctx.beginPath();
    ctx.moveTo(-2, -13);
    ctx.lineTo(2, -13);
    ctx.lineTo(3, 2);
    ctx.lineTo(0, 6);
    ctx.lineTo(-3, 2);
    ctx.fill();
  }

  // Outstretched zombie arms
  const armWave = Math.sin(z.biteAnim || z.walkPhase) * 4;
  ctx.strokeStyle = z.skin;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(-10, -8);
  ctx.lineTo(-27, -6 + armWave);
  ctx.stroke();

  // Garg club
  if (z.type === "garg") {
    ctx.strokeStyle = "#92400e";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-24, -6 + armWave);
    ctx.lineTo(-32, -32 + armWave);
    ctx.stroke();
  }

  // Head
  ctx.fillStyle = z.skin;
  ctx.beginPath();
  ctx.arc(0, -26, 14, 0, Math.PI * 2);
  ctx.fill();

  // Goofy zombie eyes
  ctx.fillStyle = "#fef9c3";
  ctx.beginPath();
  ctx.arc(-6, -28, 4, 0, Math.PI * 2);
  ctx.arc(2, -27, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#111827";
  ctx.beginPath();
  ctx.arc(-7, -28, 1.5, 0, Math.PI * 2);
  ctx.arc(1, -27, 1.4, 0, Math.PI * 2);
  ctx.fill();

  // Mouth
  ctx.fillStyle = "#450a0a";
  ctx.fillRect(-8, -21, 9, 4);

  // Accessories / Armor
  if (z.type === "runner") {
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(-13, -36, 26, 5);
  }
  if (z.type === "cone" && z.hasArmor) {
    ctx.fillStyle = "#f97316";
    ctx.beginPath();
    ctx.moveTo(-14, -34);
    ctx.lineTo(14, -34);
    ctx.lineTo(2, -59);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-8, -44, 15, 3.5);
  }
  if (z.type === "bucket" && z.hasArmor) {
    ctx.fillStyle = "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(-14, -33);
    ctx.lineTo(14, -33);
    ctx.lineTo(11, -55);
    ctx.lineTo(-11, -55);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Reset filter before HP bar
  ctx.filter = "none";

  // HP bar (always for Garg, or when damaged for others)
  if (z.type === "garg" || z.hp < z.maxHp) {
    const bw = z.type === "garg" ? 44 : 30;
    const by = z.hasArmor ? -64 : -46;
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fillRect(-bw / 2, by, bw, 5);
    ctx.fillStyle = z.chillTimer > 0 ? "#38bdf8" : "#ef4444";
    ctx.fillRect(-bw / 2, by, bw * Math.max(0, z.hp / z.maxHp), 5);
  }

  ctx.restore();
}

function drawProjectiles() {
  projectiles.forEach((proj) => {
    ctx.save();
    ctx.translate(proj.x, proj.y);
    ctx.fillStyle = proj.ice ? "#38bdf8" : "#4ade80";
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = proj.ice ? "#e0f2fe" : "#15803d";
    ctx.lineWidth = 2;
    ctx.stroke();
    // Shine dot
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.beginPath();
    ctx.arc(-2.5, -2.5, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function drawSuns() {
  suns.forEach((s) => {
    ctx.save();
    ctx.translate(s.x, s.y);
    const pulse = 1 + Math.sin(elapsed * 6 + s.x) * 0.08;
    ctx.scale(pulse, pulse);
    if (s.landed && s.life < 2.2) {
      ctx.globalAlpha = Math.max(0.25, s.life / 2.2);
    }

    // Outer glow
    const grad = ctx.createRadialGradient(0, 0, 6, 0, 0, 26);
    grad.addColorStop(0, "#fef08a");
    grad.addColorStop(0.6, "#facc15");
    grad.addColorStop(1, "rgba(250, 204, 21, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fill();

    // Core sun circle
    ctx.fillStyle = "#fde047";
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#eab308";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  });
}

function drawParticles() {
  particles.forEach((pt) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function drawDebris() {
  debris.forEach((d) => {
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.rotate(d.rot);
    ctx.globalAlpha = Math.max(0, d.life);
    if (d.kind === "cone") {
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(-12, 8);
      ctx.lineTo(12, 8);
      ctx.lineTo(0, -14);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(-10, -10, 20, 18);
    }
    ctx.restore();
  });
}

function drawFloatingTexts() {
  floatingTexts.forEach((ft) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
    ctx.font = `900 ${ft.size}px "Segoe UI", sans-serif`;
    ctx.textAlign = "center";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(0,0,0,0.75)";
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  });
}

function drawBanner() {
  if (bannerTimer <= 0 || !bannerText) return;
  ctx.save();
  const alpha = Math.min(1, bannerTimer * 1.4);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "rgba(0, 0, 0, 0.58)";
  ctx.fillRect(0, H / 2 - 36, W, 72);
  ctx.font = '900 32px "Segoe UI", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#000000";
  ctx.strokeText(bannerText, W / 2, H / 2);
  ctx.fillStyle = bannerColor;
  ctx.fillText(bannerText, W / 2, H / 2);
  ctx.restore();
}

// =========================================================================
// Input Handling
// =========================================================================
function getCanvasCoords(evt) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = W / rect.width;
  const scaleY = H / rect.height;
  const x = (evt.clientX - rect.left) * scaleX;
  const y = (evt.clientY - rect.top) * scaleY;
  const col = Math.floor((x - GRID_X) / CELL_W);
  const row = Math.floor((y - GRID_Y) / CELL_H);
  return {
    x,
    y,
    row: row >= 0 && row < ROWS ? row : -1,
    col: col >= 0 && col < COLS ? col : -1,
  };
}

canvas.addEventListener("mousemove", (evt) => {
  const pos = getCanvasCoords(evt);
  mouse = { ...pos, inside: true };
});

canvas.addEventListener("mouseleave", () => {
  mouse.inside = false;
});

canvas.addEventListener("contextmenu", (evt) => {
  evt.preventDefault();
  clearSelection();
});

canvas.addEventListener("mousedown", (evt) => {
  if (evt.button !== 0 || state !== "playing") return;
  ensureAudio();
  const pos = getCanvasCoords(evt);

  // 1. Prioritize collecting clicked Suns!
  for (let i = suns.length - 1; i >= 0; i--) {
    const s = suns[i];
    if (!s.collecting && Math.hypot(pos.x - s.x, pos.y - s.y) <= 36) {
      collectSun(s);
      return;
    }
  }

  if (pos.row < 0 || pos.col < 0) return;

  // 2. Shovel Action
  if (shovelActive) {
    const existing = getPlantAt(pos.row, pos.col);
    if (existing) {
      const def = PLANT_TYPES.find((p) => p.id === existing.id);
      if (def && existing.hp >= existing.maxHp * 0.95) {
        const refund = Math.floor(def.cost * 0.25);
        if (refund > 0) {
          sun += refund;
          spawnFloatingText(pos.x, pos.y - 12, `+${refund} refund`, "#86efac", 15);
        }
      }
      existing.dead = true;
      SFX.shovel();
      spawnParticles(pos.x, pos.y, "#a16207", 8, 90);
      shovelActive = false;
      updateSeedUI();
    }
    return;
  }

  // 3. Plant Placement
  if (selectedPlantId) {
    const existing = getPlantAt(pos.row, pos.col);
    if (existing) return;
    const def = PLANT_TYPES.find((p) => p.id === selectedPlantId);
    if (!def || sun < def.cost || (cooldowns[def.id] || 0) > 0) return;

    sun -= def.cost;
    cooldowns[def.id] = def.cooldown;
    plants.push({
      id: def.id,
      row: pos.row,
      col: pos.col,
      hp: def.hp,
      maxHp: def.hp,
      age: 0,
      recoil: 0,
      hitFlash: 0,
      actionTimer: def.id === "sunbud" ? 4.5 : 0.25,
      fuseTimer: 0.65,
      burstRemaining: 0,
      burstDelay: 0,
      dead: false,
    });
    SFX.plant();
    spawnParticles(
      GRID_X + pos.col * CELL_W + CELL_W / 2,
      GRID_Y + pos.row * CELL_H + CELL_H * 0.72,
      "#854d0e",
      8,
      75
    );
    selectedPlantId = null;
    updateSeedUI();
  }
});

// Keyboard shortcuts
window.addEventListener("keydown", (evt) => {
  if (evt.key === "Escape") {
    clearSelection();
  } else if (evt.key === " " && (state === "playing" || state === "paused")) {
    evt.preventDefault();
    togglePause();
  } else if (evt.key.toLowerCase() === "s") {
    toggleShovel();
  } else {
    const match = PLANT_TYPES.find((p) => p.hotkey === evt.key);
    if (match) selectPlant(match.id);
  }
});

// HUD Button Listeners
document.getElementById("start-btn").addEventListener("click", () => {
  ensureAudio();
  resetGame();
});

shovelBtn.addEventListener("click", toggleShovel);
pauseBtn.addEventListener("click", togglePause);
restartBtn.addEventListener("click", () => {
  ensureAudio();
  resetGame();
});

speedBtn.addEventListener("click", () => {
  gameSpeed = gameSpeed === 1 ? 2 : 1;
  speedBtn.textContent = `Speed: ${gameSpeed}x`;
  speedBtn.classList.toggle("active", gameSpeed === 2);
});

autoSunBtn.addEventListener("click", () => {
  autoSun = !autoSun;
  autoSunBtn.textContent = `Auto-Sun: ${autoSun ? "ON" : "OFF"}`;
  autoSunBtn.classList.toggle("active", autoSun);
});

muteBtn.addEventListener("click", () => {
  sfxEnabled = !sfxEnabled;
  muteBtn.textContent = `SFX: ${sfxEnabled ? "ON" : "OFF"}`;
  muteBtn.classList.toggle("active", !sfxEnabled);
});

// =========================================================================
// Main Animation Loop
// =========================================================================
let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  update(dt);
  draw();
  requestAnimationFrame(loop);
}

buildSeedPackets();
updateSeedUI();
requestAnimationFrame(loop);
const pvzBackBtn = document.getElementById("pvz-back-btn");
if (pvzBackBtn && sessionStorage.getItem("tooltab_access_mode") === "friends") {
  pvzBackBtn.innerHTML = "&larr; Arcade";
}
