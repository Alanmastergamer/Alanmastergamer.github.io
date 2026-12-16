/* =========================================================================
   [GAME_TITLE] - BLANK PLACEHOLDER LEVEL & WEAPON BUILDER TEMPLATE
   =========================================================================
   Everything visible in this template uses [PLACEHOLDER] labels so you can
   rename the game, levels, rooms, themes, enemies, bosses, and weapons into
   your own original project.

   FILES IN THIS FOLDER:
     - ultrakill.html (Bootstrap 5.3 UI, HUD, modals, overlays & canvas)
     - ultrakill.css  (Minimal custom styles complementing Bootstrap 5.3)
     - ultrakill.js   (Game engine, editable configs & developer guide)

   Use Ctrl+F to jump straight to any section using the [GUIDE X] tags:

   -------------------------------------------------------------------------
   [GUIDE 0] EDIT PLACEHOLDER TEXT  (Ctrl+F: "const GAME_TEXT")
   -------------------------------------------------------------------------
   Change game title, currency label, rank names, and UI messages in one
   central object (`GAME_TEXT`) right below, plus the `[PLACEHOLDER]` text
   in `ultrakill.html`.

   -------------------------------------------------------------------------
   [GUIDE 1] HOW TO ADD A NEW LEVEL  (Ctrl+F: "const CAMPAIGN_LEVELS")
   -------------------------------------------------------------------------
   Add a new object inside the CAMPAIGN_LEVELS array. Both the Start Screen
   dropdown and the Cheat Menu Level Jumper auto-populate from this array!

     {
       code: "[LEVEL_02]",               // Level code shown on HUD & menus
       name: "[LEVEL_02_TITLE]",         // Level title
       mapIdx: 0,                        // 0 = White Background Theme
       isBossStage: true,                // true = play rooms in exact order
       skipFreefall: true,               // true = skip 5s intro drop shaft
       parTime: 90,                      // Seconds for S-rank Time
       parStyle: 2500,                   // Style points for S-rank Style
       clearBonus: 1200,                 // Currency reward on level clear
       rooms: [
         // Room Type A: Empty Connecting Hallway
         { kind: "walk", hallStyle: "white_hallway", title: "[HALLWAY_01]" },

         // Room Type B: Combat Arena
         {
           kind: "combat",
           arenaLayout: "template_arena", // Key in ARENA_LAYOUTS
           title: "[ROOM_01_TITLE]",
           enemies: ["husk", "husk", "stray", "drone"],
         },

         // Room Type C: Puzzle Room
         // variant: "sequence" | "parry_conduit" | "slam_plates"
         //        | "ricoshot_relay" | "omega_trial"
         { kind: "puzzle", variant: "sequence", title: "[PUZZLE_ROOM_TITLE]" },

         // Room Type D: Boss Room
         // bossKey: 10 | 15 | 20 | 30 | 40 | 45 | 50 (see BOSS_DEFS)
         {
           kind: "boss",
           arenaLayout: "template_arena",
           bossKey: 10,
           bossCount: 1,
           hpOverride: 2500,
           title: "[BOSS_ROOM_TITLE]",
         },
       ],
     }

   Note: Opening & Ending Lobby/Drop rooms (with the Shop Terminal) are added
   automatically before and after your rooms.

   -------------------------------------------------------------------------
   [GUIDE 2] CUSTOM ROOM LAYOUTS  (Ctrl+F: "const ARENA_LAYOUTS")
   -------------------------------------------------------------------------
   Canvas coordinates: Width = 1020 (x: 0..1020), Height = 580, Floor = 532.
   Add a new key inside ARENA_LAYOUTS:

     my_room_layout: {
       arch: "none",
       platforms: [
         { x: 120, y: 420, w: 220, h: 14 },
         { x: 400, y: 310, w: 220, h: 14, moveAxis: "x", amp: 100, speed: 1.2, phase: 0 },
         { x: 700, y: 380, w: 180, h: 14, moveAxis: "y", amp: 50, speed: 1.4, phase: 0 },
       ],
       hookpoints: [
         { x: 510, y: 120, r: 14 },
       ],
     }

   -------------------------------------------------------------------------
   [GUIDE 3] BACKGROUNDS, COLORS & HALLWAYS  (Ctrl+F: "const ARENA_MAPS")
   -------------------------------------------------------------------------
   - ARENA_MAPS[0] is the pure white (#ffffff) placeholder background.
   - ARENA_MAPS[1..5] keep optional colored themes ready to copy or customize.
   - Hallway styles live in HALLWAY_PRESETS ("white_hallway" matches mapIdx 0).

   -------------------------------------------------------------------------
   [GUIDE 4] ENEMIES & BOSSES  (Ctrl+F: "const ENEMY_DEFS")
   -------------------------------------------------------------------------
   Built-in enemy keys for room.enemies:
     "husk", "stray", "schism", "drone", "sniper", "phantom", "brute",
     "mini_maurice", "mini_cerberus", "mini_swordsmachine".
   Edit their placeholder names, HP, speed, size, and colors in ENEMY_DEFS
   and BOSS_DEFS. Add new AI behaviors inside update() under "Update Enemies".

   -------------------------------------------------------------------------
   [GUIDE 5] HOW TO ADD OR EDIT WEAPONS  (Ctrl+F: "const WEAPON_CATALOG")
   -------------------------------------------------------------------------
   4 weapon slots ("pistol", "shotgun", "nailgun", "railcannon"), each with
   unlimited Standard/Alternate variants that auto-populate the Shop [T]
   and swap with [V]:

   To ADD A NEW VARIANT to an existing slot (e.g. Slot 1):
     1) In WEAPON_CATALOG.pistol:
        - Add your key to `order`: ["std", ..., "custom_var"]
        - Define `custom_var: { id, tag, isAlt, color, name, fullName, altLabel, desc, cost }`
     2) In `loadProgression()` -> `defaults.owned`:
        - Add `pistol_custom_var: false` (or `true` to start unlocked).
     3) In `firePrimary()` (LMB) and `fireAlt()` (RMB):
        - Check `if (variant === "custom_var") { ... }`
        - Helpers: `fireHitscan(...)`, `projectiles.push(...)`, `beams.push(...)`,
          `createExplosion(x, y, r, dmg, canHurtPlayer)`, `SFX.*()`.

   To ADD A BRAND-NEW WEAPON SLOT (e.g. Slot 5):
     1) Duplicate a weapon button in `ultrakill.html` inside `.weapon-slots`.
     2) Add the slot object to `WEAPON_CATALOG`, `loadProgression()`,
        `cycleUnlockedWeapon()`, `syncWeaponCardsUI()`, `renderTerminalShop()`,
        the keydown listener, `firePrimary()`, and `fireAlt()`.

   -------------------------------------------------------------------------
   [GUIDE 6] TESTING & DEV MODE
   -------------------------------------------------------------------------
   - Enter CHEAT_PASSWORD (default: "tueminh@123") in the sidebar password
     box, then press [G] to toggle the Cheat Menu.
   - Turn on Dev Mode to use:
       * Noclip + Flight [N]  (WASD/Space/C fly through walls, Shift = turbo)
       * Enemies Target Player (ON/OFF)

   -------------------------------------------------------------------------
   [GUIDE 7] ELEVATED / EDITABLE FLOORING & CUSTOM ENTRANCE / EXIT DOORS
   -------------------------------------------------------------------------
   Level 2 (`[LEVEL_02]: [ELEVATED_FLOOR_LEVEL]`) demonstrates custom floors
   and repositionable doors. You can add these properties to ANY combat/boss
   room inside CAMPAIGN_LEVELS:

     floorSegments: [
       // Flat raised floor (yStart === yEnd, or shorthand `y: 460`):
       { x: 0,   w: 220, yStart: 480, yEnd: 480 },
       // Ramp going UP (yStart > yEnd because smaller Y is higher on canvas):
       { x: 220, w: 180, yStart: 480, yEnd: 380 },
       // Elevated plateau:
       { x: 400, w: 220, yStart: 380, yEnd: 380 },
       // Ramp going DOWN:
       { x: 620, w: 160, yStart: 380, yEnd: 512 },
       // Raised exit terrace (step-up wall if height difference > 26px):
       { x: 780, w: 240, yStart: 430, yEnd: 430 },
     ],
     entranceDoor: { x: 0,   y: "auto", w: 24, h: 122 }, // "auto" snaps to floor
     exitDoor:     { x: 996, y: "auto", w: 24, h: 122 }, // Or set any X (0..996) & Y!

   LIVE EDITOR: Press [B] or click `[EDITOR] [B]` in the sidebar during play!
     - Drag floor segment handles UP/DOWN on the canvas (or use sliders/buttons).
     - Split/delete segments or uncheck "Keep segment flat" to build ramps.
     - Drag the Entrance [IN] or Exit [OUT] door anywhere in the room.
     - Click "Copy JS" in the editor to paste your layout directly into ultrakill.js!

   WALL CLIMBING & MANTLING:
     - Press into any room wall or elevated floor cliff and hold [W]/[Up] to
       climb UP, [S]/[Down] to climb DOWN, or press [Space] to Wall Jump off.
     - Climbing to the top of an elevated floor cliff automatically mantles
       onto the ledge!

   -------------------------------------------------------------------------
   [GUIDE 8] CHANGEABLE BACKGROUNDS (BUILD OR IMAGE)
   -------------------------------------------------------------------------
   Add a `background` object to any combat/boss room inside CAMPAIGN_LEVELS,
   or edit it live inside the `[EDITOR] [B]` drawer and click "Copy JS":

     background: {
       mode: "build",              // "theme" | "build" | "image"
       skyTop: "#ffffff",          // Top gradient color
       skyBot: "#dbeafe",          // Bottom gradient color
       imageUrl: "images/bg.png",  // Used when mode === "image" (local path or URL)
       fit: "cover",               // "cover" | "stretch" | "tile"
       opacity: 1,                 // 0.1 to 1.0
       shapes: [                   // Built shapes (draggable in [EDITOR] [B]!)
         { type: "circle", x: 510, y: 120, r: 54, color: "#fde047" },
         { type: "rect", x: 110, y: 180, w: 68, h: 352, color: "#94a3b8" },
       ],
     }
   ========================================================================= */

// >>> [GUIDE 0] CENTRAL PLACEHOLDER TEXT CONFIG (Rename your game here!)
const GAME_TEXT = {
  currency: "[CURRENCY]",
  scoreUnit: "[SCORE_UNIT]",
  ammoLabel: "[ALT_AMMO]",
  shopBtnOpen: "[SHOP] [T]",
  shopBtnLocked: "[SHOP] (LOCKED)",
  entryLobby: "[ENTRY_LOBBY]",
  exitLobby: "[EXIT_LOBBY]",
  lobbyDrop: "[ENTRY_DROP]",
  lobbyExit: "[EXIT_DROP]",
  walkingStatus: "[HALLWAY_STATUS]",
  exitOpen: "[EXIT_OPEN]",
  hostilesLabel: "[ENEMIES_LABEL]",
  pausedTitle: "[PAUSED_TITLE]",
  gameOverTitle: "[GAME_OVER_TITLE]",
  gameOverTip: "[GAME_OVER_TIP_PLACEHOLDER]",
  campaignComplete: "[CAMPAIGN_COMPLETE]",
  levelCleared: "[LEVEL_CLEARED]",
  playBtnPrefix: "[PLAY_BTN]",
};
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const W = canvas.width;  // 1020
const H = canvas.height; // 580
const FLOOR_Y = 532;
const GRAVITY = 1520;
const MAX_WAVES = 50;
// Change this password anytime to update the Cheat Menu unlock code:
const CHEAT_PASSWORD = "tueminh@123";

// =========================================================================
// >>> [GUIDE 3] ARENA MAP THEMES (Index 0 = White Template Background)
// Set `mapIdx` in CAMPAIGN_LEVELS to choose any theme below (0 = White).
// =========================================================================
const ARENA_MAPS = [
  {
    id: "white_template",
    shortName: "[THEME_00]",
    fullName: "[THEME_00_TITLE]",
    skyTop: "#ffffff",
    skyMid: "#ffffff",
    skyBot: "#ffffff",
    gridColor: "rgba(15, 23, 42, 0.08)",
    floorColor: "#18181b",
    floorTrim: "#0f172a",
    platFill: "#27272a",
    platTrim: "#0284c7",
    accent: "#0f172a",
    badgeText: "#e2e8f0",
    theme: "white_template",
    platforms: [
      { x: 110, y: 420, w: 220, h: 14 },
      { x: 690, y: 420, w: 220, h: 14 },
      { x: 375, y: 315, w: 270, h: 14 },
      { x: 150, y: 215, w: 185, h: 14 },
      { x: 685, y: 215, w: 185, h: 14 },
    ],
    hookpoints: [
      { x: 270, y: 120, r: 14 },
      { x: 510, y: 100, r: 14 },
      { x: 750, y: 120, r: 14 },
    ],
  },
  {
    id: "prelude",
    shortName: "[THEME_01]",
    fullName: "[THEME_01_TITLE]",
    skyTop: "#0e0c0c",
    skyMid: "#1c1512",
    skyBot: "#2c1910",
    gridColor: "rgba(249, 115, 22, 0.08)",
    floorColor: "#1b1918",
    floorTrim: "#f97316",
    platFill: "#2a2726",
    platTrim: "#fb923c",
    accent: "#f97316",
    badgeText: "#fed7aa",
    theme: "prelude",
    platforms: [
      { x: 95, y: 424, w: 235, h: 14 },
      { x: 690, y: 424, w: 235, h: 14 },
      { x: 370, y: 328, w: 280, h: 14 },
      { x: 135, y: 218, w: 190, h: 14 },
      { x: 695, y: 218, w: 190, h: 14 },
    ],
    hookpoints: [
      { x: 270, y: 120, r: 14 },
      { x: 510, y: 100, r: 14 },
      { x: 750, y: 120, r: 14 },
    ],
  },
  {
    id: "limbo_cathedral",
    shortName: "[THEME_02]",
    fullName: "[THEME_02_TITLE]",
    skyTop: "#071a19",
    skyMid: "#0d2926",
    skyBot: "#133a32",
    gridColor: "rgba(52, 211, 153, 0.08)",
    floorColor: "#142622",
    floorTrim: "#34d399",
    platFill: "#1d3832",
    platTrim: "#6ee7b7",
    accent: "#34d399",
    badgeText: "#a7f3d0",
    theme: "limbo",
    platforms: [
      { x: 70, y: 428, w: 185, h: 14 },
      { x: 765, y: 428, w: 185, h: 14 },
      { x: 325, y: 355, w: 370, h: 14 },
      { x: 90, y: 242, w: 210, h: 14 },
      { x: 720, y: 242, w: 210, h: 14 },
      { x: 420, y: 175, w: 180, h: 14, moveAxis: "y", amp: 24, speed: 1.4 },
    ],
    hookpoints: [
      { x: 210, y: 128, r: 14 },
      { x: 510, y: 86, r: 14 },
      { x: 810, y: 128, r: 14 },
      { x: 510, y: 268, r: 13 },
    ],
  },
  {
    id: "lust_skyline",
    shortName: "[THEME_03]",
    fullName: "[THEME_03_TITLE]",
    skyTop: "#140826",
    skyMid: "#240d40",
    skyBot: "#3b104c",
    gridColor: "rgba(232, 121, 249, 0.09)",
    floorColor: "#1a1026",
    floorTrim: "#e879f9",
    platFill: "#2b1742",
    platTrim: "#f472b6",
    accent: "#e879f9",
    badgeText: "#f5d0fe",
    theme: "lust",
    platforms: [
      { x: 80, y: 432, w: 250, h: 14 },
      { x: 690, y: 432, w: 250, h: 14 },
      { x: 400, y: 345, w: 220, h: 14, moveAxis: "x", amp: 125, speed: 1.15 },
      { x: 120, y: 245, w: 165, h: 14 },
      { x: 735, y: 245, w: 165, h: 14 },
      { x: 410, y: 185, w: 200, h: 14 },
    ],
    hookpoints: [
      { x: 260, y: 130, r: 14 },
      { x: 510, y: 102, r: 14 },
      { x: 760, y: 130, r: 14 },
    ],
  },
  {
    id: "greed_pyramid",
    shortName: "[THEME_04]",
    fullName: "[THEME_04_TITLE]",
    skyTop: "#1f1206",
    skyMid: "#3b1f09",
    skyBot: "#5c2e0c",
    gridColor: "rgba(250, 204, 21, 0.09)",
    floorColor: "#26180a",
    floorTrim: "#facc15",
    platFill: "#3d270f",
    platTrim: "#fbbf24",
    accent: "#facc15",
    badgeText: "#fef08a",
    theme: "greed",
    platforms: [
      { x: 110, y: 434, w: 260, h: 14 },
      { x: 650, y: 434, w: 260, h: 14 },
      { x: 225, y: 336, w: 215, h: 14 },
      { x: 580, y: 336, w: 215, h: 14 },
      { x: 355, y: 238, w: 310, h: 14 },
    ],
    hookpoints: [
      { x: 145, y: 175, r: 14 },
      { x: 380, y: 112, r: 14 },
      { x: 640, y: 112, r: 14 },
      { x: 875, y: 175, r: 14 },
    ],
  },
  {
    id: "violence_sanctum",
    shortName: "[THEME_05]",
    fullName: "[THEME_05_TITLE]",
    skyTop: "#140406",
    skyMid: "#29070b",
    skyBot: "#450a12",
    gridColor: "rgba(248, 113, 113, 0.11)",
    floorColor: "#1c1214",
    floorTrim: "#f87171",
    platFill: "#2e1a1e",
    platTrim: "#f8fafc",
    accent: "#f43f5e",
    badgeText: "#fecdd3",
    theme: "violence",
    platforms: [
      { x: 95, y: 422, w: 185, h: 14, moveAxis: "y", amp: 28, speed: 1.5, phase: 0 },
      { x: 740, y: 422, w: 185, h: 14, moveAxis: "y", amp: 28, speed: 1.5, phase: Math.PI },
      { x: 350, y: 342, w: 320, h: 14 },
      { x: 135, y: 226, w: 195, h: 14 },
      { x: 690, y: 226, w: 195, h: 14 },
      { x: 425, y: 158, w: 170, h: 14, moveAxis: "x", amp: 95, speed: 1.35 },
    ],
    hookpoints: [
      { x: 240, y: 115, r: 14 },
      { x: 510, y: 84, r: 14 },
      { x: 780, y: 115, r: 14 },
      { x: 510, y: 256, r: 13 },
    ],
  },
];

let currentMapIndex = 0;
let currentMap = ARENA_MAPS[0];
let PLATFORMS = [];
let HOOKPOINTS = [];
let mapFlashTimer = 0;
let mapFlashColor = "#ef4444";

// =========================================================================
// >>> [GUIDE 1] CAMPAIGN LEVELS — TEMPLATE (1 LEVEL ONLY)
// Add new level objects to this array! The Start Screen dropdown and
// Cheat Menu Level Jumper will automatically include every level you add.
// =========================================================================
const CAMPAIGN_LEVELS = [
  {
    code: "[LEVEL_015]",
    name: "[LEVEL_TITLE]",
    mapIdx: 0,           // 0 = ARENA_MAPS[0] (Pure White Background)
    isBossStage: true,   // true = rooms play in exact order listed below
    skipFreefall: true,  // true = skip 5s intro drop shaft while testing
    parTime: 90,
    parStyle: 1800,
    clearBonus: 1000,
    rooms: [
      { kind: "walk", hallStyle: "white_hallway", title: "[HALLWAY_TITLE]" },
      {
        kind: "combat",
        arenaLayout: "template_arena",
        title: "[ROOM_01_TITLE]",
        // Edit this array to spawn any enemy from ENEMY_DEFS (or [] for empty room):
        enemies: ["husk", "husk", "stray"],
      },
    ],
  },
  // >>> [GUIDE 7] EXTRA LEVEL WITH ELEVATED / EDITABLE FLOORING & MOVABLE DOORS
  {
    code: "[LEVEL_02]",
    name: "[ELEVATED_FLOOR_LEVEL]",
    mapIdx: 0,           // 0 = Pure White Background
    isBossStage: true,
    skipFreefall: true,
    parTime: 110,
    parStyle: 2200,
    clearBonus: 1400,
    rooms: [
      { kind: "walk", hallStyle: "white_hallway", title: "[HALLWAY_02_TITLE]" },
      {
        kind: "combat",
        arenaLayout: "elevated_floor_arena",
        title: "[ELEVATED_ROOM_TITLE]",
        // Press [B] in-game to edit these floors & doors live, then click "Copy JS"!
        floorSegments: [
          { x: 0,   w: 200, yStart: 480, yEnd: 480 }, // Raised Entrance Ledge
          { x: 200, w: 180, yStart: 480, yEnd: 380 }, // Ramp Going UP
          { x: 380, w: 220, yStart: 380, yEnd: 380 }, // Elevated Center Deck
          { x: 600, w: 170, yStart: 380, yEnd: 512 }, // Ramp Going DOWN
          { x: 770, w: 250, yStart: 430, yEnd: 430 }, // Raised Exit Terrace
        ],
        // Set x (0..996) and y ("auto" snaps to floor, or any Y from 140..532)
        entranceDoor: { x: 0,   y: "auto", w: 24, h: 122 },
        exitDoor:     { x: 996, y: "auto", w: 24, h: 122 },
        enemies: ["husk", "stray", "drone"],
      },
    ],
  },
];

// =========================================================================
// UNIQUE BATTLE LEVEL DESIGNS (Every Combat & Boss Room Has Its Own Layout!)
// =========================================================================
// >>> [GUIDE 2] ARENA LAYOUTS (Add your own platform & hookpoint presets here!)
const ARENA_LAYOUTS = {
  elevated_floor_arena: {
    arch: "none",
    platforms: [
      { x: 140, y: 270, w: 190, h: 14 },
      { x: 415, y: 210, w: 190, h: 14 },
      { x: 690, y: 260, w: 190, h: 14 },
    ],
    hookpoints: [
      { x: 290, y: 120, r: 14 },
      { x: 510, y: 95, r: 14 },
      { x: 730, y: 120, r: 14 },
    ],
  },
  template_arena: {
    arch: "none",
    platforms: [
      { x: 110, y: 420, w: 220, h: 14 },
      { x: 690, y: 420, w: 220, h: 14 },
      { x: 375, y: 315, w: 270, h: 14 },
      { x: 150, y: 215, w: 185, h: 14 },
      { x: 685, y: 215, w: 185, h: 14 },
    ],
    hookpoints: [
      { x: 270, y: 120, r: 14 },
      { x: 510, y: 100, r: 14 },
      { x: 750, y: 120, r: 14 },
    ],
  },
  tutorial_move: {
    arch: "twin_towers",
    platforms: [
      { x: 220, y: 424, w: 200, h: 14 },
      { x: 650, y: 424, w: 200, h: 14 },
    ],
    hookpoints: [],
  },
  tutorial_coin: {
    arch: "diagonal_gantry",
    platforms: [
      { x: 425, y: 245, w: 170, h: 14 },
      { x: 705, y: 365, w: 175, h: 14 },
      { x: 775, y: 215, w: 170, h: 14 },
    ],
    hookpoints: [],
  },
  tutorial_slam: {
    arch: "crusher_lifts",
    platforms: [
      { x: 220, y: 365, w: 185, h: 14 },
      { x: 695, y: 365, w: 185, h: 14 },
      { x: 430, y: 255, w: 160, h: 14 },
    ],
    hookpoints: [],
  },
  tutorial_parry: {
    arch: "monolith_ring",
    platforms: [
      { x: 675, y: 385, w: 175, h: 14 },
    ],
    hookpoints: [],
  },
  tutorial_whiplash: {
    arch: "twin_statue_hall",
    platforms: [
      { x: 455, y: 245, w: 170, h: 14 },
      { x: 675, y: 390, w: 170, h: 14 },
    ],
    hookpoints: [
      { x: 320, y: 170, r: 14 },
      { x: 670, y: 155, r: 14 },
    ],
  },
  tutorial_fire: {
    arch: "staggered_vault",
    platforms: [
      { x: 625, y: 355, w: 170, h: 14 },
      { x: 775, y: 225, w: 170, h: 14 },
    ],
    hookpoints: [],
  },
  incinerator_pit: {
    arch: "twin_towers",
    platforms: [
      { x: 115, y: 425, w: 185, h: 14 },
      { x: 720, y: 425, w: 185, h: 14 },
      { x: 350, y: 345, w: 320, h: 14 },
      { x: 430, y: 215, w: 160, h: 14 },
    ],
    hookpoints: [
      { x: 245, y: 205, r: 14 },
      { x: 775, y: 205, r: 14 },
    ],
  },
  smelter_tiers: {
    arch: "diagonal_gantry",
    platforms: [
      { x: 110, y: 440, w: 200, h: 14 },
      { x: 335, y: 365, w: 200, h: 14 },
      { x: 560, y: 290, w: 210, h: 14 },
      { x: 760, y: 215, w: 180, h: 14 },
      { x: 150, y: 250, w: 175, h: 14 },
    ],
    hookpoints: [
      { x: 360, y: 150, r: 14 },
      { x: 640, y: 120, r: 14 },
      { x: 850, y: 365, r: 13 },
    ],
  },
  processing_bay: {
    arch: "crusher_lifts",
    platforms: [
      { x: 110, y: 380, w: 165, h: 14, moveAxis: "y", amp: 65, speed: 1.5, phase: 0 },
      { x: 745, y: 380, w: 165, h: 14, moveAxis: "y", amp: 65, speed: 1.5, phase: Math.PI },
      { x: 340, y: 315, w: 340, h: 14 },
      { x: 390, y: 195, w: 240, h: 14 },
    ],
    hookpoints: [
      { x: 265, y: 145, r: 14 },
      { x: 510, y: 98, r: 14 },
      { x: 755, y: 145, r: 14 },
    ],
  },
  meatgrinder_arena: {
    arch: "boss_colosseum",
    platforms: [
      { x: 85, y: 375, w: 160, h: 14 },
      { x: 775, y: 375, w: 160, h: 14 },
      { x: 395, y: 245, w: 230, h: 14 },
    ],
    hookpoints: [
      { x: 230, y: 150, r: 14 },
      { x: 510, y: 110, r: 14 },
      { x: 790, y: 150, r: 14 },
      { x: 510, y: 365, r: 13 },
    ],
  },
  slag_foundry: {
    arch: "trolley_bridge",
    platforms: [
      { x: 90, y: 420, w: 225, h: 14 },
      { x: 705, y: 420, w: 225, h: 14 },
      { x: 405, y: 330, w: 210, h: 14, moveAxis: "x", amp: 135, speed: 1.25, phase: 0 },
      { x: 115, y: 225, w: 185, h: 14 },
      { x: 720, y: 225, w: 185, h: 14 },
    ],
    hookpoints: [
      { x: 345, y: 135, r: 14 },
      { x: 675, y: 135, r: 14 },
    ],
  },
  maurice_monolith: {
    arch: "monolith_ring",
    platforms: [
      { x: 95, y: 428, w: 190, h: 14 },
      { x: 735, y: 428, w: 190, h: 14 },
      { x: 145, y: 280, w: 165, h: 14 },
      { x: 710, y: 280, w: 165, h: 14 },
      { x: 410, y: 175, w: 200, h: 14 },
    ],
    hookpoints: [
      { x: 315, y: 150, r: 14 },
      { x: 705, y: 150, r: 14 },
      { x: 510, y: 350, r: 13 },
    ],
  },
  guardian_antechamber: {
    arch: "staggered_vault",
    platforms: [
      { x: 140, y: 432, w: 175, h: 14 },
      { x: 440, y: 392, w: 160, h: 14 },
      { x: 710, y: 432, w: 175, h: 14 },
      { x: 255, y: 278, w: 185, h: 14 },
      { x: 580, y: 278, w: 185, h: 14 },
      { x: 420, y: 165, w: 180, h: 14 },
    ],
    hookpoints: [
      { x: 175, y: 160, r: 14 },
      { x: 845, y: 160, r: 14 },
    ],
  },
  cerberus_sanctuary: {
    arch: "twin_statue_hall",
    platforms: [
      { x: 80, y: 355, w: 175, h: 14 },
      { x: 765, y: 355, w: 175, h: 14 },
      { x: 375, y: 230, w: 270, h: 14 },
    ],
    hookpoints: [
      { x: 245, y: 140, r: 14 },
      { x: 510, y: 105, r: 14 },
      { x: 775, y: 140, r: 14 },
      { x: 310, y: 320, r: 13 },
      { x: 710, y: 320, r: 13 },
    ],
  },
  courtyard_arches: {
    arch: "cloister_gallery",
    platforms: [
      { x: 80, y: 426, w: 220, h: 14 },
      { x: 720, y: 426, w: 220, h: 14 },
      { x: 320, y: 328, w: 380, h: 14 },
      { x: 120, y: 215, w: 210, h: 14 },
      { x: 690, y: 215, w: 210, h: 14 },
    ],
    hookpoints: [
      { x: 510, y: 115, r: 14 },
      { x: 250, y: 115, r: 14 },
      { x: 770, y: 115, r: 14 },
    ],
  },
  cathedral_nave: {
    arch: "bell_tower",
    platforms: [
      { x: 345, y: 432, w: 330, h: 14 },
      { x: 390, y: 322, w: 240, h: 14 },
      { x: 430, y: 212, w: 160, h: 14 },
      { x: 90, y: 345, w: 165, h: 14, moveAxis: "y", amp: 45, speed: 1.3, phase: 0 },
      { x: 765, y: 345, w: 165, h: 14, moveAxis: "y", amp: 45, speed: 1.3, phase: Math.PI },
    ],
    hookpoints: [
      { x: 255, y: 155, r: 14 },
      { x: 765, y: 155, r: 14 },
    ],
  },
  v2_dueling_hall: {
    arch: "moonlit_gallery",
    platforms: [
      { x: 140, y: 390, w: 265, h: 14 },
      { x: 615, y: 390, w: 265, h: 14 },
      { x: 90, y: 255, w: 170, h: 14 },
      { x: 760, y: 255, w: 170, h: 14 },
      { x: 400, y: 225, w: 220, h: 14 },
    ],
    hookpoints: [
      { x: 300, y: 135, r: 14 },
      { x: 510, y: 95, r: 14 },
      { x: 720, y: 135, r: 14 },
    ],
  },
  skyline_platforms: {
    arch: "neon_bridges",
    platforms: [
      { x: 85, y: 425, w: 205, h: 14 },
      { x: 730, y: 425, w: 205, h: 14 },
      { x: 395, y: 355, w: 230, h: 14, moveAxis: "x", amp: 130, speed: 1.3, phase: 0 },
      { x: 395, y: 220, w: 230, h: 14, moveAxis: "x", amp: 130, speed: 1.3, phase: Math.PI },
    ],
    hookpoints: [
      { x: 205, y: 145, r: 14 },
      { x: 510, y: 100, r: 14 },
      { x: 815, y: 145, r: 14 },
    ],
  },
  tower_apex: {
    arch: "spire_pads",
    platforms: [
      { x: 95, y: 385, w: 135, h: 14, moveAxis: "y", amp: 60, speed: 1.6, phase: 0 },
      { x: 790, y: 385, w: 135, h: 14, moveAxis: "y", amp: 60, speed: 1.6, phase: 1.5 },
      { x: 270, y: 340, w: 145, h: 14 },
      { x: 605, y: 340, w: 145, h: 14 },
      { x: 425, y: 220, w: 170, h: 14 },
    ],
    hookpoints: [
      { x: 325, y: 155, r: 14 },
      { x: 695, y: 155, r: 14 },
      { x: 510, y: 375, r: 13 },
    ],
  },
  upper_overpass: {
    arch: "highway_deck",
    platforms: [
      { x: 80, y: 365, w: 255, h: 14 },
      { x: 385, y: 365, w: 250, h: 14 },
      { x: 685, y: 365, w: 255, h: 14 },
      { x: 225, y: 225, w: 215, h: 14 },
      { x: 580, y: 225, w: 215, h: 14 },
    ],
    hookpoints: [
      { x: 145, y: 135, r: 14 },
      { x: 510, y: 115, r: 14 },
      { x: 875, y: 135, r: 14 },
    ],
  },
  throne_plaza: {
    arch: "amphitheater",
    platforms: [
      { x: 95, y: 440, w: 210, h: 14 },
      { x: 715, y: 440, w: 210, h: 14 },
      { x: 165, y: 345, w: 195, h: 14 },
      { x: 660, y: 345, w: 195, h: 14 },
      { x: 265, y: 245, w: 175, h: 14 },
      { x: 580, y: 245, w: 175, h: 14 },
    ],
    hookpoints: [
      { x: 510, y: 130, r: 14 },
      { x: 510, y: 300, r: 13 },
    ],
  },
  sunken_courtyard: {
    arch: "obelisk_pit",
    platforms: [
      { x: 75, y: 395, w: 220, h: 14 },
      { x: 725, y: 395, w: 220, h: 14 },
      { x: 115, y: 255, w: 175, h: 14 },
      { x: 730, y: 255, w: 175, h: 14 },
      { x: 405, y: 280, w: 210, h: 14, moveAxis: "y", amp: 48, speed: 1.4, phase: 0 },
    ],
    hookpoints: [
      { x: 345, y: 145, r: 14 },
      { x: 675, y: 145, r: 14 },
    ],
  },
  pyramid_gates: {
    arch: "pyramid_center",
    platforms: [
      { x: 200, y: 432, w: 620, h: 14 },
      { x: 295, y: 332, w: 430, h: 14 },
      { x: 395, y: 232, w: 230, h: 14 },
    ],
    hookpoints: [
      { x: 145, y: 215, r: 14 },
      { x: 510, y: 110, r: 14 },
      { x: 875, y: 215, r: 14 },
    ],
  },
  heavens_antechamber: {
    arch: "golden_dais",
    platforms: [
      { x: 120, y: 390, w: 170, h: 14, moveAxis: "y", amp: 38, speed: 1.45, phase: 0 },
      { x: 425, y: 340, w: 170, h: 14, moveAxis: "y", amp: 38, speed: 1.45, phase: 2.1 },
      { x: 730, y: 390, w: 170, h: 14, moveAxis: "y", amp: 38, speed: 1.45, phase: 4.2 },
      { x: 265, y: 220, w: 185, h: 14 },
      { x: 570, y: 220, w: 185, h: 14 },
    ],
    hookpoints: [
      { x: 180, y: 130, r: 14 },
      { x: 510, y: 105, r: 14 },
      { x: 840, y: 130, r: 14 },
    ],
  },
  gabriel_chamber: {
    arch: "cathedral_vault",
    platforms: [
      { x: 85, y: 405, w: 180, h: 14 },
      { x: 755, y: 405, w: 180, h: 14 },
      { x: 385, y: 325, w: 250, h: 14 },
      { x: 115, y: 210, w: 155, h: 14 },
      { x: 750, y: 210, w: 155, h: 14 },
    ],
    hookpoints: [
      { x: 320, y: 145, r: 14 },
      { x: 510, y: 95, r: 14 },
      { x: 700, y: 145, r: 14 },
      { x: 270, y: 315, r: 13 },
      { x: 750, y: 315, r: 13 },
    ],
  },
  earthmover_deck: {
    arch: "outside_scaffold",
    platforms: [
      { x: 145, y: 440, w: 185, h: 13 },
      { x: 405, y: 382, w: 205, h: 13, moveAxis: "y", amp: 24, speed: 1.35, phase: 0 },
      { x: 685, y: 438, w: 190, h: 13 },
      { x: 120, y: 285, w: 185, h: 13 },
      { x: 420, y: 220, w: 215, h: 13, moveAxis: "x", amp: 65, speed: 1.1, phase: 0 },
      { x: 705, y: 295, w: 170, h: 13 },
    ],
    hookpoints: [
      { x: 245, y: 155, r: 14 },
      { x: 485, y: 112, r: 14 },
      { x: 720, y: 145, r: 14 },
      { x: 350, y: 295, r: 13 },
      { x: 645, y: 245, r: 13 },
    ],
  },
  earthmover_boss_deck: {
    arch: "outside_siege",
    platforms: [
      { x: 145, y: 448, w: 170, h: 13 },
      { x: 360, y: 392, w: 165, h: 13, moveAxis: "x", amp: 55, speed: 1.25, phase: 0 },
      { x: 585, y: 340, w: 165, h: 13 },
      { x: 165, y: 310, w: 165, h: 13, moveAxis: "y", amp: 32, speed: 1.5, phase: 0 },
      { x: 430, y: 235, w: 185, h: 13 },
      { x: 655, y: 442, w: 185, h: 13 },
    ],
    hookpoints: [
      { x: 255, y: 160, r: 14 },
      { x: 485, y: 115, r: 14 },
      { x: 705, y: 155, r: 14 },
      { x: 545, y: 265, r: 13 },
    ],
  },
  cloister_vault: {
    arch: "bell_tower",
    platforms: [
      { x: 100, y: 420, w: 185, h: 14 },
      { x: 735, y: 420, w: 185, h: 14 },
      { x: 355, y: 350, w: 310, h: 14, moveAxis: "x", amp: 90, speed: 1.1, phase: 0 },
      { x: 180, y: 225, w: 195, h: 14 },
      { x: 645, y: 225, w: 195, h: 14 },
    ],
    hookpoints: [
      { x: 510, y: 118, r: 14 },
      { x: 155, y: 135, r: 13 },
      { x: 865, y: 135, r: 13 },
    ],
  },
  relay_spire: {
    arch: "spire_pads",
    platforms: [
      { x: 115, y: 430, w: 215, h: 14 },
      { x: 690, y: 430, w: 215, h: 14 },
      { x: 405, y: 325, w: 210, h: 14, moveAxis: "y", amp: 55, speed: 1.45, phase: 0 },
      { x: 140, y: 210, w: 185, h: 14 },
      { x: 695, y: 210, w: 185, h: 14 },
    ],
    hookpoints: [
      { x: 355, y: 140, r: 14 },
      { x: 665, y: 140, r: 14 },
      { x: 510, y: 210, r: 13 },
    ],
  },
  sun_altar: {
    arch: "pyramid_center",
    platforms: [
      { x: 95, y: 418, w: 190, h: 14 },
      { x: 735, y: 418, w: 190, h: 14 },
      { x: 325, y: 355, w: 370, h: 14 },
      { x: 205, y: 235, w: 175, h: 14 },
      { x: 640, y: 235, w: 175, h: 14 },
    ],
    hookpoints: [
      { x: 510, y: 115, r: 14 },
      { x: 160, y: 150, r: 14 },
      { x: 860, y: 150, r: 14 },
    ],
  },
  warfront_gantry: {
    arch: "outside_scaffold",
    platforms: [
      { x: 130, y: 436, w: 175, h: 13 },
      { x: 365, y: 360, w: 200, h: 13, moveAxis: "x", amp: 60, speed: 1.2, phase: 0 },
      { x: 660, y: 432, w: 195, h: 13 },
      { x: 155, y: 268, w: 180, h: 13, moveAxis: "y", amp: 28, speed: 1.4, phase: 0 },
      { x: 655, y: 268, w: 185, h: 13, moveAxis: "y", amp: 28, speed: 1.4, phase: Math.PI },
      { x: 425, y: 185, w: 170, h: 13 },
    ],
    hookpoints: [
      { x: 265, y: 145, r: 14 },
      { x: 510, y: 100, r: 14 },
      { x: 745, y: 145, r: 14 },
    ],
  },
  sanctum_gauntlet: {
    arch: "monolith_ring",
    platforms: [
      { x: 95, y: 425, w: 215, h: 14 },
      { x: 710, y: 425, w: 215, h: 14 },
      { x: 385, y: 340, w: 250, h: 14, moveAxis: "y", amp: 44, speed: 1.5, phase: 0 },
      { x: 120, y: 225, w: 180, h: 14 },
      { x: 720, y: 225, w: 180, h: 14 },
    ],
    hookpoints: [
      { x: 335, y: 145, r: 14 },
      { x: 685, y: 145, r: 14 },
      { x: 510, y: 220, r: 13 },
    ],
  },
  prime_antechamber: {
    arch: "twin_statue_hall",
    platforms: [
      { x: 145, y: 415, w: 170, h: 14, moveAxis: "y", amp: 42, speed: 1.4, phase: 0 },
      { x: 705, y: 415, w: 170, h: 14, moveAxis: "y", amp: 42, speed: 1.4, phase: Math.PI },
      { x: 360, y: 315, w: 300, h: 14 },
      { x: 415, y: 195, w: 190, h: 14 },
    ],
    hookpoints: [
      { x: 245, y: 140, r: 14 },
      { x: 510, y: 98, r: 14 },
      { x: 775, y: 140, r: 14 },
    ],
  },
  prime_sanctum: {
    arch: "prime_obelisk",
    platforms: [
      { x: 120, y: 375, w: 185, h: 14 },
      { x: 715, y: 375, w: 185, h: 14 },
      { x: 410, y: 245, w: 200, h: 14, moveAxis: "y", amp: 26, speed: 1.2, phase: 0 },
    ],
    hookpoints: [
      { x: 235, y: 150, r: 14 },
      { x: 510, y: 105, r: 14 },
      { x: 785, y: 150, r: 14 },
      { x: 510, y: 380, r: 13 },
    ],
  },
};

// =========================================================================
// LIFELESS & MECHANICAL HALLWAY PRESETS (Distinct Geometry & Brutalist Props per Level)
// =========================================================================
// >>> [GUIDE 3] HALLWAY PRESETS (White minimalist corridor + dark industrial presets)
const HALLWAY_PRESETS = {
  white_hallway: {
    isWhiteTemplate: true,
    width: 680,
    ceilingY: 260,
    terminalX: 340,
    skyTop: "#ffffff",
    skyMid: "#ffffff",
    skyBot: "#ffffff",
    wallPlate: "#ffffff",
    bulkhead: "#e4e4e7",
    trim: "#3f3f46",
    floor: "#18181b",
    lampColor: "rgba(15, 23, 42, 0.14)",
    coneColor: "rgba(15, 23, 42, 0.03)",
    grid: "rgba(15, 23, 42, 0.07)",
    bayStep: 200,
    propType: "none",
    prefix: "[HALL_00]",
    platforms: [],
    hookpoints: [],
  },
  intake_duct: {
    width: 1460,
    ceilingY: 274,
    terminalX: 700,
    skyTop: "#0a0b0d",
    skyMid: "#131518",
    skyBot: "#1b1d20",
    wallPlate: "#16181c",
    bulkhead: "#0f1013",
    trim: "#52525b",
    floor: "#17181b",
    lampColor: "rgba(214, 211, 209, 0.78)",
    coneColor: "rgba(203, 213, 225, 0.08)",
    grid: "rgba(148, 163, 184, 0.05)",
    bayStep: 200,
    propType: "vents",
    prefix: "DUCT-01",
    platforms: [
      { x: 300, y: 462, w: 190, h: 12 },
      { x: 930, y: 462, w: 190, h: 12 },
    ],
    hookpoints: [{ x: 615, y: 348, r: 12 }],
  },
  piston_shaft: {
    width: 1580,
    ceilingY: 262,
    terminalX: 790,
    skyTop: "#09090b",
    skyMid: "#121215",
    skyBot: "#18181b",
    wallPlate: "#151519",
    bulkhead: "#0c0c0f",
    trim: "#71717a",
    floor: "#151518",
    lampColor: "rgba(226, 204, 170, 0.65)",
    coneColor: "rgba(214, 194, 160, 0.07)",
    grid: "rgba(161, 161, 170, 0.05)",
    bayStep: 220,
    propType: "pistons",
    prefix: "PRESS-02",
    platforms: [
      { x: 260, y: 454, w: 150, h: 12 },
      { x: 520, y: 416, w: 145, h: 12 },
      { x: 1030, y: 454, w: 175, h: 12 },
    ],
    hookpoints: [
      { x: 420, y: 336, r: 12 },
      { x: 1120, y: 340, r: 12 },
    ],
  },
  turbine_vent: {
    width: 1500,
    ceilingY: 254,
    terminalX: 740,
    skyTop: "#07080a",
    skyMid: "#0f1114",
    skyBot: "#16191e",
    wallPlate: "#13161b",
    bulkhead: "#0a0c0f",
    trim: "#64748b",
    floor: "#14171c",
    lampColor: "rgba(203, 213, 225, 0.65)",
    coneColor: "rgba(148, 163, 184, 0.08)",
    grid: "rgba(148, 163, 184, 0.05)",
    bayStep: 230,
    propType: "turbines",
    prefix: "VENT-05",
    platforms: [
      { x: 340, y: 452, w: 220, h: 12 },
      { x: 960, y: 432, w: 200, h: 12 },
    ],
    hookpoints: [
      { x: 515, y: 330, r: 12 },
      { x: 1060, y: 330, r: 12 },
    ],
  },
  sterile_shell: {
    width: 1520,
    ceilingY: 260,
    terminalX: 755,
    skyTop: "#0c0f10",
    skyMid: "#171c1d",
    skyBot: "#202628",
    wallPlate: "#1e2426",
    bulkhead: "#111517",
    trim: "#64748b",
    floor: "#1a2022",
    lampColor: "rgba(207, 232, 235, 0.72)",
    coneColor: "rgba(186, 220, 224, 0.07)",
    grid: "rgba(148, 163, 184, 0.05)",
    bayStep: 210,
    propType: "cracked_panels",
    prefix: "CELL-1A",
    platforms: [
      { x: 290, y: 462, w: 165, h: 12 },
      { x: 950, y: 462, w: 165, h: 12 },
      { x: 640, y: 410, w: 230, h: 12 },
    ],
    hookpoints: [
      { x: 465, y: 336, r: 12 },
      { x: 1060, y: 336, r: 12 },
    ],
  },
  wire_conduit: {
    width: 1420,
    ceilingY: 280,
    terminalX: 690,
    skyTop: "#090b0c",
    skyMid: "#111517",
    skyBot: "#171c1f",
    wallPlate: "#14181b",
    bulkhead: "#0b0e10",
    trim: "#475569",
    floor: "#13171a",
    lampColor: "rgba(186, 230, 253, 0.58)",
    coneColor: "rgba(148, 163, 184, 0.06)",
    grid: "rgba(100, 116, 139, 0.06)",
    bayStep: 190,
    propType: "cables",
    prefix: "SUB-1B",
    platforms: [
      { x: 250, y: 468, w: 230, h: 12 },
      { x: 890, y: 468, w: 230, h: 12 },
    ],
    hookpoints: [{ x: 700, y: 354, r: 12 }],
  },
  hv_tunnel: {
    width: 1600,
    ceilingY: 256,
    terminalX: 800,
    skyTop: "#0a0910",
    skyMid: "#13121b",
    skyBot: "#1a1824",
    wallPlate: "#161520",
    bulkhead: "#0c0b12",
    trim: "#6b7280",
    floor: "#15141d",
    lampColor: "rgba(216, 208, 235, 0.65)",
    coneColor: "rgba(196, 181, 253, 0.06)",
    grid: "rgba(148, 163, 184, 0.05)",
    bayStep: 225,
    propType: "coils",
    prefix: "HV-2A",
    platforms: [
      { x: 255, y: 454, w: 175, h: 12 },
      { x: 545, y: 412, w: 160, h: 12 },
      { x: 985, y: 454, w: 195, h: 12 },
    ],
    hookpoints: [
      { x: 430, y: 332, r: 12 },
      { x: 800, y: 328, r: 12 },
      { x: 1180, y: 332, r: 12 },
    ],
  },
  gantry_bridge: {
    width: 1560,
    ceilingY: 252,
    terminalX: 770,
    skyTop: "#090a0e",
    skyMid: "#11131a",
    skyBot: "#181b24",
    wallPlate: "#141720",
    bulkhead: "#0b0d13",
    trim: "#64748b",
    floor: "#13161e",
    lampColor: "rgba(226, 232, 240, 0.65)",
    coneColor: "rgba(148, 163, 184, 0.07)",
    grid: "rgba(148, 163, 184, 0.05)",
    bayStep: 240,
    propType: "gantry",
    prefix: "RAIL-2B",
    platforms: [
      { x: 280, y: 438, w: 280, h: 12 },
      { x: 960, y: 438, w: 280, h: 12 },
    ],
    hookpoints: [
      { x: 650, y: 334, r: 12 },
      { x: 910, y: 334, r: 12 },
    ],
  },
  clockwork_duct: {
    width: 1540,
    ceilingY: 264,
    terminalX: 760,
    skyTop: "#0e0c09",
    skyMid: "#191611",
    skyBot: "#221e17",
    wallPlate: "#1c1913",
    bulkhead: "#110f0b",
    trim: "#78716c",
    floor: "#1a1712",
    lampColor: "rgba(224, 210, 178, 0.65)",
    coneColor: "rgba(214, 198, 165, 0.07)",
    grid: "rgba(168, 162, 158, 0.05)",
    bayStep: 220,
    propType: "gears",
    prefix: "GEAR-4A",
    platforms: [
      { x: 280, y: 456, w: 170, h: 12 },
      { x: 560, y: 418, w: 140, h: 12 },
      { x: 980, y: 456, w: 180, h: 12 },
    ],
    hookpoints: [
      { x: 460, y: 340, r: 12 },
      { x: 1080, y: 340, r: 12 },
    ],
  },
  sand_silo: {
    width: 1480,
    ceilingY: 274,
    terminalX: 720,
    skyTop: "#0c0b09",
    skyMid: "#161411",
    skyBot: "#1f1c17",
    wallPlate: "#191713",
    bulkhead: "#0f0e0b",
    trim: "#78716c",
    floor: "#171512",
    lampColor: "rgba(214, 200, 172, 0.6)",
    coneColor: "rgba(198, 184, 156, 0.06)",
    grid: "rgba(168, 162, 158, 0.05)",
    bayStep: 205,
    propType: "silo_pipes",
    prefix: "SILO-4B",
    platforms: [
      { x: 320, y: 460, w: 205, h: 12 },
      { x: 930, y: 460, w: 205, h: 12 },
    ],
    hookpoints: [{ x: 720, y: 348, r: 12 }],
  },
  slaughter_rail: {
    width: 1620,
    ceilingY: 258,
    terminalX: 810,
    skyTop: "#0b0b0d",
    skyMid: "#151518",
    skyBot: "#1d1c20",
    wallPlate: "#19191d",
    bulkhead: "#0e0e11",
    trim: "#71717a",
    floor: "#16161a",
    lampColor: "rgba(228, 228, 231, 0.72)",
    coneColor: "rgba(228, 228, 231, 0.07)",
    grid: "rgba(161, 161, 170, 0.05)",
    bayStep: 215,
    propType: "hooks",
    prefix: "WARD-7A",
    platforms: [
      { x: 260, y: 456, w: 180, h: 12 },
      { x: 580, y: 416, w: 160, h: 12 },
      { x: 1040, y: 456, w: 185, h: 12 },
    ],
    hookpoints: [
      { x: 450, y: 334, r: 12 },
      { x: 1120, y: 334, r: 12 },
    ],
  },
  cryo_morgue: {
    width: 1520,
    ceilingY: 270,
    terminalX: 745,
    skyTop: "#08090b",
    skyMid: "#111316",
    skyBot: "#181a1f",
    wallPlate: "#15171c",
    bulkhead: "#0b0c0f",
    trim: "#52525b",
    floor: "#131519",
    lampColor: "rgba(203, 213, 225, 0.62)",
    coneColor: "rgba(186, 200, 215, 0.06)",
    grid: "rgba(148, 163, 184, 0.05)",
    bayStep: 195,
    propType: "morgue_cells",
    prefix: "LOCK-7B",
    platforms: [
      { x: 310, y: 456, w: 195, h: 12 },
      { x: 970, y: 456, w: 195, h: 12 },
    ],
    hookpoints: [{ x: 745, y: 344, r: 12 }],
  },
  earthmover_outside: {
    isOutside: true,
    width: 1640,
    ceilingY: 0,
    terminalX: 780,
    skyTop: "#140406",
    skyMid: "#2c090e",
    skyBot: "#4a1118",
    wallPlate: "transparent",
    bulkhead: "#141318",
    trim: "#ef4444",
    floor: "#1c1214",
    lampColor: "rgba(254, 202, 202, 0.7)",
    coneColor: "rgba(239, 68, 68, 0.08)",
    grid: "rgba(248, 113, 113, 0.04)",
    bayStep: 260,
    propType: "outside_earthmover",
    prefix: "THR-1000",
    hazardFloorZones: [
      { x1: 215, x2: 670 },
      { x1: 890, x2: 1410 },
    ],
    platforms: [
      { x: 245, y: 448, w: 175, h: 12 },
      { x: 465, y: 392, w: 175, h: 12 },
      { x: 925, y: 448, w: 190, h: 12 },
      { x: 1175, y: 392, w: 190, h: 12 },
    ],
    hookpoints: [
      { x: 420, y: 220, r: 13 },
      { x: 780, y: 185, r: 13 },
      { x: 1140, y: 215, r: 13 },
    ],
  },
};

// =========================================================================
// WEAPON ARSENAL & ALTERNATE WEAPON DEFINITIONS (Buyable with Style P!)
// =========================================================================
// >>> [GUIDE 5] WEAPON CATALOG (Standard & Alternate Weapons)
// Add new weapon variants inside any slot and list their key in `order`.
// Remember to also add `<slot>_<key>: false` (or `true`) in loadProgression()
// and handle the variant inside firePrimary() and fireAlt()!
const WEAPON_CATALOG = {
  pistol: {
    key: "1",
    slotName: "[SLOT_1_NAME]",
    order: ["std", "piercer", "sharpshooter", "alt", "alt_piercer", "alt_sharpshooter"],
    std: {
      id: "marksman",
      tag: "1A",
      color: "#4ade80",
      name: "[WEAPON_1A]",
      fullName: "[WEAPON_1A_NAME]",
      altLabel: "[ALT_ACTION_1A]",
      desc: "[WEAPON_1A_DESC] Fast hitscan shot (36 / 55 crit). RMB: toss targetable coin.",
      cost: 0,
    },
    piercer: {
      id: "piercer",
      tag: "1B",
      color: "#38bdf8",
      name: "[WEAPON_1B]",
      fullName: "[WEAPON_1B_NAME]",
      altLabel: "[ALT_ACTION_1B]",
      desc: "[WEAPON_1B_DESC] Fast hitscan. RMB: piercing charge beam (145 dmg).",
      cost: 600,
    },
    sharpshooter: {
      id: "sharpshooter",
      tag: "1C",
      color: "#ef4444",
      name: "[WEAPON_1C]",
      fullName: "[WEAPON_1C_NAME]",
      altLabel: "[ALT_ACTION_1C]",
      desc: "[WEAPON_1C_DESC] Fast hitscan. RMB: 4-bounce wall ricochet shot.",
      cost: 1100,
    },
    alt: {
      id: "slab",
      tag: "1A-ALT",
      isAlt: true,
      color: "#facc15",
      name: "[WEAPON_1A_ALT]",
      fullName: "[WEAPON_1A_ALT_NAME]",
      altLabel: "[ALT_ACTION_1A_ALT]",
      desc: "[WEAPON_1A_ALT_DESC] Heavy piercing shot (82 / 130 crit) + boosted coin bounce.",
      cost: 1500,
    },
    alt_piercer: {
      id: "slab_piercer",
      tag: "1B-ALT",
      isAlt: true,
      color: "#38bdf8",
      name: "[WEAPON_1B_ALT]",
      fullName: "[WEAPON_1B_ALT_NAME]",
      altLabel: "[ALT_ACTION_1B_ALT]",
      desc: "[WEAPON_1B_ALT_DESC] Heavy shot. RMB: overcharged 220 dmg piercing beam.",
      cost: 2100,
    },
    alt_sharpshooter: {
      id: "slab_sharpshooter",
      tag: "1C-ALT",
      isAlt: true,
      color: "#f43f5e",
      name: "[WEAPON_1C_ALT]",
      fullName: "[WEAPON_1C_ALT_NAME]",
      altLabel: "[ALT_ACTION_1C_ALT]",
      desc: "[WEAPON_1C_ALT_DESC] Heavy shot. RMB: 115 dmg/hit 4-bounce ricochet.",
      cost: 2400,
    },
  },
  shotgun: {
    key: "2",
    slotName: "[SLOT_2_NAME]",
    order: ["std", "pump", "sawed_on", "alt"],
    std: {
      id: "core_eject",
      tag: "2A",
      color: "#38bdf8",
      name: "[WEAPON_2A]",
      fullName: "[WEAPON_2A_NAME]",
      altLabel: "[ALT_ACTION_2A]",
      desc: "[WEAPON_2A_DESC] 8-pellet spread (parryable boost). RMB: launch explosive core.",
      cost: 900,
    },
    pump: {
      id: "pump_charge",
      tag: "2B",
      color: "#4ade80",
      name: "[WEAPON_2B]",
      fullName: "[WEAPON_2B_NAME]",
      altLabel: "[ALT_ACTION_2B]",
      desc: "[WEAPON_2B_DESC] RMB charges 1-3x spread; 4th charge triggers blast.",
      cost: 1400,
    },
    sawed_on: {
      id: "sawed_on",
      tag: "2C",
      color: "#ef4444",
      name: "[WEAPON_2C]",
      fullName: "[WEAPON_2C_NAME]",
      altLabel: "[ALT_ACTION_2C]",
      desc: "[WEAPON_2C_DESC] 8-pellet spread. RMB: tethered boomerang blade.",
      cost: 1700,
    },
    alt: {
      id: "jackhammer",
      tag: "2A-ALT",
      isAlt: true,
      color: "#facc15",
      name: "[WEAPON_2A_ALT]",
      fullName: "[WEAPON_2A_ALT_NAME]",
      altLabel: "[ALT_ACTION_2A_ALT]",
      desc: "[WEAPON_2A_ALT_DESC] Speed-scaled melee piston (105-260 dmg). RMB: shockwave blast.",
      cost: 2200,
    },
  },
  nailgun: {
    key: "3",
    slotName: "[SLOT_3_NAME]",
    order: ["std", "overheat", "jumpstart", "alt", "alt_overheat"],
    std: {
      id: "attractor",
      tag: "3A",
      color: "#38bdf8",
      name: "[WEAPON_3A]",
      fullName: "[WEAPON_3A_NAME]",
      altLabel: "[ALT_ACTION_3A]",
      desc: "[WEAPON_3A_DESC] Rapid-fire projectiles curving toward stuck magnets.",
      cost: 1800,
    },
    overheat: {
      id: "overheat",
      tag: "3B",
      color: "#4ade80",
      name: "[WEAPON_3B]",
      fullName: "[WEAPON_3B_NAME]",
      altLabel: "[ALT_ACTION_3B]",
      desc: "[WEAPON_3B_DESC] Rapid fire builds heat. RMB: 1.5s burst fire.",
      cost: 2300,
    },
    jumpstart: {
      id: "jumpstart",
      tag: "3C",
      color: "#ef4444",
      name: "[WEAPON_3C]",
      fullName: "[WEAPON_3C_NAME]",
      altLabel: "[ALT_ACTION_3C]",
      desc: "[WEAPON_3C_DESC] RMB tethers electric shock cable to a target.",
      cost: 2600,
    },
    alt: {
      id: "sawblade",
      tag: "3A-ALT",
      isAlt: true,
      color: "#facc15",
      name: "[WEAPON_3A_ALT]",
      fullName: "[WEAPON_3A_ALT_NAME]",
      altLabel: "[ALT_ACTION_3A_ALT]",
      desc: "[WEAPON_3A_ALT_DESC] Bouncing piercing discs (42 dmg) that orbit magnets.",
      cost: 2800,
    },
    alt_overheat: {
      id: "overheat_saw",
      tag: "3B-ALT",
      isAlt: true,
      color: "#fb923c",
      name: "[WEAPON_3B_ALT]",
      fullName: "[WEAPON_3B_ALT_NAME]",
      altLabel: "[ALT_ACTION_3B_ALT]",
      desc: "[WEAPON_3B_ALT_DESC] Bouncing discs. RMB: heavy 85 dmg blazing disc.",
      cost: 3300,
    },
  },
  railcannon: {
    key: "4",
    slotName: "[SLOT_4_NAME]",
    order: ["std", "screwdriver", "alt"],
    std: {
      id: "electric",
      tag: "4A",
      color: "#38bdf8",
      name: "[WEAPON_4A]",
      fullName: "[WEAPON_4A_NAME]",
      altLabel: "[ALT_ACTION_4A]",
      desc: "[WEAPON_4A_DESC] 10s charge. Piercing 240 dmg beam that chains coins.",
      cost: 3500,
    },
    screwdriver: {
      id: "screwdriver",
      tag: "4B",
      color: "#4ade80",
      name: "[WEAPON_4B]",
      fullName: "[WEAPON_4B_NAME]",
      altLabel: "[ALT_ACTION_4B]",
      desc: "[WEAPON_4B_DESC] 10s charge. Embeds a damage-over-time healing drill.",
      cost: 3800,
    },
    alt: {
      id: "malicious",
      tag: "4A-ALT",
      isAlt: true,
      color: "#ef4444",
      name: "[WEAPON_4A_ALT]",
      fullName: "[WEAPON_4A_ALT_NAME]",
      altLabel: "[ALT_ACTION_4A_ALT]",
      desc: "[WEAPON_4A_ALT_DESC] 10s charge. Heavy 265 dmg explosive beam.",
      cost: 4200,
    },
  },
};

const SAVE_STORAGE_KEY = "game_template_save_v1";

function loadProgression() {
  const defaults = {
    bankP: 0,
    owned: {
      pistol_std: true,
      pistol_piercer: false,
      pistol_sharpshooter: false,
      pistol_alt: false,
      pistol_alt_piercer: false,
      pistol_alt_sharpshooter: false,
      shotgun_std: false,
      shotgun_pump: false,
      shotgun_sawed_on: false,
      shotgun_alt: false,
      nailgun_std: false,
      nailgun_overheat: false,
      nailgun_jumpstart: false,
      nailgun_alt: false,
      nailgun_alt_overheat: false,
      railcannon_std: false,
      railcannon_screwdriver: false,
      railcannon_alt: false,
    },
    equippedVariant: {
      pistol: "std",
      shotgun: "std",
      nailgun: "std",
      railcannon: "std",
    },
    bestRanks: {},
  };
  try {
    const raw = localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      bankP: Math.max(0, Math.floor(Number(parsed.bankP) || 0)),
      owned: { ...defaults.owned, ...(parsed.owned || {}) },
      equippedVariant: { ...defaults.equippedVariant, ...(parsed.equippedVariant || {}) },
      bestRanks: parsed.bestRanks && typeof parsed.bestRanks === "object" ? parsed.bestRanks : {},
    };
  } catch {
    return defaults;
  }
}

const progression = loadProgression();

function saveProgression() {
  try {
    localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(progression));
  } catch {}
}

function isTrainingLevel() {
  const lvl = CAMPAIGN_LEVELS[currentLevelIndex];
  return Boolean(lvl && lvl.isTutorialStage);
}

function getOwnedVariantsForSlot(slot) {
  if (isTrainingLevel()) return slot === "pistol" ? ["std"] : [];
  const cat = WEAPON_CATALOG[slot];
  if (!cat || !cat.order) return [];
  return cat.order.filter((vKey) => Boolean(progression.owned[`${slot}_${vKey}`]));
}

function isSlotUnlocked(slot) {
  return getOwnedVariantsForSlot(slot).length > 0;
}

function getEquippedVariant(slot) {
  if (isTrainingLevel()) return "std";
  const owned = getOwnedVariantsForSlot(slot);
  const pref = progression.equippedVariant[slot] || "std";
  if (owned.includes(pref)) return pref;
  return owned[0] || "std";
}

function applyMapByIndex(mapIdx, announce = false) {
  const nextIdx = ((mapIdx % ARENA_MAPS.length) + ARENA_MAPS.length) % ARENA_MAPS.length;
  const changed = nextIdx !== currentMapIndex || PLATFORMS.length === 0;
  currentMapIndex = nextIdx;
  currentMap = ARENA_MAPS[nextIdx];

  if (changed) {
    PLATFORMS = currentMap.platforms.map((pl) => ({
      ...pl,
      baseX: pl.x,
      baseY: pl.y,
      dx: 0,
      dy: 0,
    }));
    HOOKPOINTS = currentMap.hookpoints.map((hp) => ({ ...hp }));

    if (announce) {
      mapFlashTimer = 0.45;
      mapFlashColor = currentMap.accent;
      spawnShockwave(W / 2, H / 2, 540, currentMap.accent, 6);
    }
  }
  return changed;
}

function applyMapForWave(levelOrWave, announce = false) {
  const lvl = CAMPAIGN_LEVELS[currentLevelIndex] || CAMPAIGN_LEVELS[0];
  return applyMapByIndex(lvl.mapIdx, announce);
}

let currentLevelIndex = 0;
let currentRoomIndex = 0;
let activeLevelRooms = null;
let activeLevelRoomsForIdx = -1;
let activeBattleRoomCount = 2;
let levelElapsed = 0;
let levelTotalStyleEarned = 0;
let levelKills = 0;
let levelRestarts = 0;
let levelPEarned = 0;
let terminalOpen = false;
let terminalWasPlaying = false;

// Initialize Map 1 geometry immediately so the title background renders properly
applyMapByIndex(0, false);

// Style Ranks
const STYLE_RANKS = [
  { min: 0, label: "D", name: "[RANK_D]", color: "#60a5fa" },
  { min: 250, label: "C", name: "[RANK_C]", color: "#4ade80" },
  { min: 650, label: "B", name: "[RANK_B]", color: "#facc15" },
  { min: 1200, label: "A", name: "[RANK_A]", color: "#fb923c" },
  { min: 2000, label: "S", name: "[RANK_S]", color: "#ef4444" },
  { min: 3200, label: "SS", name: "[RANK_SS]", color: "#f43f5e" },
  { min: 4800, label: "SSS", name: "[RANK_SSS]", color: "#e879f9" },
  { min: 7000, label: "MAX", name: "[RANK_MAX]", color: "#fde047" },
];

// =========================================================================
// Synthesized Web Audio SFX
// =========================================================================
let audioCtx = null;
let sfxEnabled = true;

// Embedded Hellevator Shaft Texture & Looping Falling Audio
const HELLEVATOR_BG_IMG = new Image();
HELLEVATOR_BG_IMG.src = "data:image/jpeg;base64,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";

const HELLEVATOR_AUDIO = new Audio("data:audio/mpeg;base64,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gzWu/QAAAy8yAajeoqb9TTmsikrjSYlqnat50XthIKmTOjyFIWsODNd97c2n9/2X//5GS4x2gVZU+OSgdyNgPWk6mGpQzF5Mi4q5ywOwV1dp04eH8A5AD4ZQovVVtFkBNOtOJtopIVntSGJdhJSwEzWqVSGM1ooF69/9X+n////tEtxYKo4ZrAouexQks7zjk1PjE/TUWaOubBFQihFkxkAEasRA2MnP5fQ4/TKQMxD59AwAWBPAJHgzpGkjptm3xcIE5uasvg79hmgi8Rkb/E/UJe9BX/k5ouf/miFM1uc5HBS8diNBW33Y1LJptt4VPpDiRS/0jRmNv6VX1RmNciY//MwF3yr/+5JE2IACqxPKYekzIFkHCRoww6QJ+N0TJYRUQXcs4YSRDqmFRDwApBUOJ7FfvgceW23L9Na5tYF07dw+rZ2wy0FFbtlmV2XL9OWt+/6s/m//RZVI5ZU+MaltAYlv/VdgqCvWGs1UEhx0FXboCRk30vqk39jjP8kV3+UWU3+ykJRGwfMhoBQeDxGomkmcKh4PEbE6tZU4cXhNDJlWVDI7//+tjkasFBAnR0MmtlmRrJ/mTW////kahgoMI6OVlWXVyVIipUovCcJwu4bn/+yuG40hLHU6jJVYhEQOh8gRsTzc//+bGSdw3NjJVZJeE8aZWKpqTg9lEQlji4GBgYgAwfIEbE4JpJLweRkTTyiIMJEiDwTDLmgUVYxGsW////ios39Qqz/yoUEgeNBXFhYXDLviwuCZkBBIVkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uSZOmM0rJkQglhHWZZ66hSMEOsT/2i1gSNNYjrB5wAkJlQqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==");
HELLEVATOR_AUDIO.loop = true;
HELLEVATOR_AUDIO.preload = "auto";

function syncHellevatorAudio() {
  const inHv = Boolean(hellevator);
  const shouldPlay =
    inHv &&
    sfxEnabled &&
    (state === "playing" || (state === "paused" && terminalOpen));

  if (shouldPlay) {
    const targetVol = hellevator.freefallActive || hellevator.dropping
      ? 0.85
      : terminalOpen
        ? 0.3
        : 0.48;
    HELLEVATOR_AUDIO.volume = targetVol;
    if (HELLEVATOR_AUDIO.paused) {
      const playProm = HELLEVATOR_AUDIO.play();
      if (playProm && typeof playProm.catch === "function") {
        playProm.catch(() => {});
      }
    }
  } else {
    if (!HELLEVATOR_AUDIO.paused) {
      HELLEVATOR_AUDIO.pause();
    }
    if (!inHv || state === "start" || state === "gameover" || state === "level_clear") {
      try {
        HELLEVATOR_AUDIO.currentTime = 0;
      } catch {}
    }
  }
}

function ensureAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

function playTone(f0, f1, dur, type = "sawtooth", vol = 0.12) {
  if (!sfxEnabled || !audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(f0, now);
  if (f1 !== f0) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), now + dur);
  }
  gain.gain.setValueAtTime(vol, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + dur);
}

function playNoise(dur, vol = 0.2, cutoff = 1100) {
  if (!sfxEnabled || !audioCtx) return;
  const size = Math.floor(audioCtx.sampleRate * dur);
  const buf = audioCtx.createBuffer(1, size, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < size; i++) data[i] = Math.random() * 2 - 1;
  const src = audioCtx.createBufferSource();
  src.buffer = buf;
  const flt = audioCtx.createBiquadFilter();
  flt.type = "lowpass";
  flt.frequency.value = cutoff;
  const gain = audioCtx.createGain();
  const now = audioCtx.currentTime;
  gain.gain.setValueAtTime(vol, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
  src.connect(flt);
  flt.connect(gain);
  gain.connect(audioCtx.destination);
  src.start(now);
}

const SFX = {
  pistol: () => {
    playNoise(0.08, 0.22, 2600);
    playTone(620, 140, 0.11, "sawtooth", 0.14);
  },
  shotgun: () => {
    playNoise(0.24, 0.32, 950);
    playTone(170, 42, 0.22, "square", 0.18);
  },
  coin: () => playTone(1760, 2349, 0.12, "sine", 0.11),
  slab: () => {
    playNoise(0.16, 0.34, 1500);
    playTone(260, 52, 0.18, "sawtooth", 0.22);
  },
  jackhammer: () => {
    playNoise(0.28, 0.36, 750);
    playTone(190, 38, 0.26, "square", 0.24);
  },
  nail: () => {
    playNoise(0.035, 0.12, 3400);
    playTone(880, 420, 0.04, "square", 0.07);
  },
  sawblade: () => {
    playTone(640, 980, 0.11, "sawtooth", 0.11);
    playNoise(0.07, 0.14, 3200);
  },
  magnet: () => {
    playTone(320, 740, 0.12, "triangle", 0.13);
  },
  railcannon: () => {
    playNoise(0.45, 0.36, 2600);
    playTone(1240, 95, 0.42, "sawtooth", 0.22);
    playTone(420, 55, 0.48, "square", 0.18);
  },
  ricoshot: (chainStep = 0) => {
    const mult = Math.pow(1.15, Math.min(8, chainStep));
    playTone(1400 * mult, 2800 * mult, 0.09, "triangle", 0.15);
    playNoise(0.11, 0.24, Math.min(6000, 3000 * mult));
  },
  parry: () => {
    playTone(980, 1960, 0.16, "triangle", 0.22);
    playTone(440, 880, 0.2, "square", 0.14);
    playNoise(0.14, 0.22, 2800);
  },
  punch: () => {
    playNoise(0.07, 0.14, 1400);
    playTone(260, 95, 0.09, "triangle", 0.12);
  },
  dash: () => {
    playNoise(0.12, 0.14, 1800);
    playTone(520, 220, 0.12, "sine", 0.09);
  },
  slam: () => {
    playNoise(0.32, 0.34, 480);
    playTone(140, 32, 0.34, "sawtooth", 0.22);
  },
  boom: () => {
    playNoise(0.42, 0.34, 520);
    playTone(125, 28, 0.4, "sawtooth", 0.22);
  },
  hurt: () => playTone(190, 75, 0.18, "sawtooth", 0.16),
  kill: () => playTone(300, 520, 0.08, "triangle", 0.09),
  chime: (step = 0) => {
    const notes = [523, 659, 784, 1046, 1318];
    const f = notes[step % notes.length];
    playTone(f, f * 1.05, 0.15, "triangle", 0.13);
  },
  buzz: () => {
    playTone(150, 95, 0.24, "sawtooth", 0.14);
  },
  bossIntro: () => {
    playTone(110, 82, 0.45, "sawtooth", 0.18);
    setTimeout(() => playTone(82, 55, 0.65, "sawtooth", 0.2), 250);
    playNoise(0.5, 0.16, 400);
  },
  wave: () => {
    playTone(180, 270, 0.25, "sawtooth", 0.11);
    setTimeout(() => playTone(270, 360, 0.3, "sawtooth", 0.11), 150);
  },
  doorOpen: () => {
    playNoise(0.28, 0.16, 650);
    playTone(140, 320, 0.28, "triangle", 0.13);
    setTimeout(() => playTone(440, 660, 0.16, "sine", 0.1), 110);
  },
  whiplashThrow: () => {
    playNoise(0.09, 0.16, 2800);
    playTone(760, 320, 0.11, "sawtooth", 0.11);
  },
  whiplashLatch: () => {
    playTone(540, 1280, 0.1, "triangle", 0.17);
    playNoise(0.06, 0.14, 2400);
  },
  whiplashCancel: () => {
    playTone(420, 210, 0.07, "sine", 0.08);
  },
  pianoNote: (midi, dur = 0.18, vol = 0.11) => {
    if (!sfxEnabled || !audioCtx) return;
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const now = audioCtx.currentTime;
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc1.type = "triangle";
    osc2.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.06, dur));
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(audioCtx.destination);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + Math.max(0.06, dur));
    osc2.stop(now + Math.max(0.06, dur));
  },
  blasterCharge: () => {
    playTone(220, 880, 0.42, "sawtooth", 0.1);
  },
  blasterFire: () => {
    playNoise(0.38, 0.28, 1200);
    playTone(180, 48, 0.36, "sawtooth", 0.2);
  },
  telekinesis: () => {
    playTone(340, 170, 0.22, "sine", 0.15);
    playNoise(0.14, 0.14, 700);
  },
  sansBlip: () => {
    playTone(145, 138, 0.055, "square", 0.08);
  },
  win: () => {
    [440, 554, 659, 880, 1108].forEach((f, idx) =>
      setTimeout(() => playTone(f, f, 0.24, "triangle", 0.12), idx * 105)
    );
  },
};

// =========================================================================
// Game State
// =========================================================================
let state = "start"; // "start" | "playing" | "paused" | "victory" | "gameover"
let endlessMode = false;

let player = null;
let enemies = [];
let projectiles = [];
let coins = [];
let magnets = [];
let activeDrills = [];
let jumpstartCable = null;
let beams = [];
let particles = [];
let shockwaves = [];
let ghosts = [];
let spawners = [];
let styleFeed = [];
let floatingTexts = [];
let puzzle = null; // Active puzzle round state object (or null)
let whiplash = null; // Active Whiplash grappling hook state
let wave25 = null;   // Active Wave 25 Undertale Box + Trio Boss state
let worldRooms = []; // Continuous seamless map rooms for the active campaign level
let worldTotalWidth = W; // Total X span of horizontal rooms in the active seamless level
let walkArea = null; // Active Walking Area corridor state (null when in a fighting level)
let hellevator = null; // Active Opening or Ending Hellevator shaft chamber (only place to open Shop!)
let currentArenaLayout = null; // Active unique ARENA_LAYOUTS preset for the current battle room
let chuteDropAnim = 0; // Overhead drop-chute glow timer when player falls down from Opening Hellevator
let roomHasDropChute = false; // True when current combat/boss room was entered by dropping from Hellevator
let hazardBeams = []; // Active telegraphed beams (Maurice Malicious Beam, Earthmover Lance & Sky Strikes)
let outsideEarthmover = false; // True inside 7-4 Outside Earthmover combat/boss rooms
let hazardFloorZones = []; // Damaging floor segments on FLOOR_Y (around the Earthmover!)
let arenaExitOpen = false; // True when fighting wave is cleared and right Exit Gate opens
let arenaDoorAnim = 0;     // 0 = closed, 1 = open blast door animation
const WALK_CORRIDOR_W = 1520;

const cheats = {
  unlocked: false,
  menuOpen: false,
  godMode: false,
  infResources: false,
  noCooldowns: false,
  oneHitKill: false,
  moonJump: false,
  devMode: false,
  noclipFlight: false,
  enemiesTargetPlayer: true,
  gameSpeed: 1,
};

function isDevNoclipActive() {
  return Boolean(cheats.devMode && cheats.noclipFlight);
}

function areEnemiesTargetingPlayer() {
  return !(cheats.devMode && !cheats.enemiesTargetPlayer);
}

let wave = 1;
let waveBreakTimer = 0;
let hitstopTimer = 0;
let screenShake = 0;
let parryFlash = 0;
let hurtFlash = 0;
let bannerText = "";
let bannerSub = "";
let bannerTimer = 0;
let globalClock = 0;

let stylePoints = 0;
let styleDecayTimer = 0;
let multiKillCount = 0;
let multiKillTimer = 0;

let stats = { kills: 0, parries: 0, peakStyle: 0, bossesDefeated: 0, puzzlesSolved: 0 };

const keys = {};
const mouse = { x: W / 2, y: H / 2, canvasX: W / 2, canvasY: H / 2, hasScreenPos: false, down: false };
const camera = { x: W / 2, y: H / 2, zoom: 1 };

// UI Elements
const mapPill = document.getElementById("map-pill");
const wavePill = document.getElementById("wave-pill");
const enemiesPill = document.getElementById("enemies-pill");
const muteBtn = document.getElementById("mute-btn");
const pauseBtn = document.getElementById("pause-btn");
const restartBtn = document.getElementById("restart-btn");
const hpText = document.getElementById("hp-text");
const hpBarFill = document.getElementById("hp-bar-fill");
const coinText = document.getElementById("coin-text");
const stamEls = [
  document.getElementById("stam-0"),
  document.getElementById("stam-1"),
  document.getElementById("stam-2"),
];
const bankPill = document.getElementById("bank-pill");
const shopOpenBtn = document.getElementById("shop-open-btn");
const terminalOverlay = document.getElementById("terminal-overlay");
const terminalBalanceEl = document.getElementById("terminal-balance");
const terminalShopGrid = document.getElementById("terminal-shop-grid");
const terminalCloseBtn = document.getElementById("terminal-close-btn");
const wepPistolBtn = document.getElementById("wep-pistol");
const wepShotgunBtn = document.getElementById("wep-shotgun");
const wepNailgunBtn = document.getElementById("wep-nailgun");
const wepRailcannonBtn = document.getElementById("wep-railcannon");
const railChargeTrack = document.getElementById("rail-charge-track");
const railChargeFill = document.getElementById("rail-charge-fill");
const armWhiplashBtn = document.getElementById("arm-whiplash");
const whiplashStatusEl = document.getElementById("whiplash-status");
const styleRankEl = document.getElementById("style-rank");
const styleScoreEl = document.getElementById("style-score");

const overlay = document.getElementById("overlay");
const overlayCard = document.getElementById("overlay-card");
const overlayTitle = document.getElementById("overlay-title");
const overlaySub = document.getElementById("overlay-sub");
const overlayControls = document.getElementById("overlay-controls");
const waveSelectRow = document.getElementById("wave-select-row");
const startWaveSelect = document.getElementById("start-wave-select");
const overlayStats = document.getElementById("overlay-stats");
const overlayBtns = document.getElementById("overlay-btns");
const cheatPassForm = document.getElementById("cheat-pass-form");
const cheatPassInput = document.getElementById("cheat-pass-input");
const cheatOpenBtn = document.getElementById("cheat-open-btn");
const cheatPanel = document.getElementById("cheat-panel");
const cheatCloseBtn = document.getElementById("cheat-close-btn");
const cheatGodBtn = document.getElementById("cheat-god");
const cheatInfBtn = document.getElementById("cheat-inf");
const cheatNoCdBtn = document.getElementById("cheat-nocd");
const cheatOhkBtn = document.getElementById("cheat-ohk");
const cheatFlyBtn = document.getElementById("cheat-fly");
const cheatDevModeBtn = document.getElementById("cheat-devmode");
const cheatDevControls = document.getElementById("cheat-dev-controls");
const cheatNoclipBtn = document.getElementById("cheat-noclip");
const cheatEnemyTargetBtn = document.getElementById("cheat-enemy-target");

// =========================================================================
// Enemy & Boss Definitions
// =========================================================================
// >>> [GUIDE 4] ENEMY DEFINITIONS (Tweak stats or add custom enemy types here)
const ENEMY_DEFS = {
  husk: {
    name: "[ENEMY_MELEE_01]",
    hp: 55,
    w: 28,
    h: 44,
    speed: 210,
    color: "#b4bd8d",
    accent: "#991b1b",
    flying: false,
    score: 70,
  },
  stray: {
    name: "[ENEMY_RANGED_01]",
    hp: 65,
    w: 28,
    h: 46,
    speed: 115,
    color: "#b91c1c",
    accent: "#fb923c",
    flying: false,
    score: 90,
  },
  schism: {
    name: "[ENEMY_BURST_01]",
    hp: 95,
    w: 32,
    h: 50,
    speed: 95,
    color: "#991b1b",
    accent: "#e879f9",
    flying: false,
    score: 120,
  },
  drone: {
    name: "[ENEMY_FLYING_01]",
    hp: 60,
    w: 32,
    h: 28,
    speed: 150,
    color: "#4c1d95",
    accent: "#a855f7",
    flying: true,
    score: 105,
  },
  sniper: {
    name: "[ENEMY_SNIPER_01]",
    hp: 85,
    w: 30,
    h: 52,
    speed: 80,
    color: "#4d7c0f",
    accent: "#fde047",
    flying: false,
    score: 145,
  },
  phantom: {
    name: "[ENEMY_FAST_01]",
    hp: 110,
    w: 30,
    h: 48,
    speed: 245,
    color: "#22d3ee",
    accent: "#ec4899",
    flying: false,
    score: 165,
  },
  brute: {
    name: "[ENEMY_HEAVY_01]",
    hp: 310,
    w: 44,
    h: 64,
    speed: 105,
    color: "#991b1b",
    accent: "#facc15",
    flying: false,
    score: 260,
  },
  mini_maurice: {
    name: "[ENEMY_TURRET_01]",
    hp: 250,
    w: 44,
    h: 50,
    speed: 0,
    color: "#78716c",
    accent: "#facc15",
    flying: true,
    score: 240,
  },
  mini_cerberus: {
    name: "[ENEMY_TANK_01]",
    hp: 340,
    w: 48,
    h: 64,
    speed: 135,
    color: "#475569",
    accent: "#f97316",
    flying: false,
    score: 280,
  },
  mini_swordsmachine: {
    name: "[ENEMY_BLADE_01]",
    hp: 290,
    w: 34,
    h: 50,
    speed: 220,
    color: "#eab308",
    accent: "#ef4444",
    flying: false,
    score: 260,
  },
};

const BOSS_DEFS = {
  10: {
    id: "red_mirage",
    name: "[BOSS_01_NAME]",
    title: "[BOSS_01_SUBTITLE]",
    hp: 2375,
    w: 36,
    h: 56,
    speed: 335,
    color: "#dc2626",
    accent: "#facc15",
    flying: false,
    score: 2500,
  },
  15: {
    id: "maurice",
    name: "[BOSS_02_NAME]",
    title: "[BOSS_02_SUBTITLE]",
    hp: 3625,
    w: 64,
    h: 72,
    speed: 0,
    color: "#78716c",
    accent: "#facc15",
    flying: true,
    score: 3000,
  },
  20: {
    id: "obsidian_warden",
    name: "[BOSS_03_NAME]",
    title: "[BOSS_03_SUBTITLE]",
    hp: 4125,
    w: 98,
    h: 132,
    speed: 185,
    color: "#475569",
    accent: "#f97316",
    flying: false,
    score: 3000,
  },
  30: {
    id: "crimson_blade",
    name: "[BOSS_04_NAME]",
    title: "[BOSS_04_SUBTITLE]",
    hp: 5875,
    w: 46,
    h: 68,
    speed: 315,
    color: "#eab308",
    accent: "#ef4444",
    flying: false,
    score: 3600,
  },
  40: {
    id: "archangel_zero",
    name: "[BOSS_05_NAME]",
    title: "[BOSS_05_SUBTITLE]",
    hp: 7750,
    w: 50,
    h: 64,
    speed: 300,
    color: "#f8fafc",
    accent: "#facc15",
    flying: true,
    score: 4800,
  },
  45: {
    id: "earthmover",
    name: "[BOSS_06_NAME]",
    title: "[BOSS_06_SUBTITLE]",
    hp: 9000,
    w: 86,
    h: 86,
    speed: 0,
    color: "#1f2937",
    accent: "#38bdf8",
    flying: true,
    score: 7000,
  },
  50: {
    id: "judgement_king",
    name: "[BOSS_07_NAME]",
    title: "[BOSS_07_SUBTITLE]",
    hp: 11000,
    w: 48,
    h: 70,
    speed: 365,
    color: "#38bdf8",
    accent: "#fde047",
    flying: false,
    score: 8000,
  },
};

function getCurrentLevel() {
  return CAMPAIGN_LEVELS[currentLevelIndex] || CAMPAIGN_LEVELS[0];
}

function getDefaultHallStylesForLevel(target) {
  if (target && Array.isArray(target.hallStyles) && target.hallStyles.length > 0) {
    return target.hallStyles;
  }
  if (target && target.code === "7-4") return ["earthmover_outside", "slaughter_rail"];
  const byLayer = [
    ["white_hallway"],
    ["intake_duct", "piston_shaft", "turbine_vent"],
    ["sterile_shell", "wire_conduit"],
    ["hv_tunnel", "gantry_bridge"],
    ["clockwork_duct", "sand_silo"],
    ["slaughter_rail", "cryo_morgue"],
  ];
  return byLayer[(target && target.mapIdx) || 0] || byLayer[0];
}

function ensureEmptyHallwaysBetweenRooms(rawRooms, target) {
  const halls = getDefaultHallStylesForLevel(target);
  const result = [];
  let hallCount = 0;

  for (let i = 0; i < rawRooms.length; i++) {
    const rm = rawRooms[i];
    const prev = result[result.length - 1];
    // Insert a clean empty connecting hallway between any two consecutive arenas/rooms
    if (prev && prev.kind !== "walk" && rm.kind !== "walk") {
      const hallStyle = halls[hallCount % halls.length];
      hallCount++;
      result.push({
        kind: "walk",
        hallStyle,
        title: `CORRIDOR ${target.code}-${String.fromCharCode(65 + ((hallCount - 1) % 26))}`,
      });
    }
    if (rm.kind === "walk") hallCount++;
    result.push(rm);
  }

  // Also place a clean empty exit hallway between the final arena and the Ending Hellevator
  if (result.length > 0 && result[result.length - 1].kind !== "walk") {
    const hallStyle = halls[hallCount % halls.length];
    result.push({
      kind: "walk",
      hallStyle,
      title: `${target.code} // EXIT CORRIDOR`,
    });
  }
  return result;
}

function buildActiveLevelRooms(levelIdx) {
  const target = CAMPAIGN_LEVELS[levelIdx] || CAMPAIGN_LEVELS[0];
  if (target.isEarthmoverTitanOnly) {
    activeBattleRoomCount = 0;
    activeLevelRoomsForIdx = levelIdx;
    activeLevelRooms = [{ kind: "earthmover_titan", title: "1000-THR EARTHMOVER" }];
    return activeLevelRooms;
  }
  let bodyRooms = [];

  if (!target.isBossStage && Array.isArray(target.randomRoomRange) && Array.isArray(target.roomPool) && target.roomPool.length >= 2) {
    // Regular battle stage: spawn a RANDOM number of battle rooms (2 to 4, always > 1!)
    const minR = Math.max(2, target.randomRoomRange[0]);
    const maxR = Math.min(target.roomPool.length, Math.max(minR, target.randomRoomRange[1]));
    const battleCount = minR + Math.floor(Math.random() * (maxR - minR + 1));

    // Shuffle pool cleanly so every spawned battle room in the stage is unique
    const shuffled = target.roomPool.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const picked = shuffled.slice(0, battleCount);
    const halls = getDefaultHallStylesForLevel(target);

    picked.forEach((battleRm, idx) => {
      const hallStyle = halls[idx % halls.length];
      bodyRooms.push({
        kind: "walk",
        hallStyle,
        title: `CORRIDOR ${target.code}-${String.fromCharCode(65 + idx)}`,
      });
      bodyRooms.push({
        ...battleRm,
        enemies: battleRm.enemies ? battleRm.enemies.slice() : ["husk", "stray"],
      });
    });
    activeBattleRoomCount = battleCount;
  } else {
    // Boss & Training stages: use the SET rooms and insert empty connecting hallways between them
    bodyRooms = target.rooms.map((rm) => ({
      ...rm,
      enemies: rm.enemies ? rm.enemies.slice() : undefined,
    }));
    activeBattleRoomCount = bodyRooms.filter((rm) => rm.kind === "combat" || rm.kind === "boss").length;
  }

  bodyRooms = ensureEmptyHallwaysBetweenRooms(bodyRooms, target);

  activeLevelRoomsForIdx = levelIdx;
  activeLevelRooms = [
    { kind: "hellevator_start", title: GAME_TEXT.entryLobby },
    ...bodyRooms,
    { kind: "hellevator_end", title: GAME_TEXT.exitLobby },
  ];
  return activeLevelRooms;
}

function getLevelRooms(lvl = null) {
  const target = lvl || getCurrentLevel();
  if (target === getCurrentLevel() && activeLevelRooms && activeLevelRoomsForIdx === currentLevelIndex) {
    return activeLevelRooms;
  }
  if (target.isEarthmoverTitanOnly) {
    return [{ kind: "earthmover_titan", title: "1000-THR EARTHMOVER" }];
  }
  return [
    { kind: "hellevator_start", title: GAME_TEXT.entryLobby },
    ...ensureEmptyHallwaysBetweenRooms(target.rooms, target),
    { kind: "hellevator_end", title: GAME_TEXT.exitLobby },
  ];
}

function getCurrentRoom() {
  const rooms = getLevelRooms();
  return rooms[currentRoomIndex] || rooms[0];
}

function getWaveKind() {
  const rm = getCurrentRoom();
  return rm ? rm.kind : "combat";
}

function isPlayerAtHellevatorTerminal() {
  if (!hellevator || hellevator.freefallActive || hellevator.dropping || isTrainingLevel() || !player || state !== "playing") {
    return false;
  }
  const hvFloor = hellevator.floorY !== undefined ? hellevator.floorY : FLOOR_Y;
  return Math.abs(player.x - hellevator.terminalX) <= 84 && Math.abs(player.y + player.h / 2 - hvFloor) <= 46;
}

function getActiveArenaBounds() {
  const rm = worldRooms[currentRoomIndex];
  if (rm && rm.idx >= 1) {
    return { x0: rm.x0, x1: rm.x1, w: rm.w, midX: rm.x0 + rm.w / 2 };
  }
  return { x0: 0, x1: W, w: W, midX: W / 2 };
}

function getWorldRoomAtX(wx) {
  for (let i = 1; i < worldRooms.length; i++) {
    const r = worldRooms[i];
    if (wx >= r.x0 && wx < r.x1) return r;
  }
  return worldRooms.length > 1 ? worldRooms[worldRooms.length - 1] : null;
}

function getPlayerHorizontalBounds(curRm) {
  if (!curRm || curRm.idx < 1) return { minX: 20, maxX: W - 20 };
  if (curRm.locked) {
    return { minX: curRm.x0 + player.w / 2 + 6, maxX: curRm.x1 - player.w / 2 - 6 };
  }
  // Scan left for any locked boundary (otherwise world left edge)
  let minX = worldRooms[1].x0 + player.w / 2 + 8;
  for (let i = curRm.idx - 1; i >= 1; i--) {
    if (worldRooms[i].locked) {
      minX = worldRooms[i].x1 + player.w / 2 + 6;
      break;
    }
  }
  // Scan right: can walk into the next uncleared battle room (its left door is open),
  // but stopped at its closed right blast door until cleared!
  let maxX = worldRooms[worldRooms.length - 1].x1 - player.w / 2 - 8;
  for (let i = curRm.idx; i < worldRooms.length; i++) {
    const r = worldRooms[i];
    if ((r.kind === "combat" || r.kind === "boss" || r.kind === "puzzle") && !r.cleared) {
      maxX = r.x1 - player.w / 2 - 6;
      break;
    }
  }
  return { minX, maxX };
}


// =========================================================================
// >>> [GUIDE 7] Elevated / Editable Flooring & Custom Door Geometry Helpers
// =========================================================================
function normalizeFloorSegments(rawSegs, roomW = W) {
  if (!Array.isArray(rawSegs) || rawSegs.length === 0) return null;
  return rawSegs
    .map((s) => {
      const yS = s.yStart !== undefined ? s.yStart : s.y !== undefined ? s.y : FLOOR_Y;
      const yE = s.yEnd !== undefined ? s.yEnd : s.y !== undefined ? s.y : yS;
      return {
        x: Math.max(0, Math.min(roomW, Number(s.x) || 0)),
        w: Math.max(20, Number(s.w) || 100),
        yStart: Math.max(160, Math.min(FLOOR_Y, Number(yS))),
        yEnd: Math.max(160, Math.min(FLOOR_Y, Number(yE))),
      };
    })
    .sort((a, b) => a.x - b.x);
}

function getRoomFloorYAt(rm, worldX) {
  if (!rm) return FLOOR_Y;
  const baseFloor = rm.floorY !== undefined ? rm.floorY : FLOOR_Y;
  const segs = rm.floorSegments;
  if (!segs || segs.length === 0) return baseFloor;
  const lx = Math.max(0, Math.min(rm.w, worldX - rm.x0));
  for (let i = 0; i < segs.length; i++) {
    const s = segs[i];
    if (lx >= s.x && lx <= s.x + s.w) {
      const t = s.w > 0 ? (lx - s.x) / s.w : 0;
      return s.yStart + (s.yEnd - s.yStart) * Math.max(0, Math.min(1, t));
    }
  }
  // Fallback to closest segment if gaps exist
  let best = segs[0];
  let bestDist = Infinity;
  for (let i = 0; i < segs.length; i++) {
    const s = segs[i];
    const d = lx < s.x ? s.x - lx : lx > s.x + s.w ? lx - (s.x + s.w) : 0;
    if (d < bestDist) {
      bestDist = d;
      best = s;
    }
  }
  return lx <= best.x ? best.yStart : best.yEnd;
}

function getWorldFloorYAt(worldX) {
  const rm = getWorldRoomAtX(worldX);
  return rm ? getRoomFloorYAt(rm, worldX) : FLOOR_Y;
}

function getDoorRect(rm, which) {
  const isEnt = which === "entrance";
  const roomW = rm ? rm.w : W;
  const cfg = rm ? (isEnt ? rm.entranceDoor : rm.exitDoor) : null;
  const w = cfg && cfg.w ? cfg.w : isEnt ? 22 : 24;
  const h = cfg && cfg.h ? cfg.h : 122;
  const defaultX = isEnt ? 0 : roomW - w;
  const x = cfg && cfg.x !== undefined ? Math.max(0, Math.min(roomW - w, Number(cfg.x))) : defaultX;
  const snapToFloor = !cfg || cfg.y === undefined || cfg.y === "auto" || cfg.snapToFloor;
  const yBot = snapToFloor
    ? getRoomFloorYAt(rm, (rm ? rm.x0 : 0) + x + w / 2)
    : Math.max(140, Math.min(FLOOR_Y, Number(cfg.y)));
  const yTop = yBot - h;
  const isLeftEdge = x <= 14;
  const isRightEdge = x + w >= roomW - 14;
  return {
    x,
    w,
    h,
    yTop,
    yBot,
    worldX: (rm ? rm.x0 : 0) + x,
    snapToFloor,
    isLeftEdge,
    isRightEdge,
    isCustomPos: !isLeftEdge && !isRightEdge,
  };
}

let doorPortalCooldown = 0;

function detectClimbableWall(p, preferDir = 0) {
  if (!p) return null;
  const reach = 12;
  const candidates = [];

  if (wave25 && wave25.box) {
    const b = wave25.box;
    const leftX = b.x + 6 + p.w / 2;
    const rightX = b.x + b.w - 6 - p.w / 2;
    if (p.x <= leftX + reach) candidates.push({ wallDir: -1, wallX: b.x + 6, topY: null });
    if (p.x >= rightX - reach) candidates.push({ wallDir: 1, wallX: b.x + b.w - 6, topY: null });
  } else if (hellevator && hellevator.phase === "start") {
    if (hellevator.freefallActive || hellevator.dropping) return null;
    const leftX = hellevator.roomLeft + p.w / 2 + 4;
    const rightX = hellevator.roomRight - p.w / 2 - 4;
    if (p.x <= leftX + reach) candidates.push({ wallDir: -1, wallX: hellevator.roomLeft, topY: null });
    if (p.x >= rightX - reach) candidates.push({ wallDir: 1, wallX: hellevator.roomRight, topY: null });
  } else if (worldRooms[currentRoomIndex] && worldRooms[currentRoomIndex].kind === "earthmover_titan") {
    const titanRm = worldRooms[currentRoomIndex];
    if (p.x <= 120 + reach) candidates.push({ wallDir: -1, wallX: 106, topY: null });
    if (p.x >= titanRm.w - 120 - reach) candidates.push({ wallDir: 1, wallX: titanRm.w - 106, topY: null });
  } else {
    const curRm = worldRooms[currentRoomIndex];
    const hb = curRm && curRm.idx >= 1 ? getPlayerHorizontalBounds(curRm) : { minX: 20, maxX: W - 20 };
    if (p.x <= hb.minX + reach) {
      candidates.push({ wallDir: -1, wallX: hb.minX - p.w / 2, topY: null });
    }
    if (p.x >= hb.maxX - reach) {
      candidates.push({ wallDir: 1, wallX: hb.maxX + p.w / 2, topY: null });
    }

    // Solid right wall when exit door is moved or elevated above/below player
    if (
      curRm &&
      (curRm.kind === "combat" || curRm.kind === "boss" || curRm.kind === "puzzle") &&
      curRm.cleared &&
      (curRm.exitDoor || curRm.floorSegments)
    ) {
      const ext = getDoorRect(curRm, "exit");
      const blockedRightWall =
        !ext.isRightEdge || p.y + p.h / 2 > ext.yBot + 22 || p.y - p.h / 2 < ext.yTop - 16;
      if (blockedRightWall && p.x >= curRm.x1 - p.w / 2 - 4 - reach) {
        candidates.push({ wallDir: 1, wallX: curRm.x1, topY: null });
      }
    }

    // Elevated floor cliff walls (floorSegments with vertical steps > 26px!)
    const rmHere = getWorldRoomAtX(p.x) || curRm;
    if (rmHere && rmHere.floorSegments && rmHere.floorSegments.length > 1) {
      for (let i = 0; i < rmHere.floorSegments.length - 1; i++) {
        const sA = rmHere.floorSegments[i];
        const sB = rmHere.floorSegments[i + 1];
        const cliffX = rmHere.x0 + sA.x + sA.w;
        // Step UP to the right (wall on player's right)
        if (sB.yStart < sA.yEnd - 26) {
          const topY = sB.yStart;
          const botY = sA.yEnd;
          if (
            p.x <= cliffX + 4 &&
            p.x >= cliffX - p.w / 2 - reach - 4 &&
            p.y + p.h / 2 > topY + 6 &&
            p.y - p.h / 2 < botY
          ) {
            candidates.push({ wallDir: 1, wallX: cliffX, topY });
          }
        }
        // Step UP to the left (wall on player's left)
        if (sA.yEnd < sB.yStart - 26) {
          const topY = sA.yEnd;
          const botY = sB.yStart;
          if (
            p.x >= cliffX - 4 &&
            p.x <= cliffX + p.w / 2 + reach + 4 &&
            p.y + p.h / 2 > topY + 6 &&
            p.y - p.h / 2 < botY
          ) {
            candidates.push({ wallDir: -1, wallX: cliffX, topY });
          }
        }
      }
    }
  }

  if (candidates.length === 0) return null;
  if (preferDir !== 0) {
    const preferred = candidates.find((c) => c.wallDir === preferDir);
    if (preferred) return preferred;
  }
  return candidates[0];
}


// =========================================================================
// Style & FX Helpers
// =========================================================================
function addStyle(label, pts, color = "#facc15") {
  stylePoints += pts;
  levelTotalStyleEarned += pts;
  const pGain = Math.max(5, Math.round(pts * 0.65));
  progression.bankP += pGain;
  levelPEarned += pGain;
  saveProgression();
  stats.peakStyle = Math.max(stats.peakStyle, Math.floor(stylePoints));
  styleDecayTimer = 3.2;
  styleFeed.unshift({ label, pts, color, life: 3.0 });
  if (styleFeed.length > 6) styleFeed.pop();
}

function getCurrentRank() {
  let rank = STYLE_RANKS[0];
  for (const r of STYLE_RANKS) {
    if (stylePoints >= r.min) rank = r;
  }
  return rank;
}

function spawnParticles(x, y, color, count = 10, speed = 220, grav = 520, size = 3.5) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = speed * (0.25 + Math.random() * 0.9);
    particles.push({
      x,
      y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - 40,
      color,
      size: size * (0.6 + Math.random() * 0.8),
      grav,
      life: 0.25 + Math.random() * 0.35,
      maxLife: 0.6,
    });
  }
}

function spawnBlood(x, y, count = 12, healDistCheck = true) {
  spawnParticles(x, y, "#dc2626", count, 260, 720, 4);
  spawnParticles(x, y, "#ef4444", Math.ceil(count * 0.5), 180, 620, 2.8);
  if (healDistCheck && player && player.hp > 0) {
    const d = Math.hypot(player.x - x, player.y - y);
    if (d < 170) {
      const heal = Math.min(18, Math.round((1 - d / 170) * 16 + 4));
      const before = player.hp;
      player.hp = Math.min(player.maxHp, player.hp + heal);
      if (player.hp > before) {
        spawnFloatingText(player.x, player.y - 34, `+${Math.round(player.hp - before)} HP`, "#4ade80", 14);
      }
    }
  }
}

function spawnFloatingText(x, y, text, color = "#fde047", size = 16) {
  floatingTexts.push({ x, y, text, color, size, life: 0.8, maxLife: 0.8 });
}

function spawnShockwave(x, y, maxR, color = "#f97316", lineWidth = 5) {
  shockwaves.push({ x, y, r: 10, maxR, color, lineWidth, life: 0.28, maxLife: 0.28 });
}

function showBanner(text, sub = "", dur = 5) {
  bannerText = text;
  bannerSub = sub;
  bannerTimer = dur;
}

// =========================================================================
// Player Creation & Reset
// =========================================================================
function createWhiplash() {
  return {
    mode: "idle", // "idle" | "extending" | "reeling_player" | "reeling_enemy" | "retracting"
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    targetEnemy: null,
    targetPoint: null,
    cd: 0,
    timer: 0,
  };
}

function createPlayer() {
  return {
    x: W / 2,
    y: FLOOR_Y - 24,
    vx: 0,
    vy: 0,
    w: 28,
    h: 48,
    standH: 48,
    slideH: 24,
    hp: 100,
    maxHp: 100,
    stamina: 3.0,
    maxStamina: 3.0,
    coins: 4,
    maxCoins: 4,
    coinRegen: 0,
    onGround: true,
    jumpsLeft: 2,
    facing: 1,
    aimAngle: 0,
    weapon: "pistol",
    fireCd: 0,
    altCd: 0,
    railCharge: 1.0,
    shotgunPumps: 0,
    overheatTimer: 0,
    overheatCharge: 1.0,
    punchCd: 0,
    punchAnim: 0,
    punchAngle: 0,
    dashTimer: 0,
    dashDir: 1,
    sliding: false,
    slideDir: 1,
    slamming: false,
    slamStorageTimer: 0,
    invulnTimer: 0,
    dropThroughTimer: 0,
    dropInActive: false,
    wallClimbing: false,
    wallDir: 0,
    wallClimbTopY: null,
    wallDetachTimer: 0,
    wallClimbSfxCd: 0,
  };
}

function getUpcomingRoomInfo(roomIdx) {
  const rooms = getLevelRooms();
  const rm = rooms[roomIdx];
  if (!rm || rm.kind === "hellevator_end") {
    return { kind: "exit", label: "ENDING HELLEVATOR", color: "#fde047" };
  }
  if (rm.kind === "hellevator_start") {
    return { kind: "walk", label: "OPENING HELLEVATOR", color: "#38bdf8" };
  }
  if (rm.kind === "boss") {
    const def = BOSS_DEFS[rm.bossKey];
    const prefix = rm.bossCount > 1 ? `BOSS (${rm.bossCount}x): ` : "BOSS: ";
    return { kind: "boss", label: `${prefix}${def ? def.name : rm.title}`, color: "#ef4444" };
  }
  if (rm.kind === "puzzle") {
    return { kind: "puzzle", label: `PUZZLE: ${rm.title}`, color: "#38bdf8" };
  }
  if (rm.kind === "walk") {
    return { kind: "walk", label: rm.title, color: "#4ade80" };
  }
  return { kind: "combat", label: `${rm.title}`, color: "#facc15" };
}

function isFinalRoomOfLevel() {
  const rooms = getLevelRooms();
  const next1 = rooms[currentRoomIndex + 1];
  const next2 = rooms[currentRoomIndex + 2];
  // True for the final arena/boss room leading to the exit hallway + Ending Hellevator!
  return Boolean(
    !next1 ||
      next1.kind === "hellevator_end" ||
      (next1.kind === "walk" && (!next2 || next2.kind === "hellevator_end"))
  );
}

function getEarthmoverTitanFullZoom() {
  const zx = (W * 0.94) / 5650;
  const zy = (H * 0.92) / 3480;
  return Math.min(zx, zy);
}

function buildLevelWorld(levelIdx) {
  const lvl = CAMPAIGN_LEVELS[levelIdx] || CAMPAIGN_LEVELS[0];
  const rooms = getLevelRooms(lvl);
  applyMapByIndex(lvl.mapIdx, false);

  worldRooms = new Array(rooms.length);
  PLATFORMS = [];
  HOOKPOINTS = [];
  hazardFloorZones = [];

  if (lvl.isEarthmoverTitanOnly) {
    const titanW = 6200;
    const titanFloorY = 3420;
    worldRooms = [
      {
        idx: 0,
        kind: "earthmover_titan",
        title: "1000-THR EARTHMOVER",
        raw: rooms[0],
        x0: 0,
        x1: titanW,
        w: titanW,
        width: titanW,
        y0: 0,
        floorY: titanFloorY,
        ceilingY: 0,
        introPanTimer: 2.0,
        platforms: [],
        hookpoints: [],
        localHazardFloorZones: [],
        hazardFloorZones: [],
        activated: true,
        cleared: true,
        locked: false,
        visited: true,
      },
    ];
    worldTotalWidth = titanW;
    return;
  }

  // 1. Lay out ALL horizontal rooms edge-to-edge along one continuous X-axis!
  let cursorX = 0;
  for (let i = 1; i < rooms.length; i++) {
    const rm = rooms[i];
    if (rm.kind === "walk") {
      const preset = HALLWAY_PRESETS[rm.hallStyle] || HALLWAY_PRESETS.intake_duct;
      const w = 680; // Crisp empty connecting hallway (no enemies, catwalks, hookpoints, kiosks, or hazards)
      const x0 = cursorX;
      const x1 = x0 + w;

      worldRooms[i] = {
        idx: i,
        kind: "walk",
        title: rm.title,
        raw: rm,
        x0,
        x1,
        w,
        width: w,
        y0: 0,
        floorY: FLOOR_Y,
        ceilingY: preset.ceilingY,
        style: rm.hallStyle || "intake_duct",
        preset,
        hasTerminal: false,
        localTerminalX: w / 2,
        terminalX: x0 + w / 2,
        terminalUsed: true,
        exitX: w - 64,
        nextRoomIdx: i + 1,
        hasDropChute: i === 1,
        localDropChuteX: 122,
        dropChuteX: x0 + 122,
        localPlatforms: [],
        platforms: [],
        hookpoints: [],
        localHazardFloorZones: [],
        hazardFloorZones: [],
        activated: true,
        cleared: true,
        locked: false,
        visited: false,
      };
      cursorX = x1;
    } else if (rm.kind === "hellevator_end") {
      const w = 480;
      const x0 = cursorX;
      const x1 = x0 + w;
      worldRooms[i] = {
        idx: i,
        kind: "hellevator_end",
        phase: "end",
        title: rm.title,
        raw: rm,
        x0,
        x1,
        w,
        y0: 0,
        floorY: FLOOR_Y,
        ceilingY: 136,
        roomLeft: x0,
        roomRight: x1,
        entryShaftLeft: x0 + 14,
        entryShaftRight: x0 + 102,
        terminalX: x0 + 240,
        shaftLeft: x1 - 102,
        shaftRight: x1 - 14,
        nextRoomIdx: i + 1,
        freefallActive: false,
        freefallTimer: 0,
        freefallDuration: 5.0,
        freefallScroll: 0,
        entering: false,
        dropping: false,
        dropTimer: 0,
        dropDuration: 0.48,
        healedOnEntry: false,
        platforms: [],
        hookpoints: [],
        localHazardFloorZones: [],
        hazardFloorZones: [],
        activated: true,
        cleared: true,
        locked: false,
        visited: false,
      };
      cursorX = x1;
    } else {
      // Combat, Boss, or Puzzle chamber (seamless 1020px arena slice!)
      const w = W;
      const x0 = cursorX;
      const x1 = x0 + w;
      const layout = (rm.arenaLayout && ARENA_LAYOUTS[rm.arenaLayout]) || null;
      const srcPlats = layout ? layout.platforms : currentMap.platforms;
      const srcHooks = layout ? layout.hookpoints : currentMap.hookpoints;
      const isOutEm = Boolean(rm.outsideEarthmover);

      const worldPlats = srcPlats.map((pl) => ({
        ...pl,
        x: x0 + pl.x,
        baseX: x0 + pl.x,
        baseY: pl.y,
        dx: 0,
        dy: 0,
      }));
      const worldHooks = srcHooks.map((hp) => ({
        ...hp,
        x: x0 + hp.x,
        y: hp.y,
      }));
      const localHaz = isOutEm ? [{ x1: 125, x2: W - 115 }] : [];
      const worldHaz = localHaz.map((z) => ({ x1: x0 + z.x1, x2: x0 + z.x2 }));

      PLATFORMS.push(...worldPlats);
      HOOKPOINTS.push(...worldHooks);
      hazardFloorZones.push(...worldHaz);

      const localDropX = isOutEm ? 66 : 96;
      const roomFloorSegs = normalizeFloorSegments(rm.floorSegments || (layout && layout.floorSegments), w);
      const entCfg = rm.entranceDoor
        ? {
            x: rm.entranceDoor.x !== undefined ? Number(rm.entranceDoor.x) : 0,
            y: rm.entranceDoor.y !== undefined ? rm.entranceDoor.y : "auto",
            snapToFloor: rm.entranceDoor.y === undefined || rm.entranceDoor.y === "auto",
            w: rm.entranceDoor.w || 24,
            h: rm.entranceDoor.h || 122,
          }
        : null;
      const extCfg = rm.exitDoor
        ? {
            x: rm.exitDoor.x !== undefined ? Number(rm.exitDoor.x) : w - 24,
            y: rm.exitDoor.y !== undefined ? rm.exitDoor.y : "auto",
            snapToFloor: rm.exitDoor.y === undefined || rm.exitDoor.y === "auto",
            w: rm.exitDoor.w || 24,
            h: rm.exitDoor.h || 122,
          }
        : null;
      worldRooms[i] = {
        idx: i,
        kind: rm.kind,
        title: rm.title,
        raw: rm,
        x0,
        x1,
        w,
        y0: 0,
        floorY: rm.floorY !== undefined ? rm.floorY : FLOOR_Y,
        floorSegments: roomFloorSegs,
        entranceDoor: entCfg,
        exitDoor: extCfg,
        background: normalizeRoomBackground(rm.background),
        ceilingY: 0,
        layout,
        outsideEarthmover: isOutEm,
        hasDropChute: i === 1,
        localDropChuteX: localDropX,
        dropChuteX: x0 + localDropX,
        platforms: worldPlats,
        hookpoints: worldHooks,
        localHazardFloorZones: localHaz,
        hazardFloorZones: worldHaz,
        activated: false,
        cleared: false,
        locked: false,
        visited: false,
        leftDoorAnim: i === 1 ? 0 : 1,
        leftDoorTarget: i === 1 ? 0 : 1,
        rightDoorAnim: 0,
        rightDoorTarget: 0,
      };
      cursorX = x1;
    }
  }

  worldTotalWidth = Math.max(W, cursorX);

  // 2. Place Opening Hellevator (room 0) PHYSICALLY DIRECTLY ABOVE Room 1!
  //    Its 88px right drop shaft aligns pixel-for-pixel with Room 1's 88px overhead chute!
  const firstRm = worldRooms[1];
  const dropX = firstRm ? firstRm.dropChuteX : 122;
  const hvFloorY = -44;
  const hvCeilY = hvFloorY - 396; // 396px chamber height (same as 532 - 136)
  const shaftLeft = dropX - 44;
  const shaftRight = dropX + 44; // Exact 88px drop shaft!
  const roomRight = shaftRight + 14;
  const roomLeft = roomRight - 480;
  const entryShaftLeft = roomLeft + 14;
  const entryShaftRight = entryShaftLeft + 88; // Exact 88px entry chute & 5s freefall shaft!

  worldRooms[0] = {
    idx: 0,
    kind: "hellevator_start",
    phase: "start",
    title: rooms[0].title,
    raw: rooms[0],
    x0: roomLeft,
    x1: roomRight,
    w: 480,
    y0: hvCeilY,
    floorY: hvFloorY,
    ceilingY: hvCeilY,
    roomLeft,
    roomRight,
    entryShaftLeft,
    entryShaftRight,
    terminalX: (roomLeft + roomRight) / 2,
    shaftLeft,
    shaftRight,
    nextRoomIdx: 1,
    // 5-Second Freefall Shaft (automatically skipped if level sets skipFreefall: true)
    freefallActive: !lvl.skipFreefall,
    freefallTimer: lvl.skipFreefall ? 0 : 5.0,
    freefallDuration: 5.0,
    freefallScroll: 0,
    freefallShaftLeft: entryShaftLeft,
    freefallShaftRight: entryShaftRight,
    entering: false,
    dropping: false,
    dropTimer: 0,
    dropDuration: 0.48,
    healedOnEntry: true,
    platforms: [],
    hookpoints: [],
    localHazardFloorZones: [],
    hazardFloorZones: [],
    activated: true,
    cleared: true,
    locked: false,
    visited: true,
  };
}

function syncActiveRoomRefs(rm) {
  if (!rm) return;
  currentRoomIndex = rm.idx;
  walkArea = rm.kind === "walk" ? rm : null;
  hellevator = rm.kind === "hellevator_start" || rm.kind === "hellevator_end" ? rm : null;
  currentArenaLayout = rm.layout || null;
  outsideEarthmover = Boolean(rm.outsideEarthmover);
  roomHasDropChute = Boolean(rm.hasDropChute);
  arenaExitOpen = Boolean(rm.cleared);
  arenaDoorAnim = rm.rightDoorAnim !== undefined ? rm.rightDoorAnim : rm.cleared ? 1 : 0;
  syncHellevatorAudio();
}

function activateBattleRoom(rm) {
  if (!rm || rm.activated || rm.cleared) return;
  const lvl = getCurrentLevel();
  rm.activated = true;
  rm.locked = true;
  rm.visited = true;
  rm.leftDoorTarget = 0;
  rm.rightDoorTarget = 0;
  arenaExitOpen = false;
  enemies = [];
  spawners = [];
  hazardBeams = [];
  puzzle = null;
  wave25 = null;

  const raw = rm.raw || {};
  if (rm.kind === "puzzle") {
    startPuzzleRoundByVariant(raw.variant, `${lvl.code} // ${rm.title}`, rm);
  } else if (rm.kind === "boss") {
    startCampaignBoss(raw.bossKey, raw.hpOverride || null, rm.title, raw.bossCount || 1, rm);
  } else if (Array.isArray(raw.trainingSpawns) && raw.trainingSpawns.length > 0) {
    raw.trainingSpawns.forEach((ts) => {
      materializeEnemy(ts.type, rm.x0 + ts.x, ts.y, {
        anchored: true,
        hpOverride: ts.hpOverride || null,
        tutorialFire: Boolean(ts.tutorialFire),
        taskLabel: ts.taskLabel || "",
        taskColor: ts.taskColor || "#fde047",
        roomX0: rm.x0,
        roomX1: rm.x1,
      });
    });
    SFX.wave();
    showBanner(`${lvl.code} // ${rm.title}`, raw.tutorialHint || "", 2.4);
  } else {
    const pool = raw.enemies || ["husk", "stray"];
    pool.forEach((type, idx) => {
      const spot = pickSpawnSpot(type, rm);
      spawners.push({
        type,
        x: spot.x,
        y: spot.y,
        roomX0: rm.x0,
        roomX1: rm.x1,
        delay: 0.28 + idx * 0.22 + Math.random() * 0.14,
        telegraph: 0.62,
      });
    });
    SFX.wave();
    showBanner(`${lvl.code} // ${rm.title}`, "", 1.5);
  }
  updateHUD();
  if (typeof syncEditorPanel === "function") syncEditorPanel();
}

function enterWorldRoom(roomIdx, preservePosition = false) {
  const rm = worldRooms[roomIdx];
  if (!rm) {
    completeCurrentLevel();
    return;
  }
  const lvl = getCurrentLevel();
  syncActiveRoomRefs(rm);

  if (!preservePosition) {
    if (whiplash && whiplash.mode !== "idle") cancelWhiplash(false);
    enemies = [];
    spawners = [];
    projectiles = [];
    coins = [];
    magnets = [];
    activeDrills = [];
    jumpstartCable = null;
    beams = [];
    hazardBeams = [];
    puzzle = null;
    wave25 = null;

    if (rm.kind === "earthmover_titan") {
      player.x = 460;
      player.y = rm.floorY - player.standH / 2;
      player.vx = 0;
      player.vy = 0;
      player.onGround = true;
      player.dropInActive = false;
      player.hp = player.maxHp;
      player.stamina = player.maxStamina;
      player.coins = player.maxCoins;
      player.railCharge = 1.0;
      rm.introPanTimer = 2.0;
      camera.zoom = getEarthmoverTitanFullZoom();
      camera.x = 3050;
      camera.y = 1800;
      bannerTimer = 0;
    } else if (rm.kind === "hellevator_start") {
      const entryMid = (rm.entryShaftLeft + rm.entryShaftRight) / 2;
      player.x = rm.freefallActive ? entryMid : rm.terminalX - 95;
      player.y = rm.freefallActive ? rm.ceilingY - 220 : rm.floorY - player.standH / 2;
      player.vx = 0;
      player.vy = 0;
      player.onGround = !rm.freefallActive;
      player.dropInActive = false;
      player.hp = player.maxHp;
      player.stamina = player.maxStamina;
      player.coins = player.maxCoins;
      player.railCharge = 1.0;
      camera.zoom = 1.24;
      camera.x = rm.freefallActive ? entryMid : rm.terminalX;
      camera.y = rm.freefallActive ? rm.ceilingY - 220 : rm.floorY - 180;
      bannerTimer = 0;
    } else if (rm.kind === "hellevator_end") {
      player.x = rm.x0 + 68;
      player.y = FLOOR_Y - player.standH / 2;
      player.vx = 0;
      player.vy = 0;
      player.onGround = true;
      camera.zoom = 1.24;
      camera.x = rm.terminalX;
      camera.y = 352;
    } else {
      if (rm.hasDropChute) {
        player.x = rm.dropChuteX;
        player.y = getRoomFloorYAt(rm, player.x) - player.standH / 2;
      } else if (rm.entranceDoor || rm.floorSegments) {
        const ent = getDoorRect(rm, "entrance");
        player.x = rm.x0 + (ent.isLeftEdge ? ent.x + ent.w + 34 : ent.isRightEdge ? ent.x - 34 : ent.x + ent.w / 2);
        player.y = ent.yBot - player.standH / 2;
      } else {
        player.x = rm.x0 + 76;
        player.y = getRoomFloorYAt(rm, player.x) - player.standH / 2;
      }
      player.vx = 0;
      player.vy = 0;
      player.onGround = true;
      camera.zoom = rm.kind === "walk" ? 1.62 : 1.0;
      if (rm.kind === "walk") {
        const hw = (W / 2) / camera.zoom;
        const minC = rm.idx === 1 ? rm.x0 + hw : rm.x0 + 20;
        const maxC = Math.min(rm.x1 - 20, worldTotalWidth - hw);
        camera.x = minC <= maxC ? Math.max(minC, Math.min(maxC, player.x + 48)) : rm.x0 + rm.w / 2;
      } else {
        camera.x = rm.x0 + rm.w / 2;
      }
      camera.y = H / 2;
    }
    player.sliding = false;
    player.slamming = false;
    player.wallClimbing = false;
    player.wallDir = 0;
    player.facing = 1;
    player.jumpsLeft = 2;
  }

  if (rm.kind === "walk" && !rm.visited) {
    rm.visited = true;
    showBanner(`${lvl.code} // ${rm.title}`, "", 1.45);
  } else if (rm.kind === "hellevator_end" && !rm.healedOnEntry) {
    rm.healedOnEntry = true;
    rm.visited = true;
    player.hp = player.maxHp;
    player.stamina = player.maxStamina;
    player.coins = player.maxCoins;
    player.railCharge = 1.0;
    SFX.doorOpen();
    showBanner(`${lvl.code} // CLEAR`, "", 1.8);
  } else if ((rm.kind === "combat" || rm.kind === "boss" || rm.kind === "puzzle") && !rm.activated && !rm.cleared) {
    if (!preservePosition || rm.hasDropChute) {
      activateBattleRoom(rm);
    }
  }
  updateHUD();
}

// Compatibility wrapper used by cheats / quick-skip
function loadCampaignRoom(roomIdx, fromStart = false, fromHellevatorDrop = false) {
  if (worldRooms.length === 0) buildLevelWorld(currentLevelIndex);
  if (roomIdx >= worldRooms.length) {
    completeCurrentLevel();
    return;
  }
  // Mark any earlier battle rooms cleared so doors behind are open
  for (let i = 1; i < roomIdx; i++) {
    const prev = worldRooms[i];
    if (prev) {
      prev.activated = true;
      prev.cleared = true;
      prev.locked = false;
      prev.rightDoorAnim = 1;
      prev.rightDoorTarget = 1;
    }
  }
  enterWorldRoom(roomIdx, false);
}

function openArenaExit(customSub = null) {
  const rm = worldRooms[currentRoomIndex];
  if (arenaExitOpen && (!rm || rm.cleared)) return;
  arenaExitOpen = true;
  if (rm) {
    rm.cleared = true;
    rm.locked = false;
    rm.rightDoorTarget = 1;
    if (!rm.hasDropChute) rm.leftDoorTarget = 1;
  }
  player.hp = Math.min(player.maxHp, player.hp + 20);
  player.stamina = player.maxStamina;
  SFX.doorOpen();
  const isEnd = isFinalRoomOfLevel();
  const ext = rm ? getDoorRect(rm, "exit") : { worldX: W - 24, w: 24, yBot: FLOOR_Y };
  const doorX = ext.worldX + ext.w / 2;
  const doorMidY = ext.yBot - 54;
  spawnShockwave(doorX, doorMidY, 150, isEnd ? "#fde047" : "#4ade80", 5);
  spawnParticles(doorX, doorMidY, isEnd ? "#fde047" : "#86efac", 18, 220, 180, 3.5);
  showBanner(
    isEnd ? "[EXIT_LOBBY_OPEN]" : GAME_TEXT.exitOpen,
    "",
    1.6
  );
  updateHUD();
}

function gradeValue(val, sReq, aReq, bReq, cReq, lowerIsBetter = false) {
  if (lowerIsBetter) {
    if (val <= sReq) return "S";
    if (val <= aReq) return "A";
    if (val <= bReq) return "B";
    if (val <= cReq) return "C";
    return "D";
  }
  if (val >= sReq) return "S";
  if (val >= aReq) return "A";
  if (val >= bReq) return "B";
  if (val >= cReq) return "C";
  return "D";
}

function completeCurrentLevel() {
  const lvl = getCurrentLevel();
  const roomScale = !lvl.isBossStage && activeBattleRoomCount > 2 ? activeBattleRoomCount / 2 : 1;
  const adjParTime = Math.round(lvl.parTime * roomScale);
  const adjParStyle = Math.round(lvl.parStyle * roomScale);
  const timeRank = gradeValue(levelElapsed, adjParTime, adjParTime * 1.35, adjParTime * 1.75, adjParTime * 2.2, true);
  const killsRank = "S"; // Every combat room must be cleared to reach Hellevator
  const styleRank = gradeValue(levelTotalStyleEarned, adjParStyle, adjParStyle * 0.72, adjParStyle * 0.48, adjParStyle * 0.25, false);

  const rankOrder = { D: 0, C: 1, B: 2, A: 3, S: 4, P: 5 };
  let overall = "C";
  if (timeRank === "S" && killsRank === "S" && styleRank === "S" && levelRestarts === 0) {
    overall = "P";
  } else {
    const avg = (rankOrder[timeRank] + rankOrder[killsRank] + rankOrder[styleRank]) / 3;
    overall = avg >= 3.6 ? "S" : avg >= 2.7 ? "A" : avg >= 1.8 ? "B" : avg >= 0.9 ? "C" : "D";
  }

  const rankBonusP = overall === "P" ? 1200 : overall === "S" ? 700 : overall === "A" ? 400 : 200;
  const totalBonus = lvl.clearBonus + rankBonusP;
  progression.bankP += totalBonus;
  levelPEarned += totalBonus;

  const prevBest = progression.bestRanks[lvl.code];
  if (!prevBest || (rankOrder[overall] || 0) > (rankOrder[prevBest] || 0)) {
    progression.bestRanks[lvl.code] = overall;
  }
  saveProgression();

  SFX.win();
  state = "level_clear";
  showOverlay("level_clear", { timeRank, killsRank, styleRank, overall, totalBonus });
}

function startCampaignLevel(levelIdx, isRetry = false) {
  currentLevelIndex = Math.max(0, Math.min(CAMPAIGN_LEVELS.length - 1, levelIdx));
  currentRoomIndex = 0;
  if (!isRetry) levelRestarts = 0;
  else levelRestarts++;

  endlessMode = false;
  player = createPlayer();
  enemies = [];
  projectiles = [];
  coins = [];
  magnets = [];
  beams = [];
  particles = [];
  shockwaves = [];
  ghosts = [];
  spawners = [];
  styleFeed = [];
  floatingTexts = [];
  puzzle = null;
  whiplash = createWhiplash();
  wave25 = null;
  walkArea = null;
  arenaExitOpen = false;
  arenaDoorAnim = 0;
  camera.x = W / 2;
  camera.y = H / 2;
  camera.zoom = 1;

  wave = currentLevelIndex + 1;
  waveBreakTimer = 0;
  hitstopTimer = 0;
  screenShake = 0;
  parryFlash = 0;
  hurtFlash = 0;
  stylePoints = 0;
  styleDecayTimer = 0;
  multiKillCount = 0;
  multiKillTimer = 0;
  levelElapsed = 0;
  levelTotalStyleEarned = 0;
  levelKills = 0;
  levelPEarned = 0;
  stats = { kills: 0, parries: 0, peakStyle: 0, bossesDefeated: 0, puzzlesSolved: 0 };

  setWeapon("pistol");
  PLATFORMS = [];
  if (!isRetry || !activeLevelRooms || activeLevelRoomsForIdx !== currentLevelIndex) {
    buildActiveLevelRooms(currentLevelIndex);
  }
  buildLevelWorld(currentLevelIndex);
  enterWorldRoom(0, false);
  state = "playing";
  overlay.classList.add("hidden");
  pauseBtn.textContent = "Pause [P]";
  updateHUD();
}

function resetGame(levelIdx = 0) {
  startCampaignLevel(levelIdx, false);
}

function setWeapon(wep, allowToggleAlt = false) {
  if (!player) return;
  if (isTrainingLevel() && wep !== "pistol") {
    SFX.buzz();
    spawnFloatingText(player.x, player.y - 36, "TRAINING: DEFAULT GUN ONLY", "#facc15", 14);
    return;
  }
  if (!isSlotUnlocked(wep)) {
    SFX.buzz();
    spawnFloatingText(player.x, player.y - 36, "LOCKED! BUY IN SHOP [T]", "#facc15", 14);
    return;
  }
  if (allowToggleAlt && player.weapon === wep) {
    toggleWeaponVariant(wep);
    return;
  }
  if (player.weapon !== wep) {
    player.shotgunPumps = 0;
  }
  player.weapon = wep;
  syncWeaponCardsUI();
}

function toggleWeaponVariant(slot) {
  if (isTrainingLevel()) return;
  const owned = getOwnedVariantsForSlot(slot);
  if (owned.length <= 1) return;
  const cur = getEquippedVariant(slot);
  const idx = owned.indexOf(cur);
  const nextVar = owned[(idx + 1) % owned.length];
  progression.equippedVariant[slot] = nextVar;
  if (player && slot === "shotgun") player.shotgunPumps = 0;
  saveProgression();
  SFX.chime((idx + 1) % 5);
  const info = WEAPON_CATALOG[slot][nextVar];
  if (player && info) {
    spawnFloatingText(player.x, player.y - 36, `EQUIPPED: ${info.name}`, info.color || "#fde047", 15);
  }
  syncWeaponCardsUI();
  if (terminalOpen) renderTerminalShop();
}

function cycleUnlockedWeapon(dir = 1) {
  if (!player || isTrainingLevel()) return;
  const order = ["pistol", "shotgun", "nailgun", "railcannon"].filter(isSlotUnlocked);
  if (order.length <= 1) return;
  const curIdx = order.indexOf(player.weapon);
  const nextIdx = (curIdx + dir + order.length) % order.length;
  setWeapon(order[nextIdx], false);
}

function syncWeaponCardsUI() {
  const training = isTrainingLevel();
  const slots = [
    { id: "pistol", el: wepPistolBtn },
    { id: "shotgun", el: wepShotgunBtn },
    { id: "nailgun", el: wepNailgunBtn },
    { id: "railcannon", el: wepRailcannonBtn },
  ];
  slots.forEach(({ id, el }) => {
    if (!el) return;
    const ownedList = getOwnedVariantsForSlot(id);
    const unlocked = ownedList.length > 0;
    const variant = getEquippedVariant(id);
    const hasMultiple = ownedList.length > 1;
    const def = WEAPON_CATALOG[id][variant] || WEAPON_CATALOG[id].std;

    el.classList.toggle("locked", !unlocked);
    el.classList.toggle("active", Boolean(player && player.weapon === id && unlocked));
    el.classList.toggle("is-alt", unlocked && Boolean(def.isAlt));

    const nameEl = document.getElementById(`wep-${id}-name`);
    const altEl = document.getElementById(`wep-${id}-alt`);
    const tagEl = document.getElementById(`wep-${id}-tag`);
    if (nameEl) nameEl.textContent = unlocked ? def.name : WEAPON_CATALOG[id].std.name;
    if (altEl) {
      if (!unlocked) {
        altEl.textContent = training
          ? "LOCKED: TRAINING"
          : `LOCKED: ${WEAPON_CATALOG[id].std.cost.toLocaleString()} ${GAME_TEXT.currency} [T]`;
      } else if (id === "shotgun" && variant === "pump" && player) {
        altEl.textContent =
          player.shotgunPumps >= 4
            ? "OVERPUMP READY!"
            : `PUMPS: ${player.shotgunPumps}/3 [RMB]`;
      } else if (id === "nailgun" && (variant === "overheat" || variant === "alt_overheat") && player) {
        altEl.textContent =
          player.overheatTimer > 0
            ? "OVERHEATING!"
            : `HEAT: ${Math.round(player.overheatCharge * 100)}% [RMB]`;
      } else if (id === "railcannon" && player) {
        altEl.textContent = player.railCharge >= 1 ? def.altLabel : `CHARGING ${Math.round(player.railCharge * 100)}%`;
      } else {
        altEl.textContent = def.altLabel;
      }
    }
    if (tagEl) {
      tagEl.style.display = hasMultiple ? "inline-block" : "none";
      tagEl.textContent = def.tag || "STD";
    }
  });

  if (railChargeTrack && railChargeFill && player) {
    const railUnlocked = isSlotUnlocked("railcannon");
    railChargeTrack.style.display = railUnlocked ? "block" : "none";
    railChargeFill.style.width = `${Math.round(Math.max(0, Math.min(1, player.railCharge)) * 100)}%`;
  }
}

// =========================================================================
// HELL TERMINAL SHOP UI (Buy Weapons & All Variants with P!)
// =========================================================================
function openTerminalShop() {
  if (terminalOpen) return;
  ensureAudio();
  if (isTrainingLevel()) {
    SFX.buzz();
    if (player && state === "playing") {
      spawnFloatingText(player.x, player.y - 38, "TRAINING: DEFAULT GUN ONLY!", "#facc15", 14);
    }
    return;
  }
  if (!isPlayerAtHellevatorTerminal()) {
    SFX.buzz();
    if (player && state === "playing") {
      spawnFloatingText(player.x, player.y - 38, "[SHOP_ONLY_AT_TERMINAL]", "#facc15", 14);
    }
    return;
  }
  terminalOpen = true;
  terminalWasPlaying = state === "playing";
  if (state === "playing") {
    state = "paused";
    mouse.down = false;
    touchFireHeld = false;
    aimTouchId = null;
    clearMovePad();
  }
  renderTerminalShop();
  terminalOverlay.classList.add("open");
  SFX.chime(2);
}

function closeTerminalShop() {
  if (!terminalOpen) return;
  terminalOpen = false;
  terminalOverlay.classList.remove("open");
  if (terminalWasPlaying && overlay.classList.contains("hidden")) {
    state = "playing";
  }
  syncWeaponCardsUI();
  updateHUD();
}

function renderTerminalShop() {
  if (!terminalShopGrid) return;
  terminalBalanceEl.textContent = `${progression.bankP.toLocaleString()} ${GAME_TEXT.currency}`;
  terminalShopGrid.innerHTML = "";

  ["pistol", "shotgun", "nailgun", "railcannon"].forEach((slot) => {
    const cat = WEAPON_CATALOG[slot];
    const col = document.createElement("div");
    col.className = "col-12 col-md-6";

    const box = document.createElement("div");
    box.className = "card bg-body-tertiary border-secondary-subtle h-100";

    const ownedCount = cat.order.filter((vk) => progression.owned[`${slot}_${vk}`]).length;
    const head = document.createElement("div");
    head.className = "card-header py-2 d-flex align-items-center justify-content-between small fw-bold text-secondary";
    head.innerHTML = `<span>SLOT [${cat.key}] - ${cat.slotName}</span><span>${ownedCount}/${cat.order.length} OWNED</span>`;
    box.appendChild(head);

    const body = document.createElement("div");
    body.className = "card-body p-2 d-flex flex-column gap-2";

    cat.order.forEach((vKey) => {
      const item = cat[vKey];
      const ownedKey = `${slot}_${vKey}`;
      const owned = Boolean(progression.owned[ownedKey]);
      const equipped = owned && getEquippedVariant(slot) === vKey;

      const row = document.createElement("div");
      row.className = `d-flex align-items-center justify-content-between gap-2 rounded-2 p-2 shop-variant-row${item.isAlt ? " alt" : ""}${equipped ? " equipped" : ""}`;

      const info = document.createElement("div");
      info.className = "d-flex flex-column overflow-hidden";
      info.innerHTML = `
        <span class="small fw-bold" style="color:${item.color || "#f8fafc"}">${item.isAlt ? "ALT: " : ""}${item.fullName}</span>
        <span class="text-secondary" style="font-size: 0.68rem; line-height: 1.3">${item.desc}</span>
      `;

      const btn = document.createElement("button");
      btn.type = "button";
      if (equipped) {
        btn.className = "btn btn-sm btn-success fw-bold text-nowrap";
        btn.textContent = "EQUIPPED";
        btn.disabled = true;
      } else if (owned) {
        btn.className = "btn btn-sm btn-outline-info fw-bold text-nowrap";
        btn.textContent = "EQUIP";
        btn.addEventListener("click", () => {
          progression.equippedVariant[slot] = vKey;
          saveProgression();
          if (player) player.weapon = slot;
          SFX.chime(3);
          syncWeaponCardsUI();
          renderTerminalShop();
        });
      } else {
        btn.className = "btn btn-sm btn-warning text-dark fw-bold text-nowrap";
        btn.textContent = `${item.cost.toLocaleString()} ${GAME_TEXT.currency}`;
        btn.disabled = progression.bankP < item.cost;
        btn.addEventListener("click", () => {
          if (progression.bankP < item.cost) return;
          progression.bankP -= item.cost;
          progression.owned[ownedKey] = true;
          progression.equippedVariant[slot] = vKey;
          saveProgression();
          if (player) player.weapon = slot;
          SFX.win();
          syncWeaponCardsUI();
          updateHUD();
          renderTerminalShop();
        });
      }

      row.appendChild(info);
      row.appendChild(btn);
      body.appendChild(row);
    });

    box.appendChild(body);
    col.appendChild(box);
    terminalShopGrid.appendChild(col);
  });
}

function startCampaignBoss(bossKey, hpOverride = null, roomTitle = "BOSS CHAMBER", bossCount = 1, roomObj = null) {
  wave25 = null;
  puzzle = null;
  enemies = [];
  spawners = [];
  hazardBeams = [];

  const rx0 = roomObj ? roomObj.x0 : getActiveArenaBounds().x0;
  const rx1 = roomObj ? roomObj.x1 : getActiveArenaBounds().x1;
  const def = BOSS_DEFS[bossKey] || BOSS_DEFS[10];
  const hp = hpOverride || def.hp;
  const count = Math.max(1, bossCount || 1);
  const romans = ["I", "II", "III", "IV"];

  for (let i = 0; i < count; i++) {
    let bx = count > 1 ? rx1 - 140 - i * 245 : rx1 - 180;
    let by = def.flying ? 175 : (roomObj ? getRoomFloorYAt(roomObj, bx) : FLOOR_Y) - def.h / 2;
    if (def.id === "earthmover") {
      bx = rx1 - 170;
      by = 190;
    } else if (def.id === "maurice") {
      bx = rx1 - 210;
      by = 185;
    }

    enemies.push({
      isBoss: true,
      bossId: def.id,
      bossName: count > 1 ? `${def.name} ${romans[i] || i + 1}` : def.name,
      bossTitle: roomTitle,
      type: "boss",
      roomX0: rx0,
      roomX1: rx1,
      x: bx,
      y: by,
      baseX: bx,
      baseY: by,
      vx: 0,
      vy: 0,
      w: def.w,
      h: def.h,
      hp,
      maxHp: hp,
      phase: 1,
      speed: def.speed,
      color: def.color,
      accent: def.accent,
      flying: def.flying,
      score: def.score,
      onGround: !def.flying,
      attackCd: 1.15 + i * 0.85,
      patternIdx: i,
      windupTimer: 0,
      pendingMove: null,
      lungeTimer: 0,
      lungeParriable: false,
      beamAimAngle: Math.PI,
      hitFlash: 0,
      airTime: 0,
      dead: false,
    });
    spawnShockwave(bx, by, 145, def.accent, 6);
  }

  SFX.bossIntro();
  screenShake = 0.36;
  const bannerTitle =
    count > 1
      ? `TWIN ${def.name}`
      : def.id === "earthmover"
        ? `${def.name}`
        : `${def.name}`;
  showBanner(bannerTitle, "", 2.4);
}

function startPuzzleRoundByVariant(variantName, bannerTitle) {
  const variantMap = {
    sequence: 5,
    parry_conduit: 15,
    slam_plates: 25,
    ricoshot_relay: 35,
    omega_trial: 45,
  };
  startPuzzleRound(variantMap[variantName] || 5);
  if (bannerTitle) {
    showBanner(bannerTitle, puzzle ? puzzle.hint : "", 2.6);
  }
}

function startPuzzleRound(wNum) {
  wave25 = null;
  enemies = [];
  spawners = [];
  projectiles = [];
  coins = [];

  // Cycle through 5 distinct ULTRAKILL-mechanics puzzles!
  const variantIdx = Math.floor((wNum - 5) / 10) % 5;

  if (variantIdx === 0) {
    // PUZZLE 1 (Wave 5): SEQUENCE SWITCHES (Memory + Aim)
    const coords = [
      { x: 180, y: 365 },
      { x: 840, y: 365 },
      { x: 230, y: 165 },
      { x: 790, y: 165 },
    ];
    const order = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    const switches = coords.map((pos, i) => ({
      id: i,
      x: pos.x,
      y: pos.y,
      r: 22,
      orderNum: order.indexOf(i) + 1, // 1..4
      activated: false,
      hitCd: 0,
      flash: 0,
    }));
    puzzle = {
      kind: "sequence",
      title: "PUZZLE: SEQUENCE SWITCHES",
      hint: "Shoot or punch the 4 switches in order: 1 - 2 - 3 - 4!",
      switches,
      nextStep: 1,
      previewTimer: 2.2,
      solved: false,
    };
    showBanner(`WAVE ${wNum} // PUZZLE ROUND`, "SEQUENCE SWITCHES - HIT TARGETS 1 - 2 - 3 - 4", 2.6);
  } else if (variantIdx === 1) {
    // PUZZLE 2 (Wave 15): PARRY CONDUIT (Deflection Puzzle)
    puzzle = {
      kind: "parry_conduit",
      title: "PUZZLE: PARRY CONDUIT",
      hint: "Bullets bounce off shields! Parry [F] the Turret's red orbs into all 3 Shielded Cores!",
      turret: { x: W / 2, y: 274, fireCd: 1.0 },
      cores: [
        { x: 155, y: 165, r: 24, destroyed: false },
        { x: 865, y: 165, r: 24, destroyed: false },
        { x: W / 2, y: 105, r: 24, destroyed: false },
      ],
      solved: false,
    };
    showBanner(`WAVE ${wNum} // PUZZLE ROUND`, "PARRY CONDUIT — DEFLECT [F] ORBS INTO THE 3 CORES", 2.6);
  } else if (variantIdx === 2) {
    // PUZZLE 3 (Wave 25): SLAM PRESSURE PLATES (Dynamically mounted on current map's platforms!)
    const staticPlats = PLATFORMS.filter((pl) => !pl.moveAxis);
    const chosen = (staticPlats.length >= 3 ? staticPlats : PLATFORMS).slice(0, 3);
    const pads = chosen.map((pl) => ({
      x: pl.x + pl.w / 2,
      y: pl.y,
      w: Math.min(106, Math.max(84, pl.w * 0.55)),
      h: 10,
      charged: false,
      timer: 0,
      maxTime: 18,
      attachedPlat: pl,
    }));
    pads.push({ x: W / 2, y: FLOOR_Y, w: 116, h: 10, charged: false, timer: 0, maxTime: 18 });
    puzzle = {
      kind: "slam_plates",
      title: "PUZZLE: SLAM PRESSURE PLATES",
      hint: "Jump & GROUND SLAM [S/C in air] onto all 4 glowing pads to lock them in!",
      pads,
      solved: false,
    };
    showBanner(`WAVE ${wNum} // PUZZLE ROUND`, "SLAM PLATES — GROUND SLAM [S/C IN AIR] ALL 4 PADS", 2.6);
  } else if (variantIdx === 3) {
    // PUZZLE 4 (Wave 35): RICOSHOT RELAY (Coin-Bounce Puzzle)
    setWeapon("pistol");
    puzzle = {
      kind: "ricoshot_relay",
      title: "PUZZLE: RICOSHOT RELAY",
      hint: "Equip Pistol [1]: Toss a Coin [RMB] high & shoot it [LMB] to +RICOSHOT all 3 Gold Nodes!",
      nodes: [
        { x: 140, y: 472, r: 22, destroyed: false },
        { x: 880, y: 472, r: 22, destroyed: false },
        { x: W / 2, y: 268, r: 22, destroyed: false },
      ],
      walls: [
        { x: 205, y: 432, w: 12, h: 100 },
        { x: 803, y: 432, w: 12, h: 100 },
      ],
      solved: false,
    };
    showBanner(`WAVE ${wNum} // PUZZLE ROUND`, "RICOSHOT RELAY — TOSS COINS [RMB] & SHOOT THEM!", 2.6);
  } else {
    // PUZZLE 5 (Wave 45): OMEGA TRIAL (3-Stage Combo Mechanics Puzzle)
    puzzle = {
      kind: "omega_trial",
      title: "PUZZLE: OMEGA TRIAL",
      hint: "STAGE 1/3: Ground Slam [S/C in air] the center floor seal!",
      stage: 1,
      pad: { x: W / 2, y: FLOOR_Y, w: 120, h: 10, charged: false },
      turret: { x: 180, y: 365, fireCd: 0.9 },
      core: { x: 840, y: 175, r: 26, destroyed: false },
      switches: [
        { id: 0, x: 215, y: 165, r: 22, orderNum: 1, activated: false, hitCd: 0, flash: 0 },
        { id: 1, x: W / 2, y: 255, r: 22, orderNum: 2, activated: false, hitCd: 0, flash: 0 },
        { id: 2, x: 805, y: 365, r: 22, orderNum: 3, activated: false, hitCd: 0, flash: 0 },
      ],
      nextStep: 1,
      solved: false,
    };
    showBanner(`WAVE ${wNum} // OMEGA PUZZLE`, "MASTER ALL TECH: SLAM - PARRY - SEQUENCE", 2.6);
  }

  SFX.wave();
}

function completePuzzleRound() {
  if (!puzzle || puzzle.solved) return;
  puzzle.solved = true;
  stats.puzzlesSolved++;
  SFX.win();
  player.hp = Math.min(player.maxHp, player.hp + 45);
  player.stamina = player.maxStamina;
  player.coins = player.maxCoins;
  addStyle("+PUZZLE SOLVED", 500, "#38bdf8");
  spawnShockwave(player.x, player.y, 180, "#38bdf8", 5);
  projectiles = [];
  openArenaExit("+45 BLOOD & +500 STYLE - WALK THROUGH THE RIGHT EXIT GATE");
}

function handlePuzzleSwitchHit(sw, listRef) {
  if (sw.activated || sw.hitCd > 0) return;
  sw.hitCd = 0.22;
  if (sw.orderNum === puzzle.nextStep) {
    sw.activated = true;
    sw.flash = 0.3;
    SFX.chime(puzzle.nextStep - 1);
    spawnParticles(sw.x, sw.y, "#4ade80", 14, 220, 250, 3.5);
    spawnFloatingText(sw.x, sw.y - 26, `#${sw.orderNum} LOCKED!`, "#4ade80", 16);
    puzzle.nextStep++;
    if (listRef.every((s) => s.activated)) {
      completePuzzleRound();
    }
  } else {
    // Wrong order — reset sequence cleanly
    SFX.buzz();
    screenShake = Math.max(screenShake, 0.14);
    spawnFloatingText(sw.x, sw.y - 26, `WRONG! HIT #${puzzle.nextStep}`, "#ef4444", 16);
    listRef.forEach((s) => {
      s.activated = false;
      s.flash = 0.25;
    });
    puzzle.nextStep = 1;
  }
}

// =========================================================================
// WAVE 25 SPECIAL BOSS FIGHT: SANS + IMMORTAL RUSH E PIANO + V3
// All 3 stand on top of a movable Undertale-style Battle Box!
// =========================================================================
// Iconic Rush E melody sequence: [midiNote, bassMidi, durationSec, attackTag]
// E5=76, F5=77, D#5=75, G5=79, A5=81, B5=83, C6=84, D6=86, E6=88, E3=52, B2=47, A2=45, C3=48, D3=50
const RUSH_E_TRACK = [
  // Intro: slow dramatic single E's building speed
  [76, 52, 0.56, "key"], [76, 0, 0.48, null], [76, 52, 0.40, "key"], [76, 0, 0.34, null],
  [76, 52, 0.28, "key"], [76, 0, 0.24, null], [76, 47, 0.20, "note"], [76, 0, 0.18, null],
  [76, 52, 0.16, "key"], [76, 0, 0.15, null], [76, 47, 0.14, "key"], [76, 0, 0.13, null],
  [77, 53, 0.24, "note"], [76, 52, 0.22, null], [75, 51, 0.22, "key"], [76, 52, 0.34, "pulse"],

  // Section 1: Main Rush E theme (accelerating)
  [76, 52, 0.18, "key"], [76, 0, 0.17, null], [76, 47, 0.17, "key"], [76, 0, 0.17, null],
  [76, 52, 0.17, "note"], [77, 0, 0.17, null], [76, 47, 0.17, "key"], [75, 0, 0.17, null],
  [76, 52, 0.18, "key"], [79, 55, 0.24, "note"], [77, 53, 0.22, "key"], [76, 52, 0.26, "pulse"],
  [81, 57, 0.24, "key"], [79, 55, 0.20, null], [77, 53, 0.20, "note"], [76, 52, 0.26, "key"],
  [75, 51, 0.22, "key"], [76, 52, 0.20, null], [79, 55, 0.22, "note"], [76, 52, 0.30, "pulse"],

  // Section 2: Faster chromatic climb
  [76, 52, 0.14, "key"], [76, 0, 0.13, null], [76, 47, 0.13, "key"], [76, 0, 0.13, null],
  [76, 52, 0.13, "note"], [76, 0, 0.13, null], [77, 53, 0.14, "key"], [76, 0, 0.14, null],
  [75, 51, 0.14, "key"], [76, 52, 0.14, "note"], [79, 55, 0.16, "key"], [81, 57, 0.16, null],
  [83, 59, 0.18, "key"], [81, 57, 0.16, "note"], [79, 55, 0.16, "key"], [77, 53, 0.16, null],
  [76, 52, 0.16, "key"], [77, 53, 0.16, null], [79, 55, 0.18, "note"], [83, 59, 0.24, "pulse"],

  // Section 3: Rapid-fire Rush E madness!
  [88, 52, 0.11, "key"], [88, 0, 0.11, null], [88, 47, 0.11, "key"], [88, 0, 0.11, null],
  [88, 52, 0.11, "note"], [88, 0, 0.11, null], [88, 47, 0.11, "key"], [88, 0, 0.11, null],
  [88, 52, 0.11, "key"], [89, 53, 0.13, "note"], [88, 52, 0.12, null], [87, 51, 0.13, "key"],
  [88, 52, 0.14, "pulse"], [86, 50, 0.13, "key"], [84, 48, 0.13, "note"], [83, 47, 0.14, "key"],
  [81, 45, 0.13, "key"], [79, 43, 0.13, null], [77, 41, 0.13, "note"], [76, 40, 0.15, "key"],

  // Section 4: Hyper Tremolo Build-Up
  [76, 52, 0.09, "key"], [76, 0, 0.09, null], [76, 47, 0.09, "key"], [76, 0, 0.09, null],
  [79, 55, 0.09, "note"], [79, 0, 0.09, null], [83, 59, 0.09, "key"], [83, 0, 0.09, null],
  [88, 52, 0.09, "key"], [88, 0, 0.09, null], [88, 47, 0.09, "note"], [88, 0, 0.09, null],
  [88, 52, 0.08, "key"], [89, 53, 0.08, null], [88, 52, 0.08, "key"], [87, 51, 0.08, null],
  [88, 52, 0.08, "note"], [88, 47, 0.08, "key"], [88, 52, 0.08, "key"], [88, 47, 0.08, "pulse"],

  // Section 5: Finale Crash!
  [83, 59, 0.14, "key"], [84, 60, 0.14, "note"], [86, 62, 0.15, "key"], [87, 63, 0.16, "key"],
  [88, 52, 0.22, "pulse"], [88, 40, 0.24, "note"], [88, 52, 0.28, "key"], [88, 40, 0.55, "finale"],
];

function spawnWave25StageBoss(stageNum) {
  if (!wave25) return;
  const b = wave25.box;
  wave25.stage = stageNum;
  wave25.hazards = [];
  projectiles = projectiles.filter((pr) => pr.fromPlayer);

  if (stageNum === 1) {
    // STAGE 1 / 3: SANS
    shoveBattleBox(240, 268, 540, 248, "#38bdf8", 0, 0);
    wave25.sansQuote = "heh. first up is me. ready for a bad time?";
    wave25.sansQuoteTimer = 3.2;

    enemies.push({
      isBoss: true,
      isBoxBoss: true,
      bossId: "w25_sans",
      bossName: "SANS [1/3]",
      bossTitle: "THE SKELETON",
      type: "boss",
      slotFrac: 0.5,
      x: b.x + b.w * 0.5,
      y: b.y - 34,
      vx: 0,
      vy: 0,
      w: 44,
      h: 66,
      hp: 1200,
      maxHp: 1200,
      phase: 1,
      speed: 0,
      color: "#38bdf8",
      accent: "#ffffff",
      flying: false,
      score: 1500,
      onGround: true,
      attackCd: 1.5,
      patternIdx: 0,
      windupTimer: 0,
      lungeTimer: 0,
      lungeParriable: false,
      eyeGlow: 0,
      hitFlash: 0,
      airTime: 0,
      dead: false,
    });

    SFX.bossIntro();
    screenShake = 0.32;
    spawnShockwave(b.x + b.w * 0.5, b.y - 34, 130, "#38bdf8", 5);
    showBanner(
      "WAVE 25 [1/3] // SANS",
      "SHOOT SANS ON TOP OF THE BOX • STAND STILL FOR BLUE BONES!",
      2.8
    );
  } else if (stageNum === 2) {
    // STAGE 2 / 3: IMMORTAL PIANO (RUSH E)
    shoveBattleBox(230, 268, 560, 248, "#facc15", 0, 0);
    wave25.piano.noteIndex = 0;
    wave25.piano.noteTimer = 0.75;
    wave25.piano.exploded = false;
    wave25.piano.keyFlash = 0;

    enemies.push({
      isBoss: true,
      isBoxBoss: true,
      immortal: true,
      bossId: "w25_piano",
      bossName: "IMMORTAL PIANO [2/3]",
      bossTitle: "RUSH E",
      type: "boss",
      slotFrac: 0.5,
      x: b.x + b.w * 0.5,
      y: b.y - 34,
      vx: 0,
      vy: 0,
      w: 88,
      h: 66,
      hp: 9999,
      maxHp: 9999,
      phase: 1,
      speed: 0,
      color: "#18181b",
      accent: "#facc15",
      flying: false,
      score: 1400,
      onGround: true,
      attackCd: 99,
      patternIdx: 0,
      windupTimer: 0,
      lungeTimer: 0,
      lungeParriable: false,
      hitFlash: 0,
      airTime: 0,
      dead: false,
    });

    SFX.bossIntro();
    screenShake = 0.32;
    spawnShockwave(b.x + b.w * 0.5, b.y - 34, 140, "#facc15", 5);
    showBanner(
      "WAVE 25 [2/3] // IMMORTAL PIANO",
      "IT'S IMMORTAL! SURVIVE RUSH E UNTIL IT EXPLODES!",
      2.8
    );
  } else if (stageNum === 3) {
    // STAGE 3 / 3: V3 (BIG VERSION OF V2)
    shoveBattleBox(220, 264, 580, 252, "#ef4444", 0, 0);

    enemies.push({
      isBoss: true,
      isBoxBoss: true,
      bossId: "w25_v3",
      bossName: "V3 [3/3]",
      bossTitle: "COLOSSAL V2 UPGRADE",
      type: "boss",
      slotFrac: 0.5,
      x: b.x + b.w * 0.5,
      y: b.y - 45,
      vx: 0,
      vy: 0,
      w: 62,
      h: 90,
      hp: 1750,
      maxHp: 1750,
      phase: 1,
      speed: 0,
      color: "#b91c1c",
      accent: "#facc15",
      flying: false,
      score: 2000,
      onGround: true,
      attackCd: 1.6,
      patternIdx: 0,
      windupTimer: 0,
      stompAnim: 0,
      lungeTimer: 0,
      lungeParriable: false,
      hitFlash: 0,
      airTime: 0,
      dead: false,
    });

    SFX.bossIntro();
    screenShake = 0.38;
    spawnShockwave(b.x + b.w * 0.5, b.y - 45, 160, "#ef4444", 6);
    showBanner(
      "WAVE 25 [3/3] // V3",
      "FINAL GUARDIAN ON THE BOX — SHOOT & PARRY V3 TO CLEAR WAVE 25!",
      2.8
    );
  }
}

function startWave25Boss() {
  puzzle = null;
  enemies = [];
  spawners = [];
  projectiles = [];
  coins = [];
  if (whiplash && whiplash.mode !== "idle") cancelWhiplash(false);

  const box = {
    x: 240,
    y: 268,
    w: 540,
    h: 248,
    targetX: 240,
    targetY: 268,
    targetW: 540,
    targetH: 248,
    dx: 0,
    dy: 0,
    glowColor: "#ffffff",
    glowTimer: 0,
    shoveCd: 0,
  };

  wave25 = {
    box,
    stage: 1, // 1 = Sans, 2 = Immortal Piano (Rush E), 3 = V3
    transitionTimer: 0,
    hazards: [],
    piano: {
      noteIndex: 0,
      noteTimer: 0.75,
      totalNotes: RUSH_E_TRACK.length,
      overdrive: false,
      exploded: false,
      keyFlash: 0,
      lastMidi: 76,
    },
    sansQuote: "",
    sansQuoteTimer: 0,
    immortalPopupCd: 0,
  };

  // Place player cleanly inside the Undertale Battle Box
  player.x = box.x + box.w / 2;
  player.y = box.y + box.h - 6 - player.h / 2;
  player.vx = 0;
  player.vy = 0;
  player.onGround = true;
  player.sliding = false;
  player.slamming = false;

  // Spawn Boss 1 (Sans) first!
  spawnWave25StageBoss(1);
}

function shoveBattleBox(newX, newY, newW, newH, glowColor = "#38bdf8", pushVx = 0, pushVy = 0) {
  if (!wave25) return;
  const b = wave25.box;
  const cw = Math.max(360, Math.min(720, newW));
  const ch = Math.max(185, Math.min(285, newH));
  b.targetW = cw;
  b.targetH = ch;
  b.targetX = Math.max(48, Math.min(W - cw - 48, newX));
  b.targetY = Math.max(190, Math.min(H - ch - 26, newY));
  b.glowColor = glowColor;
  b.glowTimer = 0.65;
  if (player && (pushVx !== 0 || pushVy !== 0)) {
    player.vx += pushVx;
    player.vy += pushVy;
    if (pushVy < -50) player.onGround = false;
  }
}

function updateWave25(dt) {
  if (!wave25 || !player) return;
  const b = wave25.box;
  const p = player;

  if (wave25.sansQuoteTimer > 0) wave25.sansQuoteTimer -= dt;
  if (wave25.immortalPopupCd > 0) wave25.immortalPopupCd -= dt;
  if (b.glowTimer > 0) b.glowTimer = Math.max(0, b.glowTimer - dt);

  // Smoothly move & resize the Battle Box (boss-controlled arena!)
  const oldX = b.x;
  const oldY = b.y;
  const lerp = Math.min(1, 5.5 * dt);
  b.x += (b.targetX - b.x) * lerp;
  b.y += (b.targetY - b.y) * lerp;
  b.w += (b.targetW - b.w) * lerp;
  b.h += (b.targetH - b.h) * lerp;
  b.dx = b.x - oldX;
  b.dy = b.y - oldY;

  // Keep Hookpoints synced to the upper corners of the movable box
  HOOKPOINTS = [
    { x: b.x + 52, y: b.y + 44, r: 12 },
    { x: b.x + b.w - 52, y: b.y + 44, r: 12 },
  ];

  // --- Sequential Boss Transition Handler ---
  const activeBoss = enemies.find((e) => e.isBoxBoss && !e.dead);
  if (!activeBoss && wave25.stage < 3) {
    if (wave25.transitionTimer <= 0) {
      wave25.transitionTimer = 1.45;
      wave25.hazards = [];
      player.hp = Math.min(player.maxHp, player.hp + 25);
      spawnFloatingText(player.x, player.y - 34, "+25 HP • NEXT BOSS!", "#4ade80", 16);
    } else {
      wave25.transitionTimer -= dt;
      if (wave25.transitionTimer <= 0) {
        spawnWave25StageBoss(wave25.stage + 1);
      }
    }
    return;
  }

  const sans = enemies.find((e) => e.bossId === "w25_sans" && !e.dead);
  const pianoBoss = enemies.find((e) => e.bossId === "w25_piano" && !e.dead);
  const v3 = enemies.find((e) => e.bossId === "w25_v3" && !e.dead);

  // Position active boss cleanly on top of the moving box!
  enemies.forEach((e) => {
    if (!e.isBoxBoss || e.dead) return;
    const sway =
      e.bossId === "w25_sans"
        ? Math.sin(globalClock * 2.4) * (b.w * 0.24)
        : e.bossId === "w25_v3"
          ? Math.cos(globalClock * 2.0) * (b.w * 0.22)
          : 0;
    const stompLift = e.stompAnim > 0 ? Math.sin((e.stompAnim / 0.35) * Math.PI) * 34 : 0;
    if (e.stompAnim > 0) e.stompAnim = Math.max(0, e.stompAnim - dt);
    if (e.eyeGlow > 0) e.eyeGlow = Math.max(0, e.eyeGlow - dt);

    e.x = b.x + b.w * e.slotFrac + sway;
    e.y = b.y - e.h / 2 - 4 - stompLift;
  });

  if (!areEnemiesTargetingPlayer()) {
    return;
  }

  // 1) SANS AI: Bones (White & Blue), Gaster Blasters, Telekinesis Box Shove
  if (sans) {
    sans.attackCd -= dt;
    if (sans.attackCd <= 0) {
      sans.patternIdx++;
      const move = sans.patternIdx % 3;
      const fast = sans.phase === 2 ? 0.76 : 1.0;

      if (move === 1) {
        // Bone Wave (mix of jumpable white bones and stand-still cyan blue bones)
        const fromLeft = Math.random() < 0.5;
        const isBlue = sans.patternIdx % 2 === 0;
        const count = sans.phase === 2 ? 5 : 4;
        for (let i = 0; i < count; i++) {
          const bh = isBlue ? b.h - 24 : 52 + (i % 2) * 22;
          wave25.hazards.push({
            kind: "bone",
            relX: fromLeft ? -24 - i * 76 : b.w + 24 + i * 76,
            relY: b.h - 6 - bh,
            w: 16,
            h: bh,
            vx: (fromLeft ? 1 : -1) * (isBlue ? 245 : 285),
            isBlue,
            dmg: 14,
            life: 4.0,
          });
        }
        SFX.sansBlip();
        sans.attackCd = 2.25 * fast;
      } else if (move === 2) {
        // Gaster Blasters aimed right into the box!
        const count = sans.phase === 2 ? 2 : 1;
        for (let i = 0; i < count; i++) {
          const horizontal = Math.random() < 0.55;
          if (horizontal) {
            const leftSide = Math.random() < 0.5;
            const gy = b.y + 42 + Math.random() * (b.h - 84);
            wave25.hazards.push({
              kind: "blaster",
              x: leftSide ? b.x - 58 : b.x + b.w + 58,
              y: gy,
              ang: leftSide ? 0 : Math.PI,
              chargeTimer: 0.68,
              fireTimer: 0.36,
              fired: false,
              width: 28,
              dmg: 18,
            });
          } else {
            const gx = b.x + 55 + Math.random() * (b.w - 110);
            wave25.hazards.push({
              kind: "blaster",
              x: gx,
              y: b.y - 84,
              ang: Math.PI / 2,
              chargeTimer: 0.68,
              fireTimer: 0.36,
              fired: false,
              width: 28,
              dmg: 18,
            });
          }
        }
        SFX.blasterCharge();
        sans.attackCd = 2.4 * fast;
      } else {
        // TELEKINESIS BOX SHOVE!
        sans.eyeGlow = 0.85;
        SFX.telekinesis();
        const dir = Math.random() < 0.5 ? -1 : 1;
        const shiftX = dir < 0 ? 75 : W - b.w - 75;
        const shiftY = 225 + Math.random() * 80;
        shoveBattleBox(shiftX, shiftY, 520, 244, "#38bdf8", dir * 320, -240);
        wave25.sansQuote = dir < 0 ? "going left, pal." : "how about over here?";
        wave25.sansQuoteTimer = 2.0;
        spawnFloatingText(sans.x, sans.y - 46, "TELEKINESIS!", "#38bdf8", 16);
        sans.attackCd = 2.75 * fast;
      }
    }
  }

  // 2) IMMORTAL PIANO AI: Plays RUSH E & Fires Piano Attacks, then EXPLODES!
  if (pianoBoss && !wave25.piano.exploded) {
    const pn = wave25.piano;
    if (pn.keyFlash > 0) pn.keyFlash = Math.max(0, pn.keyFlash - dt);

    pn.noteTimer -= dt * 1.15;

    if (pn.noteTimer <= 0) {
      if (pn.noteIndex < RUSH_E_TRACK.length) {
        const [midi, bass, dur, tag] = RUSH_E_TRACK[pn.noteIndex];
        pn.noteIndex++;
        pn.noteTimer = dur;
        pn.lastMidi = midi;
        pn.keyFlash = 0.14;

        // Play Rush E note + bass chord!
        SFX.pianoNote(midi, Math.max(0.12, dur * 1.15), 0.12);
        if (bass > 0) SFX.pianoNote(bass, Math.max(0.18, dur * 1.4), 0.09);

        // Piano-styled attacks synced to the beat!
        if (tag === "key") {
          const lanes = 7;
          const lane = Math.floor(Math.random() * lanes);
          const keyW = (b.w - 28) / lanes;
          const isBlack = lane % 2 === 1;
          wave25.hazards.push({
            kind: "piano_key",
            relX: 14 + lane * keyW + (isBlack ? keyW * 0.15 : 0),
            w: isBlack ? keyW * 0.68 : keyW - 4,
            h: isBlack ? 46 : 62,
            relY: -64,
            vy: 335,
            isBlack,
            telegraph: 0.4,
            dmg: 14,
            life: 2.6,
          });
        } else if (tag === "note") {
          // Parriable Musical Note Orb! (Parry [F] for +30 HP!)
          const ang = Math.atan2(p.y - (pianoBoss.y + 18), p.x - pianoBoss.x);
          projectiles.push({
            kind: "music_note",
            fromPlayer: false,
            x: pianoBoss.x + (Math.random() - 0.5) * 40,
            y: pianoBoss.y + 20,
            vx: Math.cos(ang) * 305,
            vy: Math.sin(ang) * 305,
            r: 10,
            damage: 13,
            color: "#facc15",
            life: 4.5,
            dead: false,
          });
        } else if (tag === "pulse") {
          // Beat-synced box width pulse!
          const nextW = b.targetW > 490 ? 430 : 590;
          shoveBattleBox(b.targetX + (b.targetW - nextW) / 2, b.targetY, nextW, 246, "#facc15", 0, 0);
          spawnParticles(pianoBoss.x, pianoBoss.y, "#fde047", 8, 160, 120, 3);
        } else if (tag === "finale") {
          // Play giant final E-minor chord crash right before exploding!
          [40, 52, 64, 71, 76, 88].forEach((n) => SFX.pianoNote(n, 0.75, 0.09));
          spawnFloatingText(pianoBoss.x, pianoBoss.y - 46, "E!!!!!!", "#fde047", 30);
          screenShake = 0.45;
        }
      } else {
        // RUSH E FINISHED -> IMMORTAL PIANO EXPLODES!
        pn.exploded = true;
        SFX.boom();
        SFX.win();
        hitstopTimer = 0.1;
        screenShake = 0.55;
        spawnShockwave(pianoBoss.x, pianoBoss.y, 310, "#fde047", 9);
        spawnShockwave(pianoBoss.x, pianoBoss.y, 210, "#f97316", 6);
        // Exploding black & white piano keys confetti!
        spawnParticles(pianoBoss.x, pianoBoss.y, "#ffffff", 26, 420, 520, 6);
        spawnParticles(pianoBoss.x, pianoBoss.y, "#18181b", 22, 380, 520, 5);
        spawnParticles(pianoBoss.x, pianoBoss.y, "#facc15", 20, 340, 320, 4);
        spawnFloatingText(pianoBoss.x, pianoBoss.y - 36, "RUSH E FINALE BOOM!", "#fde047", 24);
        addStyle("+RUSH E SURVIVED", 1000, "#fde047");

        // Remove the Immortal Piano so Stage 3 (V3) spawns next!
        pianoBoss.dead = true;
        stats.bossesDefeated++;
      }
    }
  }

  // 3) V3 AI (Big V2): Heavy Red Spreads, Box Stomp / Compression, Crimson Laser
  if (v3) {
    v3.attackCd -= dt;
    if (v3.attackCd <= 0) {
      v3.patternIdx++;
      const move = v3.patternIdx % 3;
      const fast = v3.phase === 2 ? 0.76 : 1.0;

      if (move === 1) {
        // V3 Heavy Shotgun Spread (parriable red orbs!)
        SFX.shotgun();
        const ang = Math.atan2(p.y - v3.y, p.x - v3.x);
        const spreadArr = v3.phase === 2 ? [-0.34, -0.17, 0, 0.17, 0.34] : [-0.26, -0.13, 0, 0.13, 0.26];
        spreadArr.forEach((off) => {
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: v3.x,
            y: v3.y + 18,
            vx: Math.cos(ang + off) * 355,
            vy: Math.sin(ang + off) * 355,
            r: 9.5,
            damage: 15,
            color: "#ef4444",
            life: 4.5,
            dead: false,
          });
        });
        v3.attackCd = 1.9 * fast;
      } else if (move === 2) {
        // V3 BOX STOMP: Compresses & shoves the box + launches floor shockwave orbs!
        v3.stompAnim = 0.35;
        SFX.slam();
        screenShake = Math.max(screenShake, 0.28);
        const pushLeft = b.x > W * 0.25 ? b.x - 105 : b.x + 105;
        shoveBattleBox(pushLeft, 298, 520, 208, "#ef4444", 0, -180);
        spawnFloatingText(v3.x, v3.y - 54, "V3 STOMP!", "#f87171", 18);
        [-1, 1].forEach((dir) => {
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: b.x + b.w / 2 + dir * 20,
            y: b.y + b.h - 18,
            vx: dir * 305,
            vy: 0,
            r: 10,
            damage: 15,
            color: "#f97316",
            life: 3.0,
            dead: false,
          });
        });
        v3.attackCd = 2.55 * fast;
      } else {
        // V3 Crimson Rail-Beam down through the box
        wave25.hazards.push({
          kind: "blaster",
          isV3: true,
          x: v3.x,
          y: v3.y + 22,
          ang: Math.atan2(p.y - (v3.y + 22), p.x - v3.x),
          chargeTimer: 0.65,
          fireTimer: 0.32,
          fired: false,
          width: 24,
          dmg: 18,
        });
        SFX.blasterCharge();
        v3.attackCd = 2.2 * fast;
      }
    }
  }

  // --- Update Wave 25 Box Hazards ---
  wave25.hazards.forEach((hz) => {
    if (hz.kind === "bone") {
      hz.relX += hz.vx * dt;
      hz.life -= dt;
      const bx = b.x + hz.relX;
      const by = b.y + hz.relY;
      if (
        bx + hz.w > b.x &&
        bx < b.x + b.w &&
        p.x + p.w * 0.38 > bx &&
        p.x - p.w * 0.38 < bx + hz.w &&
        p.y + p.h * 0.42 > by &&
        p.y - p.h * 0.42 < by + hz.h
      ) {
        // Blue bones ONLY hurt if player is moving!
        const moving = Math.abs(p.vx) > 48 || Math.abs(p.vy) > 48;
        if (!hz.isBlue || moving) {
          hurtPlayer(hz.dmg, Math.sign(hz.vx || 1) * 160);
        }
      }
    } else if (hz.kind === "piano_key") {
      hz.life -= dt;
      if (hz.telegraph > 0) {
        hz.telegraph -= dt;
      } else {
        hz.relY += hz.vy * dt;
        const kx = b.x + hz.relX;
        const ky = b.y + hz.relY;
        if (
          p.x + p.w * 0.38 > kx &&
          p.x - p.w * 0.38 < kx + hz.w &&
          p.y + p.h * 0.42 > ky &&
          p.y - p.h * 0.42 < ky + hz.h
        ) {
          hurtPlayer(hz.dmg, 0);
          hz.life = 0;
        }
        if (hz.relY > b.h) hz.life = 0;
      }
    } else if (hz.kind === "blaster") {
      if (hz.chargeTimer > 0) {
        hz.chargeTimer -= dt;
        if (hz.chargeTimer <= 0 && !hz.fired) {
          hz.fired = true;
          SFX.blasterFire();
          screenShake = Math.max(screenShake, 0.22);
        }
      } else {
        hz.fireTimer -= dt;
        // Distance from player to firing beam ray
        const dx = Math.cos(hz.ang);
        const dy = Math.sin(hz.ang);
        const proj = (p.x - hz.x) * dx + (p.y - hz.y) * dy;
        if (proj > 0 && proj < 1200) {
          const perp = Math.abs((p.x - hz.x) * -dy + (p.y - hz.y) * dx);
          if (perp < hz.width * 0.5 + 12) {
            hurtPlayer(hz.dmg, Math.sign(dx || 1) * 180);
          }
        }
      }
    }
  });
  wave25.hazards = wave25.hazards.filter((hz) =>
    hz.kind === "blaster" ? hz.chargeTimer > 0 || hz.fireTimer > 0 : hz.life > 0
  );
}

function drawWave25Box() {
  if (!wave25) return;
  const b = wave25.box;
  ctx.save();

  // Dark Undertale Box interior
  ctx.fillStyle = "rgba(4, 4, 8, 0.92)";
  ctx.fillRect(b.x, b.y, b.w, b.h);

  // Subtle inner grid inside box
  ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
  ctx.lineWidth = 1;
  for (let gx = b.x + 36; gx < b.x + b.w; gx += 36) {
    ctx.beginPath();
    ctx.moveTo(gx, b.y);
    ctx.lineTo(gx, b.y + b.h);
    ctx.stroke();
  }
  for (let gy = b.y + 36; gy < b.y + b.h; gy += 36) {
    ctx.beginPath();
    ctx.moveTo(b.x, gy);
    ctx.lineTo(b.x + b.w, gy);
    ctx.stroke();
  }

  // Clip bone & piano key hazards inside the Battle Box!
  ctx.save();
  ctx.beginPath();
  ctx.rect(b.x + 4, b.y + 4, b.w - 8, b.h - 8);
  ctx.clip();

  wave25.hazards.forEach((hz) => {
    if (hz.kind === "bone") {
      const bx = b.x + hz.relX;
      const by = b.y + hz.relY;
      ctx.fillStyle = hz.isBlue ? "#38bdf8" : "#f8fafc";
      ctx.fillRect(bx + 3, by + 6, hz.w - 6, hz.h - 12);
      // Classic bone knobs on top & bottom
      ctx.beginPath();
      ctx.arc(bx + 4, by + 6, 5, 0, Math.PI * 2);
      ctx.arc(bx + hz.w - 4, by + 6, 5, 0, Math.PI * 2);
      ctx.arc(bx + 4, by + hz.h - 6, 5, 0, Math.PI * 2);
      ctx.arc(bx + hz.w - 4, by + hz.h - 6, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (hz.kind === "piano_key") {
      const kx = b.x + hz.relX;
      if (hz.telegraph > 0) {
        ctx.fillStyle = hz.isBlack
          ? "rgba(168, 85, 247, 0.28)"
          : "rgba(250, 204, 21, 0.25)";
        ctx.fillRect(kx, b.y + 4, hz.w, b.h - 8);
        ctx.fillStyle = "#fde047";
        ctx.font = '900 12px "Segoe UI", sans-serif';
        ctx.textAlign = "center";
        ctx.fillText("NOTE", kx + hz.w / 2, b.y + 20);
      } else {
        const ky = b.y + hz.relY;
        ctx.fillStyle = hz.isBlack ? "#1e1b4b" : "#f8fafc";
        ctx.fillRect(kx, ky, hz.w, hz.h);
        ctx.strokeStyle = hz.isBlack ? "#c084fc" : "#94a3b8";
        ctx.lineWidth = 2;
        ctx.strokeRect(kx, ky, hz.w, hz.h);
      }
    }
  });
  ctx.restore();

  // Crisp White Undertale Battle Box Border (flashes cyan/red/gold when moved!)
  if (b.glowTimer > 0) {
    ctx.shadowColor = b.glowColor;
    ctx.shadowBlur = 22;
  }
  ctx.strokeStyle = b.glowTimer > 0 ? b.glowColor : "#ffffff";
  ctx.lineWidth = 6;
  ctx.strokeRect(b.x, b.y, b.w, b.h);
  ctx.shadowBlur = 0;

  // Sans Speech Bubble
  const sans = enemies.find((e) => e.bossId === "w25_sans" && !e.dead);
  if (sans && wave25.sansQuoteTimer > 0 && wave25.sansQuote) {
    ctx.font = '700 12px "Courier New", monospace';
    const tw = Math.max(120, ctx.measureText(wave25.sansQuote).width + 20);
    const qx = Math.max(12, Math.min(W - tw - 12, sans.x - tw / 2));
    const qy = sans.y - sans.h / 2 - 38;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(qx, qy, tw, 24, 6);
    ctx.fill();
    ctx.fillStyle = "#09090b";
    ctx.textAlign = "center";
    ctx.fillText(wave25.sansQuote, qx + tw / 2, qy + 16);
  }

  ctx.restore();
}

function drawWave25Blasters() {
  if (!wave25) return;
  wave25.hazards.forEach((hz) => {
    if (hz.kind !== "blaster") return;
    ctx.save();
    ctx.translate(hz.x, hz.y);
    ctx.rotate(hz.ang);

    if (hz.chargeTimer > 0) {
      // Telegraph laser sight
      ctx.strokeStyle = hz.isV3 ? "rgba(239, 68, 68, 0.75)" : "rgba(56, 189, 248, 0.75)";
      ctx.lineWidth = 2.5;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.moveTo(18, 0);
      ctx.lineTo(1100, 0);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      // Active thick blaster beam!
      const ratio = Math.max(0.15, hz.fireTimer / 0.36);
      ctx.fillStyle = hz.isV3 ? "rgba(239, 68, 68, 0.85)" : "rgba(56, 189, 248, 0.85)";
      ctx.fillRect(16, (-hz.width * ratio) / 2 - 4, 1100, hz.width * ratio + 8);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(16, (-hz.width * ratio) / 2 + 2, 1100, Math.max(4, hz.width * ratio - 4));
    }

    // Skull Cannon (Gaster Blaster) or V3 Emitter
    if (!hz.isV3) {
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.roundRect(-20, -16, 36, 32, 8);
      ctx.fill();
      ctx.fillStyle = "#09090b";
      ctx.beginPath();
      ctx.arc(-4, -6, 4.5, 0, Math.PI * 2);
      ctx.arc(-4, 6, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(-3, -6, 2, 0, Math.PI * 2);
      ctx.arc(-3, 6, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });
}

// =========================================================================
// Boss Wave Spawner (Wave 25 Special Trio + Every 10 Waves: 10..50)
// =========================================================================
function startBossWave(wNum) {
  if (wNum === 25) {
    startWave25Boss();
    return;
  }
  wave25 = null;
  puzzle = null;
  enemies = [];
  spawners = [];

  const bossKey = wNum <= 50 ? wNum : ((wNum / 10 - 1) % 5 + 1) * 10;
  const def = BOSS_DEFS[bossKey];
  const endlessScale = wNum > 50 ? 1 + (wNum - 50) * 0.04 : 1;
  const hp = Math.round(def.hp * endlessScale);

  const bx = player.x < W / 2 ? W - 160 : 160;
  const by = def.flying ? 175 : FLOOR_Y - def.h / 2;

  enemies.push({
    isBoss: true,
    bossId: def.id,
    bossName: def.name,
    bossTitle: wNum > 50 ? `WAVE ${wNum} ENDLESS BOSS // ${def.name}` : def.title,
    type: "boss",
    x: bx,
    y: by,
    vx: 0,
    vy: 0,
    w: def.w,
    h: def.h,
    hp,
    maxHp: hp,
    phase: 1,
    speed: def.speed,
    color: def.color,
    accent: def.accent,
    flying: def.flying,
    score: def.score,
    onGround: !def.flying,
    attackCd: 1.4,
    patternIdx: 0,
    windupTimer: 0,
    pendingMove: null,
    lungeTimer: 0,
    lungeParriable: false,
    hitFlash: 0,
    airTime: 0,
    dead: false,
  });

  SFX.bossIntro();
  screenShake = 0.32;
  spawnShockwave(bx, by, 140, def.accent, 6);
  showBanner(`${def.name}`, wNum > 50 ? `ENDLESS WAVE ${wNum} BOSS` : def.title, 3.0);
}

// =========================================================================
// Randomized Normal Combat Waves (1..49 excluding multiples of 5)
// =========================================================================
function buildRandomWavePool(waveNum) {
  const count = Math.min(26, 4 + Math.floor(waveNum * 0.55) + Math.floor(waveNum / 10));
  const pool = [];

  const weights = [
    { type: "husk", w: Math.max(14, 34 - waveNum * 0.35) },
    { type: "stray", w: Math.max(14, 30 - waveNum * 0.25) },
  ];
  if (waveNum >= 2) weights.push({ type: "drone", w: 20 });
  if (waveNum >= 3) weights.push({ type: "schism", w: 18 });
  if (waveNum >= 7) weights.push({ type: "brute", w: Math.min(18, 6 + waveNum * 0.25) });
  if (waveNum >= 12) weights.push({ type: "sniper", w: 16 });
  if (waveNum >= 15) weights.push({ type: "mini_maurice", w: 10 });
  if (waveNum >= 20) weights.push({ type: "mini_swordsmachine", w: 10 });
  if (waveNum >= 22) weights.push({ type: "phantom", w: 18 });
  if (waveNum >= 25) weights.push({ type: "mini_cerberus", w: 9 });

  const totalW = weights.reduce((a, b) => a + b.w, 0);

  while (pool.length < count) {
    let r = Math.random() * totalW;
    let pick = weights[0].type;
    for (const item of weights) {
      r -= item.w;
      if (r <= 0) {
        pick = item.type;
        break;
      }
    }
    pool.push(pick);
  }
  return pool;
}

function pickSpawnSpot(type, roomObj = null) {
  const def = ENEMY_DEFS[type];
  const b = roomObj ? { x0: roomObj.x0, x1: roomObj.x1, w: roomObj.w, midX: roomObj.x0 + roomObj.w / 2 } : getActiveArenaBounds();
  const rPlats = roomObj && roomObj.platforms && roomObj.platforms.length > 0 ? roomObj.platforms : PLATFORMS;
  for (let tries = 0; tries < 14; tries++) {
    let sx, sy;
    if (def.flying) {
      sx = b.x0 + 80 + Math.random() * (b.w - 160);
      sy = 90 + Math.random() * 190;
    } else if (rPlats.length > 0 && Math.random() < 0.48) {
      const plat = rPlats[Math.floor(Math.random() * rPlats.length)];
      sx = plat.x + 28 + Math.random() * Math.max(10, plat.w - 56);
      sy = plat.y - def.h / 2;
    } else {
      sx = b.x0 + 60 + Math.random() * (b.w - 120);
      const fy = roomObj ? getRoomFloorYAt(roomObj, sx) : getWorldFloorYAt(sx);
      sy = fy - def.h / 2;
    }
    if (!player || Math.hypot(sx - player.x, sy - player.y) > 190) {
      return { x: sx, y: sy };
    }
  }
  const fbX = player && player.x < b.midX ? b.x1 - 90 : b.x0 + 90;
  const fbY = (roomObj ? getRoomFloorYAt(roomObj, fbX) : getWorldFloorYAt(fbX)) - def.h / 2;
  return { x: fbX, y: fbY };
}

function startWave(waveNum) {
  wave = waveNum;
  if (whiplash && whiplash.mode !== "idle") cancelWhiplash(false);
  const mapChanged = applyMapForWave(waveNum, waveNum > 1 && (waveNum - 1) % 10 === 0);
  const kind = getWaveKind(waveNum);

  if (kind === "boss") {
    startBossWave(waveNum);
    updateHUD();
    return;
  }
  if (kind === "puzzle") {
    startPuzzleRound(waveNum);
    updateHUD();
    return;
  }

  // Normal randomized combat wave
  puzzle = null;
  wave25 = null;
  const pool = buildRandomWavePool(waveNum);
  spawners = [];
  pool.forEach((type, idx) => {
    const spot = pickSpawnSpot(type);
    spawners.push({
      type,
      x: spot.x,
      y: spot.y,
      delay: 0.4 + idx * Math.max(0.16, 0.34 - waveNum * 0.003) + Math.random() * 0.2,
      telegraph: 0.72,
    });
  });

  SFX.wave();
  showBanner(
    mapChanged
      ? currentMap.fullName
      : endlessMode
        ? `ENDLESS WAVE ${waveNum}`
        : `WAVE ${waveNum} / ${MAX_WAVES}`,
    mapChanged
      ? `WAVE ${waveNum} // ${pool.length} HOSTILES INBOUND — NEW ARENA!`
      : `${pool.length} RANDOMIZED HOSTILES INBOUND`,
    mapChanged ? 2.7 : 2.1
  );
  updateHUD();
}

function materializeEnemy(type, x, y, opts = null) {
  const def = ENEMY_DEFS[type];
  const ab = getActiveArenaBounds();
  const isAnchored = Boolean(opts && opts.anchored);
  const hpScale = isAnchored ? 1.0 : 1 + (wave - 1) * 0.032;
  const hpVal = opts && opts.hpOverride ? opts.hpOverride : isAnchored ? Math.round(def.hp * 0.85) : Math.round(def.hp * hpScale);
  enemies.push({
    isBoss: false,
    anchored: isAnchored,
    tutorialFire: Boolean(opts && opts.tutorialFire),
    taskLabel: (opts && opts.taskLabel) || "",
    taskColor: (opts && opts.taskColor) || "#fde047",
    roomX0: opts && opts.roomX0 !== undefined ? opts.roomX0 : ab.x0,
    roomX1: opts && opts.roomX1 !== undefined ? opts.roomX1 : ab.x1,
    type,
    x,
    y,
    baseX: x,
    baseY: y,
    vx: 0,
    vy: 0,
    w: def.w,
    h: def.h,
    hp: hpVal,
    maxHp: hpVal,
    speed: def.speed,
    color: def.color,
    accent: def.accent,
    flying: def.flying,
    score: def.score,
    onGround: !def.flying,
    attackCd: isAnchored ? 1.15 : 0.9 + Math.random() * 1.0,
    windupTimer: 0,
    lungeTimer: 0,
    lungeParriable: false,
    hitFlash: 0,
    airTime: 0,
    dead: false,
  });
  spawnShockwave(x, y, 42, isAnchored ? "#facc15" : "#ef4444", 3);
}

// =========================================================================
// Damage & Explosion Logic
// =========================================================================
function damageEnemy(e, dmg, knockX = 0, knockY = 0, sourceTag = "") {
  if (e.dead) return;
  if (e.immortal) {
    e.hitFlash = 0.08;
    spawnParticles(e.x, e.y, "#fde047", 5, 160, 200, 2.8);
    if (wave25 && wave25.immortalPopupCd <= 0) {
      wave25.immortalPopupCd = 0.45;
      spawnFloatingText(e.x, e.y - 42, "IMMORTAL!", "#facc15", 15);
      SFX.pianoNote(88, 0.09, 0.08);
    }
    return;
  }
  const finalDmg = cheats.oneHitKill ? 99999 : dmg;
  e.hp -= finalDmg;
  e.hitFlash = 0.1;
  const kbMult = (e.anchored || e.bossId === "maurice" || e.bossId === "earthmover" || e.type === "mini_maurice") ? 0 : (e.isBoss || e.type === "mini_cerberus") ? 0.22 : 1;
  e.vx += knockX * kbMult;
  e.vy += knockY * kbMult;
  if (knockY * kbMult < -50 && !e.flying) e.onGround = false;

  spawnBlood(e.x, e.y, Math.min(18, Math.max(5, Math.round(dmg / 9))), true);

  // Boss Phase 2 Enrage at 50% HP & Phase 3 Overdrive at 25% HP!
  if (e.isBoss && e.phase === 1 && e.hp > 0 && e.hp <= e.maxHp * 0.5) {
    e.phase = 2;
    e.speed *= 1.25;
    SFX.bossIntro();
    screenShake = 0.38;
    spawnShockwave(e.x, e.y, 210, "#ef4444", 6);
    spawnFloatingText(e.x, e.y - e.h / 2 - 22, "PHASE 2: ENRAGED!", "#ef4444", 22);
    showBanner(`${e.bossName} ENRAGED!`, "PHASE 2 — OVERCLOCKED ASSAULT!", 1.9);
  } else if (e.isBoss && e.phase === 2 && e.hp > 0 && e.hp <= e.maxHp * 0.25) {
    e.phase = 3;
    e.speed *= 1.18;
    SFX.bossIntro();
    screenShake = 0.45;
    spawnShockwave(e.x, e.y, 270, "#fde047", 8);
    spawnFloatingText(e.x, e.y - e.h / 2 - 24, "PHASE 3: APEX OVERDRIVE!", "#fde047", 24);
    showBanner(`${e.bossName} // APEX OVERDRIVE`, "FINAL STAND — MAXIMUM AGGRESSION!", 2.1);
  }

  if (e.hp <= 0) {
    e.dead = true;
    stats.kills++;
    levelKills++;
    SFX.kill();
    spawnBlood(e.x, e.y, e.isBoss ? 34 : 18, true);

    if (e.isBoss) {
      stats.bossesDefeated++;
      hitstopTimer = 0.12;
      screenShake = 0.45;
      SFX.boom();
      spawnShockwave(e.x, e.y, 260, "#facc15", 8);
      player.hp = player.maxHp;
      player.stamina = player.maxStamina;
      addStyle(`+BOSS SLAIN: ${e.bossName}`, e.score, "#fde047");

      // Twin Cerberus Mechanic: when one Cerberus falls, the survivor IMMEDIATELY ENRAGES!
      if (e.bossId === "obsidian_warden") {
        enemies.forEach((other) => {
          if (other !== e && !other.dead && other.bossId === "obsidian_warden") {
            other.phase = Math.max(other.phase, 2);
            other.speed *= 1.28;
            other.hp = Math.min(other.maxHp, other.hp + Math.round(other.maxHp * 0.15));
            SFX.bossIntro();
            screenShake = 0.45;
            spawnShockwave(other.x, other.y, 260, "#ef4444", 7);
            spawnFloatingText(other.x, other.y - other.h / 2 - 24, "ENRAGED!", "#ef4444", 24);
            showBanner(`${other.bossName} ENRAGED!`, "THE SURVIVING CERBERUS ABSORBS ITS TWIN'S FURY!", 2.4);
          }
        });
      }
    } else {
      if (e.type === "drone") {
        createExplosion(e.x, e.y, 92, 55, true);
      }
      multiKillCount++;
      multiKillTimer = 1.6;
      addStyle(sourceTag || "+KILL", e.score, "#f87171");
      if (e.whiplashedTimer > 0 && sourceTag !== "+WHIPLASH") {
        addStyle("+WHIPLASHED", 90, "#4ade80");
      }
      if (e.airTime > 0.25 && !e.flying) {
        addStyle("+FIREWORKS", 80, "#38bdf8");
      }
      if (multiKillCount >= 3) {
        addStyle(`+MULTIKILL x${multiKillCount}`, 75 * multiKillCount, "#facc15");
      }
    }
  }
}

function createExplosion(x, y, radius, dmg, hurtsEnemies = true) {
  SFX.boom();
  screenShake = Math.max(screenShake, 0.26);
  spawnShockwave(x, y, radius, "#fb923c", 6);
  spawnShockwave(x, y, radius * 0.65, "#fde047", 4);
  spawnParticles(x, y, "#fb923c", 22, 340, 260, 5);
  spawnParticles(x, y, "#fde047", 14, 240, 200, 3.5);

  if (hurtsEnemies) {
    enemies.forEach((e) => {
      if (e.dead) return;
      const d = Math.hypot(e.x - x, e.y - y);
      if (d <= radius + Math.max(e.w, e.h) * 0.45) {
        const falloff = 1 - (d / (radius + 45)) * 0.45;
        const ang = Math.atan2(e.y - y, e.x - x);
        damageEnemy(
          e,
          Math.round(dmg * falloff),
          Math.cos(ang) * 320,
          Math.sin(ang) * 260 - 160,
          "+EXPLODED"
        );
      }
    });
  }
}

function hurtPlayer(dmg, knockX = 0) {
  if (!player || cheats.godMode || player.invulnTimer > 0 || player.dashTimer > 0 || state !== "playing") return;
  player.hp = Math.max(0, player.hp - dmg);
  player.invulnTimer = 0.55;
  player.vx += knockX;
  hurtFlash = 0.35;
  screenShake = Math.max(screenShake, 0.22);
  stylePoints = Math.max(0, stylePoints - 160);
  SFX.hurt();
  spawnFloatingText(player.x, player.y - 32, `-${dmg}`, "#ef4444", 18);

  if (player.hp <= 0) {
    state = "gameover";
    showOverlay("gameover");
  }
}

// =========================================================================
// Weapons: Pistol (+Coin), Shotgun (+Core), Punch & Parry
// =========================================================================
function rayCircleIntersect(x1, y1, dx, dy, cx, cy, r, maxDist = 1300) {
  const fx = x1 - cx;
  const fy = y1 - cy;
  const b = 2 * (fx * dx + fy * dy);
  const c = fx * fx + fy * fy - r * r;
  let disc = b * b - 4 * c;
  if (disc < 0) return null;
  disc = Math.sqrt(disc);
  const t1 = (-b - disc) / 2;
  const t2 = (-b + disc) / 2;
  if (t1 >= 0 && t1 <= maxDist) return t1;
  if (t2 >= 0 && t2 <= maxDist) return t2;
  return null;
}

function resolveCoinChain(originX, originY, firstCoin, fromPunch = false, dmgMult = 1.0, extraTag = "") {
  if (!firstCoin || firstCoin.dead) return;

  // Build nearest-neighbor chain across all airborne coins!
  const chain = [firstCoin];
  firstCoin.dead = true;
  let cur = firstCoin;

  while (true) {
    let nextCoin = null;
    let bestCoinDist = 1100;
    for (const c of coins) {
      if (c.dead) continue;
      const d = Math.hypot(c.x - cur.x, c.y - cur.y);
      if (d < bestCoinDist) {
        bestCoinDist = d;
        nextCoin = c;
      }
    }
    if (!nextCoin) break;
    nextCoin.dead = true;
    chain.push(nextCoin);
    cur = nextCoin;
  }

  const chainCount = chain.length;
  hitstopTimer = Math.min(0.11, 0.055 + (chainCount - 1) * 0.015);
  screenShake = Math.max(screenShake, Math.min(0.32, 0.16 + (chainCount - 1) * 0.045));

  // Draw golden beams & sparks through every coin in the chain
  let prevX = originX;
  let prevY = originY;
  chain.forEach((c, idx) => {
    const beamW = Math.min(9, 5 + idx * 0.9);
    const beamColor = idx === 0 ? "#facc15" : idx === 1 ? "#fef08a" : "#ffffff";
    beams.push({
      x1: prevX,
      y1: prevY,
      x2: c.x,
      y2: c.y,
      color: beamColor,
      width: beamW,
      life: 0.24 + idx * 0.03,
    });
    spawnParticles(c.x, c.y, "#fde047", 12 + idx * 3, 240 + idx * 25, 200, 3);
    if (idx > 0) {
      spawnShockwave(c.x, c.y, 44 + idx * 10, "#fde047", 3.5);
      spawnFloatingText(c.x, c.y - 18, `CHAIN x${idx + 1}!`, "#fef08a", 15 + Math.min(6, idx * 2));
    }
    setTimeout(() => SFX.ricoshot(idx), idx * 42);
    prevX = c.x;
    prevY = c.y;
  });

  const lastCoin = chain[chainCount - 1];

  if (fromPunch) {
    addStyle("+FISTFUL OF DOLLAR", 140, "#fde047");
  }

  // 1. Check Ricoshot Relay puzzle nodes (a multi-coin chain can fry up to chainCount nodes!)
  if (puzzle && puzzle.kind === "ricoshot_relay" && !puzzle.solved) {
    let hitsLeft = chainCount;
    let curNodeX = lastCoin.x;
    let curNodeY = lastCoin.y;
    let hitAnyNode = false;

    while (hitsLeft > 0) {
      let bestNode = null;
      let bestND = Infinity;
      puzzle.nodes.forEach((nd) => {
        if (nd.destroyed) return;
        const d = Math.hypot(nd.x - curNodeX, nd.y - curNodeY);
        if (d < bestND) {
          bestND = d;
          bestNode = nd;
        }
      });
      if (!bestNode) break;
      bestNode.destroyed = true;
      hitAnyNode = true;
      hitsLeft--;
      beams.push({
        x1: curNodeX,
        y1: curNodeY,
        x2: bestNode.x,
        y2: bestNode.y,
        color: "#fef08a",
        width: 6.5,
        life: 0.3,
      });
      spawnParticles(bestNode.x, bestNode.y, "#facc15", 20, 260, 220, 4);
      spawnShockwave(bestNode.x, bestNode.y, 72, "#fde047", 4);
      addStyle(chainCount > 1 ? `+RICOSHOT x${chainCount} NODE` : "+RICOSHOT NODE", 180 * chainCount, "#facc15");
      spawnFloatingText(bestNode.x, bestNode.y - 22, "NODE FRIED!", "#fde047", 17);
      curNodeX = bestNode.x;
      curNodeY = bestNode.y;
    }

    if (hitAnyNode) {
      if (puzzle.nodes.every((n) => n.destroyed)) {
        completePuzzleRound();
      }
      return;
    }
  }

  // 2. Auto-ricochet from the final chained coin:
  //    - 4+ Coins chained together: SPLIT-RICOCHET into EVERY mortal enemy in the room!
  //    - 1-3 Coins: Ricochet into nearest mortal enemy/boss (3-coin also splashes nearby foes)
  const roomTargets = enemies.filter((e) => !e.dead && !e.immortal);

  const baseTotal =
    chainCount === 1
      ? 105
      : Math.round(105 + (chainCount - 1) * 95 + Math.pow(chainCount - 1, 2) * 25);
  const totalDmg = Math.round(baseTotal * dmgMult);
  const prefixTag = extraTag || "+RICOSHOT";
  const styleTag = chainCount > 1 ? `${prefixTag} x${chainCount}` : prefixTag;
  const stylePts = chainCount === 1 ? 180 : 180 + (chainCount - 1) * 160;

  if (chainCount >= 4 && roomTargets.length > 0) {
    hitstopTimer = Math.max(hitstopTimer, 0.12);
    screenShake = Math.max(screenShake, 0.36);
    parryFlash = Math.max(parryFlash, 0.22);
    spawnShockwave(lastCoin.x, lastCoin.y, 190, "#fde047", 6);
    spawnParticles(lastCoin.x, lastCoin.y, "#fef08a", 26, 360, 220, 4.2);

    const allTag = `${prefixTag} x${chainCount} ALL`;
    addStyle(allTag, stylePts + roomTargets.length * 90, "#fde047");
    spawnFloatingText(
      lastCoin.x,
      lastCoin.y - 22,
      `QUAD RICOSHOT ALL (${roomTargets.length})!`,
      "#fde047",
      22
    );

    roomTargets.forEach((target) => {
      beams.push({
        x1: lastCoin.x,
        y1: lastCoin.y,
        x2: target.x,
        y2: target.y - 6,
        color: "#facc15",
        width: 11,
        life: 0.34,
      });
      beams.push({
        x1: lastCoin.x,
        y1: lastCoin.y,
        x2: target.x,
        y2: target.y - 6,
        color: "#ffffff",
        width: 4.5,
        life: 0.28,
      });
      spawnShockwave(target.x, target.y, 84, "#fde047", 4);
      spawnParticles(target.x, target.y, "#facc15", 14, 260, 220, 3.6);
      damageEnemy(
        target,
        totalDmg,
        Math.sign(target.x - lastCoin.x || 1) * (200 + chainCount * 35),
        -170,
        allTag
      );
    });
  } else if (roomTargets.length > 0) {
    let bestTarget = null;
    let bestD = Infinity;
    roomTargets.forEach((e) => {
      const d = Math.hypot(e.x - lastCoin.x, e.y - lastCoin.y);
      if (d < bestD) {
        bestD = d;
        bestTarget = e;
      }
    });

    beams.push({
      x1: lastCoin.x,
      y1: lastCoin.y,
      x2: bestTarget.x,
      y2: bestTarget.y - 6,
      color: chainCount > 1 ? "#ffffff" : "#fef08a",
      width: Math.min(10, 6 + (chainCount - 1) * 1.1),
      life: 0.28,
    });
    addStyle(styleTag, stylePts, "#facc15");
    spawnFloatingText(
      lastCoin.x,
      lastCoin.y - 18,
      chainCount > 1 ? `+RICOSHOT x${chainCount}! (${totalDmg})` : "+RICOSHOT!",
      "#fde047",
      chainCount > 1 ? 20 : 17
    );
    damageEnemy(
      bestTarget,
      totalDmg,
      Math.sign(bestTarget.x - lastCoin.x) * (180 + chainCount * 40),
      -140 - chainCount * 20,
      styleTag
    );

    // 3-Coin Chain triggers an orbital splash blast around the primary target!
    if (chainCount === 3) {
      spawnShockwave(bestTarget.x, bestTarget.y, 125, "#fde047", 5);
      spawnParticles(bestTarget.x, bestTarget.y, "#facc15", 18, 280, 220, 4);
      const splashDmg = Math.round(totalDmg * 0.45);
      roomTargets.forEach((other) => {
        if (other === bestTarget || other.dead) return;
        if (Math.hypot(other.x - bestTarget.x, other.y - bestTarget.y) <= 135) {
          damageEnemy(other, splashDmg, Math.sign(other.x - bestTarget.x) * 160, -120, "+SPLIT SHOT");
        }
      });
    }
  } else if (chainCount > 1) {
    addStyle(`+COIN CHAIN x${chainCount}`, 90 * chainCount, "#facc15");
  }
}

function firePiercerBeam(muzzleX, muzzleY, dx, dy, isSlab) {
  const dmg = isSlab ? 220 : 145;
  const beamCol = isSlab ? "#fde047" : "#38bdf8";
  SFX.railcannon();
  hitstopTimer = isSlab ? 0.075 : 0.055;
  screenShake = Math.max(screenShake, isSlab ? 0.28 : 0.2);
  player.vx -= dx * (isSlab ? 210 : 140);
  player.vy -= dy * 80;

  // Coin chain check!
  let hitCoin = null;
  let coinDist = 1300;
  for (const c of coins) {
    if (c.dead) continue;
    const t = rayCircleIntersect(muzzleX, muzzleY, dx, dy, c.x, c.y, 32);
    if (t !== null && t < coinDist) {
      coinDist = t;
      hitCoin = c;
    }
  }
  if (hitCoin) {
    resolveCoinChain(muzzleX, muzzleY, hitCoin, false, isSlab ? 2.4 : 2.0, isSlab ? "+SLAB PIERCER RICOSHOT" : "+PIERCER RICOSHOT");
    return;
  }

  // Core Nuke check!
  for (const pr of projectiles) {
    if (pr.dead || pr.kind !== "core") continue;
    if (rayCircleIntersect(muzzleX, muzzleY, dx, dy, pr.x, pr.y, 30) !== null) {
      pr.dead = true;
      beams.push({ x1: muzzleX, y1: muzzleY, x2: pr.x, y2: pr.y, color: beamCol, width: 9, life: 0.28 });
      addStyle("+CORE NUKE", 280, "#f97316");
      createExplosion(pr.x, pr.y, 215, 220, true);
      return;
    }
  }

  const endX = muzzleX + dx * 1300;
  const endY = muzzleY + dy * 1300;
  beams.push({ x1: muzzleX, y1: muzzleY, x2: endX, y2: endY, color: beamCol, width: isSlab ? 10 : 7.5, life: 0.28 });
  beams.push({ x1: muzzleX, y1: muzzleY, x2: endX, y2: endY, color: "#ffffff", width: 3.5, life: 0.22 });
  spawnParticles(muzzleX, muzzleY, beamCol, 14, 240, 140, 3.5);

  let hits = 0;
  enemies.forEach((e) => {
    if (e.dead) return;
    const r = Math.max(e.w, e.h) * 0.62;
    if (rayCircleIntersect(muzzleX, muzzleY, dx, dy, e.x, e.y, r) !== null) {
      hits++;
      damageEnemy(e, dmg, dx * 280, -140, isSlab ? "+SLAB PIERCED" : "+PIERCED");
      spawnShockwave(e.x, e.y, 58, beamCol, 3.5);
    }
  });
  if (puzzle && !puzzle.solved && (puzzle.kind === "sequence" || (puzzle.kind === "omega_trial" && puzzle.stage === 3))) {
    puzzle.switches.forEach((sw) => {
      if (rayCircleIntersect(muzzleX, muzzleY, dx, dy, sw.x, sw.y, sw.r + 10) !== null) {
        handlePuzzleSwitchHit(sw, puzzle.switches);
      }
    });
  }
  if (hits >= 2) {
    addStyle(`+PIERCE MULTIKILL x${hits}`, 120 * hits, beamCol);
  }
}

function fireSharpshooterBounce(muzzleX, muzzleY, dx, dy, isSlab) {
  const ab = getActiveArenaBounds();
  const curRmSS = worldRooms[currentRoomIndex];
  const inStartHvSS = Boolean(curRmSS && curRmSS.kind === "hellevator_start");
  const minWallX = inStartHvSS ? curRmSS.roomLeft + 10 : curRmSS && curRmSS.locked ? ab.x0 + 10 : 10;
  const maxWallX = inStartHvSS ? curRmSS.roomRight - 10 : curRmSS && curRmSS.locked ? ab.x1 - 10 : worldTotalWidth - 10;
  const topY = curRmSS && curRmSS.ceilingY ? curRmSS.ceilingY + 6 : 10;
  const botY = inStartHvSS ? curRmSS.floorY - 4 : FLOOR_Y - 4;
  const dmg = isSlab ? 115 : 68;
  const beamCol = isSlab ? "#facc15" : "#f43f5e";

  SFX.slab();
  SFX.ricoshot(1);
  screenShake = Math.max(screenShake, isSlab ? 0.24 : 0.16);
  hitstopTimer = 0.045;

  let ox = muzzleX;
  let oy = muzzleY;
  let rdx = dx;
  let rdy = dy;
  let totalHits = 0;

  for (let seg = 0; seg < 5; seg++) {
    // Coin check on first segment
    if (seg === 0) {
      let hitCoin = null;
      let coinDist = 1300;
      for (const c of coins) {
        if (c.dead) continue;
        const tc = rayCircleIntersect(ox, oy, rdx, rdy, c.x, c.y, 28);
        if (tc !== null && tc < coinDist) {
          coinDist = tc;
          hitCoin = c;
        }
      }
      if (hitCoin) {
        resolveCoinChain(ox, oy, hitCoin, false, isSlab ? 2.0 : 1.5, "+SHARPSHOOTER RICOSHOT");
        return;
      }
    }

    // Find nearest wall intersection
    let tHit = 1200;
    let hitAxis = "none";
    if (rdx > 0.001) {
      const t = (maxWallX - ox) / rdx;
      if (t > 1 && t < tHit) { tHit = t; hitAxis = "x"; }
    } else if (rdx < -0.001) {
      const t = (minWallX - ox) / rdx;
      if (t > 1 && t < tHit) { tHit = t; hitAxis = "x"; }
    }
    if (rdy > 0.001) {
      const t = (botY - oy) / rdy;
      if (t > 1 && t < tHit) { tHit = t; hitAxis = "y"; }
    } else if (rdy < -0.001) {
      const t = (topY - oy) / rdy;
      if (t > 1 && t < tHit) { tHit = t; hitAxis = "y"; }
    }

    const nx = ox + rdx * tHit;
    const ny = oy + rdy * tHit;

    beams.push({ x1: ox, y1: oy, x2: nx, y2: ny, color: beamCol, width: isSlab ? 7.5 : 5.5, life: 0.28 + seg * 0.02 });
    beams.push({ x1: ox, y1: oy, x2: nx, y2: ny, color: "#fef9c3", width: 2.2, life: 0.22 });
    spawnParticles(nx, ny, "#fde047", 8, 200, 180, 3);
    if (seg > 0) spawnShockwave(ox, oy, 36, beamCol, 3);

    // Damage every enemy along this bounce segment
    enemies.forEach((e) => {
      if (e.dead) return;
      const r = Math.max(e.w, e.h) * 0.6;
      const t = rayCircleIntersect(ox, oy, rdx, rdy, e.x, e.y, r, tHit);
      if (t !== null) {
        totalHits++;
        damageEnemy(e, dmg, rdx * 160, -110, seg > 0 ? `+RICOCHET x${seg + 1}` : "+SHARPSHOOTER");
      }
    });

    // Detonate enemy projectiles midair (+INTERRUPTION)!
    projectiles.forEach((pr) => {
      if (pr.dead || pr.fromPlayer) return;
      const t = rayCircleIntersect(ox, oy, rdx, rdy, pr.x, pr.y, pr.r + 18, tHit);
      if (t !== null) {
        pr.dead = true;
        addStyle("+INTERRUPTION", 210, "#fde047");
        spawnFloatingText(pr.x, pr.y - 18, "INTERRUPTION!", "#fde047", 17);
        createExplosion(pr.x, pr.y, 115, 110, true);
      }
    });

    if (hitAxis === "x") rdx = -rdx;
    else if (hitAxis === "y") rdy = -rdy;
    else break;
    ox = nx;
    oy = ny;
  }
  if (totalHits >= 2) {
    addStyle(`+SHARPSHOOTER x${totalHits}`, 95 * totalHits, beamCol);
  }
}

function triggerJumpstartDischarge(anchorX, anchorY, primaryTarget) {
  SFX.railcannon();
  SFX.boom();
  hitstopTimer = 0.07;
  screenShake = Math.max(screenShake, 0.34);
  spawnShockwave(anchorX, anchorY, 260, "#fde047", 6);
  spawnShockwave(anchorX, anchorY, 175, "#38bdf8", 5);
  spawnParticles(anchorX, anchorY, "#38bdf8", 22, 340, 220, 4);
  spawnFloatingText(anchorX, anchorY - 34, "CONDUCTOR SHOCK!", "#fde047", 21);

  let shockedCount = 0;
  if (primaryTarget && !primaryTarget.dead) {
    shockedCount++;
    damageEnemy(primaryTarget, 190, 0, -200, "+JUMPSTART");
  }
  enemies.forEach((other) => {
    if (other.dead || other === primaryTarget) return;
    if (Math.hypot(other.x - anchorX, other.y - anchorY) <= 370) {
      shockedCount++;
      beams.push({ x1: anchorX, y1: anchorY, x2: other.x, y2: other.y, color: "#38bdf8", width: 8, life: 0.32 });
      beams.push({ x1: anchorX, y1: anchorY, x2: other.x, y2: other.y, color: "#fef08a", width: 3, life: 0.25 });
      spawnShockwave(other.x, other.y, 68, "#38bdf8", 4);
      damageEnemy(other, 140, Math.sign(other.x - anchorX || 1) * 180, -160, "+CONDUCTOR");
    }
  });
  addStyle(shockedCount >= 2 ? `+CONDUCTOR x${shockedCount}` : "+JUMPSTART", 150 * Math.max(1, shockedCount), "#38bdf8");
}

// >>> [GUIDE 5] PRIMARY FIRE (LMB) — Add custom weapon firing behavior here
function firePrimary() {
  if (state !== "playing" || !player || player.fireCd > 0) return;

  const muzzleX = player.x + Math.cos(player.aimAngle) * 22;
  const muzzleY = player.y - 4 + Math.sin(player.aimAngle) * 22;
  const dx = Math.cos(player.aimAngle);
  const dy = Math.sin(player.aimAngle);
  const variant = getEquippedVariant(player.weapon);

  // =====================================================================
  // SLOT 1: REVOLVER (Standard: Marksman | Alternate: Slab Piercing Revolver)
  // =====================================================================
  if (player.weapon === "pistol") {
    const isSlab = variant === "alt" || variant === "alt_piercer" || variant === "alt_sharpshooter";
    player.fireCd = cheats.noCooldowns ? 0.055 : isSlab ? 0.62 : 0.23;
    if (isSlab) SFX.slab();
    else SFX.pistol();
    screenShake = Math.max(screenShake, isSlab ? 0.14 : 0.06);

    // 1. Check Coin hit (+RICOSHOT or +SLAB RICOSHOT)
    let hitCoin = null;
    let coinDist = 1300;
    for (const c of coins) {
      if (c.dead) continue;
      const t = rayCircleIntersect(muzzleX, muzzleY, dx, dy, c.x, c.y, 28);
      if (t !== null && t < coinDist) {
        coinDist = t;
        hitCoin = c;
      }
    }

    if (hitCoin) {
      resolveCoinChain(muzzleX, muzzleY, hitCoin, false, isSlab ? 1.55 : 1.0, isSlab ? "+SLAB RICOSHOT" : "+RICOSHOT");
      return;
    }

    // 2. Check Core Eject mid-air (+CORE NUKE)
    for (const pr of projectiles) {
      if (pr.dead || pr.kind !== "core") continue;
      const t = rayCircleIntersect(muzzleX, muzzleY, dx, dy, pr.x, pr.y, 24);
      if (t !== null) {
        pr.dead = true;
        beams.push({ x1: muzzleX, y1: muzzleY, x2: pr.x, y2: pr.y, color: isSlab ? "#facc15" : "#38bdf8", width: isSlab ? 7 : 5, life: 0.22 });
        hitstopTimer = 0.065;
        addStyle("+CORE NUKE", 240, "#f97316");
        spawnFloatingText(pr.x, pr.y - 20, "CORE NUKE!", "#fb923c", 22);
        createExplosion(pr.x, pr.y, isSlab ? 205 : 175, isSlab ? 210 : 165, true);
        return;
      }
    }

    // 3. Check Puzzle Targets
    if (puzzle && !puzzle.solved) {
      if (puzzle.kind === "sequence" || (puzzle.kind === "omega_trial" && puzzle.stage === 3)) {
        const swList = puzzle.switches;
        let hitSw = null;
        let hitT = 1300;
        swList.forEach((sw) => {
          const t = rayCircleIntersect(muzzleX, muzzleY, dx, dy, sw.x, sw.y, sw.r + 8);
          if (t !== null && t < hitT) {
            hitT = t;
            hitSw = sw;
          }
        });
        if (hitSw) {
          beams.push({ x1: muzzleX, y1: muzzleY, x2: hitSw.x, y2: hitSw.y, color: "#38bdf8", width: 3.5, life: 0.14 });
          handlePuzzleSwitchHit(hitSw, swList);
          return;
        }
      } else if (puzzle.kind === "parry_conduit" || (puzzle.kind === "omega_trial" && puzzle.stage === 2)) {
        const coreList = puzzle.kind === "parry_conduit" ? puzzle.cores : [puzzle.core];
        for (const core of coreList) {
          if (core.destroyed) continue;
          const t = rayCircleIntersect(muzzleX, muzzleY, dx, dy, core.x, core.y, core.r + 6);
          if (t !== null) {
            beams.push({ x1: muzzleX, y1: muzzleY, x2: core.x, y2: core.y, color: "#38bdf8", width: 3.5, life: 0.12 });
            SFX.buzz();
            spawnFloatingText(core.x, core.y - 26, "SHIELDED! PARRY [F] ORBS!", "#38bdf8", 14);
            return;
          }
        }
      } else if (puzzle.kind === "ricoshot_relay") {
        for (const nd of puzzle.nodes) {
          if (nd.destroyed) continue;
          const t = rayCircleIntersect(muzzleX, muzzleY, dx, dy, nd.x, nd.y, nd.r + 6);
          if (t !== null) {
            beams.push({ x1: muzzleX, y1: muzzleY, x2: nd.x, y2: nd.y, color: "#38bdf8", width: 3.5, life: 0.12 });
            SFX.buzz();
            spawnFloatingText(nd.x, nd.y - 26, "COIN RICOSHOT ONLY!", "#facc15", 14);
            return;
          }
        }
      }
    }

    if (isSlab) {
      // SLAB REVOLVER: Pierces through EVERY enemy along the ray!
      const endX = muzzleX + dx * 1300;
      const endY = muzzleY + dy * 1300;
      beams.push({ x1: muzzleX, y1: muzzleY, x2: endX, y2: endY, color: "#fde047", width: 6.5, life: 0.22 });
      beams.push({ x1: muzzleX, y1: muzzleY, x2: endX, y2: endY, color: "#ffffff", width: 2.5, life: 0.16 });
      spawnParticles(muzzleX, muzzleY, "#facc15", 10, 210, 140, 3.2);
      player.vx -= dx * 95;

      let piercedCount = 0;
      enemies.forEach((e) => {
        if (e.dead) return;
        const r = Math.max(e.w, e.h) * 0.58;
        const t = rayCircleIntersect(muzzleX, muzzleY, dx, dy, e.x, e.y, r);
        if (t !== null) {
          piercedCount++;
          const hitY = muzzleY + dy * t;
          const isHeadshot = hitY < e.y - e.h * 0.14;
          const dmg = isHeadshot ? 130 : 82;
          if (isHeadshot) {
            addStyle("+SLAB CRIT", 95, "#fde047");
            spawnFloatingText(muzzleX + dx * t, hitY - 14, "SLAB CRIT!", "#fde047", 16);
          }
          damageEnemy(e, dmg, dx * 220, dy * 80 - 60, isHeadshot ? "+SLAB CRIT" : "+SLABBED");
        }
      });
      if (piercedCount >= 2) {
        addStyle(`+PIERCED x${piercedCount}`, 110 * piercedCount, "#facc15");
      }
      return;
    }

    // Standard Marksman Revolver hitscan
    let bestEnemy = null;
    let bestT = 1300;
    let isHeadshot = false;
    enemies.forEach((e) => {
      if (e.dead) return;
      const r = Math.max(e.w, e.h) * 0.56;
      const t = rayCircleIntersect(muzzleX, muzzleY, dx, dy, e.x, e.y, r);
      if (t !== null && t < bestT) {
        bestT = t;
        bestEnemy = e;
        const hitY = muzzleY + dy * t;
        isHeadshot = hitY < e.y - e.h * 0.14;
      }
    });

    const endX = muzzleX + dx * bestT;
    const endY = muzzleY + dy * bestT;
    beams.push({ x1: muzzleX, y1: muzzleY, x2: endX, y2: endY, color: "#38bdf8", width: 3.5, life: 0.13 });
    spawnParticles(muzzleX, muzzleY, "#7dd3fc", 5, 140, 100, 2.5);

    if (bestEnemy) {
      const dmg = isHeadshot ? 55 : 36;
      if (isHeadshot) {
        addStyle("+HEADSHOT", 65, "#38bdf8");
        spawnFloatingText(endX, endY - 14, "CRIT!", "#7dd3fc", 14);
      }
      damageEnemy(bestEnemy, dmg, dx * 120, dy * 60 - 40, isHeadshot ? "+HEADSHOT" : "+KILL");
    }
    return;
  }

  // =====================================================================
  // SLOT 2: SHOTGUN (Standard: Core Eject | Alternate: Impact Jackhammer)
  // =====================================================================
  if (player.weapon === "shotgun") {
    if (variant === "alt") {
      // ALT: IMPACT HAMMER (JACKHAMMER) — Kinetic speed-scaled piston strike!
      player.fireCd = cheats.noCooldowns ? 0.12 : 0.62;
      const speed = Math.hypot(player.vx, player.vy);
      const speedRatio = Math.min(1, speed / 540);
      const isFullImpact = speedRatio >= 0.72 || player.dashTimer > 0 || player.sliding || player.slamming;
      const dmg = Math.round(105 + speedRatio * 155);
      const reach = 104;
      const hx = player.x + dx * 48;
      const hy = player.y - 4 + dy * 48;

      SFX.jackhammer();
      screenShake = Math.max(screenShake, isFullImpact ? 0.34 : 0.18);
      spawnShockwave(hx, hy, isFullImpact ? 135 : 85, isFullImpact ? "#fde047" : "#f97316", isFullImpact ? 6 : 4);
      spawnParticles(hx, hy, isFullImpact ? "#fde047" : "#fb923c", 18, 300, 240, 4);

      // Bounce player backward & upward on impact!
      player.vx = -dx * (isFullImpact ? 440 : 240);
      player.vy = Math.min(player.vy, -280);
      player.onGround = false;

      let hitSomething = false;
      enemies.forEach((e) => {
        if (e.dead) return;
        if (Math.hypot(e.x - hx, e.y - hy) < reach + Math.max(e.w, e.h) * 0.45) {
          hitSomething = true;
          damageEnemy(e, dmg, dx * (isFullImpact ? 520 : 320), -260, isFullImpact ? "+FULL IMPACT" : "+JACKHAMMERED");
        }
      });

      // Also hits Sequence Switches
      if (puzzle && !puzzle.solved && (puzzle.kind === "sequence" || (puzzle.kind === "omega_trial" && puzzle.stage === 3))) {
        puzzle.switches.forEach((sw) => {
          if (Math.hypot(sw.x - hx, sw.y - hy) < reach + sw.r) {
            handlePuzzleSwitchHit(sw, puzzle.switches);
          }
        });
      }

      if (hitSomething) {
        hitstopTimer = isFullImpact ? 0.095 : 0.05;
        if (isFullImpact) {
          parryFlash = 0.2;
          addStyle("+FULL IMPACT", 240, "#fde047");
          spawnFloatingText(hx, hy - 28, `FULL IMPACT! (${dmg})`, "#fde047", 21);
        } else {
          addStyle("+KINETIC SLAM", 110, "#fb923c");
        }
      }
      return;
    }

    // Pump Charge OVERPUMP Mega-Explosion (at 4 pumps!)
    if (variant === "pump" && player.shotgunPumps >= 4) {
      player.shotgunPumps = 0;
      player.fireCd = cheats.noCooldowns ? 0.12 : 0.85;
      SFX.boom();
      hitstopTimer = 0.085;
      screenShake = Math.max(screenShake, 0.38);
      const ex = player.x + dx * 36;
      const ey = player.y - 4 + dy * 36;
      createExplosion(ex, ey, 200, 215, true);
      player.vx = -dx * 560;
      player.vy = -380;
      player.onGround = false;
      addStyle("+OVERPUMP", 260, "#ef4444");
      spawnFloatingText(ex, ey - 24, "OVERPUMP!", "#ef4444", 22);
      if (player.dashTimer <= 0 && !cheats.godMode) {
        hurtPlayer(15, 0);
      }
      return;
    }

    // Core Eject / Pump Charge / Sawed-On Shotgun Pellet Blast
    const pumps = variant === "pump" ? player.shotgunPumps : 0;
    player.shotgunPumps = 0;
    const pelletCount = 8 + pumps * 3;
    const pelletSpread = 0.34 + pumps * 0.08;
    const pelletDmg = 15 + pumps * 2;
    player.fireCd = cheats.noCooldowns ? 0.09 : 0.56;
    SFX.shotgun();
    screenShake = Math.max(screenShake, 0.14 + pumps * 0.05);

    player.vx -= dx * (120 + pumps * 45);
    if (!player.onGround) player.vy -= dy * (90 + pumps * 30);

    for (let i = 0; i < pelletCount; i++) {
      const spread = (Math.random() - 0.5) * pelletSpread;
      const ang = player.aimAngle + spread;
      const spd = 760 + Math.random() * 140;
      projectiles.push({
        kind: "pellet",
        fromPlayer: true,
        x: muzzleX,
        y: muzzleY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: pumps >= 2 ? 5.2 : 4.5,
        damage: pelletDmg,
        color: pumps >= 2 ? "#4ade80" : "#fb923c",
        life: 0.55,
        boosted: false,
        dead: false,
      });
    }
    spawnParticles(muzzleX, muzzleY, pumps > 0 ? "#4ade80" : "#fde047", 10 + pumps * 4, 220, 180, 3);
    return;
  }

  // =====================================================================
  // SLOT 3: NAILGUN (Standard: Attractor Nailgun | Alternate: Sawblade Launcher)
  // =====================================================================
  if (player.weapon === "nailgun") {
    if (variant === "alt" || variant === "alt_overheat") {
      // SAWBLADE / OVERHEAT SAWBLADE — Heavy bouncing piercing sawblades!
      player.fireCd = cheats.noCooldowns ? 0.09 : 0.26;
      if (variant === "alt_overheat") {
        player.overheatCharge = Math.min(1, player.overheatCharge + 0.14);
      }
      SFX.sawblade();
      screenShake = Math.max(screenShake, 0.08);
      const spread = (Math.random() - 0.5) * 0.06;
      const ang = player.aimAngle + spread;
      projectiles.push({
        kind: "sawblade",
        fromPlayer: true,
        x: muzzleX,
        y: muzzleY,
        vx: Math.cos(ang) * 780,
        vy: Math.sin(ang) * 780,
        r: 11,
        damage: 42,
        color: variant === "alt_overheat" ? "#fb923c" : "#facc15",
        life: 4.5,
        bounces: 5,
        hitMap: new WeakMap(),
        dead: false,
      });
      spawnParticles(muzzleX, muzzleY, "#fde047", 6, 160, 140, 2.8);
    } else {
      // Attractor / Overheat / JumpStart Nailgun
      const isOverheating = variant === "overheat" && player.overheatTimer > 0;
      player.fireCd = cheats.noCooldowns ? 0.032 : isOverheating ? 0.036 : 0.072;
      if (variant === "overheat" && !isOverheating) {
        player.overheatCharge = Math.min(1, player.overheatCharge + 0.055);
      }
      SFX.nail();
      const spread = (Math.random() - 0.5) * (isOverheating ? 0.22 : 0.14);
      const ang = player.aimAngle + spread;
      const spd = (isOverheating ? 1020 : 900) + Math.random() * 100;
      const nailCol = isOverheating
        ? "#fb923c"
        : variant === "jumpstart"
          ? "#38bdf8"
          : "#c084fc";
      projectiles.push({
        kind: "nail",
        fiery: isOverheating,
        fromPlayer: true,
        x: muzzleX,
        y: muzzleY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: isOverheating ? 4.4 : 3.5,
        damage: isOverheating ? 19 : 14,
        color: nailCol,
        life: 1.4,
        dead: false,
      });
      spawnParticles(muzzleX, muzzleY, nailCol, isOverheating ? 5 : 3, 130, 100, 2.2);
    }
    return;
  }

  // =====================================================================
  // SLOT 4: RAILCANNON (Standard: Electric | Alternate: Malicious Nuke)
  // =====================================================================
  if (player.weapon === "railcannon") {
    if (player.railCharge < 1 && !cheats.noCooldowns) {
      SFX.buzz();
      spawnFloatingText(player.x, player.y - 34, `RAIL ${Math.round(player.railCharge * 100)}%`, "#38bdf8", 14);
      return;
    }
    player.railCharge = 0;
    player.fireCd = 0.4;
    if (variant === "screwdriver") {
      // SCREWDRIVER RAILCANNON: High-speed bleeding drill that sprays healing blood!
      SFX.railcannon();
      SFX.sawblade();
      hitstopTimer = 0.06;
      screenShake = Math.max(screenShake, 0.26);
      player.vx -= dx * 180;
      player.vy -= dy * 90;
      projectiles.push({
        kind: "drill_shot",
        fromPlayer: true,
        x: muzzleX,
        y: muzzleY,
        vx: dx * 1080,
        vy: dy * 1080,
        r: 9,
        damage: 110,
        color: "#4ade80",
        life: 2.2,
        dead: false,
      });
      spawnParticles(muzzleX, muzzleY, "#4ade80", 14, 240, 160, 3.5);
      return;
    }
    const isMalicious = variant === "alt";
    SFX.railcannon();
    hitstopTimer = 0.085;
    screenShake = Math.max(screenShake, 0.34);
    player.vx -= dx * 260;
    player.vy -= dy * 140;

    // Check Coin Hit (+ULTRARICOSHOT!)
    let hitCoin = null;
    let coinDist = 1300;
    for (const c of coins) {
      if (c.dead) continue;
      const t = rayCircleIntersect(muzzleX, muzzleY, dx, dy, c.x, c.y, 32);
      if (t !== null && t < coinDist) {
        coinDist = t;
        hitCoin = c;
      }
    }

    if (hitCoin) {
      resolveCoinChain(muzzleX, muzzleY, hitCoin, false, isMalicious ? 2.8 : 2.5, "+ULTRARICOSHOT");
      if (isMalicious) {
        createExplosion(hitCoin.x, hitCoin.y, 210, 220, true);
      }
      return;
    }

    if (isMalicious) {
      // MALICIOUS RAILCANNON: Stops at first enemy/floor/wall & detonates a MASSIVE NUKE!
      let bestT = 1100;
      enemies.forEach((e) => {
        if (e.dead) return;
        const t = rayCircleIntersect(muzzleX, muzzleY, dx, dy, e.x, e.y, Math.max(e.w, e.h) * 0.58);
        if (t !== null && t < bestT) bestT = t;
      });
      if (dy > 0.02) {
        const floorT = (FLOOR_Y - muzzleY) / dy;
        if (floorT > 0 && floorT < bestT) bestT = floorT;
      }
      const ex = muzzleX + dx * bestT;
      const ey = muzzleY + dy * bestT;
      beams.push({ x1: muzzleX, y1: muzzleY, x2: ex, y2: ey, color: "#ef4444", width: 12, life: 0.34 });
      beams.push({ x1: muzzleX, y1: muzzleY, x2: ex, y2: ey, color: "#fef08a", width: 5, life: 0.28 });
      addStyle("+MALICIOUS RAIL", 260, "#ef4444");
      spawnFloatingText(ex, ey - 24, "MALICIOUS NUKE!", "#ef4444", 22);
      createExplosion(ex, ey, 225, 265, true);
    } else {
      // ELECTRIC RAILCANNON: Pierces EVERY enemy in a blinding cyan/white lightning beam!
      const ex = muzzleX + dx * 1300;
      const ey = muzzleY + dy * 1300;
      beams.push({ x1: muzzleX, y1: muzzleY, x2: ex, y2: ey, color: "#38bdf8", width: 11, life: 0.34 });
      beams.push({ x1: muzzleX, y1: muzzleY, x2: ex, y2: ey, color: "#ffffff", width: 4.5, life: 0.28 });

      let hits = 0;
      enemies.forEach((e) => {
        if (e.dead) return;
        const t = rayCircleIntersect(muzzleX, muzzleY, dx, dy, e.x, e.y, Math.max(e.w, e.h) * 0.65);
        if (t !== null) {
          hits++;
          damageEnemy(e, 240, dx * 340, -180, "+RAILCANNON");
          spawnShockwave(e.x, e.y, 70, "#38bdf8", 4);
        }
      });
      // Also explodes Core Grenades for Mega Core Nuke!
      projectiles.forEach((pr) => {
        if (pr.dead || pr.kind !== "core") return;
        if (rayCircleIntersect(muzzleX, muzzleY, dx, dy, pr.x, pr.y, 32) !== null) {
          pr.dead = true;
          addStyle("+ULTRA CORE NUKE", 360, "#38bdf8");
          createExplosion(pr.x, pr.y, 260, 260, true);
        }
      });
      if (hits > 0) {
        addStyle(hits >= 2 ? `+CONDUCTOR RAIL x${hits}` : "+RAILGUNNED", 200 * hits, "#38bdf8");
      }
    }
  }
}

// >>> [GUIDE 5] ALTERNATE FIRE (RMB) — Add custom weapon alt-fire behavior here
function fireAlt() {
  if (state !== "playing" || !player || player.altCd > 0) return;
  const variant = getEquippedVariant(player.weapon);
  const dx = Math.cos(player.aimAngle);
  const dy = Math.sin(player.aimAngle);
  const muzzleX = player.x + dx * 22;
  const muzzleY = player.y - 4 + dy * 22;

  if (player.weapon === "pistol") {
    if (variant === "piercer" || variant === "alt_piercer") {
      player.altCd = cheats.noCooldowns ? 0.22 : variant === "alt_piercer" ? 2.8 : 2.2;
      firePiercerBeam(muzzleX, muzzleY, dx, dy, variant === "alt_piercer");
    } else if (variant === "sharpshooter" || variant === "alt_sharpshooter") {
      player.altCd = cheats.noCooldowns ? 0.22 : variant === "alt_sharpshooter" ? 2.5 : 1.9;
      fireSharpshooterBounce(muzzleX, muzzleY, dx, dy, variant === "alt_sharpshooter");
    } else {
      if (!cheats.infResources) {
        if (player.coins <= 0) return;
        player.coins--;
      }
      player.altCd = cheats.noCooldowns ? 0.05 : 0.14;
      SFX.coin();
      coins.push({
        x: player.x + dx * 16,
        y: player.y - 10,
        vx: player.vx * 0.55 + dx * 290,
        vy: player.vy * 0.35 + dy * 170 - 340,
        life: 3.3,
        dead: false,
      });
    }
  } else if (player.weapon === "shotgun") {
    if (variant === "alt") {
      // Jackhammer RMB: Overpump Kinetic Shockwave Blast!
      player.altCd = cheats.noCooldowns ? 0.15 : 1.35;
      SFX.boom();
      screenShake = Math.max(screenShake, 0.3);
      const bx = player.x + dx * 34;
      const by = player.y - 4 + dy * 34;
      createExplosion(bx, by, 145, 130, true);
      player.vx = -dx * 500;
      player.vy = -340;
      player.onGround = false;
      addStyle("+OVERPUMP BLAST", 170, "#fb923c");
    } else if (variant === "pump") {
      // Pump Charge RMB: Pump up 1 -> 2 -> 3 -> 4 (OVERPUMP!)
      player.altCd = cheats.noCooldowns ? 0.1 : 0.26;
      player.shotgunPumps = Math.min(4, player.shotgunPumps + 1);
      SFX.chime(player.shotgunPumps);
      const pLabel =
        player.shotgunPumps >= 4
          ? "OVERPUMP READY!"
          : `PUMP x${player.shotgunPumps}`;
      const pCol = player.shotgunPumps >= 4 ? "#ef4444" : "#4ade80";
      spawnFloatingText(player.x, player.y - 36, pLabel, pCol, 15);
      spawnParticles(muzzleX, muzzleY, pCol, 6, 130, 120, 2.5);
    } else if (variant === "sawed_on") {
      // Sawed-On RMB: Launch Tethered Spinning Chainsaw!
      const activeChain = projectiles.find((pr) => !pr.dead && pr.kind === "chainsaw");
      if (activeChain) {
        activeChain.returning = true;
        player.altCd = 0.2;
        return;
      }
      player.altCd = cheats.noCooldowns ? 0.18 : 0.65;
      SFX.sawblade();
      projectiles.push({
        kind: "chainsaw",
        fromPlayer: true,
        x: muzzleX,
        y: muzzleY,
        vx: dx * 740,
        vy: dy * 740,
        r: 13,
        damage: 48,
        color: "#ef4444",
        life: 4.5,
        outTimer: 0.52,
        returning: false,
        punchedCount: 0,
        hitMap: new WeakMap(),
        dead: false,
      });
    } else {
      player.altCd = cheats.noCooldowns ? 0.09 : 1.05;
      player.fireCd = cheats.noCooldowns ? 0.06 : 0.35;
      SFX.shotgun();
      projectiles.push({
        kind: "core",
        fromPlayer: true,
        x: player.x + dx * 20,
        y: player.y - 4 + dy * 20,
        vx: dx * 520 + player.vx * 0.25,
        vy: dy * 520 - 150,
        r: 9,
        damage: 90,
        color: "#f97316",
        life: 2.2,
        dead: false,
      });
    }
  } else if (player.weapon === "nailgun") {
    if (variant === "overheat") {
      if (player.overheatCharge < 0.45 && !cheats.noCooldowns) {
        SFX.buzz();
        spawnFloatingText(player.x, player.y - 34, `HEAT ${Math.round(player.overheatCharge * 100)}%`, "#fb923c", 14);
        return;
      }
      player.overheatCharge = 0;
      player.overheatTimer = 1.55;
      player.altCd = cheats.noCooldowns ? 0.2 : 1.2;
      SFX.boom();
      addStyle("+OVERHEAT", 120, "#fb923c");
      spawnFloatingText(player.x, player.y - 38, "HEATSINK BURST!", "#fb923c", 16);
    } else if (variant === "alt_overheat") {
      if (player.overheatCharge < 0.6 && !cheats.noCooldowns) {
        SFX.buzz();
        spawnFloatingText(player.x, player.y - 34, `HEAT ${Math.round(player.overheatCharge * 100)}%`, "#fb923c", 14);
        return;
      }
      player.overheatCharge = 0;
      player.altCd = cheats.noCooldowns ? 0.2 : 0.9;
      SFX.sawblade();
      SFX.boom();
      screenShake = Math.max(screenShake, 0.2);
      projectiles.push({
        kind: "sawblade",
        fiery: true,
        fromPlayer: true,
        x: muzzleX,
        y: muzzleY,
        vx: dx * 860,
        vy: dy * 860,
        r: 17,
        damage: 85,
        color: "#f97316",
        life: 5.5,
        bounces: 7,
        hitMap: new WeakMap(),
        dead: false,
      });
      addStyle("+OVERHEAT SAW", 160, "#fb923c");
      spawnFloatingText(muzzleX, muzzleY - 22, "SUPER SAW!", "#fb923c", 17);
    } else if (variant === "jumpstart") {
      player.altCd = cheats.noCooldowns ? 0.18 : 0.9;
      SFX.magnet();
      projectiles.push({
        kind: "jumpstart_shot",
        fromPlayer: true,
        x: muzzleX,
        y: muzzleY,
        vx: dx * 960,
        vy: dy * 960,
        r: 7,
        damage: 20,
        color: "#fde047",
        life: 1.5,
        dead: false,
      });
    } else {
      // Attractor Nailgun / Sawblade RMB: Fire Attractor Magnet!
      player.altCd = cheats.noCooldowns ? 0.15 : 0.75;
      SFX.magnet();
      projectiles.push({
        kind: "magnet_shot",
        fromPlayer: true,
        x: player.x + dx * 20,
        y: player.y - 4 + dy * 20,
        vx: dx * 760,
        vy: dy * 760,
        r: 7,
        damage: 15,
        color: "#38bdf8",
        life: 2.0,
        dead: false,
      });
    }
  } else if (player.weapon === "railcannon") {
    // Railcannon RMB: quick-swap Electric <-> Screwdriver <-> Malicious!
    toggleWeaponVariant("railcannon");
  }
}

function doPunchParry() {
  if (state !== "playing" || !player || player.punchCd > 0) return;
  player.punchCd = cheats.noCooldowns ? 0.07 : 0.34;
  player.punchAnim = 0.18;
  player.punchAngle = player.aimAngle;

  const reach = 78;
  const px = player.x + Math.cos(player.aimAngle) * 44;
  const py = player.y - 4 + Math.sin(player.aimAngle) * 44;

  let parriedAnything = false;

  // 1. PARRY / DEFLECT incoming enemy projectiles (including boss orbs & sawblades!)
  projectiles.forEach((p) => {
    if (p.dead || p.fromPlayer) return;
    const d1 = Math.hypot(p.x - px, p.y - py);
    const d2 = Math.hypot(p.x - player.x, p.y - player.y);
    if (d1 < reach || d2 < 72) {
      p.fromPlayer = true;
      p.parried = true;
      p.kind = "parried";
      const spd = 950;
      p.vx = Math.cos(player.aimAngle) * spd;
      p.vy = Math.sin(player.aimAngle) * spd;
      p.damage = 340;
      p.r = 11;
      p.color = "#fde047";
      p.life = 2.6;
      parriedAnything = true;
    }
  });

  // 2. PROJECTILE BOOST — punch your own fresh shotgun pellets!
  let boostedPellet = false;
  projectiles.forEach((p) => {
    if (p.dead || p.kind !== "pellet" || p.boosted) return;
    const d = Math.hypot(p.x - px, p.y - py);
    if (d < 85 && !boostedPellet) {
      p.boosted = true;
      p.kind = "parried";
      p.parried = false; // boosted pellet, not enemy parry
      p.vx = Math.cos(player.aimAngle) * 1020;
      p.vy = Math.sin(player.aimAngle) * 1020;
      p.damage = 120;
      p.r = 9;
      p.color = "#fb923c";
      p.life = 1.6;
      boostedPellet = true;
    }
  });

  if (boostedPellet) {
    SFX.parry();
    hitstopTimer = 0.055;
    parryFlash = 0.18;
    screenShake = Math.max(screenShake, 0.16);
    addStyle("+PROJECTILE BOOST", 190, "#fb923c");
    spawnFloatingText(px, py - 20, "PROJ BOOST!", "#fb923c", 18);
    spawnShockwave(px, py, 64, "#fb923c", 4);
    return;
  }

  // 2a. Punch Returning Tethered Chainsaw (+SAW-PUNCH!)
  for (const pr of projectiles) {
    if (pr.dead || pr.kind !== "chainsaw") continue;
    const d = Math.min(Math.hypot(pr.x - px, pr.y - py), Math.hypot(pr.x - player.x, pr.y - player.y));
    if (d < reach + 28) {
      pr.returning = false;
      pr.outTimer = 0.65;
      pr.punchedCount = (pr.punchedCount || 0) + 1;
      pr.vx = Math.cos(player.aimAngle) * 1080;
      pr.vy = Math.sin(player.aimAngle) * 1080;
      pr.damage = Math.min(130, 48 + pr.punchedCount * 28);
      pr.color = "#fde047";
      pr.life = 4.5;
      SFX.parry();
      hitstopTimer = 0.055;
      parryFlash = 0.16;
      screenShake = Math.max(screenShake, 0.16);
      addStyle(`+SAW-PUNCH x${pr.punchedCount}`, 140, "#fde047");
      spawnFloatingText(pr.x, pr.y - 22, "SAW-PUNCH!", "#fde047", 18);
      spawnShockwave(pr.x, pr.y, 64, "#fde047", 4);
      return;
    }
  }

  // 2b. Punch Tossed Coin (+FISTFUL OF DOLLAR — triggers full Coin Chain!)
  let punchedCoin = null;
  let bestPunchCoinDist = Infinity;
  for (const c of coins) {
    if (c.dead) continue;
    const d = Math.min(Math.hypot(c.x - px, c.y - py), Math.hypot(c.x - player.x, c.y - player.y));
    if (d < reach + 18 && d < bestPunchCoinDist) {
      bestPunchCoinDist = d;
      punchedCoin = c;
    }
  }
  if (punchedCoin) {
    resolveCoinChain(px, py, punchedCoin, true);
    return;
  }

  // 3. Punch Sequence Switches in Puzzle Rounds
  if (puzzle && !puzzle.solved && (puzzle.kind === "sequence" || (puzzle.kind === "omega_trial" && puzzle.stage === 3))) {
    puzzle.switches.forEach((sw) => {
      if (Math.hypot(sw.x - px, sw.y - py) < reach + sw.r) {
        handlePuzzleSwitchHit(sw, puzzle.switches);
      }
    });
  }

  // 4. Melee Punch, +SCREWPUNCH Drill Launch & Enemy/Boss Lunge Parry
  enemies.forEach((e) => {
    if (e.dead) return;
    const d = Math.hypot(e.x - px, e.y - py);
    if (d < reach + Math.max(e.w, e.h) * 0.45) {
      // Check for embedded Screwdriver Drill (+SCREWPUNCH!)
      const embeddedDrill = activeDrills.find((dr) => dr.enemy === e && dr.life > 0);
      if (embeddedDrill) {
        embeddedDrill.life = 0;
        parriedAnything = true;
        damageEnemy(e, 165, Math.cos(player.aimAngle) * 380, -240, "+SCREWPUNCH");
        spawnFloatingText(e.x, e.y - 34, "SCREWPUNCH!", "#4ade80", 22);
        addStyle("+SCREWPUNCH", 260, "#4ade80");
        // Launch the drill toward the nearest other enemy or aim angle!
        let launchAng = player.aimAngle;
        let bestOther = null;
        let bestD = 700;
        enemies.forEach((o) => {
          if (o === e || o.dead) return;
          const od = Math.hypot(o.x - e.x, o.y - e.y);
          if (od < bestD) { bestD = od; bestOther = o; }
        });
        if (bestOther) launchAng = Math.atan2(bestOther.y - e.y, bestOther.x - e.x);
        projectiles.push({
          kind: "drill_shot",
          fromPlayer: true,
          ignoreEnemy: e,
          x: e.x + Math.cos(launchAng) * 20,
          y: e.y + Math.sin(launchAng) * 20,
          vx: Math.cos(launchAng) * 1120,
          vy: Math.sin(launchAng) * 1120,
          r: 10,
          damage: 145,
          color: "#4ade80",
          life: 2.2,
          dead: false,
        });
      } else if (e.lungeParriable) {
        parriedAnything = true;
        e.lungeParriable = false;
        e.lungeTimer = 0;
        e.windupTimer = 0;
        damageEnemy(
          e,
          e.isBoss ? 850 : 145,
          Math.cos(player.aimAngle) * 420,
          -260,
          "+PARRY"
        );
      } else {
        damageEnemy(e, 30, Math.cos(player.aimAngle) * 300, -150, "+FISTFUL");
      }
    }
  });

  if (parriedAnything) {
    SFX.parry();
    stats.parries++;
    hitstopTimer = 0.075;
    parryFlash = 0.28;
    screenShake = Math.max(screenShake, 0.22);
    player.hp = Math.min(player.maxHp, player.hp + 30);
    player.stamina = player.maxStamina;
    addStyle("+PARRY", 220, "#fde047");
    spawnFloatingText(px, py - 24, "PARRY!", "#fde047", 24);
    spawnShockwave(px, py, 84, "#fde047", 5);
  } else {
    SFX.punch();
    spawnParticles(px, py, "#e2e8f0", 5, 130, 120, 2.5);
  }
}

// =========================================================================
// Whiplash Grapple Arm (Hotkey: R)
// =========================================================================
function cancelWhiplash(isJumpCancel = false) {
  if (!whiplash || whiplash.mode === "idle") return;
  const wasReelingPlayer = whiplash.mode === "reeling_player";
  if (whiplash.targetEnemy) {
    whiplash.targetEnemy.whiplashHooked = false;
  }
  whiplash.mode = "idle";
  whiplash.targetEnemy = null;
  whiplash.targetPoint = null;
  whiplash.cd = 0.24;

  if (wasReelingPlayer && isJumpCancel && player) {
    player.vy = Math.min(player.vy * 0.45, -540);
    player.vx *= 0.85;
    player.jumpsLeft = Math.max(player.jumpsLeft, 1);
    SFX.whiplashCancel();
    spawnShockwave(player.x, player.y + 12, 54, "#4ade80", 3.5);
    addStyle("+WHIPLASH CANCEL", 45, "#4ade80");
    spawnFloatingText(player.x, player.y - 28, "WHIPLASH CANCEL!", "#4ade80", 14);
  } else {
    SFX.whiplashCancel();
  }
}

function triggerWhiplash() {
  if (state !== "playing" || !player || !whiplash || isDevNoclipActive()) return;
  if (hellevator && hellevator.freefallActive) return;
  if (whiplash.mode !== "idle") {
    cancelWhiplash(false);
    return;
  }
  if (whiplash.cd > 0 && !cheats.noCooldowns) return;

  const ang = player.aimAngle;
  const speed = 1780;
  whiplash.mode = "extending";
  whiplash.angle = ang;
  whiplash.x = player.x + Math.cos(ang) * 18;
  whiplash.y = player.y - 4 + Math.sin(ang) * 18;
  whiplash.vx = Math.cos(ang) * speed;
  whiplash.vy = Math.sin(ang) * speed;
  whiplash.targetEnemy = null;
  whiplash.targetPoint = null;
  whiplash.timer = 0.5;

  SFX.whiplashThrow();
  spawnParticles(whiplash.x, whiplash.y, "#4ade80", 7, 170, 140, 2.8);
}

function updateWhiplash(dt) {
  if (!whiplash || !player) return;
  const p = player;
  if (whiplash.cd > 0) whiplash.cd = Math.max(0, whiplash.cd - dt);

  if (whiplash.mode === "idle") return;

  if (whiplash.mode === "extending") {
    const prevX = whiplash.x;
    const prevY = whiplash.y;
    whiplash.x += whiplash.vx * dt;
    whiplash.y += whiplash.vy * dt;
    whiplash.timer -= dt;

    const segDist = (cx, cy) => {
      const sx = whiplash.x - prevX;
      const sy = whiplash.y - prevY;
      const lenSq = sx * sx + sy * sy;
      if (lenSq < 1e-6) return Math.hypot(cx - prevX, cy - prevY);
      const t = Math.max(0, Math.min(1, ((cx - prevX) * sx + (cy - prevY) * sy) / lenSq));
      return Math.hypot(cx - (prevX + sx * t), cy - (prevY + sy * t));
    };

    const wRm = worldRooms[currentRoomIndex];
    const wMinX = wRm && wRm.locked ? wRm.x0 + 8 : 8;
    const wMaxX = wRm && wRm.locked ? wRm.x1 - 8 : worldTotalWidth - 8;
    const rmAtWhip = getWorldRoomAtX(whiplash.x);
    const minYBound = rmAtWhip && rmAtWhip.ceilingY ? rmAtWhip.ceilingY : 8;
    const distFromPlayer = Math.hypot(whiplash.x - p.x, whiplash.y - (p.y - 4));
    if (
      distFromPlayer > 680 ||
      whiplash.timer <= 0 ||
      whiplash.x < wMinX ||
      whiplash.x > wMaxX ||
      whiplash.y < minYBound ||
      whiplash.y >= FLOOR_Y
    ) {
      whiplash.mode = "retracting";
      return;
    }

    // 1. Check Enemy / Boss latch (swept collision so fast throws never miss)
    for (const e of enemies) {
      if (e.dead) continue;
      const hitR = Math.max(e.w, e.h) * 0.62 + 16;
      if (segDist(e.x, e.y) <= hitR) {
        const isHeavy = e.isBoss || e.type === "brute" || e.type === "mini_cerberus" || e.type === "mini_maurice";
        e.whiplashedTimer = 2.2;
        SFX.whiplashLatch();
        spawnParticles(e.x, e.y, "#4ade80", 12, 220, 200, 3.2);
        spawnShockwave(e.x, e.y, 46, "#4ade80", 3.5);
        damageEnemy(e, isHeavy ? 18 : 12, 0, 0, "+WHIPLASH");
        if (e.dead) {
          whiplash.mode = "retracting";
          return;
        }

        if (e.isBoxBoss) {
          // Box boss: deal latch dmg & pop player up toward top of box!
          whiplash.mode = "retracting";
          p.vy = -480;
          p.jumpsLeft = 2;
          addStyle("+WHIPLASH SNAP", 55, "#4ade80");
          return;
        }
        if (isHeavy) {
          // Heavy enemy or Boss: pull PLAYER toward enemy!
          whiplash.mode = "reeling_player";
          whiplash.targetEnemy = e;
          whiplash.targetPoint = null;
          whiplash.timer = 1.5;
          p.slamming = false;
          p.sliding = false;
          p.dashTimer = 0;
          p.onGround = false;
          addStyle("+WHIPLASH", 55, "#4ade80");
        } else {
          // Light enemy: YOINK enemy straight toward PLAYER! (Breaks training anchor!)
          if (e.anchored) {
            e.anchored = false;
            spawnParticles(e.x, e.y, "#94a3b8", 12, 220, 420, 3.2);
          }
          e.windupTimer = 0;
          e.lungeTimer = 0;
          e.lungeParriable = false;
          e.whiplashHooked = true;
          whiplash.mode = "reeling_enemy";
          whiplash.targetEnemy = e;
          whiplash.targetPoint = null;
          whiplash.timer = 1.25;
          addStyle("+YOINK", 45, "#4ade80");
          spawnFloatingText(e.x, e.y - 26, "YOINK!", "#4ade80", 15);
        }
        return;
      }
    }

    // 2. Check Puzzle Sequence Switches (activate from range!)
    if (
      puzzle &&
      !puzzle.solved &&
      (puzzle.kind === "sequence" || (puzzle.kind === "omega_trial" && puzzle.stage === 3))
    ) {
      for (const sw of puzzle.switches) {
        if (segDist(sw.x, sw.y) <= sw.r + 18) {
          SFX.whiplashLatch();
          handlePuzzleSwitchHit(sw, puzzle.switches);
          whiplash.mode = "retracting";
          return;
        }
      }
    }

    // 3. Check Tossed Coins (catch & juggle coin cleanly in front of player!)
    for (const c of coins) {
      if (c.dead) continue;
      if (segDist(c.x, c.y) <= 30) {
        SFX.coin();
        c.vx = (p.x - c.x) * 2.4;
        c.vy = -340;
        c.life = 2.4;
        addStyle("+COIN CATCH", 35, "#facc15");
        spawnFloatingText(c.x, c.y - 16, "CATCH!", "#facc15", 14);
        whiplash.mode = "retracting";
        return;
      }
    }

    // 4. Check Green Arena Hookpoints (aerial grapple zip!)
    for (const hp of HOOKPOINTS) {
      if (segDist(hp.x, hp.y) <= hp.r + 24) {
        SFX.whiplashLatch();
        spawnShockwave(hp.x, hp.y, 48, "#4ade80", 3.5);
        spawnParticles(hp.x, hp.y, "#86efac", 10, 180, 140, 3);
        whiplash.mode = "reeling_player";
        whiplash.targetPoint = hp;
        whiplash.targetEnemy = null;
        whiplash.timer = 1.35;
        p.slamming = false;
        p.sliding = false;
        p.dashTimer = 0;
        const wasAir = !p.onGround;
        p.onGround = false;
        if (wasAir) addStyle("+HOOKPOINT", 30, "#4ade80");
        return;
      }
    }
  } else if (whiplash.mode === "reeling_player") {
    whiplash.timer -= dt;
    let tx, ty;
    const isEnemyTarget = Boolean(whiplash.targetEnemy);
    if (isEnemyTarget) {
      if (whiplash.targetEnemy.dead) {
        cancelWhiplash(false);
        return;
      }
      tx = whiplash.targetEnemy.x;
      ty = whiplash.targetEnemy.y;
    } else if (whiplash.targetPoint) {
      tx = whiplash.targetPoint.x;
      ty = whiplash.targetPoint.y;
    } else {
      cancelWhiplash(false);
      return;
    }

    whiplash.x = tx;
    whiplash.y = ty;
    const dx = tx - p.x;
    const dy = ty - p.y;
    const dist = Math.hypot(dx, dy) || 1;
    whiplash.angle = Math.atan2(dy, dx);

    const pullSpeed = 1080;
    p.vx = (dx / dist) * pullSpeed;
    p.vy = (dy / dist) * pullSpeed;
    if (isEnemyTarget) {
      // Brief contact shield while zipping into a heavy enemy / boss
      p.invulnTimer = Math.max(p.invulnTimer, 0.14);
    }
    ghosts.push({ x: p.x, y: p.y, w: p.w, h: p.h, color: "#22c55e", life: 0.15, maxLife: 0.15 });

    const stopDist = isEnemyTarget ? 76 : 38;
    if (dist <= stopDist || whiplash.timer <= 0) {
      p.vy = -370;
      p.vx *= 0.42;
      p.jumpsLeft = isEnemyTarget ? 1 : 2;
      spawnParticles(p.x, p.y, "#4ade80", 10, 190, 180, 3);
      whiplash.mode = "idle";
      whiplash.targetEnemy = null;
      whiplash.targetPoint = null;
      whiplash.cd = 0.24;
    }
  } else if (whiplash.mode === "reeling_enemy") {
    whiplash.timer -= dt;
    const e = whiplash.targetEnemy;
    if (!e || e.dead) {
      whiplash.targetEnemy = null;
      whiplash.mode = "retracting";
      return;
    }

    const wDestB = getActiveArenaBounds();
    const destX = Math.max(wDestB.x0 + 36, Math.min(wDestB.x1 - 36, p.x + Math.cos(p.aimAngle) * 62));
    const destY = Math.max(40, Math.min(FLOOR_Y - e.h / 2, p.y - 8));
    const dx = destX - e.x;
    const dy = destY - e.y;
    const dist = Math.hypot(dx, dy) || 1;
    const pullSpeed = 980;

    e.vx = (dx / dist) * pullSpeed;
    e.vy = (dy / dist) * pullSpeed;
    e.x += e.vx * dt;
    e.y += e.vy * dt;
    e.onGround = false;
    e.airTime += dt;

    whiplash.x = e.x;
    whiplash.y = e.y;
    whiplash.angle = Math.atan2(e.y - (p.y - 4), e.x - p.x);

    if (Math.random() < 0.5) {
      spawnParticles(e.x, e.y, "#4ade80", 1, 90, 120, 2.6);
    }

    if (dist <= 44 || Math.hypot(e.x - p.x, e.y - p.y) <= 78 || whiplash.timer <= 0) {
      e.vx *= 0.18;
      e.vy = -210;
      e.whiplashHooked = false;
      e.whiplashedTimer = 2.4;
      whiplash.mode = "idle";
      whiplash.targetEnemy = null;
      whiplash.cd = 0.24;
    }
  } else if (whiplash.mode === "retracting") {
    const dx = p.x - whiplash.x;
    const dy = p.y - 4 - whiplash.y;
    const dist = Math.hypot(dx, dy) || 1;
    const retSpeed = 2200;
    whiplash.x += (dx / dist) * retSpeed * dt;
    whiplash.y += (dy / dist) * retSpeed * dt;
    whiplash.angle = Math.atan2(-dy, -dx);
    if (dist <= 44) {
      whiplash.mode = "idle";
      whiplash.cd = 0.14;
    }
  }
}

function doDash() {
  if (state !== "playing" || !player || isDevNoclipActive()) return;
  if ((!cheats.infResources && player.stamina < 1.0) || player.dashTimer > 0) return;
  if (whiplash && whiplash.mode === "reeling_player") cancelWhiplash(false);

  if (!cheats.infResources) player.stamina -= 1.0;
  player.dashTimer = 0.16;
  player.slamming = false;
  player.sliding = false;
  player.wallClimbing = false;
  player.wallDetachTimer = 0.16;

  let dir = 0;
  if (keys["a"] || keys["arrowleft"]) dir -= 1;
  if (keys["d"] || keys["arrowright"]) dir += 1;
  if (dir === 0) dir = Math.cos(player.aimAngle) >= 0 ? 1 : -1;

  player.dashDir = dir;
  player.vx = dir * 740;
  player.vy = 0;
  SFX.dash();
  spawnParticles(player.x, player.y, "#38bdf8", 10, 180, 120, 3);
}

function doJump(isSpace = false) {
  if (state !== "playing" || !player || isDevNoclipActive()) return;
  if (hellevator && hellevator.freefallActive) return;
  if (whiplash && whiplash.mode === "reeling_player") {
    cancelWhiplash(true);
    return;
  }

  let moveInput = 0;
  if (keys["a"] || keys["arrowleft"]) moveInput -= 1;
  if (keys["d"] || keys["arrowright"]) moveInput += 1;
  const wall = detectClimbableWall(player, moveInput);

  // 1. Active Wall Climb or touching a wall mid-air
  if (wall && (player.wallClimbing || !player.onGround)) {
    const wantsWallJump = isSpace || moveInput === -wall.wallDir;
    if (wantsWallJump) {
      player.wallClimbing = false;
      player.wallDir = 0;
      player.wallClimbTopY = null;
      player.wallDetachTimer = 0.16;
      player.vx = -wall.wallDir * 445;
      player.vy = -590;
      player.onGround = false;
      player.slamming = false;
      player.jumpsLeft = 1;
      addStyle("+WALL JUMP", 30, "#38bdf8");
      spawnParticles(player.x + wall.wallDir * (player.w / 2), player.y, "#38bdf8", 9, 170, 210, 3);
      playTone(300, 540, 0.09, "triangle", 0.08);
      return;
    }
    // Pressing W/Up while hugging a wall latches & climbs up smoothly
    player.wallClimbing = true;
    player.wallDir = wall.wallDir;
    player.wallClimbTopY = wall.topY;
    player.slamming = false;
    player.sliding = false;
    player.vy = Math.min(player.vy, -295);
    return;
  }

  // 2. Ground Jump / Slam Storage Super Jump
  if (player.onGround || player.slamStorageTimer > 0) {
    const superJump = player.slamStorageTimer > 0;
    player.vy = superJump ? -860 : -595;
    player.onGround = false;
    player.wallClimbing = false;
    player.jumpsLeft = 1;
    player.slamStorageTimer = 0;
    if (player.sliding) {
      player.vx = player.slideDir * Math.max(Math.abs(player.vx), 540);
      player.sliding = false;
      addStyle("+SLIDE JUMP", 25, "#38bdf8");
    }
    if (superJump) {
      addStyle("+SLAM STORAGE", 60, "#facc15");
      spawnShockwave(player.x, player.y + 20, 56, "#38bdf8", 4);
      spawnFloatingText(player.x, player.y - 26, "SUPER JUMP!", "#38bdf8", 15);
    }
    playTone(260, 420, 0.08, "triangle", 0.07);
  } else if (player.jumpsLeft > 0 || cheats.moonJump) {
    // 3. Double Jump
    player.vy = cheats.moonJump ? -610 : -555;
    if (!cheats.moonJump) player.jumpsLeft--;
    player.slamming = false;
    spawnParticles(player.x, player.y + 20, "#94a3b8", 7, 130, 200, 2.5);
    playTone(320, 500, 0.08, "triangle", 0.07);
  }
}

function triggerSlideOrSlam(forceSlam = false) {
  if (state !== "playing" || !player || isDevNoclipActive()) return;
  if (hellevator && hellevator.freefallActive) return;
  if (player.wallClimbing && !forceSlam) {
    // Holding S while on a wall climbs down smoothly instead of slamming
    return;
  }
  if (player.wallClimbing && forceSlam) {
    player.wallClimbing = false;
    player.wallDetachTimer = 0.2;
  }
  if (player.onGround) {
    if (!player.sliding) {
      player.sliding = true;
      let dir = 0;
      if (keys["a"] || keys["arrowleft"]) dir -= 1;
      if (keys["d"] || keys["arrowright"]) dir += 1;
      if (dir === 0) dir = player.facing;
      player.slideDir = dir;
      player.vx = dir * 560;
      playTone(180, 110, 0.1, "sawtooth", 0.06);
    }
  } else if (!player.slamming) {
    if (whiplash && whiplash.mode === "reeling_player") cancelWhiplash(false);
    player.slamming = true;
    player.dashTimer = 0;
    player.dropThroughTimer = 0.22;
    player.vx *= 0.25;
    player.vy = 1120;
    playTone(420, 120, 0.14, "sawtooth", 0.09);
  }
}

function triggerGroundSlamImpact(impactX, impactY) {
  player.slamming = false;
  player.slamStorageTimer = 0.25;
  SFX.slam();
  screenShake = Math.max(screenShake, 0.28);
  spawnShockwave(impactX, impactY - 4, 175, "#f97316", 6);
  spawnParticles(impactX, impactY - 2, "#fb923c", 20, 320, 560, 4);

  // Damage nearby enemies
  let slammedCount = 0;
  enemies.forEach((e) => {
    if (e.dead) return;
    const d = Math.hypot(e.x - impactX, e.y - (impactY - 20));
    if (d < 190) {
      slammedCount++;
      const push = Math.sign(e.x - impactX || 1) * 190;
      if (e.anchored) {
        e.anchored = false;
        spawnParticles(e.x, e.y, "#94a3b8", 10, 220, 420, 3);
      }
      damageEnemy(e, 65, push, -470, "+SLAMMED");
    }
  });
  if (slammedCount > 0) {
    addStyle(slammedCount > 1 ? `+SLAMMED x${slammedCount}` : "+SLAMMED", 95 * slammedCount, "#fb923c");
  }

  // Trigger Slam Pressure Plate Puzzle!
  if (puzzle && !puzzle.solved) {
    if (puzzle.kind === "slam_plates") {
      puzzle.pads.forEach((pad, idx) => {
        if (
          Math.abs(impactX - pad.x) < pad.w * 0.68 &&
          Math.abs(impactY - pad.y) < 28
        ) {
          if (!pad.charged) {
            pad.charged = true;
            pad.timer = pad.maxTime;
            SFX.chime(idx);
            spawnShockwave(pad.x, pad.y, 70, "#4ade80", 4);
            spawnFloatingText(pad.x, pad.y - 26, "PAD LOCKED!", "#4ade80", 16);
            if (puzzle.pads.every((pd) => pd.charged)) {
              completePuzzleRound();
            }
          } else {
            pad.timer = pad.maxTime;
          }
        }
      });
    } else if (puzzle.kind === "omega_trial" && puzzle.stage === 1) {
      const pad = puzzle.pad;
      if (Math.abs(impactX - pad.x) < pad.w * 0.72 && Math.abs(impactY - pad.y) < 30) {
        pad.charged = true;
        puzzle.stage = 2;
        puzzle.hint = "STAGE 2/3: Parry [F] the turret's red orb into the Shielded Core!";
        SFX.chime(1);
        spawnShockwave(pad.x, pad.y, 90, "#38bdf8", 5);
        spawnFloatingText(pad.x, pad.y - 30, "STAGE 1 CLEAR!", "#4ade80", 18);
      }
    }
  }
}

// =========================================================================
// Boss AI Update (5 Unique Bosses)
// =========================================================================
function updateBossAI(b, p, dt) {
  const rx0 = b.roomX0 !== undefined ? b.roomX0 : 0;
  const rx1 = b.roomX1 !== undefined ? b.roomX1 : W;
  const rW = rx1 - rx0;
  const rMid = (rx0 + rx1) / 2;
  const dx = p.x - b.x;
  const dy = p.y - b.y;
  const dist = Math.hypot(dx, dy) || 1;
  const phaseMult = b.phase >= 3 ? 0.48 : b.phase === 2 ? 0.62 : 0.82;

  if (b.lungeTimer > 0) {
    b.lungeTimer -= dt;
    if (b.lungeTimer <= 0) b.lungeParriable = false;
  } else if (b.windupTimer > 0) {
    b.windupTimer -= dt;
    b.vx *= 0.85;
    if (b.bossId === "maurice" && b.pendingMove === "maurice_beam") {
      // Smoothly track player early in charge, then lock aim just before firing!
      if (b.windupTimer > 0.24) {
        b.beamAimAngle = Math.atan2(p.y - b.y, p.x - b.x);
      } else {
        b.lungeParriable = true;
      }
    }
    if (b.bossId === "earthmover" && b.pendingMove === "em_lance") {
      if (b.windupTimer > 0.34) {
        b.beamAimAngle = Math.atan2(p.y - (b.y + 44), p.x - (b.x - 18));
      }
    }
    if (b.windupTimer <= 0) {
      const ang = Math.atan2(dy, dx);
      const mv = b.pendingMove;

      if (mv === "v2_shotgun") {
        SFX.shotgun();
        const spread = b.phase >= 2 ? [-0.36, -0.24, -0.12, 0, 0.12, 0.24, 0.36] : [-0.28, -0.14, 0, 0.14, 0.28];
        spread.forEach((off) => {
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: b.x,
            y: b.y - 6,
            vx: Math.cos(ang + off) * 475,
            vy: Math.sin(ang + off) * 475,
            r: 9,
            damage: 22,
            color: "#ef4444",
            life: 4.5,
            dead: false,
          });
        });
        b.lungeParriable = false;
      } else if (mv === "v2_snipe") {
        SFX.slab();
        [-0.08, 0, 0.08].forEach((off) => {
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: b.x,
            y: b.y - 8,
            vx: Math.cos(ang + off) * 580,
            vy: Math.sin(ang + off) * 580,
            r: 8.5,
            damage: 25,
            color: "#fde047",
            life: 3.8,
            dead: false,
          });
        });
        b.lungeParriable = false;
      } else if (mv === "v2_evade_shot") {
        // Agile backstep/evade jump away from the player while firing a precision burst!
        SFX.shotgun();
        const retreatDir = b.x < rx0 + 120 ? 1 : b.x > rx1 - 120 ? -1 : -Math.sign(dx || 1);
        b.vx = retreatDir * 440;
        b.vy = -440;
        b.onGround = false;
        [-0.18, 0, 0.18].forEach((off) => {
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: b.x,
            y: b.y - 6,
            vx: Math.cos(ang + off) * 490,
            vy: Math.sin(ang + off) * 490,
            r: 8.5,
            damage: 20,
            color: "#fb923c",
            life: 4.2,
            dead: false,
          });
        });
        b.lungeParriable = false;
      } else if (mv === "v2_lunge") {
        // Controlled diagonal vault-lunge (only used from range, not point-blank ramming!)
        b.vx = Math.sign(dx || 1) * 520;
        b.vy = -340;
        b.onGround = false;
        b.lungeTimer = 0.36;
        b.lungeParriable = true;
        [-0.22, 0.22].forEach((off) => {
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: b.x,
            y: b.y - 4,
            vx: Math.cos(ang + off) * 430,
            vy: Math.sin(ang + off) * 430,
            r: 8,
            damage: 20,
            color: "#fb923c",
            life: 4.0,
            dead: false,
          });
        });
      } else if (mv === "cerb_orb") {
        SFX.shotgun();
        const fan = b.phase >= 2 ? [-0.22, -0.11, 0, 0.11, 0.22] : [-0.15, 0, 0.15];
        fan.forEach((off) => {
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: b.x,
            y: b.y - 26,
            vx: Math.cos(ang + off) * 465,
            vy: Math.sin(ang + off) * 465,
            r: 16,
            damage: 28,
            color: "#f97316",
            life: 5.0,
            dead: false,
          });
        });
        b.lungeParriable = false;
      } else if (mv === "cerb_slam") {
        b.vx = Math.sign(dx || 1) * 440;
        b.vy = -720;
        b.onGround = false;
        b.pendingSlamLanding = true;
        b.lungeParriable = false;
      } else if (mv === "blade_saw") {
        // Fan of 2-3 boomerang spinning sawblades (all parriable!)
        SFX.sawblade();
        const saws = b.phase >= 2 ? [-0.2, 0, 0.2] : [-0.12, 0.12];
        saws.forEach((off) => {
          projectiles.push({
            kind: "saw",
            fromPlayer: false,
            x: b.x,
            y: b.y - 6,
            vx: Math.cos(ang + off) * 510,
            vy: Math.sin(ang + off) * 510,
            ax: -Math.cos(ang + off) * 320,
            ay: -Math.sin(ang + off) * 320,
            r: 13.5,
            damage: 26,
            color: "#facc15",
            life: 3.3,
            dead: false,
          });
        });
        b.lungeParriable = false;
      } else if (mv === "blade_slash") {
        b.vx = Math.sign(dx || 1) * 780;
        b.vy = -145;
        b.onGround = false;
        b.lungeTimer = 0.46;
        b.lungeParriable = true;
        [-0.16, 0, 0.16].forEach((off) => {
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: b.x,
            y: b.y - 4,
            vx: Math.cos(ang + off) * 430,
            vy: Math.sin(ang + off) * 430,
            r: 9,
            damage: 22,
            color: "#ef4444",
            life: 3.8,
            dead: false,
          });
        });
      } else if (mv === "angel_ring") {
        const count = b.phase >= 3 ? 16 : b.phase === 2 ? 12 : 9;
        for (let i = 0; i < count; i++) {
          const a = ang + (i / count) * Math.PI * 2;
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: b.x,
            y: b.y,
            vx: Math.cos(a) * 410,
            vy: Math.sin(a) * 410,
            r: 9.5,
            damage: 22,
            color: "#fde047",
            life: 4.5,
            dead: false,
          });
        }
        b.lungeParriable = false;
      } else if (mv === "angel_dive") {
        b.vx = Math.cos(ang) * 740;
        b.vy = Math.sin(ang) * 740;
        b.lungeTimer = 0.52;
        b.lungeParriable = true;
        [-0.25, 0.25].forEach((off) => {
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: b.x,
            y: b.y,
            vx: Math.cos(ang + off) * 460,
            vy: Math.sin(ang + off) * 460,
            r: 9,
            damage: 22,
            color: "#fb923c",
            life: 4.0,
            dead: false,
          });
        });
      } else if (mv === "minos_judgement") {
        // Teleport near player and launch a blistering parriable JUDGEMENT kick!
        const side = p.x > rMid ? -1 : 1;
        b.x = Math.max(rx0 + 60, Math.min(rx1 - 60, p.x + side * 220));
        b.y = Math.max(110, p.y - 85);
        spawnShockwave(b.x, b.y, 90, "#38bdf8", 5);
        spawnFloatingText(b.x, b.y - 46, "JUDGEMENT!", "#fde047", 22);
        const kickAng = Math.atan2(p.y - b.y, p.x - b.x);
        b.vx = Math.cos(kickAng) * 820;
        b.vy = Math.sin(kickAng) * 820;
        b.lungeTimer = 0.48;
        b.lungeParriable = true;
      } else if (mv === "minos_die") {
        // Aerial teleport directly above player & crushing DIE slam!
        b.x = Math.max(rx0 + 70, Math.min(rx1 - 70, p.x));
        b.y = 95;
        spawnShockwave(b.x, b.y, 80, "#fde047", 5);
        spawnFloatingText(b.x, b.y - 36, "DIE!", "#ef4444", 24);
        b.vx = 0;
        b.vy = 940;
        b.onGround = false;
        b.pendingSlamLanding = true;
        b.lungeParriable = false;
      } else if (mv === "minos_barrage") {
        spawnFloatingText(b.x, b.y - 46, "PREPARE THYSELF!", "#38bdf8", 20);
        const count = b.phase >= 3 ? 13 : b.phase === 2 ? 10 : 7;
        for (let i = 0; i < count; i++) {
          const off = (i - (count - 1) / 2) * 0.16;
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: b.x,
            y: b.y - 8,
            vx: Math.cos(ang + off) * 475,
            vy: Math.sin(ang + off) * 475,
            r: 10,
            damage: 24,
            color: "#38bdf8",
            life: 4.8,
            dead: false,
          });
        }
        b.lungeParriable = false;
      } else if (mv === "maurice_barrage") {
        SFX.shotgun();
        const count = b.phase >= 3 ? 9 : b.phase === 2 ? 7 : 5;
        for (let i = 0; i < count; i++) {
          const off = (i - (count - 1) / 2) * 0.16;
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: b.x,
            y: b.y + 12,
            vx: Math.cos(ang + off) * 440,
            vy: Math.sin(ang + off) * 440,
            r: 9.5,
            damage: 22,
            color: "#fb923c",
            life: 4.5,
            dead: false,
          });
        }
        b.lungeParriable = false;
      } else if (mv === "maurice_beam") {
        // Iconic explosive crimson Malicious Beam!
        const bAng = b.beamAimAngle !== undefined ? b.beamAimAngle : ang;
        SFX.railcannon();
        screenShake = Math.max(screenShake, 0.34);
        const ex = b.x + Math.cos(bAng) * 1250;
        const ey = b.y + Math.sin(bAng) * 1250;
        hazardBeams.push({
          kind: "maurice_beam",
          x1: b.x,
          y1: b.y + 8,
          x2: ex,
          y2: ey,
          ang: bAng,
          width: 30,
          chargeTimer: 0,
          fireTimer: 0.36,
          fired: true,
          dmg: 30,
          color: "#ef4444",
        });
        // Calculate floor intersection for explosive Malicious shockwave!
        if (Math.sin(bAng) > 0.05) {
          const tFloor = (FLOOR_Y - (b.y + 8)) / Math.sin(bAng);
          const fx = b.x + Math.cos(bAng) * tFloor;
          if (fx > rx0 && fx < rx1) {
            spawnShockwave(fx, FLOOR_Y - 4, 150, "#ef4444", 6);
            spawnParticles(fx, FLOOR_Y - 6, "#fb923c", 20, 300, 340, 4.5);
            if (Math.hypot(p.x - fx, p.y - FLOOR_Y) < 130) {
              hurtPlayer(26, Math.sign(p.x - fx || 1) * 260);
            }
          }
        }
        b.lungeParriable = false;
      } else if (mv === "maurice_ring") {
        SFX.boom();
        const count = b.phase >= 3 ? 16 : 12;
        for (let i = 0; i < count; i++) {
          const a = ang + (i / count) * Math.PI * 2;
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: b.x,
            y: b.y,
            vx: Math.cos(a) * 370,
            vy: Math.sin(a) * 370,
            r: 9,
            damage: 22,
            color: "#f97316",
            life: 4.5,
            dead: false,
          });
        }
        b.lungeParriable = false;
      } else if (mv === "em_lance") {
        // Colossal 1000-THR Earthmover Lightning Lance!
        const lAng = b.beamAimAngle !== undefined ? b.beamAimAngle : ang;
        const sx = b.x - 18;
        const sy = b.y + 44;
        SFX.railcannon();
        SFX.blasterFire();
        screenShake = Math.max(screenShake, 0.44);
        hazardBeams.push({
          kind: "em_lance",
          x1: sx,
          y1: sy,
          x2: sx + Math.cos(lAng) * 1300,
          y2: sy + Math.sin(lAng) * 1300,
          ang: lAng,
          width: 40,
          chargeTimer: 0,
          fireTimer: 0.44,
          fired: true,
          dmg: 32,
          color: "#38bdf8",
        });
        spawnShockwave(sx, sy, 140, "#7dd3fc", 6);
        b.lungeParriable = false;
      } else if (mv === "em_sweeper") {
        SFX.shotgun();
        const count = b.phase >= 3 ? 11 : b.phase === 2 ? 9 : 7;
        for (let i = 0; i < count; i++) {
          const off = (i - (count - 1) / 2) * 0.14;
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: b.x - 16,
            y: b.y + 6,
            vx: Math.cos(ang + off) * 435,
            vy: Math.sin(ang + off) * 435,
            r: 10,
            damage: 22,
            color: "#ef4444",
            life: 4.8,
            dead: false,
          });
        }
        b.lungeParriable = false;
      } else if (mv === "em_mortar") {
        SFX.boom();
        const count = b.phase >= 2 ? 6 : 4;
        for (let i = 0; i < count; i++) {
          const targetX = rx0 + 110 + (i / (count - 1)) * (rW - 310) + (Math.random() - 0.5) * 45;
          const vx = (targetX - b.x) / 1.25;
          projectiles.push({
            kind: "boss_mortar",
            fromPlayer: false,
            x: b.x - 10,
            y: b.y - 26,
            vx,
            vy: -430 - Math.random() * 140,
            r: 11.5,
            damage: 24,
            color: "#f97316",
            life: 4.5,
            dead: false,
          });
        }
        b.lungeParriable = false;
      } else if (mv === "em_sky_strikes") {
        SFX.blasterCharge();
        const strikes = b.phase >= 3 ? 5 : b.phase === 2 ? 4 : 3;
        for (let i = 0; i < strikes; i++) {
          const sx = i === 0 ? Math.max(rx0 + 120, Math.min(rx1 - 220, p.x)) : rx0 + 120 + Math.random() * (rW - 360);
          hazardBeams.push({
            kind: "sky_strike",
            x1: sx,
            y1: 0,
            x2: sx,
            y2: FLOOR_Y,
            ang: Math.PI / 2,
            width: 34,
            chargeTimer: 0.85,
            fireTimer: 0.34,
            fired: false,
            dmg: 28,
            color: "#38bdf8",
          });
        }
        spawnFloatingText(b.x, b.y - 54, "ANTENNA SURGE!", "#7dd3fc", 20);
        b.lungeParriable = false;
      }
      b.pendingMove = null;
    }
  } else {
    // Relentless boss movement between attacks
    if (b.bossId === "earthmover") {
      // Earthmover Defense Core stays anchored to the colossal Earthmover's upper torso/head
      const targetX = (b.baseX || rx1 - 170) + Math.sin(globalClock * 1.1) * 14;
      const targetY = (b.baseY || 190) + Math.cos(globalClock * 1.5) * 16;
      b.vx = (targetX - b.x) * 4.5;
      b.vy = (targetY - b.y) * 4.5;
    } else if (b.bossId === "maurice") {
      // Maurice stands completely still in midair!
      b.vx = 0;
      b.vy = 0;
      if (b.baseX !== undefined) b.x = b.baseX;
      if (b.baseY !== undefined) b.y = b.baseY;
    } else if (b.bossId === "red_mirage") {
      // V2 Agile Gunfighter AI: maintains mid-range spacing, backpedals & vaults away instead of running into you!
      const absDx = Math.abs(dx);
      const awayDir = -Math.sign(dx || 1);
      let desiredVx = 0;

      if (absDx < 235) {
        // Too close! Back off — or if cornered near a wall, vault over the player toward center!
        const corneredLeft = b.x < rx0 + 115 && awayDir < 0;
        const corneredRight = b.x > rx1 - 115 && awayDir > 0;
        if (corneredLeft || corneredRight) {
          desiredVx = Math.sign(rMid - b.x || 1) * b.speed * 1.08;
          if (b.onGround) {
            b.vy = -685;
            b.onGround = false;
          }
        } else {
          desiredVx = awayDir * b.speed * 0.96;
          if (b.onGround && absDx < 140 && Math.random() < 0.08) {
            b.vy = -560;
            b.onGround = false;
          }
        }
      } else if (absDx > 420) {
        // Far away: close in cautiously to mid-range
        desiredVx = Math.sign(dx || 1) * b.speed * 0.72;
      } else {
        // Sweet spot (235-420px): agile lateral strafing & platform hops
        desiredVx = Math.sin(globalClock * 2.1 + b.patternIdx) * b.speed * 0.58;
      }

      b.vx += (desiredVx - b.vx) * Math.min(1, 7.2 * dt);
      if (b.onGround && (p.y < b.y - 110 || Math.random() < 0.016)) {
        b.vy = -620;
        b.onGround = false;
      }
    } else if (b.flying) {
      const desiredY = 120 + Math.sin(globalClock * 3.0) * 52;
      const desiredX = rMid + Math.cos(globalClock * 1.65) * 355;
      b.vx += ((desiredX - b.x) * 3.2 - b.vx) * Math.min(1, 4.8 * dt);
      b.vy += ((desiredY - b.y) * 3.2 - b.vy) * Math.min(1, 4.8 * dt);
    } else {
      const desiredVx = Math.sign(dx || 1) * b.speed;
      b.vx += (desiredVx - b.vx) * Math.min(1, 6.2 * dt);
      if (b.onGround && (p.y < b.y - 75 || Math.random() < 0.022)) {
        b.vy = -650;
        b.onGround = false;
      }
    }

    b.attackCd -= dt;
    if (b.attackCd <= 0) {
      b.patternIdx++;
      if (b.bossId === "maurice") {
        const cycle = b.phase >= 2 ? ["maurice_barrage", "maurice_beam", "maurice_ring"] : ["maurice_barrage", "maurice_beam"];
        b.pendingMove = cycle[b.patternIdx % cycle.length];
        b.windupTimer = b.pendingMove === "maurice_beam" ? 0.92 * Math.max(0.7, phaseMult) : 0.34 * phaseMult;
        b.beamAimAngle = Math.atan2(dy, dx);
        b.lungeParriable = b.pendingMove !== "maurice_beam";
        if (b.pendingMove === "maurice_beam") SFX.blasterCharge();
        b.attackCd = 1.45 * phaseMult;
      } else if (b.bossId === "earthmover") {
        const cycle = ["em_sweeper", "em_lance", "em_mortar", "em_sky_strikes"];
        b.pendingMove = cycle[b.patternIdx % cycle.length];
        b.windupTimer = b.pendingMove === "em_lance" ? 1.05 * Math.max(0.72, phaseMult) : 0.42 * phaseMult;
        b.beamAimAngle = Math.atan2(p.y - (b.y + 44), p.x - (b.x - 18));
        if (b.pendingMove === "em_lance") SFX.blasterCharge();
        b.lungeParriable = false;
        b.attackCd = 1.55 * phaseMult;
      } else if (b.bossId === "red_mirage") {
        const cycle = ["v2_shotgun", "v2_snipe", "v2_evade_shot", "v2_shotgun", "v2_lunge"];
        let pick = cycle[b.patternIdx % cycle.length];
        // Never lunge directly into the player at close range — evade & shoot instead!
        if (pick === "v2_lunge" && dist < 230) {
          pick = "v2_evade_shot";
        }
        b.pendingMove = pick;
        b.windupTimer = 0.3 * phaseMult;
        b.lungeParriable = b.pendingMove === "v2_lunge";
        b.attackCd = 1.28 * phaseMult;
      } else if (b.bossId === "obsidian_warden") {
        b.pendingMove = b.patternIdx % 2 === 0 ? "cerb_slam" : "cerb_orb";
        b.windupTimer = 0.34 * phaseMult;
        b.lungeParriable = b.pendingMove === "cerb_orb";
        b.attackCd = 1.45 * phaseMult;
      } else if (b.bossId === "crimson_blade") {
        b.pendingMove = b.patternIdx % 2 === 0 ? "blade_slash" : "blade_saw";
        b.windupTimer = 0.28 * phaseMult;
        b.lungeParriable = true;
        b.attackCd = 1.15 * phaseMult;
      } else if (b.bossId === "archangel_zero") {
        b.pendingMove = b.patternIdx % 2 === 0 ? "angel_dive" : "angel_ring";
        b.windupTimer = 0.3 * phaseMult;
        b.lungeParriable = b.pendingMove === "angel_dive";
        b.attackCd = 1.25 * phaseMult;
      } else {
        const cycle = ["minos_judgement", "minos_barrage", "minos_die"];
        b.pendingMove = cycle[b.patternIdx % cycle.length];
        b.windupTimer = 0.26 * phaseMult;
        b.lungeParriable = b.pendingMove !== "minos_die";
        b.attackCd = 1.05 * phaseMult;
      }
    }
  }

  // Physics
  if (b.bossId === "maurice") {
    b.vx = 0;
    b.vy = 0;
    if (b.baseX !== undefined) b.x = b.baseX;
    if (b.baseY !== undefined) b.y = b.baseY;
  } else if (b.flying) {
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.y = Math.max(55, Math.min(FLOOR_Y - 50, b.y));
  } else {
    const oldB = b.y + b.h / 2;
    b.vy += GRAVITY * dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.onGround = false;
    const newB = b.y + b.h / 2;
    if (b.vy >= 0 && !b.pendingSlamLanding) {
      for (const plat of PLATFORMS) {
        if (
          b.x + b.w * 0.4 > plat.x &&
          b.x - b.w * 0.4 < plat.x + plat.w &&
          oldB <= plat.y + 10 &&
          newB >= plat.y
        ) {
          b.y = plat.y - b.h / 2;
          b.vy = 0;
          b.onGround = true;
          break;
        }
      }
    }
    const bFloorY = getWorldFloorYAt(b.x);
    if (b.y + b.h / 2 >= bFloorY) {
      b.y = bFloorY - b.h / 2;
      if (b.pendingSlamLanding) {
        b.pendingSlamLanding = false;
        SFX.slam();
        screenShake = Math.max(screenShake, 0.38);
        const slamColor = b.bossId === "judgement_king" ? "#38bdf8" : "#f97316";
        spawnShockwave(b.x, FLOOR_Y - 4, 280, slamColor, 7);
        // Ground shockwave orbs + angled burst (all parriable!)
        [-1, 1].forEach((dir) => {
          [340, 500].forEach((spd) => {
            projectiles.push({
              kind: "orb",
              fromPlayer: false,
              x: b.x + dir * 24,
              y: FLOOR_Y - 14,
              vx: dir * spd,
              vy: 0,
              r: 12,
              damage: 24,
              color: slamColor,
              life: 3.4,
              dead: false,
            });
          });
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: b.x + dir * 20,
            y: FLOOR_Y - 22,
            vx: dir * 320,
            vy: -240,
            r: 10.5,
            damage: 22,
            color: "#fde047",
            life: 3.6,
            dead: false,
          });
        });
      }
      b.vy = 0;
      b.onGround = true;
    }
  }

  b.x = Math.max(rx0 + 42, Math.min(rx1 - 42, b.x));
}

// =========================================================================
// Main Simulation Update
// =========================================================================
function update(dt) {
  if (state !== "playing") return;

  globalClock += dt;
  if (!hellevator) levelElapsed += dt;
  if (chuteDropAnim > 0) chuteDropAnim = Math.max(0, chuteDropAnim - dt);
  if (bannerTimer > 0) bannerTimer = Math.max(0, bannerTimer - dt);
  if (parryFlash > 0) parryFlash = Math.max(0, parryFlash - dt);
  if (hurtFlash > 0) hurtFlash = Math.max(0, hurtFlash - dt);
  if (screenShake > 0) screenShake = Math.max(0, screenShake - dt);
  if (mapFlashTimer > 0) mapFlashTimer = Math.max(0, mapFlashTimer - dt);

  // Animate moving platforms for the current map
  PLATFORMS.forEach((pl) => {
    const prevX = pl.x;
    const prevY = pl.y;
    if (pl.moveAxis === "x") {
      pl.x = pl.baseX + Math.sin(globalClock * (pl.speed || 1) + (pl.phase || 0)) * (pl.amp || 80);
    } else if (pl.moveAxis === "y") {
      pl.y = pl.baseY + Math.sin(globalClock * (pl.speed || 1) + (pl.phase || 0)) * (pl.amp || 24);
    }
    pl.dx = pl.x - prevX;
    pl.dy = pl.y - prevY;
  });

  // Keep player anchored to a moving platform when standing on it
  if (player && player.onGround && player.standingPlat) {
    const phb = worldRooms[currentRoomIndex] && worldRooms[currentRoomIndex].idx >= 1 ? getPlayerHorizontalBounds(worldRooms[currentRoomIndex]) : { minX: 20, maxX: W - 20 };
    player.x = Math.max(phb.minX, Math.min(phb.maxX, player.x + player.standingPlat.dx));
    player.y += player.standingPlat.dy;
  }
  if (player) player.standingPlat = null;

  if (hitstopTimer > 0) {
    hitstopTimer = Math.max(0, hitstopTimer - dt);
    return;
  }

  if (multiKillTimer > 0) {
    multiKillTimer -= dt;
    if (multiKillTimer <= 0) multiKillCount = 0;
  }
  if (styleDecayTimer > 0) {
    styleDecayTimer -= dt;
  } else if (stylePoints > 0) {
    stylePoints = Math.max(0, stylePoints - 130 * dt);
  }
  styleFeed.forEach((s) => (s.life -= dt));
  styleFeed = styleFeed.filter((s) => s.life > 0);

  // Keep mouse world position synced with moving/zooming camera
  if (mouse.hasScreenPos && !touchFireHeld) {
    mouse.x = camera.x + (mouse.canvasX - W / 2) / camera.zoom;
    mouse.y = camera.y + (mouse.canvasY - H / 2) / camera.zoom;
  }

  // --- Update Player ---
  const p = player;
  p.aimAngle = Math.atan2(mouse.y - (p.y - 4), mouse.x - p.x);
  p.facing = Math.cos(p.aimAngle) >= 0 ? 1 : -1;

  if (p.fireCd > 0) p.fireCd = Math.max(0, p.fireCd - dt);
  if (p.altCd > 0) p.altCd = Math.max(0, p.altCd - dt);
  if (p.railCharge < 1.0) {
    p.railCharge = Math.min(1.0, p.railCharge + dt / (cheats.noCooldowns ? 1.2 : 10.0));
  }
  if (p.overheatTimer > 0) {
    p.overheatTimer = Math.max(0, p.overheatTimer - dt);
    if (p.weapon === "nailgun" && getEquippedVariant("nailgun") === "overheat") {
      firePrimary();
    }
  } else if (p.overheatCharge < 1.0) {
    p.overheatCharge = Math.min(1.0, p.overheatCharge + 0.18 * dt);
  }
  if (p.punchCd > 0) p.punchCd = Math.max(0, p.punchCd - dt);
  if (p.punchAnim > 0) p.punchAnim = Math.max(0, p.punchAnim - dt);
  if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);
  if (p.slamStorageTimer > 0) p.slamStorageTimer = Math.max(0, p.slamStorageTimer - dt);
  if (p.dropThroughTimer > 0) p.dropThroughTimer = Math.max(0, p.dropThroughTimer - dt);

  if (cheats.godMode) {
    p.hp = p.maxHp;
  }
  if (cheats.infResources) {
    p.stamina = p.maxStamina;
    p.coins = p.maxCoins;
  } else {
    if (p.stamina < p.maxStamina) {
      p.stamina = Math.min(p.maxStamina, p.stamina + 0.88 * dt);
    }

    // Fast coin recharge during Ricoshot Relay puzzle so player never waits long
    const curRmCoin = getCurrentRoom();
    const coinInterval = (puzzle && puzzle.kind === "ricoshot_relay") || (curRmCoin && curRmCoin.fastCoins) ? 0.45 : 2.5;
    if (p.coins < p.maxCoins) {
      p.coinRegen += dt;
      if (p.coinRegen >= coinInterval) {
        p.coins++;
        p.coinRegen = 0;
      }
    }
  }

  if (touchFireHeld) applyTouchAutoAim(false);
  if (mouse.down) firePrimary();

  const devNoclip = isDevNoclipActive();
  if (devNoclip) {
    // DEV MODE: Full 360° Free-Flight + Noclip (passes through all walls, doors, ceilings & floors!)
    if (whiplash && whiplash.mode !== "idle") cancelWhiplash(false);
    if (hellevator && hellevator.phase === "start") {
      hellevator.freefallActive = false;
      hellevator.entering = false;
      hellevator.dropping = false;
    }
    if (hellevator && hellevator.phase === "end") {
      hellevator.dropping = false;
    }
    let fx = 0;
    let fy = 0;
    if (keys["a"] || keys["arrowleft"]) fx -= 1;
    if (keys["d"] || keys["arrowright"]) fx += 1;
    if (keys["w"] || keys["arrowup"] || keys[" "]) fy -= 1;
    if (keys["s"] || keys["arrowdown"] || keys["c"] || keys["control"]) fy += 1;
    const turbo = Boolean(keys["shift"]);
    const flySpeed = turbo ? 1150 : 520;
    const flen = Math.hypot(fx, fy) || 1;
    p.vx = fx !== 0 || fy !== 0 ? (fx / flen) * flySpeed : 0;
    p.vy = fx !== 0 || fy !== 0 ? (fy / flen) * flySpeed : 0;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.onGround = false;
    p.sliding = false;
    p.slamming = false;
    p.wallClimbing = false;
    p.dashTimer = 0;
    p.dropInActive = false;
    p.h = p.standH;
    p.jumpsLeft = 2;

    if (wave25) {
      updateWave25(dt);
    } else if (worldRooms[0] && worldRooms[0].kind === "earthmover_titan") {
      p.x = Math.max(60, Math.min(worldRooms[0].w - 60, p.x));
      p.y = Math.max(60, Math.min(worldRooms[0].floorY + 120, p.y));
    } else if (worldRooms.length > 1) {
      const startHv = worldRooms[0];
      if (startHv && startHv.kind === "hellevator_start" && p.y < -20 && p.x >= startHv.roomLeft - 120 && p.x <= startHv.roomRight + 120) {
        if (currentRoomIndex !== 0) syncActiveRoomRefs(startHv);
      } else {
        const rmAtP = getWorldRoomAtX(p.x);
        if (rmAtP && rmAtP.idx !== currentRoomIndex) {
          enterWorldRoom(rmAtP.idx, true);
        }
      }
    }
  } else {
  const crouchHeld = keys["s"] || keys["c"] || keys["control"];
  if (crouchHeld && p.onGround && !p.sliding && !p.wallClimbing && p.dashTimer <= 0) {
    triggerSlideOrSlam(false);
  } else if (!crouchHeld && p.sliding) {
    p.sliding = false;
  }

  const prevBottom = p.y + p.h / 2;
  p.h = p.sliding ? p.slideH : p.standH;
  if (p.onGround) {
    p.y = prevBottom - p.h / 2;
  }

  updateWhiplash(dt);

  if (p.wallDetachTimer > 0) p.wallDetachTimer = Math.max(0, p.wallDetachTimer - dt);
  if (p.wallClimbSfxCd > 0) p.wallClimbSfxCd = Math.max(0, p.wallClimbSfxCd - dt);

  let moveInput = 0;
  if (keys["a"] || keys["arrowleft"]) moveInput -= 1;
  if (keys["d"] || keys["arrowright"]) moveInput += 1;
  const climbUpHeld = Boolean(keys["w"] || keys["arrowup"]);
  const climbDownHeld = Boolean(keys["s"] || keys["arrowdown"]);

  const canWallClimbNow =
    !(whiplash && whiplash.mode === "reeling_player") &&
    p.dashTimer <= 0 &&
    !p.slamming &&
    !p.dropInActive &&
    p.wallDetachTimer <= 0 &&
    !(hellevator && (hellevator.freefallActive || hellevator.dropping));

  const touchedWall = canWallClimbNow ? detectClimbableWall(p, moveInput) : null;

  if (touchedWall) {
    const pushingAway = moveInput === -touchedWall.wallDir;
    const pushingInto = moveInput === touchedWall.wallDir;
    if (p.wallClimbing) {
      if (pushingAway || (p.onGround && !climbUpHeld && !pushingInto)) {
        p.wallClimbing = false;
        p.wallDir = 0;
        p.wallClimbTopY = null;
      } else {
        p.wallDir = touchedWall.wallDir;
        p.wallClimbTopY = touchedWall.topY;
      }
    } else if (!pushingAway) {
      // Latch onto wall if holding Up against it, or pressing into a wall while airborne
      if ((climbUpHeld && (pushingInto || moveInput === 0)) || (!p.onGround && pushingInto && p.vy > -140)) {
        p.wallClimbing = true;
        p.wallDir = touchedWall.wallDir;
        p.wallClimbTopY = touchedWall.topY;
        p.sliding = false;
        p.standingPlat = null;
      }
    }
  } else {
    p.wallClimbing = false;
    p.wallDir = 0;
    p.wallClimbTopY = null;
  }

  if (whiplash && whiplash.mode === "reeling_player") {
    p.wallClimbing = false;
    // Velocity is driven directly by Whiplash grapple pull
  } else if (p.dashTimer > 0) {
    p.wallClimbing = false;
    p.dashTimer -= dt;
    p.vx = p.dashDir * 740;
    p.vy = 0;
    ghosts.push({ x: p.x, y: p.y, w: p.w, h: p.h, color: "#38bdf8", life: 0.16, maxLife: 0.16 });
  } else if (p.slamming) {
    p.wallClimbing = false;
    p.vy = 1150;
    ghosts.push({ x: p.x, y: p.y, w: p.w, h: p.h, color: "#f97316", life: 0.15, maxLife: 0.15 });
  } else if (p.wallClimbing && touchedWall) {
    // Active Wall Climbing (Up, Down, or Slow Wall Cling/Slide + Cliff Auto-Mantle!)
    p.onGround = false;
    p.sliding = false;
    p.jumpsLeft = 2;
    p.facing = touchedWall.wallDir;
    p.vx = touchedWall.wallDir * 45;

    if (climbUpHeld) {
      // Preserve initial jump burst if faster than climb speed, then climb steadily at 295 px/s
      p.vy = p.vy < -295 ? Math.min(-295, p.vy + GRAVITY * 0.55 * dt) : -295;
      if (p.wallClimbSfxCd <= 0) {
        p.wallClimbSfxCd = 0.16;
        playTone(210, 290, 0.04, "triangle", 0.04);
        spawnParticles(p.x + touchedWall.wallDir * (p.w / 2), p.y + 8, "#38bdf8", 3, 90, 130, 2.2);
      }
    } else if (climbDownHeld) {
      p.vy = 265;
      if (Math.random() < 0.35) {
        spawnParticles(p.x + touchedWall.wallDir * (p.w / 2), p.y - 6, "#94a3b8", 1, 70, 120, 2.0);
      }
    } else {
      // Controlled wall cling / slow slide
      p.vy = 48;
      if (Math.random() < 0.22) {
        spawnParticles(p.x + touchedWall.wallDir * (p.w / 2), p.y - 4, "#cbd5e1", 1, 60, 100, 1.8);
      }
    }

    // Auto-Mantle cleanly onto elevated floor cliff ledges!
    if (touchedWall.topY !== null && climbUpHeld && p.y + p.h / 2 <= touchedWall.topY + 14) {
      p.x = touchedWall.wallX + touchedWall.wallDir * (p.w * 0.65);
      p.y = touchedWall.topY - p.h / 2;
      p.vx = touchedWall.wallDir * 195;
      p.vy = -125;
      p.wallClimbing = false;
      p.wallDir = 0;
      p.wallClimbTopY = null;
      p.wallDetachTimer = 0.14;
      spawnParticles(touchedWall.wallX, touchedWall.topY, "#38bdf8", 7, 130, 180, 2.6);
      playTone(300, 460, 0.07, "triangle", 0.06);
    }
  } else if (p.sliding) {
    p.vx = p.slideDir * Math.max(Math.abs(p.vx), 520);
    p.vy += (cheats.moonJump ? GRAVITY * 0.55 : GRAVITY) * dt;
    if (Math.random() < 0.7) {
      spawnParticles(p.x - p.slideDir * 10, p.y + p.h / 2, "#facc15", 1, 90, 260, 2.4);
    }
  } else {
    const targetVx = moveInput * 365;
    const accel = p.onGround ? 15 : 8.5;
    p.vx += (targetVx - p.vx) * Math.min(1, accel * dt);
    p.vy += (cheats.moonJump ? GRAVITY * 0.55 : GRAVITY) * dt;
  }

  const prevX = p.x;
  const wasOnGround = p.onGround;
  const oldBottom = p.y + p.h / 2;
  p.x += p.vx * dt;
  p.y += p.vy * dt;

  const titanRm = worldRooms[currentRoomIndex] && worldRooms[currentRoomIndex].kind === "earthmover_titan" ? worldRooms[currentRoomIndex] : null;
  if (titanRm) {
    // 7-4 Single Giant Earthmover: flat warfront ground only (no levels/floors/enemies yet!)
    if (p.x < 120) {
      p.x = 120;
      if (p.sliding) p.sliding = false;
    }
    if (p.x > titanRm.w - 120) {
      p.x = titanRm.w - 120;
      if (p.sliding) p.sliding = false;
    }
    if (p.y < 80) {
      p.y = 80;
      p.vy = Math.max(0, p.vy);
    }
    p.onGround = false;
    if (p.y + p.h / 2 >= titanRm.floorY) {
      p.y = titanRm.floorY - p.h / 2;
      if (p.slamming) {
        triggerGroundSlamImpact(p.x, titanRm.floorY);
      }
      p.vy = 0;
      p.onGround = true;
      p.jumpsLeft = 2;
    }
  } else if (wave25) {
    updateWave25(dt);
    const b = wave25.box;
    // Carry player smoothly with the moving box
    p.x += b.dx;
    p.y += b.dy;

    const minX = b.x + 6 + p.w / 2;
    const maxX = b.x + b.w - 6 - p.w / 2;
    const minY = b.y + 6 + p.h / 2;
    const floorY = b.y + b.h - 6;

    if (p.x < minX) {
      p.x = minX;
      if (p.sliding) p.sliding = false;
    }
    if (p.x > maxX) {
      p.x = maxX;
      if (p.sliding) p.sliding = false;
    }
    if (p.y < minY) {
      p.y = minY;
      p.vy = Math.max(0, p.vy);
    }

    p.onGround = false;
    if (p.y + p.h / 2 >= floorY) {
      p.y = floorY - p.h / 2;
      if (p.slamming) {
        triggerGroundSlamImpact(p.x, floorY);
      }
      p.vy = 0;
      p.onGround = true;
      p.jumpsLeft = 2;
    }
  } else if (hellevator && hellevator.phase === "start") {
    // OPENING HELLEVATOR (Physically sits directly above Room 1!)
    const hv = hellevator;
    const hvFloor = hv.floorY;
    const minX = hv.roomLeft + p.w / 2 + 8;
    const maxX = hv.roomRight - p.w / 2 - 8;
    const minY = hv.ceilingY + p.h / 2 + 4;

    if (hv.freefallActive) {
      hv.freefallTimer = Math.max(0, hv.freefallTimer - dt);
      hv.freefallScroll += 1180 * dt;

      // Player plummets inside the 88px Freefall Shaft (exact size of Exit Hellevator!)
      const sMinX = hv.freefallShaftLeft + p.w / 2 + 3;
      const sMaxX = hv.freefallShaftRight - p.w / 2 - 3;
      p.x = Math.max(sMinX, Math.min(sMaxX, p.x));
      p.y = hv.ceilingY - 220 + Math.sin(globalClock * 5.8) * 7;
      p.vy = 0;
      p.onGround = false;
      p.sliding = false;
      p.slamming = false;
      p.jumpsLeft = 2;

      screenShake = Math.max(screenShake, 0.045);
      if (Math.random() < 0.55) {
        const rx = hv.freefallShaftLeft + 8 + Math.random() * (hv.freefallShaftRight - hv.freefallShaftLeft - 16);
        particles.push({
          x: rx,
          y: hv.ceilingY + 120,
          vx: (Math.random() - 0.5) * 20,
          vy: -(980 + Math.random() * 520),
          color: Math.random() < 0.35 ? "#ef4444" : "#94a3b8",
          size: 1.8 + Math.random() * 2.0,
          grav: 0,
          life: 0.6,
          maxLife: 0.6,
        });
      }

      if (hv.freefallTimer <= 0) {
        // Seamlessly plunge out of the exact same 88px Entry Chute onto the Opening Hellevator pad!
        hv.freefallActive = false;
        hv.entering = true;
        p.x = (hv.entryShaftLeft + hv.entryShaftRight) / 2;
        p.y = hv.ceilingY - 84;
        p.vx = 0;
        p.vy = 720;
        p.onGround = false;
        p.dropInActive = true;
        SFX.dash();
        showBanner(`${getCurrentLevel().code} // ${getCurrentLevel().name}`, "", 1.8);
      }
    } else if (hv.dropping) {
      // Physically drop straight down the 88px shaft directly into Room 1 (NO teleport!)
      const shaftCenter = (hv.shaftLeft + hv.shaftRight) / 2;
      p.x += (shaftCenter - p.x) * Math.min(1, 14 * dt);
      p.vy = Math.min(1100, Math.max(p.vy, 540));
      p.onGround = false;
      p.dropInActive = true;
      ghosts.push({ x: p.x, y: p.y, w: p.w, h: p.h, color: "#ef4444", life: 0.16, maxLife: 0.16 });
      if (p.y >= 18) {
        hv.dropping = false;
        chuteDropAnim = 1.4;
        enterWorldRoom(1, true);
        return;
      }
    } else {
      if (hv.entering) {
        const entryMid = (hv.entryShaftLeft + hv.entryShaftRight) / 2;
        if (p.y < hv.ceilingY + p.h / 2) {
          p.x = entryMid;
          p.vx = 0;
        }
        ghosts.push({ x: p.x, y: p.y, w: p.w, h: p.h, color: "#38bdf8", life: 0.15, maxLife: 0.15 });
      }

      if (p.x < minX) {
        p.x = minX;
        if (p.sliding) p.sliding = false;
      }
      if (p.x > maxX) {
        p.x = maxX;
        if (p.sliding) p.sliding = false;
      }
      if (!hv.entering && p.y < minY) {
        p.y = minY;
        p.vy = Math.max(0, p.vy);
      }

      const overShaft = p.x > hv.shaftLeft + 8 && p.x < hv.shaftRight - 8;
      p.onGround = false;
      if (!overShaft && p.y + p.h / 2 >= hvFloor) {
        p.y = hvFloor - p.h / 2;
        if (p.slamming) {
          triggerGroundSlamImpact(p.x, hvFloor);
        } else if (hv.entering || p.dropInActive) {
          hv.entering = false;
          p.dropInActive = false;
          screenShake = Math.max(screenShake, 0.16);
          playNoise(0.16, 0.22, 520);
          playTone(135, 42, 0.18, "sawtooth", 0.14);
          spawnShockwave(p.x, hvFloor - 2, 78, "#94a3b8", 4);
          spawnParticles(p.x, hvFloor - 2, "#cbd5e1", 14, 210, 480, 3.2);
        }
        p.vy = 0;
        p.onGround = true;
        p.jumpsLeft = 2;
      } else if (overShaft && p.y + p.h / 2 >= hvFloor + 6) {
        // Seamless drop straight through the 88px shaft into Room 1 below!
        hv.entering = false;
        hv.dropping = true;
        hv.dropTimer = 0;
        p.vx = 0;
        p.vy = Math.max(p.vy, 540);
        p.sliding = false;
        p.slamming = false;
        p.dropInActive = true;
        playTone(340, 62, 0.35, "sawtooth", 0.14);
        playNoise(0.28, 0.14, 950);
        screenShake = 0.18;
        spawnShockwave((hv.shaftLeft + hv.shaftRight) / 2, hvFloor, 110, "#ef4444", 5);
      }
    }
  } else if (hellevator && hellevator.phase === "end" && hellevator.dropping) {
    // Dropping down the Ending Hellevator 88px Exit Shaft!
    const hv = hellevator;
    hv.dropTimer += dt;
    const shaftCenter = (hv.shaftLeft + hv.shaftRight) / 2;
    p.x += (shaftCenter - p.x) * Math.min(1, 10 * dt);
    p.vy = Math.min(1350, p.vy + 1850 * dt);
    p.onGround = false;
    ghosts.push({ x: p.x, y: p.y, w: p.w, h: p.h, color: "#fde047", life: 0.16, maxLife: 0.16 });
    if (hv.dropTimer >= hv.dropDuration) {
      completeCurrentLevel();
      return;
    }
  } else {
    // SEAMLESS CONTINUOUS HORIZONTAL WORLD (Hallways + Combat/Boss Arenas + Ending Hellevator!)
    const curRm = worldRooms[currentRoomIndex];
    const hb = getPlayerHorizontalBounds(curRm);
    if (p.dropInActive) {
      ghosts.push({ x: p.x, y: p.y, w: p.w, h: p.h, color: "#ef4444", life: 0.16, maxLife: 0.16 });
    }

    // Upper doorway lintel check when crossing into a room with a lower ceiling (e.g., mechanical hallway or Ending Hellevator)
    const rmAtNewX = getWorldRoomAtX(p.x);
    if (
      curRm &&
      rmAtNewX &&
      rmAtNewX.idx !== curRm.idx &&
      rmAtNewX.ceilingY > 0 &&
      p.y - p.h / 2 < rmAtNewX.ceilingY + 4
    ) {
      if (rmAtNewX.x0 >= curRm.x1) {
        p.x = curRm.x1 - p.w / 2 - 4;
      } else {
        p.x = curRm.x0 + p.w / 2 + 4;
      }
      p.vx = 0;
      if (p.sliding) p.sliding = false;
    }

    // If crossing out of a room whose exitDoor is custom/elevated on the right wall,
    // require player to be aligned with the elevated doorway height!
    if (
      curRm &&
      (curRm.kind === "combat" || curRm.kind === "boss" || curRm.kind === "puzzle") &&
      curRm.cleared &&
      (curRm.exitDoor || curRm.floorSegments)
    ) {
      const ext = getDoorRect(curRm, "exit");
      const tryingCrossRight = p.x + p.w / 2 > curRm.x1 - 2;
      if (tryingCrossRight) {
        if (!ext.isRightEdge) {
          // Exit door was moved away from right wall -> right wall is solid!
          p.x = curRm.x1 - p.w / 2 - 4;
          p.vx = Math.min(0, p.vx);
        } else if (p.y + p.h / 2 > ext.yBot + 22 || p.y - p.h / 2 < ext.yTop - 16) {
          // Elevated right-wall exit door: player must climb up to doorway level!
          p.x = curRm.x1 - p.w / 2 - 4;
          p.vx = Math.min(0, p.vx);
        }
      }
    }

    if (p.x < hb.minX) {
      p.x = hb.minX;
      if (p.sliding) p.sliding = false;
    }
    if (p.x > hb.maxX) {
      p.x = hb.maxX;
      if (p.sliding) p.sliding = false;
    }

    // Solid side-wall collision for steep elevated floor cliffs (> 26px step-up!)
    const rmStepCheck = getWorldRoomAtX(p.x) || curRm;
    if (rmStepCheck && rmStepCheck.floorSegments && rmStepCheck.floorSegments.length > 0) {
      const prevFloorY = getRoomFloorYAt(rmStepCheck, prevX);
      const nextFloorY = getRoomFloorYAt(rmStepCheck, p.x);
      if (nextFloorY < prevFloorY - 26 && oldBottom > nextFloorY + 20) {
        p.x = prevX;
        p.vx = 0;
        if (p.sliding) p.sliding = false;
      }
    }

    const rmHere = getWorldRoomAtX(p.x) || curRm;
    const ceilingMinY = rmHere && rmHere.ceilingY > 0 ? rmHere.ceilingY + p.h / 2 + 4 : 24;
    if (!p.dropInActive && p.y < ceilingMinY) {
      p.y = ceilingMinY;
      p.vy = Math.max(0, p.vy);
    }

    p.onGround = false;
    const newBottom = p.y + p.h / 2;

    // Check Slam Pressure Pads on platforms BEFORE dropping through!
    if (p.slamming && puzzle && puzzle.kind === "slam_plates" && !puzzle.solved) {
      for (const pad of puzzle.pads) {
        if (pad.y === FLOOR_Y) continue;
        if (
          Math.abs(p.x - pad.x) < pad.w * 0.65 &&
          oldBottom <= pad.y + 18 &&
          newBottom >= pad.y
        ) {
          p.y = pad.y - p.h / 2;
          p.vy = 0;
          p.onGround = true;
          p.jumpsLeft = 2;
          triggerGroundSlamImpact(p.x, pad.y);
          break;
        }
      }
    }

    // Standard One-Way Platforms
    if (!p.onGround && p.vy >= 0 && !p.slamming && p.dropThroughTimer <= 0 && !crouchHeld) {
      for (const plat of PLATFORMS) {
        if (
          p.x + p.w * 0.4 > plat.x &&
          p.x - p.w * 0.4 < plat.x + plat.w &&
          oldBottom <= plat.y + 8 &&
          newBottom >= plat.y
        ) {
          p.y = plat.y - p.h / 2;
          if (p.dropInActive) {
            p.dropInActive = false;
            screenShake = Math.max(screenShake, 0.14);
            playNoise(0.14, 0.18, 520);
            spawnParticles(p.x, plat.y - 2, "#cbd5e1", 10, 180, 420, 3);
          }
          p.vy = 0;
          p.onGround = true;
          p.standingPlat = plat;
          p.jumpsLeft = 2;
          break;
        }
      }
    }

    // Ending Hellevator 88px Exit Shaft Drop Trigger
    const endHvRm = worldRooms[worldRooms.length - 1];
    const overEndShaft =
      endHvRm &&
      endHvRm.kind === "hellevator_end" &&
      p.x > endHvRm.shaftLeft + 8 &&
      p.x < endHvRm.shaftRight - 8;

    if (overEndShaft && p.y + p.h / 2 >= FLOOR_Y + 6) {
      syncActiveRoomRefs(endHvRm);
      endHvRm.dropping = true;
      endHvRm.dropTimer = 0;
      p.vx = 0;
      p.vy = Math.max(p.vy, 460);
      p.sliding = false;
      p.slamming = false;
      playTone(340, 62, 0.45, "sawtooth", 0.16);
      playNoise(0.36, 0.16, 950);
      screenShake = 0.22;
      spawnShockwave((endHvRm.shaftLeft + endHvRm.shaftRight) / 2, FLOOR_Y, 120, "#fde047", 5);
    }

    // Main / Elevated / Sloped Floor (+ Damaging Hazard Floor Check!)
    const localFloorY = getRoomFloorYAt(rmHere, p.x);
    const slopeSnapDown =
      wasOnGround &&
      !p.standingPlat &&
      p.vy >= 0 &&
      rmHere &&
      rmHere.floorSegments &&
      p.y + p.h / 2 >= localFloorY - 18 &&
      p.y + p.h / 2 < localFloorY;
    if (!overEndShaft && (p.y + p.h / 2 >= localFloorY || slopeSnapDown)) {
      p.y = localFloorY - p.h / 2;
      if (p.slamming) {
        triggerGroundSlamImpact(p.x, localFloorY);
      } else if (p.dropInActive) {
        p.dropInActive = false;
        screenShake = Math.max(screenShake, 0.2);
        playNoise(0.2, 0.26, 480);
        playTone(140, 38, 0.2, "sawtooth", 0.16);
        spawnShockwave(p.x, localFloorY - 2, 95, "#f97316", 4.5);
        spawnParticles(p.x, localFloorY - 2, "#e2e8f0", 16, 240, 520, 3.5);
      }
      p.vy = 0;
      p.onGround = true;
      p.jumpsLeft = 2;

      if (hazardFloorZones.length > 0) {
        const onHazard = hazardFloorZones.some((z) => p.x >= z.x1 && p.x <= z.x2);
        if (onHazard) {
          if (p.invulnTimer <= 0 && p.dashTimer <= 0) {
            hurtPlayer(16, 0);
            spawnParticles(p.x, FLOOR_Y - 4, "#38bdf8", 12, 220, 320, 3.2);
            spawnParticles(p.x, FLOOR_Y - 4, "#ef4444", 10, 200, 320, 3.2);
            spawnFloatingText(p.x, p.y - 44, "HAZARD FLOOR!", "#fca5a5", 15);
            // Electric jolt upward so player can immediately jump/whiplash to a safe platform
            p.vy = -340;
            p.onGround = false;
          }
        }
      }
    }
  }

  }

  // --- Update Active Puzzle Round ---
  if (puzzle && !puzzle.solved) {
    if (puzzle.kind === "sequence" || (puzzle.kind === "omega_trial" && puzzle.stage === 3)) {
      if (puzzle.previewTimer > 0) puzzle.previewTimer -= dt;
      puzzle.switches.forEach((sw) => {
        if (sw.hitCd > 0) sw.hitCd -= dt;
        if (sw.flash > 0) sw.flash -= dt;
      });
    }
    if (areEnemiesTargetingPlayer() && (puzzle.kind === "parry_conduit" || (puzzle.kind === "omega_trial" && puzzle.stage === 2))) {
      const tur = puzzle.turret;
      tur.fireCd -= dt;
      if (tur.fireCd <= 0) {
        tur.fireCd = 1.65;
        const ang = Math.atan2(p.y - tur.y, p.x - tur.x);
        projectiles.push({
          kind: "orb",
          fromPlayer: false,
          x: tur.x,
          y: tur.y,
          vx: Math.cos(ang) * 265,
          vy: Math.sin(ang) * 265,
          r: 10,
          damage: 8,
          color: "#ef4444",
          life: 5.0,
          dead: false,
        });
      }
    }
    if (puzzle.kind === "slam_plates") {
      puzzle.pads.forEach((pad) => {
        if (pad.attachedPlat) {
          pad.x = pad.attachedPlat.x + pad.attachedPlat.w / 2;
          pad.y = pad.attachedPlat.y;
        }
        if (pad.charged) {
          pad.timer -= dt;
          if (pad.timer <= 0) {
            pad.charged = false;
            pad.timer = 0;
          }
        }
      });
    }
  }

  // --- Update Spawners ---
  spawners.forEach((sp) => {
    if (sp.delay > 0) {
      sp.delay -= dt;
    } else {
      sp.telegraph -= dt;
      if (sp.telegraph <= 0) {
        materializeEnemy(sp.type, sp.x, sp.y, { roomX0: sp.roomX0, roomX1: sp.roomX1 });
        sp.done = true;
      }
    }
  });
  spawners = spawners.filter((sp) => !sp.done);

  // --- Update Enemies & Bosses ---
  enemies.forEach((e) => {
    if (e.dead) return;
    if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);
    if (e.whiplashedTimer > 0) e.whiplashedTimer = Math.max(0, e.whiplashedTimer - dt);
    if (e.whiplashHooked) return;

    if (e.isBoxBoss) {
      return;
    } else if (e.anchored) {
      // Training Target: stays anchored in place!
      e.vx = 0;
      e.vy = 0;
      if (e.baseX !== undefined) e.x = e.baseX;
      if (e.baseY !== undefined) e.y = e.baseY;
      e.onGround = true;
      if (e.tutorialFire && areEnemiesTargetingPlayer()) {
        e.attackCd -= dt;
        if (e.attackCd <= 0) {
          e.attackCd = 2.05;
          const ang = Math.atan2(p.y - (e.y - 6), p.x - e.x);
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: e.x,
            y: e.y - 6,
            vx: Math.cos(ang) * 245,
            vy: Math.sin(ang) * 245,
            r: 10.5,
            damage: 10,
            color: "#ef4444",
            life: 5.5,
            dead: false,
          });
        }
      }
      return;
    } else if (!areEnemiesTargetingPlayer()) {
      // DEV MODE: Enemies Target Player is OFF -> foes stand down & ignore V1!
      e.windupTimer = 0;
      e.lungeTimer = 0;
      e.lungeParriable = false;
      e.pendingMove = null;
      e.vx *= Math.max(0, 1 - 6 * dt);
      if (e.flying || e.type === "mini_maurice" || (e.isBoss && (e.bossId === "maurice" || e.bossId === "earthmover"))) {
        e.vy *= Math.max(0, 1 - 6 * dt);
        e.x += e.vx * dt;
        e.y += e.vy * dt;
      } else {
        const oldBIdle = e.y + e.h / 2;
        e.vy += GRAVITY * dt;
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.onGround = false;
        const newBIdle = e.y + e.h / 2;
        if (e.vy >= 0) {
          for (const plat of PLATFORMS) {
            if (
              e.x + e.w * 0.4 > plat.x &&
              e.x - e.w * 0.4 < plat.x + plat.w &&
              oldBIdle <= plat.y + 8 &&
              newBIdle >= plat.y
            ) {
              e.y = plat.y - e.h / 2;
              e.vy = 0;
              e.onGround = true;
              break;
            }
          }
        }
        const eFloorY = getWorldFloorYAt(e.x);
        if (e.y + e.h / 2 >= eFloorY) {
          e.y = eFloorY - e.h / 2;
          e.vy = 0;
          e.onGround = true;
        }
      }
      e.x = Math.max((e.roomX0 || 0) + 24, Math.min((e.roomX1 || W) - 24, e.x));
      e.y = Math.max(28, e.y);
    } else if (e.isBoss) {
      updateBossAI(e, p, dt);
    } else {
      const dx = p.x - e.x;
      const dy = p.y - e.y;
      const dist = Math.hypot(dx, dy) || 1;

      if (e.type === "mini_maurice") {
        // Smaller, weaker Malicious Face — stands completely still in midair!
        e.vx = 0;
        e.vy = 0;
        if (e.baseX !== undefined) e.x = e.baseX;
        if (e.baseY !== undefined) e.y = e.baseY;

        if (e.windupTimer > 0) {
          e.windupTimer -= dt;
          if (e.pendingMove === "mini_maurice_beam") {
            if (e.windupTimer > 0.25) {
              e.beamAimAngle = Math.atan2(p.y - e.y, p.x - e.x);
            } else {
              e.lungeParriable = true;
            }
          }
          if (e.windupTimer <= 0) {
            const ang = Math.atan2(dy, dx);
            if (e.pendingMove === "mini_maurice_beam") {
              const bAng = e.beamAimAngle !== undefined ? e.beamAimAngle : ang;
              SFX.railcannon();
              screenShake = Math.max(screenShake, 0.18);
              hazardBeams.push({
                kind: "maurice_beam",
                x1: e.x,
                y1: e.y + 6,
                x2: e.x + Math.cos(bAng) * 1200,
                y2: e.y + 6 + Math.sin(bAng) * 1200,
                ang: bAng,
                width: 20,
                chargeTimer: 0,
                fireTimer: 0.26,
                fired: true,
                dmg: 18,
                color: "#ef4444",
              });
            } else {
              SFX.shotgun();
              [-0.18, 0, 0.18].forEach((off) => {
                projectiles.push({
                  kind: "orb",
                  fromPlayer: false,
                  x: e.x,
                  y: e.y + 8,
                  vx: Math.cos(ang + off) * 355,
                  vy: Math.sin(ang + off) * 355,
                  r: 8,
                  damage: 14,
                  color: "#fb923c",
                  life: 4.5,
                  dead: false,
                });
              });
            }
            e.pendingMove = null;
            e.lungeParriable = false;
            e.attackCd = 2.0;
          }
        } else {
          e.attackCd -= dt;
          if (e.attackCd <= 0) {
            e.patternIdx = (e.patternIdx || 0) + 1;
            const doBeam = e.patternIdx % 3 === 0;
            e.pendingMove = doBeam ? "mini_maurice_beam" : "mini_maurice_orb";
            e.windupTimer = doBeam ? 0.95 : 0.35;
            e.beamAimAngle = Math.atan2(dy, dx);
            e.lungeParriable = !doBeam;
            if (doBeam) SFX.blasterCharge();
          }
        }
      } else if (e.flying) {
        const desiredDist = 240;
        const desiredY = Math.max(70, Math.min(290, p.y - 110));
        const tx = dist > desiredDist ? (dx / dist) * e.speed : -(dx / dist) * (e.speed * 0.45);
        const ty = (desiredY - e.y) * 2.2;
        e.vx += (tx - e.vx) * Math.min(1, 3.5 * dt);
        e.vy += (ty - e.vy) * Math.min(1, 3.5 * dt);
        e.x += e.vx * dt;
        e.y += e.vy * dt;

        e.attackCd -= dt;
        if (e.attackCd <= 0) {
          e.attackCd = Math.max(1.15, 2.3 - wave * 0.025);
          const ang = Math.atan2(dy, dx);
          projectiles.push({
            kind: "orb",
            fromPlayer: false,
            x: e.x,
            y: e.y,
            vx: Math.cos(ang) * 335,
            vy: Math.sin(ang) * 335,
            r: 8,
            damage: 14,
            color: "#ef4444",
            life: 4.5,
            dead: false,
          });
        }
      } else {
        if (e.lungeTimer > 0) {
          e.lungeTimer -= dt;
          if (e.lungeTimer <= 0) e.lungeParriable = false;
        } else if (e.windupTimer > 0) {
          e.windupTimer -= dt;
          e.vx *= 0.85;
          if (e.windupTimer <= 0) {
            const ang = Math.atan2(dy, dx);
            if (e.type === "husk" || e.type === "phantom") {
              e.vx = Math.sign(dx || 1) * (e.type === "phantom" ? 560 : 440);
              e.vy = -240;
              e.onGround = false;
              e.lungeTimer = 0.44;
              e.lungeParriable = true;
              e.attackCd = e.type === "phantom" ? 1.35 : 1.65;
            } else if (e.type === "sniper") {
              // Fast golden sniper bolt (parriable!)
              projectiles.push({
                kind: "orb",
                fromPlayer: false,
                x: e.x,
                y: e.y - 10,
                vx: Math.cos(ang) * 470,
                vy: Math.sin(ang) * 470,
                r: 8,
                damage: 20,
                color: "#fde047",
                life: 3.5,
                dead: false,
              });
              e.lungeParriable = false;
              e.attackCd = Math.max(1.4, 2.5 - wave * 0.02);
            } else if (e.type === "brute") {
              [-0.14, 0, 0.14].forEach((off) => {
                projectiles.push({
                  kind: "orb",
                  fromPlayer: false,
                  x: e.x,
                  y: e.y - 10,
                  vx: Math.cos(ang + off) * 355,
                  vy: Math.sin(ang + off) * 355,
                  r: 10,
                  damage: 20,
                  color: "#f97316",
                  life: 4.5,
                  dead: false,
                });
              });
              e.lungeParriable = false;
              e.attackCd = Math.max(1.35, 2.35 - wave * 0.02);
            } else if (e.type === "mini_cerberus") {
              if (e.pendingMove === "mini_cerb_dash") {
                e.vx = Math.sign(dx || 1) * 520;
                e.vy = -190;
                e.onGround = false;
                e.lungeTimer = 0.42;
                e.lungeParriable = true;
              } else {
                SFX.shotgun();
                projectiles.push({
                  kind: "orb",
                  fromPlayer: false,
                  x: e.x,
                  y: e.y - 12,
                  vx: Math.cos(ang) * 410,
                  vy: Math.sin(ang) * 410,
                  r: 12,
                  damage: 18,
                  color: "#f97316",
                  life: 4.6,
                  dead: false,
                });
                e.lungeParriable = false;
              }
              e.pendingMove = null;
              e.attackCd = 1.9;
            } else if (e.type === "mini_swordsmachine") {
              if (e.pendingMove === "mini_blade_saw") {
                SFX.sawblade();
                projectiles.push({
                  kind: "saw",
                  fromPlayer: false,
                  x: e.x,
                  y: e.y - 6,
                  vx: Math.cos(ang) * 440,
                  vy: Math.sin(ang) * 440,
                  ax: -Math.cos(ang) * 260,
                  ay: -Math.sin(ang) * 260,
                  r: 11,
                  damage: 18,
                  color: "#facc15",
                  life: 2.8,
                  dead: false,
                });
                e.lungeParriable = false;
              } else {
                e.vx = Math.sign(dx || 1) * 580;
                e.vy = -140;
                e.onGround = false;
                e.lungeTimer = 0.42;
                e.lungeParriable = true;
              }
              e.pendingMove = null;
              e.attackCd = 1.65;
            }
          }
        } else {
          if (e.type === "husk" || e.type === "phantom") {
            const desiredVx = Math.sign(dx || 1) * e.speed;
            e.vx += (desiredVx - e.vx) * Math.min(1, 5.2 * dt);
            if (e.onGround && p.y < e.y - 75 && Math.random() < 0.028) {
              e.vy = -560;
              e.onGround = false;
            }
            e.attackCd -= dt;
            if (dist < 185 && e.attackCd <= 0 && e.onGround) {
              e.windupTimer = e.type === "phantom" ? 0.3 : 0.36;
              e.lungeParriable = true;
            }
          } else if (e.type === "stray" || e.type === "schism" || e.type === "sniper") {
            const keepDist = e.type === "sniper" ? 380 : e.type === "stray" ? 290 : 250;
            let desiredVx = 0;
            if (Math.abs(dx) > keepDist) desiredVx = Math.sign(dx) * e.speed;
            else if (Math.abs(dx) < keepDist - 110) desiredVx = -Math.sign(dx || 1) * e.speed * 0.7;
            e.vx += (desiredVx - e.vx) * Math.min(1, 4.5 * dt);

            e.attackCd -= dt;
            if (e.attackCd <= 0) {
              if (e.type === "sniper") {
                e.windupTimer = 0.55;
                e.lungeParriable = true;
              } else {
                e.attackCd =
                  e.type === "stray"
                    ? Math.max(1.1, 2.15 - wave * 0.022)
                    : Math.max(1.4, 2.5 - wave * 0.022);
                const ang = Math.atan2(dy, dx);
                if (e.type === "stray") {
                  projectiles.push({
                    kind: "orb",
                    fromPlayer: false,
                    x: e.x,
                    y: e.y - 6,
                    vx: Math.cos(ang) * 320,
                    vy: Math.sin(ang) * 320,
                    r: 8.5,
                    damage: 15,
                    color: "#fb923c",
                    life: 4.5,
                    dead: false,
                  });
                } else {
                  [-0.22, 0, 0.22].forEach((off) => {
                    projectiles.push({
                      kind: "orb",
                      fromPlayer: false,
                      x: e.x,
                      y: e.y - 6,
                      vx: Math.cos(ang + off) * 295,
                      vy: Math.sin(ang + off) * 295,
                      r: 8,
                      damage: 14,
                      color: "#e879f9",
                      life: 4.5,
                      dead: false,
                    });
                  });
                }
              }
            }
          } else if (e.type === "brute") {
            const desiredVx = Math.sign(dx || 1) * e.speed;
            e.vx += (desiredVx - e.vx) * Math.min(1, 3.5 * dt);
            e.attackCd -= dt;
            if (e.attackCd <= 0) {
              e.windupTimer = 0.45;
              e.lungeParriable = true;
            }
          } else if (e.type === "mini_cerberus") {
            const desiredVx = Math.sign(dx || 1) * e.speed;
            e.vx += (desiredVx - e.vx) * Math.min(1, 4.0 * dt);
            if (e.onGround && p.y < e.y - 90 && Math.random() < 0.015) {
              e.vy = -560;
              e.onGround = false;
            }
            e.attackCd -= dt;
            if (e.attackCd <= 0) {
              e.patternIdx = (e.patternIdx || 0) + 1;
              const doDash = dist < 240 && e.patternIdx % 2 === 0;
              e.pendingMove = doDash ? "mini_cerb_dash" : "mini_cerb_orb";
              e.windupTimer = 0.42;
              e.lungeParriable = true;
            }
          } else if (e.type === "mini_swordsmachine") {
            const desiredVx = Math.sign(dx || 1) * e.speed;
            e.vx += (desiredVx - e.vx) * Math.min(1, 5.2 * dt);
            if (e.onGround && p.y < e.y - 75 && Math.random() < 0.025) {
              e.vy = -580;
              e.onGround = false;
            }
            e.attackCd -= dt;
            if (e.attackCd <= 0) {
              e.patternIdx = (e.patternIdx || 0) + 1;
              const doSaw = dist > 230 || e.patternIdx % 2 === 0;
              e.pendingMove = doSaw ? "mini_blade_saw" : "mini_blade_slash";
              e.windupTimer = 0.36;
              e.lungeParriable = true;
            }
          }
        }

        const oldB = e.y + e.h / 2;
        e.vy += GRAVITY * dt;
        e.x += e.vx * dt;
        e.y += e.vy * dt;

        e.onGround = false;
        const newB = e.y + e.h / 2;
        if (e.vy >= 0) {
          for (const plat of PLATFORMS) {
            if (
              e.x + e.w * 0.4 > plat.x &&
              e.x - e.w * 0.4 < plat.x + plat.w &&
              oldB <= plat.y + 8 &&
              newB >= plat.y
            ) {
              e.y = plat.y - e.h / 2;
              e.vy = 0;
              e.onGround = true;
              break;
            }
          }
        }
        const eFloorY = getWorldFloorYAt(e.x);
        if (e.y + e.h / 2 >= eFloorY) {
          e.y = eFloorY - e.h / 2;
          e.vy = 0;
          e.onGround = true;
        }
        e.airTime = e.onGround ? 0 : e.airTime + dt;
      }

      e.x = Math.max((e.roomX0 || 0) + 24, Math.min((e.roomX1 || W) - 24, e.x));
      e.y = Math.max(28, e.y);
    }

    // Contact melee damage to player (disabled when Dev Mode Enemy Targeting is OFF)
    if (
      areEnemiesTargetingPlayer() &&
      !isDevNoclipActive() &&
      Math.abs(e.x - p.x) < (e.w + p.w) * 0.46 &&
      Math.abs(e.y - p.y) < (e.h + p.h) * 0.46
    ) {
      const dmg = e.isBoss ? 32 : (e.type === "brute" || e.type === "mini_cerberus" || e.type === "mini_swordsmachine") ? 18 : 14;
      hurtPlayer(dmg, Math.sign(p.x - e.x || 1) * 270);
    }
  });
  enemies = enemies.filter((e) => !e.dead);

  // --- Update Coins ---
  coins.forEach((c) => {
    if (c.dead) return;
    c.vy += GRAVITY * 0.52 * dt;
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    c.life -= dt;

    const curCoinRm = worldRooms[currentRoomIndex];
    const inStartHvCoin = Boolean(curCoinRm && curCoinRm.kind === "hellevator_start");
    const minCoinX = wave25
      ? wave25.box.x + 12
      : inStartHvCoin
        ? curCoinRm.roomLeft + 12
        : curCoinRm && curCoinRm.locked
          ? curCoinRm.x0 + 18
          : 24;
    const maxCoinX = wave25
      ? wave25.box.x + wave25.box.w - 12
      : inStartHvCoin
        ? curCoinRm.roomRight - 12
        : curCoinRm && curCoinRm.locked
          ? curCoinRm.x1 - 18
          : worldTotalWidth - 24;
    if (c.x < minCoinX) {
      c.x = minCoinX;
      c.vx = Math.abs(c.vx) * 0.75;
    } else if (c.x > maxCoinX) {
      c.x = maxCoinX;
      c.vx = -Math.abs(c.vx) * 0.75;
    }

    const coinFloor = wave25
      ? wave25.box.y + wave25.box.h - 10
      : curCoinRm && (inStartHvCoin || curCoinRm.kind === "earthmover_titan")
        ? curCoinRm.floorY - 4
        : FLOOR_Y - 4;
    if (c.y >= coinFloor || c.life <= 0) c.dead = true;
  });
  coins = coins.filter((c) => !c.dead);

  // --- Update Active Attractor Magnets ---
  magnets.forEach((mg) => {
    mg.life -= dt;
    if (mg.attachedEnemy) {
      if (mg.attachedEnemy.dead) {
        mg.attachedEnemy = null;
      } else {
        mg.x = mg.attachedEnemy.x;
        mg.y = mg.attachedEnemy.y;
      }
    }
  });
  magnets = magnets.filter((mg) => mg.life > 0);

  // --- Update Embedded Screwdriver Drills (bleed dmg + constant healing blood fountain!) ---
  activeDrills.forEach((dr) => {
    dr.life -= dt;
    if (!dr.enemy || dr.enemy.dead) {
      dr.life = 0;
      return;
    }
    dr.enemy.vx *= Math.pow(0.4, dt * 6);
    dr.tickCd -= dt;
    if (dr.tickCd <= 0) {
      dr.tickCd = 0.28;
      damageEnemy(dr.enemy, 16, 0, 0, "+DRILLED");
      spawnParticles(dr.enemy.x, dr.enemy.y, "#dc2626", 8, 220, 520, 3.6);
      if (p && p.hp > 0 && Math.hypot(p.x - dr.enemy.x, p.y - dr.enemy.y) < 240) {
        const before = p.hp;
        p.hp = Math.min(p.maxHp, p.hp + 7);
        if (p.hp > before) {
          spawnFloatingText(p.x, p.y - 34, `+${Math.round(p.hp - before)} HP`, "#4ade80", 13);
        }
      }
    }
  });
  activeDrills = activeDrills.filter((dr) => dr.life > 0);

  // --- Update JumpStart Electric Cable ---
  if (jumpstartCable) {
    const jc = jumpstartCable;
    if (!jc.enemy || jc.enemy.dead) {
      if (jc.charge >= 0.35) {
        triggerJumpstartDischarge(jc.lastX, jc.lastY, null);
      }
      jumpstartCable = null;
    } else {
      jc.lastX = jc.enemy.x;
      jc.lastY = jc.enemy.y;
      const dCable = Math.hypot(p.x - jc.enemy.x, p.y - jc.enemy.y);
      if (dCable > 540) {
        spawnFloatingText(jc.enemy.x, jc.enemy.y - 30, "CABLE SNAPPED", "#94a3b8", 13);
        jumpstartCable = null;
      } else {
        jc.charge += dt / 2.3;
        if (Math.random() < 0.45) {
          spawnParticles(jc.enemy.x, jc.enemy.y, "#fde047", 1, 120, 120, 2.5);
        }
        if (jc.charge >= 1.0) {
          triggerJumpstartDischarge(jc.enemy.x, jc.enemy.y, jc.enemy);
          jumpstartCable = null;
        }
      }
    }
  }

  // --- Update Projectiles ---
  const curProjRm = worldRooms[currentRoomIndex];
  const inStartHvProj = Boolean(curProjRm && curProjRm.kind === "hellevator_start");
  const projMinX = inStartHvProj ? curProjRm.roomLeft : curProjRm && curProjRm.locked ? curProjRm.x0 : 0;
  const projWorldW = inStartHvProj ? curProjRm.roomRight : curProjRm && curProjRm.locked ? curProjRm.x1 : worldTotalWidth;
  const projFloorY = curProjRm && (inStartHvProj || curProjRm.kind === "earthmover_titan") ? curProjRm.floorY : FLOOR_Y;
  projectiles.forEach((pr) => {
    if (pr.dead) return;
    if (pr.kind === "core" || pr.kind === "boss_mortar") {
      pr.vy += GRAVITY * (pr.kind === "boss_mortar" ? 0.48 : 0.55) * dt;
    } else if (pr.kind === "saw") {
      pr.vx += (pr.ax || 0) * dt;
      pr.vy += (pr.ay || 0) * dt;
    } else if (pr.kind === "nail" && magnets.length > 0) {
      // Nails curve magnetically toward nearest active Magnet!
      let bestMg = null;
      let bestD = 420;
      for (const mg of magnets) {
        const d = Math.hypot(mg.x - pr.x, mg.y - pr.y);
        if (d < bestD) {
          bestD = d;
          bestMg = mg;
        }
      }
      if (bestMg) {
        const d = bestD || 1;
        pr.vx += ((bestMg.x - pr.x) / d) * 3200 * dt;
        pr.vy += ((bestMg.y - pr.y) / d) * 3200 * dt;
        const spd = Math.hypot(pr.vx, pr.vy) || 1;
        if (spd > 960) {
          pr.vx = (pr.vx / spd) * 960;
          pr.vy = (pr.vy / spd) * 960;
        }
      }
    } else if (pr.kind === "sawblade" && magnets.length > 0) {
      // Sawblades lock into a spinning SAWTRAP orbit around nearest Magnet!
      let bestMg = null;
      let bestD = 260;
      for (const mg of magnets) {
        const d = Math.hypot(mg.x - pr.x, mg.y - pr.y);
        if (d < bestD) {
          bestD = d;
          bestMg = mg;
        }
      }
      if (bestMg) {
        const dxm = bestMg.x - pr.x;
        const dym = bestMg.y - pr.y;
        const d = Math.hypot(dxm, dym) || 1;
        // Centripetal + tangential orbital force
        const pull = (d - 52) * 28;
        pr.vx += ((dxm / d) * pull - (dym / d) * 480) * dt * 3.2;
        pr.vy += ((dym / d) * pull + (dxm / d) * 480) * dt * 3.2;
        const spd = Math.hypot(pr.vx, pr.vy) || 1;
        pr.vx = (pr.vx / spd) * 660;
        pr.vy = (pr.vy / spd) * 660;
      }
    }

    pr.x += pr.vx * dt;
    pr.y += pr.vy * dt;
    pr.life -= dt;

    if (pr.kind === "chainsaw") {
      pr.outTimer -= dt;
      if (pr.outTimer <= 0) pr.returning = true;
      if (pr.returning) {
        const rx = p.x - pr.x;
        const ry = p.y - 4 - pr.y;
        const rd = Math.hypot(rx, ry) || 1;
        pr.vx += ((rx / rd) * 2600 - pr.vx * 3.5) * dt;
        pr.vy += ((ry / rd) * 2600 - pr.vy * 3.5) * dt;
        if (rd < 36) {
          pr.dead = true;
          return;
        }
      } else {
        if (pr.x < projMinX + pr.r + 8 || pr.x > projWorldW - pr.r - 8 || pr.y < pr.r + 8 || pr.y >= FLOOR_Y - pr.r) {
          pr.returning = true;
          SFX.sawblade();
          spawnParticles(pr.x, pr.y, "#fde047", 6, 160, 180, 2.5);
        }
      }
      if (pr.life <= 0) {
        pr.dead = true;
        return;
      }
    } else if (pr.kind === "sawblade") {
      if (pr.fiery && Math.random() < 0.7) {
        spawnParticles(pr.x, pr.y, "#fb923c", 1, 110, 120, 3.2);
      }
      // Sawblades bounce off left, right, top & floor walls!
      if (pr.x < projMinX + pr.r + 6) {
        pr.x = projMinX + pr.r + 6;
        pr.vx = Math.abs(pr.vx);
        pr.bounces--;
        SFX.sawblade();
      } else if (pr.x > projWorldW - pr.r - 6) {
        pr.x = projWorldW - pr.r - 6;
        pr.vx = -Math.abs(pr.vx);
        pr.bounces--;
        SFX.sawblade();
      }
      if (pr.y < pr.r + 6) {
        pr.y = pr.r + 6;
        pr.vy = Math.abs(pr.vy);
        pr.bounces--;
      } else if (pr.y >= getWorldFloorYAt(pr.x) - pr.r) {
        const prFY = getWorldFloorYAt(pr.x);
        pr.y = prFY - pr.r;
        pr.vy = -Math.abs(pr.vy);
        pr.bounces--;
        spawnParticles(pr.x, FLOOR_Y - 2, "#fde047", 4, 140, 200, 2);
      }
      if (pr.bounces < 0 || pr.life <= 0) {
        pr.dead = true;
        return;
      }
    } else {
      if (pr.x < projMinX - 30 || pr.x > projWorldW + 30 || pr.y < -520 || pr.life <= 0) {
        if (pr.kind === "magnet_shot") {
          const mx = Math.max(16, Math.min(projWorldW - 16, pr.x));
          const my = Math.max(24, Math.min(FLOOR_Y - 10, pr.y));
          magnets.push({ x: mx, y: my, attachedEnemy: null, life: 7.0 });
          if (magnets.length > 3) magnets.shift();
        }
        pr.dead = true;
        return;
      }

      if (pr.y >= projFloorY - pr.r) {
        if (pr.kind === "magnet_shot") {
          magnets.push({ x: pr.x, y: FLOOR_Y - 8, attachedEnemy: null, life: 7.0 });
          if (magnets.length > 3) magnets.shift();
          spawnShockwave(pr.x, FLOOR_Y - 8, 38, "#38bdf8", 3);
        } else if (pr.kind === "core" || pr.kind === "parried") {
          createExplosion(pr.x, FLOOR_Y - 6, pr.kind === "core" ? 115 : 95, pr.damage, true);
        } else if (pr.kind === "boss_mortar" && !pr.fromPlayer) {
          SFX.boom();
          spawnShockwave(pr.x, FLOOR_Y - 6, 95, "#f97316", 5);
          spawnParticles(pr.x, FLOOR_Y - 6, "#fb923c", 14, 240, 300, 3.5);
          if (Math.hypot(p.x - pr.x, p.y - (FLOOR_Y - 6)) < 88) {
            hurtPlayer(pr.damage, Math.sign(p.x - pr.x || 1) * 220);
          }
        } else {
          spawnParticles(pr.x, FLOOR_Y - 2, pr.color, 4, 90, 200, 2);
        }
        pr.dead = true;
        return;
      }
    }

    if (pr.fromPlayer) {
      // Check Puzzle Interactions for Player Projectiles
      if (puzzle && !puzzle.solved) {
        // Sequence Switches hit by Shotgun pellets
        if (puzzle.kind === "sequence" || (puzzle.kind === "omega_trial" && puzzle.stage === 3)) {
          for (const sw of puzzle.switches) {
            if (Math.hypot(pr.x - sw.x, pr.y - sw.y) < sw.r + pr.r) {
              pr.dead = true;
              handlePuzzleSwitchHit(sw, puzzle.switches);
              return;
            }
          }
        }
        // Shielded Cores hit by PARRIED orbs!
        if (puzzle.kind === "parry_conduit" || (puzzle.kind === "omega_trial" && puzzle.stage === 2)) {
          const coreList = puzzle.kind === "parry_conduit" ? puzzle.cores : [puzzle.core];
          for (const core of coreList) {
            if (core.destroyed) continue;
            if (Math.hypot(pr.x - core.x, pr.y - core.y) < core.r + pr.r + 6) {
              pr.dead = true;
              if (pr.parried) {
                core.destroyed = true;
                createExplosion(core.x, core.y, 90, 0, false);
                addStyle("+CONDUIT SHATTER", 180, "#fde047");
                spawnFloatingText(core.x, core.y - 26, "SHATTERED!", "#fde047", 18);
                if (puzzle.kind === "parry_conduit") {
                  if (puzzle.cores.every((c) => c.destroyed)) completePuzzleRound();
                } else {
                  puzzle.stage = 3;
                  puzzle.hint = "STAGE 3/3: Shoot the 3 switches in order: 1 - 2 - 3!";
                  SFX.chime(2);
                }
              } else {
                SFX.buzz();
                spawnFloatingText(core.x, core.y - 26, "PARRY [F] ONLY!", "#38bdf8", 14);
              }
              return;
            }
          }
        }
      }

      // Player projectile vs Enemies
      for (const e of enemies) {
        if (e.dead) continue;
        if (
          Math.abs(pr.x - e.x) < e.w * 0.55 + pr.r &&
          Math.abs(pr.y - e.y) < e.h * 0.55 + pr.r
        ) {
          if (pr.ignoreEnemy && pr.ignoreEnemy === e) continue;
          if (pr.kind === "sawblade" || pr.kind === "chainsaw") {
            const lastHit = pr.hitMap ? pr.hitMap.get(e) || -10 : -10;
            const tickGap = pr.kind === "chainsaw" ? 0.16 : 0.22;
            if (globalClock - lastHit >= tickGap) {
              if (pr.hitMap) pr.hitMap.set(e, globalClock);
              const tag = pr.kind === "chainsaw" ? "+CHAINSAWED" : pr.fiery ? "+OVERHEAT SAW" : "+SAWED";
              damageEnemy(e, pr.damage, Math.sign(pr.vx || 1) * 45, -20, tag);
              if (jumpstartCable && jumpstartCable.enemy === e) jumpstartCable.charge += 0.14;
            }
            continue;
          }
          pr.dead = true;
          if (pr.kind === "magnet_shot") {
            magnets.push({ x: e.x, y: e.y, attachedEnemy: e, life: 7.5 });
            if (magnets.length > 3) magnets.shift();
            spawnShockwave(e.x, e.y, 44, "#38bdf8", 3);
            spawnFloatingText(e.x, e.y - 28, "MAGNETIZED!", "#38bdf8", 14);
            damageEnemy(e, pr.damage, 0, 0, "+MAGNET");
          } else if (pr.kind === "jumpstart_shot") {
            jumpstartCable = { enemy: e, charge: 0.15, lastX: e.x, lastY: e.y };
            SFX.whiplashLatch();
            spawnShockwave(e.x, e.y, 50, "#fde047", 3.5);
            spawnFloatingText(e.x, e.y - 30, "CABLE ATTACHED!", "#fde047", 15);
            damageEnemy(e, pr.damage, 0, 0, "+JUMPSTART");
          } else if (pr.kind === "drill_shot") {
            activeDrills.push({ enemy: e, life: 4.5, tickCd: 0.2 });
            SFX.sawblade();
            spawnShockwave(e.x, e.y, 65, "#4ade80", 4);
            spawnFloatingText(e.x, e.y - 32, "DRILLED! [F] SCREWPUNCH", "#4ade80", 15);
            damageEnemy(e, pr.damage, Math.sign(pr.vx || 1) * 160, -90, "+SCREWDRIVER");
          } else if (pr.kind === "core" || pr.kind === "parried") {
            createExplosion(pr.x, pr.y, pr.kind === "core" ? 120 : 105, pr.damage, true);
          } else if (pr.kind === "nail") {
            if (jumpstartCable && jumpstartCable.enemy === e) jumpstartCable.charge += 0.08;
            damageEnemy(e, pr.damage, Math.sign(pr.vx || 1) * 18, -8, pr.fiery ? "+OVERHEAT" : "+NAILED");
          } else {
            damageEnemy(e, pr.damage, Math.sign(pr.vx || 1) * 55, -30, "+SHOTGUNNED");
          }
          break;
        }
      }
    } else {
      // Enemy orb vs Player
      if (
        Math.abs(pr.x - p.x) < p.w * 0.45 + pr.r &&
        Math.abs(pr.y - p.y) < p.h * 0.45 + pr.r
      ) {
        pr.dead = true;
        hurtPlayer(pr.damage, Math.sign(pr.vx || 1) * 200);
      }
    }
  });
  projectiles = projectiles.filter((pr) => !pr.dead);

  // --- Update Active Boss Hazard Beams (Maurice Laser, Earthmover Lance & Sky Strikes) ---
  hazardBeams.forEach((hb) => {
    if (hb.chargeTimer > 0) {
      hb.chargeTimer -= dt;
      if (hb.chargeTimer <= 0 && !hb.fired) {
        hb.fired = true;
        SFX.blasterFire();
        screenShake = Math.max(screenShake, 0.28);
        if (hb.kind === "sky_strike") {
          spawnShockwave(hb.x1, FLOOR_Y - 4, 110, "#38bdf8", 5);
          spawnParticles(hb.x1, FLOOR_Y - 6, "#7dd3fc", 16, 280, 320, 4);
        }
      }
    } else {
      hb.fireTimer -= dt;
      // Check player intersection with firing beam
      const dx = Math.cos(hb.ang);
      const dy = Math.sin(hb.ang);
      const proj = (p.x - hb.x1) * dx + (p.y - hb.y1) * dy;
      if (proj > 0 && proj < 1300) {
        const perp = Math.abs((p.x - hb.x1) * -dy + (p.y - hb.y1) * dx);
        if (perp < hb.width * 0.5 + 12) {
          hurtPlayer(hb.dmg, Math.sign(dx || 1) * 230);
        }
      }
    }
  });
  hazardBeams = hazardBeams.filter((hb) => hb.chargeTimer > 0 || hb.fireTimer > 0);

  // --- Update FX ---
  beams.forEach((b) => (b.life -= dt));
  beams = beams.filter((b) => b.life > 0);

  ghosts.forEach((g) => (g.life -= dt));
  ghosts = ghosts.filter((g) => g.life > 0);

  shockwaves.forEach((sw) => {
    sw.life -= dt;
    sw.r = sw.maxR * (1 - sw.life / sw.maxLife);
  });
  shockwaves = shockwaves.filter((sw) => sw.life > 0);

  particles.forEach((pt) => {
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.vy += pt.grav * dt;
    pt.life -= dt;
  });
  particles = particles.filter((pt) => pt.life > 0);

  floatingTexts.forEach((ft) => {
    ft.y -= 44 * dt;
    ft.life -= dt;
  });
  floatingTexts = floatingTexts.filter((ft) => ft.life > 0);

  // --- Seamless Continuous World Progression & Physical Blast Doors ---
  // 1. Animate all rooms' physical blast doors smoothly
  worldRooms.forEach((rm) => {
    if (!rm) return;
    if (rm.leftDoorAnim !== undefined) {
      rm.leftDoorAnim += (rm.leftDoorTarget - rm.leftDoorAnim) * Math.min(1, 9.0 * dt);
    }
    if (rm.rightDoorAnim !== undefined) {
      rm.rightDoorAnim += (rm.rightDoorTarget - rm.rightDoorAnim) * Math.min(1, 7.5 * dt);
    }
    // Mid-corridor Blood Refill Conduits (skipped in clean empty hallways)
    if (rm.kind === "walk" && rm.hasTerminal && !rm.terminalUsed && currentRoomIndex >= 1 && Math.abs(p.x - rm.terminalX) < 52 && Math.abs(p.y - (FLOOR_Y - 40)) < 90) {
      rm.terminalUsed = true;
      const beforeHp = p.hp;
      p.hp = Math.min(p.maxHp, p.hp + 25);
      p.stamina = p.maxStamina;
      p.coins = p.maxCoins;
      p.railCharge = 1.0;
      SFX.chime(2);
      spawnShockwave(rm.terminalX, FLOOR_Y - 38, 72, "#38bdf8", 3.5);
      spawnFloatingText(
        rm.terminalX,
        FLOOR_Y - 82,
        p.hp > beforeHp ? `+${Math.round(p.hp - beforeHp)} HP REFILLED` : "SYSTEMS RECHARGED",
        "#4ade80",
        15
      );
    }
  });

  // 2. Seamless room tracking & custom-positioned Entrance/Exit door transitions!
  if (doorPortalCooldown > 0) doorPortalCooldown = Math.max(0, doorPortalCooldown - dt);
  if (currentRoomIndex >= 1) {
    const curRm = worldRooms[currentRoomIndex];
    if (curRm && !curRm.locked) {
      // Custom-positioned Exit Door portal (when exit door is moved to Left Wall or interior X/Y!)
      if (
        curRm.cleared &&
        curRm.exitDoor &&
        doorPortalCooldown <= 0 &&
        !editorState.open
      ) {
        const ext = getDoorRect(curRm, "exit");
        if (!ext.isRightEdge) {
          const inExitPortal =
            p.x + p.w * 0.35 >= ext.worldX &&
            p.x - p.w * 0.35 <= ext.worldX + ext.w &&
            p.y + p.h * 0.4 >= ext.yTop &&
            p.y - p.h * 0.4 <= ext.yBot + 8;
          if (inExitPortal) {
            doorPortalCooldown = 0.65;
            enterWorldRoom(curRm.idx + 1, false);
          }
        }
      }

      const rmAtP = getWorldRoomAtX(p.x);
      if (rmAtP && rmAtP.idx !== currentRoomIndex) {
        const enteringForward = rmAtP.idx > currentRoomIndex;
        // If target room has an elevated entrance door or elevated floor, align player cleanly on entry!
        if (enteringForward && (rmAtP.entranceDoor || rmAtP.floorSegments)) {
          const ent = getDoorRect(rmAtP, "entrance");
          p.x = rmAtP.x0 + (ent.isLeftEdge ? ent.x + ent.w + 26 : ent.isRightEdge ? ent.x - 26 : ent.x + ent.w / 2);
          p.y = ent.yBot - p.h / 2;
          p.vy = 0;
          p.onGround = true;
        }
        enterWorldRoom(rmAtP.idx, true);
      }
    }

    const activeRm = worldRooms[currentRoomIndex];
    if (activeRm && (activeRm.kind === "combat" || activeRm.kind === "boss" || activeRm.kind === "puzzle")) {
      // Trigger combat activation once V1 physically enters the arena!
      if (!activeRm.activated && !activeRm.cleared && (p.x >= activeRm.x0 + 54 || (activeRm.hasDropChute && p.y > 40))) {
        activateBattleRoom(activeRm);
      }
      // Check room clear -> physically slide right blast door open!
      if (activeRm.locked) {
        const roomFinished = puzzle
          ? puzzle.solved
          : spawners.length === 0 && enemies.length === 0;
        if (roomFinished) {
          openArenaExit();
        }
      }
      arenaDoorAnim = activeRm.rightDoorAnim;
    }
  }

  // --- Dynamic Camera: Seamless Glide Across Opening Hellevator, Hallways, Arenas & Ending Hellevator! ---
  const camRm = worldRooms[currentRoomIndex];
  const inTitanOnly = Boolean(camRm && camRm.kind === "earthmover_titan");
  const inOpeningHv = Boolean(camRm && camRm.kind === "hellevator_start");
  const inEndingHv = Boolean(camRm && camRm.kind === "hellevator_end");
  const inWalkRm = Boolean(camRm && camRm.kind === "walk");

  if (inTitanOnly && camRm.introPanTimer > 0) {
    camRm.introPanTimer = Math.max(0, camRm.introPanTimer - dt);
  }

  const titanIntroActive = Boolean(inTitanOnly && camRm.introPanTimer > 0);
  const targetZoom = titanIntroActive
    ? getEarthmoverTitanFullZoom()
    : inTitanOnly
      ? isDevNoclipActive()
        ? 0.72
        : 0.92
      : isDevNoclipActive()
        ? 1.0
        : inOpeningHv
          ? camRm.freefallActive
            ? 1.24
            : camRm.dropping
              ? 1.32
              : 1.24
          : inEndingHv
            ? camRm.dropping
              ? 1.44
              : 1.24
            : inWalkRm
              ? 1.62
              : 1.0;

  const zoomSpeed = inTitanOnly ? (titanIntroActive ? 8.0 : 3.6) : inWalkRm ? 5.2 : 5.0;
  camera.zoom += (targetZoom - camera.zoom) * Math.min(1, zoomSpeed * dt);
  if (Math.abs(camera.zoom - targetZoom) < 0.001) camera.zoom = targetZoom;

  if (titanIntroActive) {
    camera.x += (3050 - camera.x) * Math.min(1, 8.0 * dt);
    camera.y += (1800 - camera.y) * Math.min(1, 8.0 * dt);
  } else if (inTitanOnly && player) {
    const halfW = (W / 2) / camera.zoom;
    const halfH = (H / 2) / camera.zoom;
    const focusX = player.x + (isDevNoclipActive() ? 0 : player.facing * 70);
    const focusY = player.y - (isDevNoclipActive() ? 0 : 60);
    const clampedX = Math.max(halfW, Math.min(camRm.w - halfW, focusX));
    const clampedY = Math.max(halfH - 80, Math.min(camRm.floorY + 260 - halfH, focusY));
    camera.x += (clampedX - camera.x) * Math.min(1, 6.5 * dt);
    camera.y += (clampedY - camera.y) * Math.min(1, 6.5 * dt);
  } else if (isDevNoclipActive() && player) {
    camera.x += (player.x - camera.x) * Math.min(1, 9.5 * dt);
    camera.y += (player.y - camera.y) * Math.min(1, 9.5 * dt);
  } else if (inOpeningHv && player) {
    if (camRm.freefallActive) {
      camera.x = (camRm.entryShaftLeft + camRm.entryShaftRight) / 2;
      camera.y = camRm.ceilingY - 220;
      camera.zoom = 1.24;
    } else if (camRm.dropping) {
      const targetCamX = (camRm.shaftLeft + camRm.shaftRight) / 2;
      const targetCamY = player.y + 40;
      camera.x += (targetCamX - camera.x) * Math.min(1, 9 * dt);
      camera.y += (targetCamY - camera.y) * Math.min(1, 10 * dt);
    } else {
      const targetCamX = camRm.terminalX;
      const targetCamY = camRm.floorY - 180;
      camera.x += (targetCamX - camera.x) * Math.min(1, 8 * dt);
      camera.y += (targetCamY - camera.y) * Math.min(1, 8 * dt);
    }
  } else if (inEndingHv && player) {
    const targetCamX = camRm.dropping ? (camRm.shaftLeft + camRm.shaftRight) / 2 : camRm.terminalX;
    const targetCamY = camRm.dropping ? Math.min(H - 90, Math.max(320, player.y)) : 352;
    camera.x += (targetCamX - camera.x) * Math.min(1, 8 * dt);
    camera.y += (targetCamY - camera.y) * Math.min(1, 8 * dt);
  } else if (inWalkRm && player) {
    const focusX = player.x + player.facing * 48;
    const focusY = player.y - 36;
    const halfW = (W / 2) / camera.zoom;
    const halfH = (H / 2) / camera.zoom;
    const minCamX = camRm.idx === 1 ? camRm.x0 + halfW : camRm.x0 + 20;
    const maxCamX = Math.min(camRm.x1 - 20, worldTotalWidth - halfW);
    const clampedX =
      minCamX <= maxCamX
        ? Math.max(minCamX, Math.min(maxCamX, focusX))
        : camRm.x0 + camRm.w / 2;
    const clampedY = Math.max(halfH, Math.min(H - halfH, focusY));
    camera.x += (clampedX - camera.x) * Math.min(1, 8.5 * dt);
    camera.y += (clampedY - camera.y) * Math.min(1, 8.5 * dt);
  } else if (camRm) {
    // Fighting / Boss / Puzzle Chamber: smoothly center & zoom out to reveal the FULL arena!
    const targetCamX = camRm.x0 + camRm.w / 2;
    camera.x += (targetCamX - camera.x) * Math.min(1, 7.0 * dt);
    camera.y += (H / 2 - camera.y) * Math.min(1, 7.0 * dt);
  }

  updateHUD();
}

// =========================================================================
// HUD Sync
// =========================================================================
function updateHUD() {
  if (!player) return;
  hpText.textContent = `${Math.ceil(player.hp)} / ${player.maxHp}`;
  hpBarFill.style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
  coinText.textContent = `${GAME_TEXT.ammoLabel}: ${player.coins}`;

  for (let i = 0; i < 3; i++) {
    const fill = Math.max(0, Math.min(1, player.stamina - i));
    stamEls[i].style.width = `${fill * 100}%`;
  }

  const lvl = getCurrentLevel();
  const kind = getWaveKind();

  if (bankPill) {
    bankPill.textContent = `${progression.bankP.toLocaleString()} ${GAME_TEXT.currency}`;
  }

  const totalRooms = getLevelRooms(lvl).length;
  if (mapPill && currentMap) {
    mapPill.textContent = `${currentMap.shortName} | RM ${currentRoomIndex + 1}/${totalRooms}`;
    mapPill.style.borderColor = currentMap.accent;
    mapPill.style.color = currentMap.badgeText;
  }

  const atTerminal = isPlayerAtHellevatorTerminal();
  if (shopOpenBtn) {
    shopOpenBtn.classList.toggle("locked-spot", !atTerminal);
    shopOpenBtn.classList.toggle("at-terminal", atTerminal);
    shopOpenBtn.textContent = atTerminal ? GAME_TEXT.shopBtnOpen : GAME_TEXT.shopBtnLocked;
    shopOpenBtn.title = atTerminal
      ? "Open Weapon Shop (Hotkey: T)"
      : "Stand at the Entry or Exit Lobby Terminal to open Shop [T]";
  }
  const miniShopEl = document.getElementById("mini-shop-btn");
  if (miniShopEl) {
    miniShopEl.style.opacity = atTerminal ? "1" : "0.35";
    miniShopEl.style.borderColor = atTerminal ? "#fde047" : "rgba(255,255,255,0.18)";
  }

  wavePill.classList.toggle("wave-badge-boss", kind === "boss");
  wavePill.classList.toggle("wave-badge-puzzle", kind === "puzzle");
  wavePill.textContent = `${lvl.code}: ${lvl.name}`;

  if (worldRooms[currentRoomIndex] && worldRooms[currentRoomIndex].kind === "earthmover_titan") {
    enemiesPill.textContent = "[TITAN_ROOM]";
    enemiesPill.style.borderColor = "#ef4444";
    enemiesPill.style.color = "#fca5a5";
  } else if (hellevator) {
    enemiesPill.textContent = hellevator.freefallActive
      ? `DROP ${hellevator.freefallTimer.toFixed(1)}s`
      : hellevator.phase === "start"
        ? GAME_TEXT.lobbyDrop
        : GAME_TEXT.lobbyExit;
    enemiesPill.style.borderColor = "#fde047";
    enemiesPill.style.color = "#fef08a";
  } else if (walkArea) {
    enemiesPill.textContent = GAME_TEXT.walkingStatus;
    enemiesPill.style.borderColor = "#4ade80";
    enemiesPill.style.color = "#86efac";
  } else if (arenaExitOpen) {
    enemiesPill.textContent = isFinalRoomOfLevel() ? GAME_TEXT.exitLobby : GAME_TEXT.exitOpen;
    enemiesPill.style.borderColor = isFinalRoomOfLevel() ? "#fde047" : "#4ade80";
    enemiesPill.style.color = isFinalRoomOfLevel() ? "#fef08a" : "#86efac";
  } else if (puzzle) {
    enemiesPill.textContent = puzzle.solved ? "[PUZZLE_SOLVED]" : "[PUZZLE_ACTIVE]";
    enemiesPill.style.borderColor = "#38bdf8";
    enemiesPill.style.color = "#bae6fd";
  } else {
    enemiesPill.textContent = `${GAME_TEXT.hostilesLabel}: ${enemies.length + spawners.length}`;
    enemiesPill.style.borderColor = "#3f3f46";
    enemiesPill.style.color = "#f4f4f5";
  }

  syncWeaponCardsUI();

  if (whiplash && armWhiplashBtn && whiplashStatusEl) {
    const isActive = whiplash.mode !== "idle";
    const isCd = !isActive && whiplash.cd > 0;
    armWhiplashBtn.classList.toggle("active", isActive);
    armWhiplashBtn.classList.toggle("cooldown", isCd);
    whiplashStatusEl.textContent =
      whiplash.mode === "reeling_enemy"
        ? "PULLING!"
        : whiplash.mode === "reeling_player"
          ? "ZIPPING!"
          : isActive
            ? "LAUNCHED"
            : isCd
              ? "RELOAD"
              : "READY";
  }

  if (tSlamBtn && player) {
    tSlamBtn.textContent = player.onGround ? "SLIDE" : "SLAM";
  }

  const miniHpEl = document.getElementById("mini-hp-pill");
  const miniWaveEl = document.getElementById("mini-wave-pill");
  if (miniHpEl) miniHpEl.textContent = `HP ${Math.ceil(player.hp)}`;
  if (miniWaveEl) miniWaveEl.textContent = getCurrentLevel().code;

  const rank = getCurrentRank();
  styleRankEl.textContent = rank.label;
  styleRankEl.style.color = rank.color;
  styleScoreEl.textContent = `${Math.floor(stylePoints)} ${GAME_TEXT.scoreUnit}`;
}

// =========================================================================
// Rendering
// =========================================================================
function draw() {
  ctx.save();
  if (screenShake > 0) {
    const m = screenShake * 24;
    ctx.translate((Math.random() - 0.5) * m, (Math.random() - 0.5) * m);
  }

  const mp = currentMap || ARENA_MAPS[0];
  // Clean white backdrop for white_template, solid black for dark themes
  ctx.fillStyle = mp.theme === "white_template" ? "#ffffff" : "#000000";
  ctx.fillRect(0, 0, W, H);

  // Apply Dynamic Camera Transform (Seamless zoom & pan across the entire continuous level!)
  ctx.save();
  if (Math.abs(camera.zoom - 1) > 0.001 || Math.abs(camera.x - W / 2) > 0.5 || Math.abs(camera.y - H / 2) > 0.5) {
    ctx.translate(W / 2, H / 2);
    ctx.scale(camera.zoom, camera.zoom);
    ctx.translate(-camera.x, -camera.y);
  }

  const startHv = worldRooms[0];
  const inStartFreefall = Boolean(startHv && startHv.kind === "hellevator_start" && startHv.freefallActive);

  const inTitanOnlyDraw = Boolean(startHv && startHv.kind === "earthmover_titan");
  if (inTitanOnlyDraw) {
    drawColossalEarthmoverOnly(startHv);
  } else if (inStartFreefall) {
    // 5-Second Freefall Shaft (Exact 88px Exit Hellevator width!)
    drawHellevatorFreefall(startHv);
  } else if (worldRooms.length > 0) {
    const halfViewW = (W / 2) / camera.zoom + 160;
    const halfViewH = (H / 2) / camera.zoom + 160;
    const viewL = camera.x - halfViewW;
    const viewR = camera.x + halfViewW;
    const viewT = camera.y - halfViewH;
    const viewB = camera.y + halfViewH;

    // Draw every visible room in one seamless continuous map!
    for (let ri = 0; ri < worldRooms.length; ri++) {
      const rm = worldRooms[ri];
      if (!rm) continue;
      if (rm.x1 < viewL || rm.x0 > viewR) continue;
      const rmTop = rm.kind === "hellevator_start" ? rm.ceilingY - 180 : 0;
      const rmBot = rm.kind === "hellevator_start" ? 260 : H + 160;
      if (rmBot < viewT || rmTop > viewB) continue;

      if (rm.kind === "hellevator_start" || rm.kind === "hellevator_end") {
        drawHellevatorChamber(mp, rm);
      } else if (rm.kind === "walk") {
        ctx.save();
        ctx.translate(rm.x0, 0);
        ctx.beginPath();
        ctx.rect(0, 0, rm.w, H);
        ctx.clip();

        const pr = rm.preset || HALLWAY_PRESETS.intake_duct;
        const skyG = ctx.createLinearGradient(0, 0, 0, H);
        skyG.addColorStop(0, pr.skyTop);
        skyG.addColorStop(0.65, pr.skyMid);
        skyG.addColorStop(1, pr.skyBot);
        ctx.fillStyle = skyG;
        ctx.fillRect(0, 0, rm.w, H);

        drawWalkingAreaBackdrop(mp, rm);

        ctx.strokeStyle = pr.grid;
        ctx.lineWidth = 1;
        for (let gx = 0; gx <= rm.w; gx += 48) {
          ctx.beginPath();
          ctx.moveTo(gx, rm.ceilingY);
          ctx.lineTo(gx, FLOOR_Y);
          ctx.stroke();
        }
        for (let gy = rm.ceilingY; gy <= FLOOR_Y; gy += 48) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(rm.w, gy);
          ctx.stroke();
        }

        drawWalkingAreaForeground(mp, rm);
        if (chuteDropAnim > 0 && rm.hasDropChute) {
          drawOverheadDropChute(rm.localDropChuteX || 122, pr.isOutside ? 0 : rm.ceilingY);
        }
        ctx.restore();
      } else if (wave25 && ri === currentRoomIndex) {
        drawWave25Box();
      } else {
        // Combat, Boss, or Puzzle Chamber
        ctx.save();
        ctx.translate(rm.x0, 0);
        ctx.beginPath();
        ctx.rect(0, 0, rm.w, H);
        ctx.clip();

        const usedCustomBg = drawCustomBackground(rm, mp);
        if (!usedCustomBg) {
          const skyG = ctx.createLinearGradient(0, 0, 0, H);
          if (rm.kind === "puzzle") {
            skyG.addColorStop(0, "#08121f");
            skyG.addColorStop(0.65, "#0c1d30");
            skyG.addColorStop(1, "#10283d");
          } else {
            skyG.addColorStop(0, mp.skyTop);
            skyG.addColorStop(0.65, mp.skyMid);
            skyG.addColorStop(1, mp.skyBot);
          }
          ctx.fillStyle = skyG;
          ctx.fillRect(0, 0, rm.w, H);

          if (rm.outsideEarthmover) {
            drawEarthmoverOutsideBackdrop();
            drawArenaLayoutDetails(mp, rm.layout);
          } else {
            drawMapBackdrop(mp, rm.kind);
            drawArenaLayoutDetails(mp, rm.layout);
          }
        }

        // Arena Grid Lines
        ctx.strokeStyle = rm.kind === "puzzle" ? "rgba(56, 189, 248, 0.1)" : mp.gridColor;
        ctx.lineWidth = 1;
        for (let gx = 0; gx <= rm.w; gx += 48) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, FLOOR_Y);
          ctx.stroke();
        }
        for (let gy = 0; gy <= FLOOR_Y; gy += 48) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(rm.w, gy);
          ctx.stroke();
        }

        // Main Floor (Supports Flat, Elevated Tiers & Sloped Ramp Floor Segments!)
        const floorTrimCol = rm.kind === "puzzle" ? "#38bdf8" : rm.kind === "boss" ? "#ef4444" : mp.floorTrim;
        if (rm.floorSegments && rm.floorSegments.length > 0) {
          // Base sub-floor
          ctx.fillStyle = mp.floorColor;
          ctx.fillRect(0, FLOOR_Y, rm.w, H - FLOOR_Y);
          rm.floorSegments.forEach((seg, sIdx) => {
            const isSel = editorState.open && rm.idx === currentRoomIndex && editorState.selectedSeg === sIdx;
            ctx.beginPath();
            ctx.moveTo(seg.x, seg.yStart);
            ctx.lineTo(seg.x + seg.w, seg.yEnd);
            ctx.lineTo(seg.x + seg.w, H);
            ctx.lineTo(seg.x, H);
            ctx.closePath();
            ctx.fillStyle = isSel ? "#1e293b" : mp.floorColor;
            ctx.fill();

            // Subtle structural border between floor segments
            ctx.strokeStyle = isSel ? "#38bdf8" : "rgba(148, 163, 184, 0.28)";
            ctx.lineWidth = isSel ? 2 : 1;
            ctx.stroke();

            // Bold top walking surface trim
            ctx.beginPath();
            ctx.moveTo(seg.x, seg.yStart);
            ctx.lineTo(seg.x + seg.w, seg.yEnd);
            ctx.strokeStyle = isSel ? "#0ea5e9" : floorTrimCol;
            ctx.lineWidth = isSel ? 4.5 : 3.5;
            ctx.stroke();
          });
        } else {
          ctx.fillStyle = mp.floorColor;
          ctx.fillRect(0, FLOOR_Y, rm.w, H - FLOOR_Y);
          ctx.fillStyle = floorTrimCol;
          ctx.fillRect(0, FLOOR_Y, rm.w, 3);
        }
        if (rm.localHazardFloorZones && rm.localHazardFloorZones.length > 0) {
          drawHazardFloorZones(rm.w, rm.localHazardFloorZones);
        }

        // Platforms belonging to this room (rendered in local coordinates)
        rm.platforms.forEach((pl) => {
          const lx = pl.x - rm.x0;
          ctx.fillStyle = mp.platFill;
          ctx.fillRect(lx, pl.y, pl.w, pl.h);
          ctx.fillStyle = pl.moveAxis ? "#facc15" : mp.platTrim;
          ctx.fillRect(lx, pl.y, pl.w, 3);
          if (pl.moveAxis) {
            ctx.fillStyle = "rgba(250, 204, 21, 0.65)";
            ctx.fillRect(lx + pl.w / 2 - 10, pl.y + 6, 20, 3);
          }
        });

        // Physical Left & Right Blast Doors
        drawArenaDoors(mp, rm);
        if (chuteDropAnim > 0 && rm.hasDropChute) {
          drawOverheadDropChute(rm.localDropChuteX, 0);
        }
        ctx.restore();
      }
    }
  } else {
    // Title screen static backdrop before level starts
    const skyG = ctx.createLinearGradient(0, 0, 0, H);
    skyG.addColorStop(0, mp.skyTop);
    skyG.addColorStop(0.65, mp.skyMid);
    skyG.addColorStop(1, mp.skyBot);
    ctx.fillStyle = skyG;
    ctx.fillRect(0, 0, W, H);
    drawMapBackdrop(mp, "combat");
    ctx.fillStyle = mp.floorColor;
    ctx.fillRect(0, FLOOR_Y, W, H - FLOOR_Y);
    ctx.fillStyle = mp.floorTrim;
    ctx.fillRect(0, FLOOR_Y, W, 3);
  }

  // Green Whiplash Hookpoint Orbs
  if (!inStartFreefall) drawHookpoints();

  // Puzzle Arena Elements
  if (puzzle) drawPuzzleElements();

  // Afterimages
  ghosts.forEach((g) => {
    ctx.save();
    ctx.globalAlpha = (g.life / g.maxLife) * 0.45;
    ctx.fillStyle = g.color;
    ctx.fillRect(g.x - g.w / 2, g.y - g.h / 2, g.w, g.h);
    ctx.restore();
  });

  // Spawners
  spawners.forEach((sp) => {
    if (sp.delay > 0) return;
    const t = 1 - sp.telegraph / 0.72;
    ctx.save();
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 2.5;
    ctx.globalAlpha = 0.35 + t * 0.65;
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, 28 * (1 - t * 0.5), 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sp.x, 0);
    ctx.lineTo(sp.x, sp.y);
    ctx.stroke();
    ctx.restore();
  });

  // Shockwaves
  shockwaves.forEach((sw) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, sw.life / sw.maxLife);
    ctx.strokeStyle = sw.color;
    ctx.lineWidth = sw.lineWidth;
    ctx.beginPath();
    ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  });

  // Enemies & Bosses
  enemies.forEach(drawEnemy);

  // Whiplash Cable & Spearhead
  drawWhiplash();

  // Player
  if (player) drawPlayer(player);

  // Coins (with subtle golden chain tether preview when 2+ coins are airborne!)
  if (coins.length >= 2) {
    ctx.save();
    ctx.strokeStyle = "rgba(253, 224, 71, 0.35)";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.lineDashOffset = -globalClock * 60;
    ctx.beginPath();
    ctx.moveTo(coins[0].x, coins[0].y);
    for (let i = 1; i < coins.length; i++) {
      ctx.lineTo(coins[i].x, coins[i].y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }
  coins.forEach((c, idx) => {
    ctx.save();
    ctx.translate(c.x, c.y);
    if (coins.length >= 2) {
      ctx.strokeStyle = "rgba(250, 204, 21, 0.55)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, 12 + Math.sin(globalClock * 10 + idx) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fef9c3";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  });

  // Hitscan Beams
  beams.forEach((b) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, b.life / 0.24);
    ctx.strokeStyle = b.color;
    ctx.lineWidth = b.width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(b.x1, b.y1);
    ctx.lineTo(b.x2, b.y2);
    ctx.stroke();
    ctx.restore();
  });

  // Active Attractor Magnets
  magnets.forEach((mg) => {
    ctx.save();
    ctx.translate(mg.x, mg.y);
    const pulseR = 18 + Math.sin(globalClock * 12) * 4;
    ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, pulseR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#0284c7";
    ctx.fillRect(-5, -5, 10, 10);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(-5, -5, 5, 5);
    ctx.fillStyle = "#e0f2fe";
    ctx.fillRect(0, 0, 5, 5);
    ctx.restore();
  });

  // Active JumpStart Electric Cable & Charge Ring
  if (jumpstartCable && jumpstartCable.enemy && !jumpstartCable.enemy.dead && player) {
    const je = jumpstartCable.enemy;
    const pct = Math.min(1, jumpstartCable.charge);
    ctx.save();
    ctx.strokeStyle = pct > 0.7 ? "#fde047" : "#38bdf8";
    ctx.lineWidth = 3 + pct * 3;
    ctx.beginPath();
    ctx.moveTo(player.x, player.y - 4);
    const midX = (player.x + je.x) / 2 + (Math.random() - 0.5) * (18 + pct * 18);
    const midY = (player.y + je.y) / 2 + (Math.random() - 0.5) * (18 + pct * 18);
    ctx.quadraticCurveTo(midX, midY, je.x, je.y);
    ctx.stroke();

    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(je.x, je.y, Math.max(je.w, je.h) * 0.65, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct);
    ctx.stroke();
    ctx.restore();
  }

  // Active Embedded Screwdriver Drills (spinning emerald cone on enemies!)
  activeDrills.forEach((dr) => {
    if (!dr.enemy || dr.enemy.dead) return;
    ctx.save();
    ctx.translate(dr.enemy.x, dr.enemy.y);
    ctx.rotate(globalClock * 26);
    ctx.fillStyle = "#4ade80";
    ctx.strokeStyle = "#052e16";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(16, 0);
    ctx.lineTo(-8, -7);
    ctx.lineTo(-8, 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  // Projectiles
  projectiles.forEach((pr) => {
    if (pr.kind === "chainsaw" && player) {
      // Draw metallic tether chain from V1 to Chainsaw!
      ctx.save();
      ctx.strokeStyle = pr.punchedCount > 0 ? "#fde047" : "#94a3b8";
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(player.x, player.y - 4);
      ctx.lineTo(pr.x, pr.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
    ctx.save();
    ctx.translate(pr.x, pr.y);
    if (pr.kind === "saw" || pr.kind === "sawblade" || pr.kind === "chainsaw") {
      ctx.rotate(globalClock * (pr.kind === "chainsaw" ? 28 : 18));
      ctx.fillStyle = pr.color;
      const teeth = pr.kind === "chainsaw" ? 8 : 6;
      for (let i = 0; i < teeth; i++) {
        ctx.rotate((Math.PI * 2) / teeth);
        ctx.beginPath();
        ctx.moveTo(0, -pr.r - 5);
        ctx.lineTo(5, -4);
        ctx.lineTo(-5, -4);
        ctx.closePath();
        ctx.fill();
      }
    }
    if (pr.kind === "drill_shot") {
      ctx.rotate(Math.atan2(pr.vy, pr.vx));
      ctx.fillStyle = "#4ade80";
      ctx.beginPath();
      ctx.moveTo(14, 0);
      ctx.lineTo(-10, -7);
      ctx.lineTo(-10, 7);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    } else if (pr.kind === "music_note") {
      ctx.fillStyle = pr.parried ? "#fde047" : "#fef08a";
      ctx.font = '900 22px "Segoe UI", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("N", 0, 1);
    } else {
      ctx.fillStyle = pr.color;
      ctx.beginPath();
      ctx.arc(0, 0, pr.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = pr.parried ? 2.5 : 1.5;
      ctx.stroke();
    }
    ctx.restore();
  });

  // Wave 25 Gaster Blasters & Boss Hazard Beams (Maurice Laser / Earthmover Lance & Sky Strikes)
  if (wave25) drawWave25Blasters();
  if (hazardBeams.length > 0) drawHazardBeams();

  // Particles
  particles.forEach((pt) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
    ctx.restore();
  });

  // Floating Texts
  floatingTexts.forEach((ft) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
    ctx.font = `900 ${ft.size}px "Segoe UI", sans-serif`;
    ctx.textAlign = "center";
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 3.5;
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  });

  // Restore Camera Transform before drawing Screen-Space HUD Bars & Banners
  ctx.restore();

  // Boss HP Bar, Puzzle Objective Strip & Training Tutorial Bar
  drawBossBar();
  drawPuzzleObjectiveBar();
  drawTutorialBar();
  drawStyleFeed();
  drawCheatWatermark();

  // Wave Banner
  if (bannerTimer > 0 && bannerText) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, bannerTimer * 1.4);
    ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
    ctx.fillRect(0, 102, W, 68);
    ctx.textAlign = "center";
    ctx.font = '900 30px "Segoe UI", sans-serif';
    ctx.fillStyle = "#fde047";
    ctx.fillText(bannerText, W / 2, 132);
    if (bannerSub) {
      ctx.font = '700 13px "Segoe UI", sans-serif';
      ctx.fillStyle = "#fca5a5";
      ctx.fillText(bannerSub, W / 2, 155);
    }
    ctx.restore();
  }

  if (parryFlash > 0) {
    ctx.fillStyle = `rgba(250, 204, 21, ${parryFlash * 0.7})`;
    ctx.fillRect(0, 0, W, H);
  }
  if (hurtFlash > 0) {
    ctx.fillStyle = `rgba(220, 38, 38, ${hurtFlash * 0.65})`;
    ctx.fillRect(0, 0, W, H);
  }
  if (mapFlashTimer > 0) {
    ctx.save();
    ctx.globalAlpha = Math.min(0.45, mapFlashTimer);
    ctx.fillStyle = mapFlashColor;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  ctx.restore();
}

function drawWalkingAreaBackdrop(mp, wa = walkArea) {
  if (!wa) return;
  const pr = wa.preset || HALLWAY_PRESETS.intake_duct;
  const cw = wa.width;
  const ceilY = wa.ceilingY;
  const step = pr.bayStep || 210;
  ctx.save();

  if (pr.isOutside) {
    drawEarthmoverOutsideBackdrop(cw);
    ctx.restore();
    return;
  }

  if (pr.isWhiteTemplate) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, ceilY, cw, FLOOR_Y - ceilY);
    ctx.strokeStyle = "rgba(15, 23, 42, 0.12)";
    ctx.lineWidth = 2;
    for (let bx = 0; bx <= cw; bx += step) {
      ctx.beginPath();
      ctx.moveTo(bx, ceilY);
      ctx.lineTo(bx, FLOOR_Y);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  // Cold riveted background steel plating & horizontal industrial conduit pipes
  ctx.fillStyle = pr.wallPlate;
  ctx.fillRect(0, ceilY, cw, FLOOR_Y - ceilY);

  // Horizontal overhead conduit pipe runs (sterile metallic grays)
  ctx.fillStyle = "#1f2228";
  ctx.fillRect(0, ceilY + 14, cw, 11);
  ctx.fillStyle = "#2b2f38";
  ctx.fillRect(0, ceilY + 14, cw, 2);
  ctx.fillStyle = "#191c21";
  ctx.fillRect(0, ceilY + 32, cw, 6);
  ctx.fillStyle = "#181a1f";
  ctx.fillRect(0, FLOOR_Y - 42, cw, 8);

  // Repeating cold mechanical bulkhead bays & level-specific lifeless machinery
  let bayNum = 1;
  for (let bx = 70; bx < cw - 40; bx += step) {
    // Heavy riveted I-beam bulkhead
    ctx.fillStyle = pr.bulkhead;
    ctx.fillRect(bx - 18, ceilY, 36, FLOOR_Y - ceilY);
    ctx.fillStyle = "rgba(255, 255, 255, 0.045)";
    ctx.fillRect(bx - 18, ceilY, 3, FLOOR_Y - ceilY);
    ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
    ctx.fillRect(bx + 15, ceilY, 3, FLOOR_Y - ceilY);

    // Rivet bolts along bulkhead
    ctx.fillStyle = "#3f444e";
    for (let ry = ceilY + 26; ry < FLOOR_Y - 24; ry += 48) {
      ctx.fillRect(bx - 12, ry, 3, 3);
      ctx.fillRect(bx + 9, ry, 3, 3);
    }

    // Faded industrial stencil serial number
    ctx.fillStyle = "rgba(148, 163, 184, 0.22)";
    ctx.font = '700 10px "Courier New", monospace';
    ctx.textAlign = "center";
    ctx.fillText(`${pr.prefix}-${String(bayNum).padStart(2, "0")}`, bx, ceilY + 56);

    // Level-distinct lifeless mechanical machinery inside each bay
    const ax = bx + step / 2;
    if (ax < cw - 90) {
      const pType = pr.propType;
      const hallH = FLOOR_Y - ceilY;
      if (pType === "vents") {
        // Cold recessed industrial air-intake grates sized for the shorter hallway
        const vh = Math.min(118, hallH - 86);
        const vy = FLOOR_Y - 46 - vh;
        ctx.fillStyle = "#0d0f12";
        ctx.fillRect(ax - 46, vy, 92, vh);
        ctx.strokeStyle = "#333842";
        ctx.lineWidth = 2;
        ctx.strokeRect(ax - 46, vy, 92, vh);
        ctx.fillStyle = "#1c2026";
        for (let gy = vy + 10; gy < vy + vh - 8; gy += 14) {
          ctx.fillRect(ax - 40, gy, 80, 5.5);
        }
        ctx.fillStyle = bayNum % 3 === 0 ? "rgba(185, 28, 28, 0.55)" : "rgba(100, 116, 139, 0.35)";
        ctx.fillRect(ax + 34, vy - 11, 6, 4);
      } else if (pType === "pistons") {
        // Slow cold hydraulic crusher pistons fitted inside the compact shaft
        const stroke = Math.sin(globalClock * 1.45 + bayNum * 1.3) * 26;
        ctx.fillStyle = "#0c0d10";
        ctx.fillRect(ax - 38, ceilY + 38, 76, hallH - 74);
        ctx.strokeStyle = "#2b2e36";
        ctx.lineWidth = 2;
        ctx.strokeRect(ax - 38, ceilY + 38, 76, hallH - 74);
        const rodLen = Math.max(24, hallH * 0.36 + stroke);
        ctx.fillStyle = "#4b515c";
        ctx.fillRect(ax - 9, ceilY + 40, 18, rodLen);
        ctx.fillStyle = "#262930";
        ctx.fillRect(ax - 30, ceilY + 38 + rodLen, 60, 22);
        ctx.fillStyle = "#52525b";
        ctx.fillRect(ax - 30, ceilY + 56 + rodLen, 60, 4);
      } else if (pType === "turbines") {
        // Slow-turning cold steel ventilation turbines fitted inside the shorter hallway
        const cy = ceilY + hallH * 0.52;
        const rad = Math.min(44, hallH * 0.24);
        ctx.fillStyle = "#090b0e";
        ctx.beginPath();
        ctx.arc(ax, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#333944";
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.save();
        ctx.translate(ax, cy);
        ctx.rotate(globalClock * (0.45 + (bayNum % 2) * 0.25) * (bayNum % 2 === 0 ? 1 : -1));
        ctx.fillStyle = "#272c35";
        for (let f = 0; f < 6; f++) {
          ctx.rotate(Math.PI / 3);
          ctx.fillRect(-4.5, -(rad - 5), 9, rad - 10);
        }
        ctx.fillStyle = "#475569";
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (pType === "cracked_panels") {
        // Lifeless Limbo synthetic concrete panels bolted over dead steel pipes
        const ph = Math.max(80, hallH - 86);
        ctx.fillStyle = "#262c2e";
        ctx.fillRect(ax - 52, ceilY + 46, 104, ph);
        ctx.strokeStyle = "#3b4347";
        ctx.lineWidth = 2;
        ctx.strokeRect(ax - 52, ceilY + 46, 104, ph);
        const cutH = Math.max(46, ph - 44);
        ctx.fillStyle = "#0c0e10";
        ctx.fillRect(ax - 30, ceilY + 68, 60, cutH);
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(ax - 14, ceilY + 68);
        ctx.lineTo(ax - 14, ceilY + 68 + cutH);
        ctx.moveTo(ax + 12, ceilY + 68);
        ctx.lineTo(ax + 12, ceilY + 68 + cutH);
        ctx.stroke();
      } else if (pType === "cables") {
        // Dead server/conduit racks & sagging lifeless black cables
        const rh = Math.min(132, hallH - 84);
        const ry = FLOOR_Y - 44 - rh;
        ctx.fillStyle = "#0e1114";
        ctx.fillRect(ax - 42, ry, 84, rh);
        ctx.strokeStyle = "#2f3640";
        ctx.lineWidth = 1.8;
        ctx.strokeRect(ax - 42, ry, 84, rh);
        for (let sy = ry + 10; sy < ry + rh - 12; sy += 19) {
          ctx.fillStyle = "#1e242b";
          ctx.fillRect(ax - 35, sy, 70, 11);
          ctx.fillStyle = (sy + bayNum) % 38 === 0 ? "rgba(148, 163, 184, 0.45)" : "#0b0e11";
          ctx.fillRect(ax + 24, sy + 3.5, 6, 4);
        }
        ctx.strokeStyle = "#090b0d";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(bx + 14, ceilY + 34);
        ctx.quadraticCurveTo(ax, ceilY + 64 + (bayNum % 2) * 14, bx + step - 14, ceilY + 34);
        ctx.stroke();
      } else if (pType === "coils") {
        // Cold brutalist high-voltage transformer coils & vertical busbars
        ctx.fillStyle = "#101017";
        ctx.fillRect(ax - 44, ceilY + 42, 88, hallH - 80);
        ctx.fillStyle = "#272733";
        ctx.fillRect(ax - 14, ceilY + 48, 28, hallH - 92);
        ctx.fillStyle = "#3f3f4e";
        for (let cy = ceilY + 60; cy < FLOOR_Y - 50; cy += 20) {
          ctx.fillRect(ax - 26, cy, 52, 6.5);
        }
      } else if (pType === "gantry") {
        // Hollow steel truss bracing & suspended empty transit frame
        ctx.strokeStyle = "#2d323d";
        ctx.lineWidth = 3;
        ctx.strokeRect(ax - 55, ceilY + 46, 110, hallH - 86);
        ctx.beginPath();
        ctx.moveTo(ax - 55, ceilY + 46);
        ctx.lineTo(ax + 55, FLOOR_Y - 40);
        ctx.moveTo(ax + 55, ceilY + 46);
        ctx.lineTo(ax - 55, FLOOR_Y - 40);
        ctx.stroke();
      } else if (pType === "gears") {
        // Dead oxidized clockwork gears slowly grinding behind steel bars
        const gy = ceilY + hallH * 0.54;
        const gRad = Math.min(38, hallH * 0.21);
        ctx.save();
        ctx.translate(ax, gy);
        ctx.rotate(globalClock * 0.28 * (bayNum % 2 === 0 ? 1 : -1));
        ctx.strokeStyle = "#3a352c";
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(0, 0, gRad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#443e33";
        for (let t = 0; t < 10; t++) {
          ctx.rotate((Math.PI * 2) / 10);
          ctx.fillRect(-4, -(gRad + 10), 8, 10);
        }
        ctx.restore();
        ctx.fillStyle = "rgba(18, 16, 13, 0.72)";
        for (let gx = ax - 40; gx <= ax + 40; gx += 16) {
          ctx.fillRect(gx, ceilY + 44, 3, hallH - 84);
        }
      } else if (pType === "silo_pipes") {
        // Dusty vertical fuel/sand pressure silos with dead gauges
        ctx.fillStyle = "#11100d";
        ctx.fillRect(ax - 44, ceilY + 40, 88, hallH - 78);
        ctx.fillStyle = "#26231d";
        ctx.fillRect(ax - 30, ceilY + 44, 22, hallH - 86);
        ctx.fillRect(ax + 8, ceilY + 44, 22, hallH - 86);
        ctx.fillStyle = "#44403c";
        ctx.fillRect(ax - 34, FLOOR_Y - 128, 68, 9);
        ctx.fillRect(ax - 34, FLOOR_Y - 84, 68, 9);
      } else if (pType === "hooks") {
        // Lifeless mechanical slaughterhouse tile wall
        ctx.fillStyle = "#0e0e12";
        ctx.fillRect(ax - 50, ceilY + 46, 100, hallH - 86);
        ctx.strokeStyle = "#2e2e36";
        ctx.lineWidth = 2;
        ctx.strokeRect(ax - 50, ceilY + 46, 100, hallH - 86);
        ctx.strokeStyle = "rgba(255,255,255,0.04)";
        ctx.lineWidth = 1;
        for (let ty = ceilY + 72; ty < FLOOR_Y - 40; ty += 26) {
          ctx.beginPath();
          ctx.moveTo(ax - 50, ty);
          ctx.lineTo(ax + 50, ty);
          ctx.stroke();
        }
      } else if (pType === "morgue_cells") {
        // Cold bolted containment drawers / surgical steel lockers
        for (let row = 0; row < 3; row++) {
          const cy = ceilY + 48 + row * 56;
          if (cy + 46 > FLOOR_Y - 40) break;
          ctx.fillStyle = "#1b1e24";
          ctx.fillRect(ax - 44, cy, 88, 44);
          ctx.strokeStyle = "#323741";
          ctx.lineWidth = 1.8;
          ctx.strokeRect(ax - 44, cy, 88, 44);
          ctx.fillStyle = "#525866";
          ctx.fillRect(ax - 12, cy + 19, 24, 5);
        }
      }
    }
    bayNum++;
  }

  // Drifting empty mechanical conveyor hooks along top rail for slaughter_rail hallway
  if (pr.propType === "hooks") {
    ctx.fillStyle = "#27272f";
    ctx.fillRect(0, ceilY + 36, cw, 6);
    const hookOffset = (globalClock * 28) % 160;
    ctx.strokeStyle = "#52525b";
    ctx.lineWidth = 2.5;
    for (let hx = hookOffset; hx < cw; hx += 160) {
      ctx.beginPath();
      ctx.moveTo(hx, ceilY + 42);
      ctx.lineTo(hx, ceilY + 74);
      ctx.arc(hx + 5, ceilY + 79, 5, Math.PI, 0, true);
      ctx.stroke();
    }
  }

  // Cold flickering fluorescent overhead light cones (one lamp occasionally sputters/dims)
  let lampIdx = 0;
  for (let lx = 175; lx < cw - 110; lx += 270) {
    const isFaulty = lampIdx % 3 === 1;
    const flicker = isFaulty
      ? Math.sin(globalClock * 31 + lampIdx * 7) * Math.sin(globalClock * 11) > -0.35
        ? 0.9
        : 0.14
      : 1.0;

    if (flicker > 0.2) {
      const coneGrad = ctx.createLinearGradient(lx, ceilY, lx, FLOOR_Y);
      coneGrad.addColorStop(0, pr.coneColor);
      coneGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.save();
      ctx.globalAlpha = flicker;
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(lx - 24, ceilY);
      ctx.lineTo(lx + 24, ceilY);
      ctx.lineTo(lx + 96, FLOOR_Y);
      ctx.lineTo(lx - 96, FLOOR_Y);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    lampIdx++;
  }

  // Ceiling fill (clean white on white_template, black on dark maps)
  ctx.fillStyle = pr.isWhiteTemplate ? "#f8fafc" : "#000000";
  if (wa.hasDropChute) {
    const cLeft = (wa.localDropChuteX || 122) - 44;
    const cRight = (wa.localDropChuteX || 122) + 44;
    const cW = cRight - cLeft;
    ctx.fillRect(0, 0, cLeft, ceilY);
    ctx.fillRect(cRight, 0, cw - cRight, ceilY);
    ctx.fillStyle = pr.trim;
    ctx.fillRect(0, ceilY - 3, cLeft, 3);
    ctx.fillRect(cRight, ceilY - 3, cw - cRight, 3);

    // Permanent open Hellevator Drop Chute tube directly connecting from Opening Hellevator above!
    ctx.save();
    ctx.beginPath();
    ctx.rect(cLeft, 0, cW, ceilY);
    ctx.clip();
    if (HELLEVATOR_BG_IMG.complete && HELLEVATOR_BG_IMG.naturalWidth > 0) {
      const cOff = -((globalClock * 180) % cW);
      for (let ty = cOff; ty < ceilY + cW; ty += cW) {
        ctx.drawImage(HELLEVATOR_BG_IMG, cLeft, ty, cW, cW);
      }
    } else {
      ctx.fillStyle = "#1c070a";
      ctx.fillRect(cLeft, 0, cW, ceilY);
    }
    ctx.restore();
    const shaftG = ctx.createLinearGradient(0, ceilY, 0, ceilY + 80);
    shaftG.addColorStop(0, "rgba(185, 28, 28, 0.25)");
    shaftG.addColorStop(1, "rgba(239, 68, 68, 0)");
    ctx.fillStyle = shaftG;
    ctx.fillRect(cLeft, ceilY, cW, 80);

    ctx.strokeStyle = "rgba(248, 113, 113, 0.45)";
    ctx.lineWidth = 2.5;
    for (let sy = 12; sy < ceilY; sy += 22) {
      ctx.beginPath();
      ctx.moveTo(cLeft + 6, sy);
      ctx.lineTo(cLeft + 16, sy);
      ctx.moveTo(cRight - 16, sy);
      ctx.lineTo(cRight - 6, sy);
      ctx.stroke();
    }

    ctx.strokeStyle = "#525866";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cLeft, 0);
    ctx.lineTo(cLeft, ceilY);
    ctx.moveTo(cRight, 0);
    ctx.lineTo(cRight, ceilY);
    ctx.stroke();

    // Yellow caution lips on chute opening
    ctx.fillStyle = "#18181b";
    ctx.fillRect(cLeft - 10, ceilY - 8, 10, 10);
    ctx.fillRect(cRight, ceilY - 8, 10, 10);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(cLeft - 8, ceilY - 6, 6, 4);
    ctx.fillRect(cRight + 2, ceilY - 6, 6, 4);
  } else {
    ctx.fillRect(0, 0, cw, ceilY);
    ctx.fillStyle = pr.trim;
    ctx.fillRect(0, ceilY - 3, cw, 3);
  }

  // Recessed Fluorescent Light Strips
  lampIdx = 0;
  for (let lx = 175; lx < cw - 110; lx += 270) {
    const isFaulty = lampIdx % 3 === 1;
    const flicker = isFaulty
      ? Math.sin(globalClock * 31 + lampIdx * 7) * Math.sin(globalClock * 11) > -0.35
        ? 0.9
        : 0.15
      : 1.0;
    ctx.fillStyle = "#1f2329";
    ctx.fillRect(lx - 28, ceilY - 8, 56, 7);
    ctx.save();
    ctx.globalAlpha = flicker;
    ctx.fillStyle = pr.lampColor;
    ctx.fillRect(lx - 22, ceilY - 5, 44, 3.5);
    ctx.restore();
    lampIdx++;
  }

  ctx.restore();
}

function drawWalkingAreaForeground(mp, wa = walkArea) {
  if (!wa) return;
  const pr = wa.preset || HALLWAY_PRESETS.intake_duct;
  const cw = wa.width;
  const info = getUpcomingRoomInfo(wa.nextRoomIdx);
  const pulse = 0.55 + Math.sin(globalClock * 4.5) * 0.25;
  ctx.save();

  // Cold riveted steel grating corridor floor
  ctx.fillStyle = pr.floor;
  ctx.fillRect(0, FLOOR_Y, cw, H - FLOOR_Y);
  ctx.fillStyle = pr.trim;
  ctx.fillRect(0, FLOOR_Y, cw, 3);

  // Industrial floor grate seams
  ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
  for (let fx = 24; fx < cw; fx += 44) {
    ctx.fillRect(fx, FLOOR_Y + 6, 22, 6);
  }
  if (wa.localHazardFloorZones && wa.localHazardFloorZones.length > 0) {
    drawHazardFloorZones(cw, wa.localHazardFloorZones);
  }

  // Muted industrial stencil floor guide arrows
  ctx.strokeStyle = `rgba(148, 163, 184, ${0.18 + pulse * 0.14})`;
  ctx.lineWidth = 2.5;
  const shift = (globalClock * 55) % 96;
  for (let cx = 170 + shift; cx < cw - 150; cx += 96) {
    ctx.beginPath();
    ctx.moveTo(cx - 9, FLOOR_Y - 16);
    ctx.lineTo(cx + 2, FLOOR_Y - 11);
    ctx.lineTo(cx - 9, FLOOR_Y - 6);
    ctx.stroke();
  }

  // Steel catwalk traversal ledges inside corridor
  (wa.localPlatforms || wa.platforms).forEach((pl) => {
    ctx.fillStyle = "#22252c";
    ctx.fillRect(pl.x, pl.y, pl.w, pl.h);
    ctx.fillStyle = "#525866";
    ctx.fillRect(pl.x, pl.y, pl.w, 3);
    // Support brackets under catwalk
    ctx.strokeStyle = "#2d323b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pl.x + 10, pl.y + pl.h);
    ctx.lineTo(pl.x + 10, pl.y + pl.h + 18);
    ctx.moveTo(pl.x + pl.w - 10, pl.y + pl.h);
    ctx.lineTo(pl.x + pl.w - 10, pl.y + pl.h + 18);
    ctx.stroke();
  });

  // Left Wall: Solid bolted steel bulkhead when player dropped in from Overhead Chute (open archway if connected from previous room!)
  if (!wa.hasDropChute) {
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 3;
    ctx.strokeRect(0, FLOOR_Y - 122, 16, 122);
  } else {
    ctx.fillStyle = "#111318";
    ctx.fillRect(0, pr.isOutside ? FLOOR_Y - 68 : wa.ceilingY, 16, pr.isOutside ? 68 : FLOOR_Y - wa.ceilingY);
    ctx.fillStyle = "#2b303a";
    ctx.fillRect(14, pr.isOutside ? FLOOR_Y - 68 : wa.ceilingY, 3, pr.isOutside ? 68 : FLOOR_Y - wa.ceilingY);
  }

  // Mid-Corridor Blood Refill Conduit (omitted in clean empty connecting hallways)
  if (wa.hasTerminal) {
    const tx = wa.localTerminalX !== undefined ? wa.localTerminalX : wa.terminalX;
    ctx.fillStyle = "#1b1e24";
    ctx.fillRect(tx - 32, FLOOR_Y - 86, 64, 86);
    ctx.strokeStyle = wa.terminalUsed ? "#4ade80" : "#64748b";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(tx - 32, FLOOR_Y - 86, 64, 86);

    ctx.fillStyle = wa.terminalUsed ? "rgba(34, 197, 94, 0.2)" : "rgba(220, 38, 38, 0.24)";
    ctx.fillRect(tx - 25, FLOOR_Y - 78, 50, 34);
    ctx.fillStyle = wa.terminalUsed ? "#86efac" : "#fca5a5";
    ctx.font = '900 9.5px "Courier New", monospace';
    ctx.textAlign = "center";
    ctx.fillText(wa.terminalUsed ? "EMPTY" : "+25 HP", tx, FLOOR_Y - 58);
    ctx.fillStyle = "#94a3b8";
    ctx.font = '800 8.5px "Courier New", monospace';
    ctx.fillText("[HEAL_CONDUIT]", tx, FLOOR_Y - 95);
  }

  // Right-End Heavy Mechanical Blast Gate (opens directly into next Fighting Room or Ending Hellevator!)
  const gx = wa.exitX;
  const gateW = 64;
  const gateH = 122;
  const isExitHv = info.kind === "exit";
  const isBossNext = info.kind === "boss";
  const gateTint = isExitHv ? "#facc15" : isBossNext ? "#dc2626" : "#94a3b8";
  const gateGrad = ctx.createLinearGradient(gx - 20, 0, gx + gateW, 0);
  gateGrad.addColorStop(0, "rgba(0, 0, 0, 0)");
  gateGrad.addColorStop(
    0.55,
    isExitHv ? "rgba(250, 204, 21, 0.2)" : isBossNext ? "rgba(185, 28, 28, 0.24)" : "rgba(148, 163, 184, 0.14)"
  );
  gateGrad.addColorStop(
    1,
    isExitHv ? "rgba(250, 204, 21, 0.45)" : isBossNext ? "rgba(220, 38, 38, 0.55)" : "rgba(203, 213, 225, 0.35)"
  );
  ctx.fillStyle = gateGrad;
  ctx.fillRect(gx - 20, FLOOR_Y - gateH, gateW + 20, gateH);

  // Heavy Industrial Door Frame
  ctx.strokeStyle = gateTint;
  ctx.lineWidth = 4;
  ctx.strokeRect(gx, FLOOR_Y - gateH, gateW, gateH);

  // Caution stripes on gate lintel
  ctx.fillStyle = "#181a20";
  ctx.fillRect(gx - 4, FLOOR_Y - gateH - 12, gateW + 8, 12);
  ctx.fillStyle = isExitHv ? "#facc15" : isBossNext ? "#dc2626" : "#a1a1aa";
  for (let sx = gx; sx < gx + gateW - 4; sx += 14) {
    ctx.fillRect(sx, FLOOR_Y - gateH - 10, 7, 8);
  }

  // Cold Overhead Gate Plate
  ctx.fillStyle = "rgba(11, 12, 16, 0.9)";
  ctx.beginPath();
  ctx.roundRect(gx - 95, FLOOR_Y - gateH - 46, 152, 28, 5);
  ctx.fill();
  ctx.strokeStyle = gateTint;
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.fillStyle = isExitHv ? "#fef08a" : isBossNext ? "#fca5a5" : "#e2e8f0";
  ctx.font = '800 11px "Courier New", monospace';
  ctx.textAlign = "center";
  ctx.fillText(
    isExitHv ? "[EXIT_LOBBY]" : isBossNext ? "[BOSS_ROOM]" : "[NEXT_ROOM]",
    gx - 19,
    FLOOR_Y - gateH - 28
  );

  ctx.restore();
}

function drawArenaDoors(mp, rm = null) {
  ctx.save();
  const roomW = rm ? rm.w : W;
  const hasChute = rm ? rm.hasDropChute : roomHasDropChute;
  const leftOpen = rm ? rm.leftDoorAnim : 0;
  const rightOpen = rm ? rm.rightDoorAnim : arenaDoorAnim;
  const rightCleared = rm ? rm.cleared : arenaExitOpen;

  const ent = getDoorRect(rm, "entrance");
  const ext = getDoorRect(rm, "exit");

  // 1. ENTRANCE DOOR (supports custom X/Y or elevated floor height!)
  if (!hasChute) {
    const entW = ent.isCustomPos ? Math.max(44, ent.w) : 18;
    const entX = ent.isCustomPos ? Math.max(0, Math.min(roomW - entW, ent.x)) : ent.x;
    const lShutterH = Math.max(0, ent.h * (1 - leftOpen));

    // Subtle interior portal backdrop when placed inside the room
    if (ent.isCustomPos) {
      ctx.fillStyle = "rgba(14, 165, 233, 0.14)";
      ctx.fillRect(entX, ent.yTop, entW, ent.h);
    }

    if (lShutterH > 1) {
      ctx.fillStyle = "#1b1b24";
      ctx.fillRect(entX, ent.yTop, entW, lShutterH);
      ctx.fillStyle = rm && rm.locked ? "#ef4444" : "#38bdf8";
      ctx.fillRect(entX + 3, ent.yTop + lShutterH - 8, Math.max(6, entW - 6), 4);
    }
    ctx.strokeStyle = rm && rm.locked ? "#ef4444" : "#38bdf8";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(entX, ent.yTop, entW, ent.h);

    // Compact [ENTRANCE] tag when custom/elevated or editor open
    if (ent.isCustomPos || ent.yBot < FLOOR_Y - 4 || editorState.open) {
      ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
      ctx.fillRect(Math.max(2, Math.min(roomW - 56, entX + entW / 2 - 26)), ent.yTop - 20, 52, 16);
      ctx.fillStyle = "#7dd3fc";
      ctx.font = '800 9px "Segoe UI", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText("ENTER", Math.max(28, Math.min(roomW - 30, entX + entW / 2)), ent.yTop - 9);
    }
  } else {
    const cx = rm ? rm.localDropChuteX : outsideEarthmover ? 66 : 96;
    ctx.fillStyle = "rgba(18, 6, 9, 0.72)";
    ctx.fillRect(cx - 44, 0, 88, 22);
    ctx.strokeStyle = "#525866";
    ctx.lineWidth = 3;
    ctx.strokeRect(cx - 44, 0, 88, 16);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(cx - 50, 10, 8, 5);
    ctx.fillRect(cx + 42, 10, 8, 5);
  }

  // 2. EXIT DOOR (supports custom X/Y anywhere in the room or elevated on either wall!)
  const extW = ext.isCustomPos ? Math.max(46, ext.w) : ext.w;
  const extX = Math.max(0, Math.min(roomW - extW, ext.x));
  if (rightOpen > 0.05) {
    if (ext.isCustomPos) {
      ctx.fillStyle = `rgba(74, 222, 128, ${0.28 * rightOpen})`;
      ctx.fillRect(extX, ext.yTop, extW, ext.h);
    } else {
      const glow = ctx.createLinearGradient(extX - 34, 0, extX + extW, 0);
      glow.addColorStop(0, "rgba(74, 222, 128, 0)");
      glow.addColorStop(1, `rgba(74, 222, 128, ${0.28 * rightOpen})`);
      ctx.fillStyle = glow;
      ctx.fillRect(extX - 34, ext.yTop, extW + 34, ext.h);
    }
  }

  // Sliding steel blast shutter
  const shutterH = Math.max(0, ext.h * (1 - rightOpen));
  if (shutterH > 1) {
    ctx.fillStyle = "#1c1c24";
    ctx.fillRect(extX, ext.yTop, extW, shutterH);
    ctx.fillStyle = rightCleared ? "#4ade80" : "#ef4444";
    ctx.fillRect(extX + 4, ext.yTop + shutterH - 8, Math.max(6, extW - 8), 4);
  }

  ctx.strokeStyle = rightCleared ? "#4ade80" : "#52525b";
  ctx.lineWidth = 3;
  ctx.strokeRect(extX, ext.yTop, extW, ext.h);

  if (rightCleared && rm && rm.idx === currentRoomIndex) {
    const bob = Math.sin(globalClock * 7) * 5;
    const nextRm = worldRooms[rm.idx + 1];
    const afterNextRm = worldRooms[rm.idx + 2];
    const isHellevator = Boolean(
      (nextRm && nextRm.kind === "hellevator_end") ||
        (nextRm && nextRm.kind === "walk" && afterNextRm && afterNextRm.kind === "hellevator_end")
    );
    const pillW = 114;
    const pillX = Math.max(6, Math.min(roomW - pillW - 6, extX + extW / 2 - pillW / 2));
    const pillY = Math.max(12, ext.yTop - 38 + bob);
    ctx.fillStyle = "rgba(5, 46, 22, 0.9)";
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, 28, 7);
    ctx.fill();
    ctx.strokeStyle = isHellevator ? "#fde047" : "#4ade80";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = isHellevator ? "#fde047" : "#86efac";
    ctx.font = '900 12px "Segoe UI", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(isHellevator ? "[EXIT_LOBBY]" : "[EXIT_OPEN]", pillX + pillW / 2, pillY + 18);
  }

  // 3. LIVE EDITOR DRAG HANDLES OVERLAY (drawn in room-local space when Editor is open)
  if (editorState.open && rm && rm.idx === currentRoomIndex) {
    drawEditorRoomOverlay(rm);
  }
  ctx.restore();
}

function drawOverheadDropChute(cx, topY) {
  ctx.save();
  const alpha = Math.min(1, chuteDropAnim);
  ctx.fillStyle = `rgba(239, 68, 68, ${0.22 * alpha})`;
  ctx.fillRect(cx - 44, topY, 88, 34);
  ctx.strokeStyle = `rgba(250, 204, 21, ${0.7 * alpha})`;
  ctx.lineWidth = 3;
  ctx.strokeRect(cx - 44, topY, 88, 12);
  ctx.restore();
}

function drawHellevatorFreefall(hv) {
  if (!hv) return;
  const lvl = getCurrentLevel();
  const hasImg = Boolean(HELLEVATOR_BG_IMG.complete && HELLEVATOR_BG_IMG.naturalWidth > 0);
  const sL = hv.freefallShaftLeft;
  const sR = hv.freefallShaftRight;
  const sW = sR - sL; // EXACT 88px — identical to the Exit Hellevator shaft width!
  const sMid = (sL + sR) / 2;
  const topY = camera.y - H;
  const botY = camera.y + H;
  const spanH = botY - topY;

  ctx.save();
  // Clip strictly to the 88px vertical shaft (everything outside is pure #000000 black!)
  ctx.save();
  ctx.beginPath();
  ctx.rect(sL, topY, sW, spanH);
  ctx.clip();

  if (hasImg) {
    const tileH = sW;
    const offsetY = -(hv.freefallScroll % tileH);
    for (let ty = topY + offsetY - tileH; ty < botY + tileH; ty += tileH) {
      ctx.drawImage(HELLEVATOR_BG_IMG, sL, ty, sW, tileH);
    }
  } else {
    ctx.fillStyle = "#1a0707";
    ctx.fillRect(sL, topY, sW, spanH);
  }

  // High-speed rushing upward wind streaks inside the 88px shaft
  ctx.strokeStyle = "rgba(255, 220, 220, 0.28)";
  ctx.lineWidth = 1.8;
  for (let i = 0; i < 8; i++) {
    const lx = sL + 10 + ((i * 29) % Math.max(12, sW - 20));
    const len = 28 + (i % 3) * 16;
    const ly = botY - (((hv.freefallScroll * (1.25 + (i % 3) * 0.2) + i * 113) % (spanH + 100)) - 50);
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx, ly + len);
    ctx.stroke();
  }

  // Inner shaft edge shading
  const sideVig = ctx.createLinearGradient(sL, 0, sR, 0);
  sideVig.addColorStop(0, "rgba(0, 0, 0, 0.62)");
  sideVig.addColorStop(0.18, "rgba(0, 0, 0, 0)");
  sideVig.addColorStop(0.82, "rgba(0, 0, 0, 0)");
  sideVig.addColorStop(1, "rgba(0, 0, 0, 0.62)");
  ctx.fillStyle = sideVig;
  ctx.fillRect(sL, topY, sW, spanH);
  ctx.restore();

  // Steel guide rails bordering the 88px freefall shaft against the black void
  ctx.fillStyle = "#160707";
  ctx.fillRect(sL - 8, topY, 8, spanH);
  ctx.fillRect(sR, topY, 8, spanH);
  ctx.strokeStyle = "#525866";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(sL, topY);
  ctx.lineTo(sL, botY);
  ctx.moveTo(sR, topY);
  ctx.lineTo(sR, botY);
  ctx.stroke();

  // Minimal top descent badge above V1
  const badgeY = camera.y - (H / 2) / camera.zoom + 16;
  ctx.fillStyle = "rgba(0, 0, 0, 0.78)";
  ctx.beginPath();
  ctx.roundRect(sMid - 102, badgeY, 204, 38, 7);
  ctx.fill();
  ctx.strokeStyle = "#7f1d1d";
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.font = '900 11px "Courier New", monospace';
  ctx.fillStyle = "#fca5a5";
  ctx.fillText(`${lvl.code} // ${lvl.name}`, sMid, badgeY + 15);
  ctx.font = '800 10px "Courier New", monospace';
  ctx.fillStyle = "#fde047";
  ctx.fillText(`FREEFALL  ${hv.freefallTimer.toFixed(1)}s`, sMid, badgeY + 30);

  // Gentle fade-in at the start of the 5s drop
  const elapsed = hv.freefallDuration - hv.freefallTimer;
  if (elapsed < 0.25) {
    ctx.fillStyle = `rgba(0, 0, 0, ${1 - elapsed / 0.25})`;
    ctx.fillRect(camera.x - W, camera.y - H, W * 2, H * 2);
  }

  ctx.restore();
}

function drawHellevatorChamber(mp, hv = hellevator) {
  if (!hv) return;
  const lvl = getCurrentLevel();
  const isEnd = hv.phase === "end";
  const isStart = !isEnd;
  const training = isTrainingLevel();
  const nearTerm = hellevator === hv && isPlayerAtHellevatorTerminal();
  const hvFloor = hv.floorY !== undefined ? hv.floorY : FLOOR_Y;
  const shaftMid = (hv.shaftLeft + hv.shaftRight) / 2;
  const shaftW = hv.shaftRight - hv.shaftLeft; // Exact 88px drop shaft!
  const hasImg = Boolean(HELLEVATOR_BG_IMG.complete && HELLEVATOR_BG_IMG.naturalWidth > 0);
  const roomW = hv.roomRight - hv.roomLeft;
  const roomH = hvFloor - hv.ceilingY;

  ctx.save();

  // 1. Hellevator Room Backdrop (Uploaded Crimson Shaft Image!)
  ctx.save();
  ctx.beginPath();
  ctx.rect(hv.roomLeft, hv.ceilingY, roomW, roomH);
  ctx.clip();

  if (mp.theme === "white_template") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(hv.roomLeft, hv.ceilingY, roomW, roomH);
    ctx.strokeStyle = "rgba(15, 23, 42, 0.14)";
    ctx.lineWidth = 2;
    ctx.strokeRect(hv.roomLeft + 2, hv.ceilingY + 2, roomW - 4, roomH - 4);
  } else {
    if (hasImg) {
      ctx.drawImage(HELLEVATOR_BG_IMG, hv.roomLeft, hv.ceilingY, roomW, roomH);
    } else {
      ctx.fillStyle = "#180808";
      ctx.fillRect(hv.roomLeft, hv.ceilingY, roomW, roomH);
    }

    const topVig = ctx.createLinearGradient(0, hv.ceilingY, 0, hv.ceilingY + 95);
    topVig.addColorStop(0, "rgba(0, 0, 0, 0.72)");
    topVig.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = topVig;
    ctx.fillRect(hv.roomLeft, hv.ceilingY, roomW, 95);

    const botVig = ctx.createLinearGradient(0, hvFloor - 90, 0, hvFloor);
    botVig.addColorStop(0, "rgba(0, 0, 0, 0)");
    botVig.addColorStop(1, "rgba(0, 0, 0, 0.68)");
    ctx.fillStyle = botVig;
    ctx.fillRect(hv.roomLeft, hvFloor - 90, roomW, 90);
  }

  if (nearTerm) {
    const termGlow = ctx.createRadialGradient(hv.terminalX, hvFloor - 70, 10, hv.terminalX, hvFloor - 70, 135);
    termGlow.addColorStop(0, "rgba(56, 189, 248, 0.24)");
    termGlow.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = termGlow;
    ctx.fillRect(hv.roomLeft, hv.ceilingY, roomW, roomH);
  }
  ctx.restore();

  if (isStart) {
    // OPENING HELLEVATOR: 88px Overhead Entry Chute & Matching 88px Landing Pad!
    const eLeft = hv.entryShaftLeft;
    const eRight = hv.entryShaftRight;
    const eW = eRight - eLeft;
    const eMid = (eLeft + eRight) / 2;
    const chuteTopY = hv.ceilingY - 260;

    ctx.save();
    ctx.beginPath();
    ctx.rect(eLeft, chuteTopY, eW, 260);
    ctx.clip();
    if (hasImg) {
      const cOff = -((globalClock * 180) % eW);
      for (let ty = chuteTopY + cOff; ty < hv.ceilingY + eW; ty += eW) {
        ctx.drawImage(HELLEVATOR_BG_IMG, eLeft, ty, eW, eW);
      }
    } else {
      ctx.fillStyle = "#180608";
      ctx.fillRect(eLeft, chuteTopY, eW, 260);
    }
    ctx.restore();

    const entryGlow = ctx.createLinearGradient(0, hv.ceilingY, 0, hv.ceilingY + 60);
    entryGlow.addColorStop(0, "rgba(185, 28, 28, 0.3)");
    entryGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = entryGlow;
    ctx.fillRect(eLeft, hv.ceilingY, eW, 60);

    ctx.strokeStyle = "#525866";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(eLeft, chuteTopY);
    ctx.lineTo(eLeft, hv.ceilingY);
    ctx.moveTo(eRight, chuteTopY);
    ctx.lineTo(eRight, hv.ceilingY);
    ctx.stroke();

    ctx.fillStyle = "#18181b";
    ctx.fillRect(eLeft - 10, hv.ceilingY - 8, eW + 20, 10);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(eLeft - 8, hv.ceilingY - 6, 8, 4);
    ctx.fillRect(eRight, hv.ceilingY - 6, 8, 4);

    ctx.fillStyle = "rgba(15, 15, 20, 0.9)";
    ctx.fillRect(eMid - 42, hvFloor - 118, 84, 28);
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(eMid - 42, hvFloor - 118, 84, 28);
    ctx.fillStyle = "#fca5a5";
    ctx.font = '900 11px "Courier New", monospace';
    ctx.textAlign = "center";
    ctx.fillText(lvl.code, eMid, hvFloor - 100);
  } else {
    // ENDING HELLEVATOR: Open Left Archway seamlessly connected to final room!
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 3;
    ctx.strokeRect(hv.roomLeft, hvFloor - 122, 16, 122);
    ctx.fillStyle = "#18181f";
    ctx.fillRect(hv.roomLeft + 14, hvFloor - 166, 88, 24);
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(hv.roomLeft + 14, hvFloor - 166, 88, 24);
    ctx.fillStyle = "#86efac";
    ctx.font = '900 10.5px "Courier New", monospace';
    ctx.textAlign = "center";
    ctx.fillText("CLEAR", hv.roomLeft + 58, hvFloor - 150);
  }

  // CENTER: HELL TERMINAL WEAPON SHOP KIOSK
  const tx = hv.terminalX;
  ctx.fillStyle = "#11131a";
  ctx.fillRect(tx - 44, hvFloor - 16, 88, 16);
  ctx.fillStyle = "#1b2230";
  ctx.fillRect(tx - 38, hvFloor - 114, 76, 98);
  ctx.strokeStyle = training ? "#52525b" : nearTerm ? "#fde047" : "#38bdf8";
  ctx.lineWidth = nearTerm ? 3.5 : 2.5;
  if (nearTerm) {
    ctx.shadowColor = "#38bdf8";
    ctx.shadowBlur = 18;
  }
  ctx.strokeRect(tx - 38, hvFloor - 114, 76, 98);
  ctx.shadowBlur = 0;

  ctx.fillStyle = training
    ? "rgba(82, 82, 91, 0.2)"
    : nearTerm
      ? "rgba(56, 189, 248, 0.34)"
      : "rgba(56, 189, 248, 0.18)";
  ctx.fillRect(tx - 30, hvFloor - 104, 60, 44);
  ctx.strokeStyle = training ? "#71717a" : "#7dd3fc";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(tx - 30, hvFloor - 104, 60, 44);
  ctx.fillStyle = training ? "#a1a1aa" : "#e0f2fe";
  ctx.font = '900 10px "Courier New", monospace';
  ctx.textAlign = "center";
  ctx.fillText(training ? "OFFLINE" : "[TERMINAL]", tx, hvFloor - 86);
  ctx.fillStyle = training ? "#71717a" : "#fde047";
  ctx.font = '900 9px "Courier New", monospace';
  ctx.fillText(training ? "OFFLINE" : "[SHOP_LABEL]", tx, hvFloor - 70);
  ctx.fillStyle = "#273040";
  ctx.fillRect(tx - 32, hvFloor - 52, 64, 10);
  ctx.fillStyle = training ? "#52525b" : nearTerm ? "#4ade80" : "#38bdf8";
  ctx.fillRect(tx - 24, hvFloor - 34, 48, 6);

  if (!training) {
    const promptBob = Math.sin(globalClock * 6) * 4;
    ctx.fillStyle = nearTerm ? "rgba(2, 132, 199, 0.92)" : "rgba(15, 23, 42, 0.82)";
    ctx.beginPath();
    ctx.roundRect(tx - 74, hvFloor - 152 + promptBob, 148, 26, 7);
    ctx.fill();
    ctx.strokeStyle = nearTerm ? "#fde047" : "#38bdf8";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = nearTerm ? "#fef08a" : "#bae6fd";
    ctx.font = '900 10.5px "Courier New", monospace';
    ctx.fillText(nearTerm ? "PRESS [T] [SHOP]" : "[SHOP] [T]", tx, hvFloor - 135 + promptBob);
  }

  // RIGHT: 88px DROP CHUTE (Physically connects down to Room 1 for Opening Hellevator!)
  const shaftCol = isEnd ? "#facc15" : "#ef4444";
  const shaftGlow = isEnd ? "rgba(250, 204, 21, 0.24)" : "rgba(239, 68, 68, 0.26)";
  const chuteBottomY = isStart ? 6 : H + 160;
  const chuteH = Math.max(40, chuteBottomY - hvFloor);

  ctx.save();
  ctx.beginPath();
  ctx.rect(hv.shaftLeft, hvFloor, shaftW, chuteH);
  ctx.clip();
  if (hasImg) {
    const scrollSpd = hv.dropping ? 760 : 180;
    const dOff = -((globalClock * scrollSpd) % shaftW);
    for (let ty = hvFloor + dOff; ty < chuteBottomY + shaftW; ty += shaftW) {
      ctx.drawImage(HELLEVATOR_BG_IMG, hv.shaftLeft, ty, shaftW, shaftW);
    }
  } else {
    ctx.fillStyle = "#180608";
    ctx.fillRect(hv.shaftLeft, hvFloor, shaftW, chuteH);
  }
  ctx.restore();

  ctx.strokeStyle = "#525866";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(hv.shaftLeft, hvFloor);
  ctx.lineTo(hv.shaftLeft, chuteBottomY);
  ctx.moveTo(hv.shaftRight, hvFloor);
  ctx.lineTo(hv.shaftRight, chuteBottomY);
  ctx.stroke();

  const colGrad = ctx.createLinearGradient(0, hvFloor - 120, 0, hvFloor);
  colGrad.addColorStop(0, "rgba(0, 0, 0, 0)");
  colGrad.addColorStop(1, shaftGlow);
  ctx.fillStyle = colGrad;
  ctx.fillRect(hv.shaftLeft, hvFloor - 120, shaftW, 120);

  ctx.strokeStyle = shaftCol;
  ctx.lineWidth = 3;
  const chevShift = (globalClock * 55) % 28;
  for (let k = 0; k < 3; k++) {
    const cy = hvFloor - 96 + k * 28 + chevShift;
    ctx.globalAlpha = Math.max(0.15, 1 - (cy - (hvFloor - 96)) / 90);
    ctx.beginPath();
    ctx.moveTo(shaftMid - 14, cy - 7);
    ctx.lineTo(shaftMid, cy + 5);
    ctx.lineTo(shaftMid + 14, cy - 7);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = "rgba(9, 9, 13, 0.92)";
  ctx.beginPath();
  ctx.roundRect(shaftMid - 42, hvFloor - 142, 84, 24, 5);
  ctx.fill();
  ctx.strokeStyle = shaftCol;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = isEnd ? "#fef08a" : "#fca5a5";
  ctx.font = '900 10px "Courier New", monospace';
  ctx.textAlign = "center";
  ctx.fillText(isEnd ? "[EXIT]" : "[DROP]", shaftMid, hvFloor - 126);

  // SOLID FLOOR SLAB (18px thick)
  const slabH = 18;
  ctx.fillStyle = "#181a20";
  ctx.fillRect(hv.roomLeft, hvFloor, hv.shaftLeft - hv.roomLeft, slabH);
  ctx.fillRect(hv.shaftRight, hvFloor, hv.roomRight - hv.shaftRight, slabH);
  ctx.fillStyle = "#525866";
  ctx.fillRect(hv.roomLeft, hvFloor, hv.shaftLeft - hv.roomLeft, 3);
  ctx.fillRect(hv.shaftRight, hvFloor, hv.roomRight - hv.shaftRight, 3);

  // Explicit 88px Landing Pad on Opening Hellevator floor
  if (isStart) {
    ctx.fillStyle = "#262a34";
    ctx.fillRect(hv.entryShaftLeft, hvFloor - 4, hv.entryShaftRight - hv.entryShaftLeft, 7);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(hv.entryShaftLeft, hvFloor - 4, 12, 3);
    ctx.fillRect(hv.entryShaftRight - 12, hvFloor - 4, 12, 3);
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(hv.entryShaftLeft + 16, hvFloor - 3, hv.entryShaftRight - hv.entryShaftLeft - 32, 2);
  }

  [hv.shaftLeft - 12, hv.shaftRight].forEach((ex) => {
    ctx.fillStyle = "#18181b";
    ctx.fillRect(ex, hvFloor - 2, 12, 12);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(ex + 2, hvFloor, 8, 4);
  });

  // Heavy Bunker Frame Border (Ending Hellevator leaves its left doorway open!)
  ctx.strokeStyle = "#3f444f";
  ctx.lineWidth = 5;
  ctx.beginPath();
  if (isStart) {
    ctx.moveTo(hv.roomLeft, hvFloor + slabH);
    ctx.lineTo(hv.roomLeft, hv.ceilingY);
    ctx.lineTo(hv.entryShaftLeft, hv.ceilingY);
    ctx.moveTo(hv.entryShaftRight, hv.ceilingY);
  } else {
    ctx.moveTo(hv.roomLeft, hvFloor - 122);
    ctx.lineTo(hv.roomLeft, hv.ceilingY);
  }
  ctx.lineTo(hv.roomRight, hv.ceilingY);
  ctx.lineTo(hv.roomRight, hvFloor + slabH);
  ctx.stroke();

  // Fade to black only when dropping out the ENDING Hellevator shaft
  if (isEnd && hv.dropping) {
    const pct = Math.min(1, hv.dropTimer / hv.dropDuration);
    ctx.fillStyle = `rgba(0, 0, 0, ${pct * 0.78})`;
    ctx.fillRect(hv.roomLeft - 400, -400, roomW + 800, H + 800);
  }

  ctx.restore();
}

function drawTutorialBar() {
  const rm = getCurrentRoom();
  if (!rm || !rm.tutorialHint || hellevator || walkArea) return;
  const barW = 680;
  const bx = (W - barW) / 2;
  const by = 14;
  ctx.save();
  ctx.fillStyle = "rgba(9, 11, 16, 0.84)";
  ctx.beginPath();
  ctx.roundRect(bx, by, barW, 42, 10);
  ctx.fill();
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.font = '900 12px "Segoe UI", sans-serif';
  ctx.fillStyle = "#fde047";
  ctx.fillText(`0-0 TRAINING // ${rm.title}`, W / 2, by + 16);
  ctx.font = '700 11.5px "Segoe UI", sans-serif';
  ctx.fillStyle = "#f8fafc";
  ctx.fillText(rm.tutorialHint, W / 2, by + 34);
  ctx.restore();
}

function drawHellevatorHUD() {
  if (!hellevator) return;
  const lvl = getCurrentLevel();
  const isEnd = hellevator.phase === "end";
  const nearTerm = isPlayerAtHellevatorTerminal();
  const barW = 540;
  const bx = (W - barW) / 2;
  const by = 14;
  ctx.save();
  ctx.fillStyle = "rgba(9, 11, 16, 0.86)";
  ctx.beginPath();
  ctx.roundRect(bx, by, barW, 44, 10);
  ctx.fill();
  ctx.strokeStyle = nearTerm ? "#fde047" : isEnd ? "#4ade80" : "#ef4444";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.font = '900 12.5px "Segoe UI", sans-serif';
  ctx.fillStyle = isEnd ? "#fde047" : "#fca5a5";
  ctx.fillText(
    isEnd ? `${lvl.code} // ENDING HELLEVATOR` : `${lvl.code}: ${lvl.name} // OPENING HELLEVATOR`,
    W / 2,
    by + 17
  );
  ctx.font = '700 11.5px "Segoe UI", sans-serif';
  ctx.fillStyle = nearTerm ? "#fef08a" : "#e2e8f0";
  ctx.fillText(
    nearTerm
      ? "AT TERMINAL: Press [T] to open Weapon Shop - Or drop down the right shaft"
      : "Stand at the Terminal to open Shop [T] - Step into the right floor shaft to drop",
    W / 2,
    by + 35
  );
  ctx.restore();
}

function drawArenaLayoutDetails(mp, layoutObj = currentArenaLayout) {
  if (!layoutObj || !layoutObj.arch || layoutObj.arch === "none" || mp.theme === "white_template") return;
  const arch = layoutObj.arch;
  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
  ctx.lineWidth = 2;

  if (arch === "twin_towers" || arch === "twin_statue_hall") {
    // Flanking monolithic pillars framing the battle chamber
    ctx.fillRect(68, 80, 44, FLOOR_Y - 80);
    ctx.fillRect(W - 112, 80, 44, FLOOR_Y - 80);
    ctx.strokeRect(68, 80, 44, FLOOR_Y - 80);
    ctx.strokeRect(W - 112, 80, 44, FLOOR_Y - 80);
  } else if (arch === "diagonal_gantry" || arch === "trolley_bridge") {
    // Overhead crane rail & hanging diagonal industrial chains
    ctx.fillStyle = "rgba(39, 39, 42, 0.55)";
    ctx.fillRect(0, 92, W, 12);
    ctx.beginPath();
    for (let x = 140; x < W - 100; x += 220) {
      ctx.moveTo(x, 104);
      ctx.lineTo(x, 260);
    }
    ctx.stroke();
  } else if (arch === "crusher_lifts" || arch === "boss_colosseum") {
    // Vertical hydraulic guide tracks behind moving lifts / colosseum arches
    [185, W - 185].forEach((gx) => {
      ctx.fillRect(gx - 12, 0, 24, FLOOR_Y);
      ctx.strokeRect(gx - 12, 0, 24, FLOOR_Y);
    });
  } else if (arch === "monolith_ring" || arch === "prime_obelisk") {
    // Giant geometric stone/energy halo etched into the back wall
    ctx.strokeStyle = arch === "prime_obelisk" ? "rgba(56, 189, 248, 0.16)" : "rgba(250, 204, 21, 0.14)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(W / 2, 245, 165, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(W / 2, 245, 115, 0, Math.PI * 2);
    ctx.stroke();
  } else if (arch === "bell_tower" || arch === "cathedral_vault") {
    // Tall central cathedral nave spire framing
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 190, FLOOR_Y);
    ctx.lineTo(W / 2 - 190, 140);
    ctx.lineTo(W / 2, 28);
    ctx.lineTo(W / 2 + 190, 140);
    ctx.lineTo(W / 2 + 190, FLOOR_Y);
    ctx.stroke();
  } else if (arch === "highway_deck" || arch === "neon_bridges") {
    // Vertical highway concrete viaduct support columns
    [190, 510, 830].forEach((vx) => {
      ctx.fillRect(vx - 18, 365, 36, FLOOR_Y - 365);
      ctx.strokeRect(vx - 18, 365, 36, FLOOR_Y - 365);
    });
  } else if (arch === "pyramid_center" || arch === "amphitheater") {
    // Stepped architectural background chevron
    ctx.strokeStyle = "rgba(250, 204, 21, 0.14)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(160, FLOOR_Y);
    ctx.lineTo(W / 2, 130);
    ctx.lineTo(W - 160, FLOOR_Y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawWalkingAreaHUD() {
  if (!walkArea) return;
  const info = getUpcomingRoomInfo(walkArea.nextRoomIdx);
  const barW = 470;
  const bx = (W - barW) / 2;
  const by = 14;
  ctx.save();
  ctx.fillStyle = "rgba(9, 11, 16, 0.8)";
  ctx.beginPath();
  ctx.roundRect(bx, by, barW, 42, 10);
  ctx.fill();
  ctx.strokeStyle = info.color;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.font = '900 12.5px "Segoe UI", sans-serif';
  ctx.fillStyle = info.color;
  ctx.fillText(`WALKING AREA // NEXT: ${info.label}`, W / 2, by + 17);
  ctx.font = '700 11.5px "Segoe UI", sans-serif';
  ctx.fillStyle = "#e2e8f0";
  ctx.fillText("Move right through the blast gate to enter the combat chamber", W / 2, by + 34);
  ctx.restore();
}

function drawHazardFloorZones(worldWidth, zonesList = hazardFloorZones) {
  if (!zonesList || zonesList.length === 0) return;
  const pulse = 0.65 + Math.sin(globalClock * 10) * 0.35;
  ctx.save();
  zonesList.forEach((z) => {
    const zw = z.x2 - z.x1;
    // Glowing scorched plasma / electrified hazard surface
    const hGrad = ctx.createLinearGradient(0, FLOOR_Y - 12, 0, H);
    hGrad.addColorStop(0, `rgba(239, 68, 68, ${0.42 + pulse * 0.25})`);
    hGrad.addColorStop(0.25, "#7f1d1d");
    hGrad.addColorStop(0.55, "#dc2626");
    hGrad.addColorStop(1, "#450a0a");
    ctx.fillStyle = hGrad;
    ctx.fillRect(z.x1, FLOOR_Y, zw, H - FLOOR_Y);

    // Rising scorched heat haze above the damaging floor
    const auraGrad = ctx.createLinearGradient(0, FLOOR_Y - 26, 0, FLOOR_Y);
    auraGrad.addColorStop(0, "rgba(239, 68, 68, 0)");
    auraGrad.addColorStop(1, `rgba(249, 115, 22, ${0.32 + pulse * 0.2})`);
    ctx.fillStyle = auraGrad;
    ctx.fillRect(z.x1, FLOOR_Y - 26, zw, 26);

    // Bright incandescent plasma rim
    ctx.fillStyle = "#fde047";
    ctx.fillRect(z.x1, FLOOR_Y - 1, zw, 3.5);

    // Crackling animated electric arcs across the damaging floor!
    ctx.strokeStyle = "#7dd3fc";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let ax = z.x1 + 10; ax < z.x2 - 10; ax += 26) {
      const j1 = Math.sin(globalClock * 26 + ax * 0.13) * 8;
      const j2 = Math.cos(globalClock * 34 + ax * 0.21) * 7;
      ctx.moveTo(ax, FLOOR_Y + 2);
      ctx.lineTo(ax + 12, FLOOR_Y - Math.abs(j1) - 2);
      ctx.lineTo(ax + 24, FLOOR_Y + j2 * 0.35);
    }
    ctx.stroke();

    // Safe-pad caution bumpers on both edges of the hazard floor
    [z.x1 - 8, z.x2].forEach((edgeX) => {
      ctx.fillStyle = "#18181b";
      ctx.fillRect(edgeX, FLOOR_Y - 4, 8, 12);
      ctx.fillStyle = "#facc15";
      ctx.fillRect(edgeX + 1, FLOOR_Y - 3, 6, 4);
    });

    // Subtle warning stencil
    ctx.fillStyle = "rgba(254, 240, 138, 0.72)";
    ctx.font = '900 10.5px "Courier New", monospace';
    ctx.textAlign = "center";
    ctx.fillText("HIGH-VOLTAGE SCORCHED FLOOR - STAY ON PLATFORMS", z.x1 + zw / 2, FLOOR_Y + 24);
  });
  ctx.restore();
}

function drawHazardBeams() {
  hazardBeams.forEach((hb) => {
    ctx.save();
    if (hb.chargeTimer > 0) {
      // Bright warning telegraph column/ray before firing
      const blink = Math.floor(globalClock * 24) % 2 === 0;
      ctx.strokeStyle = blink ? "rgba(125, 211, 252, 0.9)" : "rgba(253, 224, 71, 0.85)";
      ctx.lineWidth = hb.kind === "sky_strike" ? 4 : 3;
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.moveTo(hb.x1, hb.y1);
      ctx.lineTo(hb.x2, hb.y2);
      ctx.stroke();
      ctx.setLineDash([]);
      if (hb.kind === "sky_strike") {
        ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
        ctx.fillRect(hb.x1 - hb.width / 2, 0, hb.width, FLOOR_Y);
        ctx.fillStyle = "#fde047";
        ctx.font = '900 14px "Segoe UI", sans-serif';
        ctx.textAlign = "center";
        ctx.fillText("!", hb.x1, 34);
      }
    } else {
      // Blazing active beam!
      const ratio = Math.max(0.18, hb.fireTimer / 0.42);
      ctx.translate(hb.x1, hb.y1);
      ctx.rotate(hb.ang);
      ctx.fillStyle = hb.color || "#ef4444";
      ctx.globalAlpha = 0.85;
      ctx.fillRect(0, (-hb.width * ratio) / 2 - 6, 1320, hb.width * ratio + 12);
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = 1;
      ctx.fillRect(0, (-hb.width * ratio) / 2 + 3, 1320, Math.max(5, hb.width * ratio - 6));
    }
    ctx.restore();
  });
}

function drawColossalEarthmoverOnly(rm) {
  const groundY = rm.floorY || 3420;
  const deckY = 1940;
  const headFloorY = 640;
  const headCeilY = 230;
  const brainX = 4660;
  const brainY = 420;
  const pulse = 0.65 + Math.sin(globalClock * 3.8) * 0.35;
  const breathe = Math.sin(globalClock * 1.1) * 4;

  ctx.save();

  // Stormy crimson-ash warfront sky
  const sky = ctx.createLinearGradient(0, -300, 0, groundY + 260);
  sky.addColorStop(0, "#060103");
  sky.addColorStop(0.32, "#1c0409");
  sky.addColorStop(0.68, "#3a0812");
  sky.addColorStop(1, "#61131b");
  ctx.fillStyle = sky;
  ctx.fillRect(-1600, -1000, rm.w + 3200, groundY + 1500);

  // Occasional distant storm flash
  if (Math.sin(globalClock * 2.1) * Math.sin(globalClock * 6.7) > 0.935) {
    ctx.fillStyle = "rgba(186, 230, 253, 0.08)";
    ctx.fillRect(-1600, -1000, rm.w + 3200, groundY + 1500);
  }

  // FOUR SKYSCRAPER-SIZED ARMORED LEGS
  const legs = [
    { x: 960, w: 360, front: true },
    { x: 1740, w: 310, front: false },
    { x: 2560, w: 320, front: false },
    { x: 3320, w: 360, front: true },
  ];
  legs.forEach((lg) => {
    ctx.fillStyle = lg.front ? "#14151c" : "#0e0f14";
    ctx.strokeStyle = lg.front ? "#475569" : "#27272a";
    ctx.lineWidth = 4;
    ctx.fillRect(lg.x, deckY + 170, lg.w, groundY - (deckY + 170));
    ctx.strokeRect(lg.x, deckY + 170, lg.w, groundY - (deckY + 170));
    for (let vy = deckY + 320; vy < groundY - 120; vy += 240) {
      ctx.fillStyle = "#1f222b";
      ctx.fillRect(lg.x - 16, vy, lg.w + 32, 34);
      ctx.fillStyle = "rgba(239, 68, 68, 0.3)";
      ctx.fillRect(lg.x + 42, vy + 78, lg.w - 84, 24);
    }
    // Heavy armored foot pad planted into the ground
    ctx.fillStyle = "#1c1d24";
    ctx.fillRect(lg.x - 52, groundY - 54, lg.w + 104, 54);
    ctx.strokeRect(lg.x - 52, groundY - 54, lg.w + 104, 54);
  });

  // COLOSSAL CITY-CARAPACE TORSO
  ctx.fillStyle = "#16171f";
  ctx.strokeStyle = "#52525b";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(960, deckY + 340);
  ctx.lineTo(1080, deckY);
  ctx.lineTo(3760, deckY);
  ctx.lineTo(3920, deckY + 320);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Brutalist City Buildings & Giant Antenna Spires atop Back Deck
  const buildings = [
    { x: 1580, w: 220, h: 270 },
    { x: 1920, w: 290, h: 380 },
    { x: 2360, w: 240, h: 290 },
    { x: 2760, w: 310, h: 420 },
    { x: 3180, w: 230, h: 310 },
  ];
  buildings.forEach((b, idx) => {
    ctx.fillStyle = "#101018";
    ctx.fillRect(b.x, deckY - b.h, b.w, b.h);
    ctx.strokeStyle = "#333645";
    ctx.lineWidth = 3;
    ctx.strokeRect(b.x, deckY - b.h, b.w, b.h);
    ctx.fillStyle = "rgba(248, 113, 113, 0.28)";
    for (let wy = deckY - b.h + 26; wy < deckY - 30; wy += 32) {
      for (let wx = b.x + 24; wx < b.x + b.w - 30; wx += 44) {
        ctx.fillRect(wx, wy, 18, 10);
      }
    }
    const ax = b.x + b.w / 2;
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(ax, deckY - b.h);
    ctx.lineTo(ax, deckY - b.h - 240 - (idx % 2) * 110);
    ctx.stroke();
    ctx.fillStyle = `rgba(56, 189, 248, ${0.45 + pulse * 0.45})`;
    ctx.beginPath();
    ctx.arc(ax, deckY - b.h - 240 - (idx % 2) * 110, 9, 0, Math.PI * 2);
    ctx.fill();
  });

  // TOWERING STEEP ARMORED NECK (Rises 1,300px ABOVE the Back Deck!)
  ctx.fillStyle = "#15161f";
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(3560, deckY + 40);
  ctx.lineTo(4100, headFloorY + 80 + breathe);
  ctx.lineTo(4660, headFloorY + 130 + breathe);
  ctx.lineTo(3920, deckY + 260);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  for (let t = 0.08; t <= 0.92; t += 0.12) {
    const rx = 3560 + (4100 - 3560) * t;
    const ry = deckY + 40 + (headFloorY + 80 - (deckY + 40)) * t;
    ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(rx + 20, ry + 10);
    ctx.lineTo(rx + 330, ry + 90);
    ctx.stroke();
  }

  // COLOSSAL EARTHMOVER HEAD AT THE VERY TOP (Way higher than everything else!)
  ctx.save();
  ctx.translate(0, breathe);
  ctx.fillStyle = "#12131b";
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(4040, headFloorY + 165);
  ctx.lineTo(4120, headCeilY);
  ctx.lineTo(5200, headCeilY + 45);
  ctx.lineTo(5440, headFloorY - 70);
  ctx.lineTo(5240, headFloorY + 150);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 6 Glowing Cyan Optic Eyes on the right front visor
  ctx.fillStyle = `rgba(56, 189, 248, ${0.65 + pulse * 0.35})`;
  ctx.shadowColor = "#38bdf8";
  ctx.shadowBlur = 18;
  [
    [5210, 400], [5255, 414], [5300, 428],
    [5200, 458], [5245, 472], [5290, 486],
  ].forEach(([ex, ey]) => {
    ctx.beginPath();
    ctx.arc(ex, ey, 11, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.shadowBlur = 0;

  // Towering Skull Antenna Crown
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 6;
  [4260, 4490, 4830, 5040].forEach((hx, i) => {
    ctx.beginPath();
    ctx.moveTo(hx, headCeilY + 10);
    ctx.lineTo(hx + (i < 2 ? -40 : 40), headCeilY - 165 - (i % 2) * 60);
    ctx.stroke();
  });

  // Core Silhouette tucked at the very top of the head
  const coreGrad = ctx.createRadialGradient(brainX, brainY, 35, brainX, brainY, 440);
  coreGrad.addColorStop(0, "rgba(185, 28, 28, 0.38)");
  coreGrad.addColorStop(0.7, "rgba(20, 6, 12, 0.88)");
  coreGrad.addColorStop(1, "rgba(10, 4, 8, 0.96)");
  ctx.fillStyle = coreGrad;
  ctx.fillRect(4180, headCeilY + 34, 960, headFloorY - (headCeilY + 34));
  ctx.strokeStyle = "rgba(250, 204, 21, 0.72)";
  ctx.lineWidth = 3.5;
  ctx.strokeRect(4180, headCeilY + 34, 960, headFloorY - (headCeilY + 34));
  ctx.fillStyle = "rgba(185, 28, 28, 0.55)";
  ctx.beginPath();
  ctx.arc(brainX, brainY, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Simple Flat Warfront Ground Plane (No levels/obstacles/enemies yet!)
  ctx.fillStyle = "#180b0e";
  ctx.fillRect(-1600, groundY, rm.w + 3200, 900);
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(-1600, groundY, rm.w + 3200, 4);

  ctx.restore();
}

function drawEarthmoverOutsideBackdrop(spanW = W) {
  const pulse = 0.65 + Math.sin(globalClock * 3.5) * 0.35;
  ctx.save();

  // Open stormy crimson-ash sky with violent clouds
  const stormGrad = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  stormGrad.addColorStop(0, "#0b0204");
  stormGrad.addColorStop(0.42, "#24060c");
  stormGrad.addColorStop(0.8, "#450a14");
  stormGrad.addColorStop(1, "#6b141c");
  ctx.fillStyle = stormGrad;
  ctx.fillRect(0, 0, spanW, FLOOR_Y);

  // Occasional distant lightning flash in storm clouds
  const stormFlash = Math.sin(globalClock * 2.1) * Math.sin(globalClock * 7.3) > 0.92;
  if (stormFlash) {
    ctx.fillStyle = "rgba(186, 230, 253, 0.14)";
    ctx.fillRect(0, 0, spanW, FLOOR_Y);
  }

  // Distant horizon silhouettes of warring Earthmovers
  [150, 440, spanW - 520].forEach((dx, idx) => {
    if (dx < 40 || dx > spanW - 220) return;
    ctx.fillStyle = "rgba(15, 4, 8, 0.62)";
    // Distant 4 legs + arched chassis + tall neck
    ctx.fillRect(dx - 34, FLOOR_Y - 175, 12, 175);
    ctx.fillRect(dx + 22, FLOOR_Y - 175, 12, 175);
    ctx.fillRect(dx - 44, FLOOR_Y - 220, 88, 52);
    // Neck & head
    ctx.beginPath();
    ctx.moveTo(dx + 18, FLOOR_Y - 220);
    ctx.lineTo(dx + 58, FLOOR_Y - 340);
    ctx.lineTo(dx + 80, FLOOR_Y - 332);
    ctx.lineTo(dx + 38, FLOOR_Y - 210);
    ctx.closePath();
    ctx.fill();
    // Distant glowing blue eyes
    ctx.fillStyle = `rgba(125, 211, 252, ${0.4 + pulse * 0.3})`;
    ctx.fillRect(dx + 64, FLOOR_Y - 334, 8, 3);
  });

  // COLOSSAL FOREGROUND 1000-THR "EARTHMOVER" TOWERING OUTSIDE ON THE RIGHT!
  const emX = spanW - 185;
  const breathe = Math.sin(globalClock * 1.4) * 5;
  ctx.save();
  ctx.translate(emX, breathe);

  // Massive 4 armored pillar-legs planted into the scorched floor
  ctx.fillStyle = "#111217";
  ctx.strokeStyle = "#3f3f46";
  ctx.lineWidth = 2.5;
  [
    [-165, 260, 46],
    [-75, 250, 52],
    [35, 255, 52],
    [115, 265, 44],
  ].forEach(([lx, ly, lw]) => {
    ctx.fillRect(lx, ly, lw, FLOOR_Y - ly + 15);
    ctx.strokeRect(lx, ly, lw, FLOOR_Y - ly + 15);
    // Glowing heat vents along legs
    ctx.fillStyle = "rgba(239, 68, 68, 0.35)";
    ctx.fillRect(lx + 10, ly + 40, lw - 20, 12);
    ctx.fillRect(lx + 10, ly + 110, lw - 20, 12);
    ctx.fillStyle = "#111217";
  });

  // Colossal armored city-carapace body
  ctx.fillStyle = "#18181f";
  ctx.beginPath();
  ctx.moveTo(-195, 275);
  ctx.lineTo(-170, 115);
  ctx.lineTo(155, 105);
  ctx.lineTo(180, 275);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#52525b";
  ctx.lineWidth = 3;
  ctx.stroke();

  // City buildings & tall Lightning Antenna Spires ("LIKE ANTENNAS TO HEAVEN") on its back!
  ctx.fillStyle = "#0e0e14";
  ctx.fillRect(-130, 52, 46, 65);
  ctx.fillRect(-65, 30, 58, 86);
  ctx.fillRect(15, 46, 48, 68);
  // Glowing red city windows
  ctx.fillStyle = "rgba(248, 113, 113, 0.45)";
  for (let wy = 42; wy < 102; wy += 14) {
    ctx.fillRect(-55, wy, 10, 5);
    ctx.fillRect(-35, wy, 10, 5);
  }
  // Tall Spires reaching into the storm sky
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 3;
  [-108, -36, 38, 105].forEach((ax, idx) => {
    ctx.beginPath();
    ctx.moveTo(ax, 52);
    ctx.lineTo(ax, -22 - idx * 8);
    ctx.stroke();
    ctx.fillStyle = `rgba(56, 189, 248, ${0.55 + pulse * 0.45})`;
    ctx.beginPath();
    ctx.arc(ax, 12, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Colossal Long Armored Neck & Six-Eyed Head overhanging the battle deck!
  ctx.fillStyle = "#14151c";
  ctx.beginPath();
  ctx.moveTo(-165, 165);
  ctx.lineTo(-235, 95);
  ctx.lineTo(-195, 72);
  ctx.lineTo(-110, 122);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#52525b";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Menacing Earthmover Faceplate + 6 Glowing Cyan/White Eyes
  ctx.fillStyle = "#090a0f";
  ctx.beginPath();
  ctx.roundRect(-255, 62, 68, 42, 6);
  ctx.fill();
  ctx.strokeStyle = "#ef4444";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#e0f2fe";
  ctx.shadowColor = "#38bdf8";
  ctx.shadowBlur = 12;
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      ctx.beginPath();
      ctx.arc(-242 + col * 14, 76 + row * 14, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.shadowBlur = 0;

  // Colossal Lightning Lance Cannon mounted below the head!
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(-265, 224, 110, 16);
  ctx.fillStyle = `rgba(56, 189, 248, ${0.6 + pulse * 0.4})`;
  ctx.fillRect(-272, 228, 95, 7);

  ctx.restore();

  // Slanted outside ash & blood-storm rain across the sky
  ctx.strokeStyle = "rgba(248, 113, 113, 0.22)";
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 36; i++) {
    const rx = ((i * 73 + globalClock * 140) % (spanW + 80)) - 40;
    const ry = (i * 49 + globalClock * 540) % FLOOR_Y;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 9, ry + 20);
    ctx.stroke();
  }

  ctx.restore();
}


// =========================================================================
// >>> [GUIDE 8] Changeable Room Backgrounds (Build Shapes or Image URL/Upload)
// =========================================================================
const BG_IMAGE_CACHE = new Map();

function getCachedBgImage(url) {
  if (!url) return null;
  let img = BG_IMAGE_CACHE.get(url);
  if (!img) {
    img = new Image();
    img.src = url;
    BG_IMAGE_CACHE.set(url, img);
  }
  return img.complete && img.naturalWidth > 0 ? img : null;
}

function normalizeRoomBackground(rawBg) {
  if (!rawBg) return null;
  return {
    mode: rawBg.mode || "theme",
    skyTop: rawBg.skyTop || "#ffffff",
    skyBot: rawBg.skyBot || "#dbeafe",
    imageUrl: rawBg.imageUrl || "",
    fit: rawBg.fit || "cover",
    opacity: rawBg.opacity !== undefined ? Math.max(0.1, Math.min(1, Number(rawBg.opacity) || 1)) : 1,
    shapes: Array.isArray(rawBg.shapes) ? rawBg.shapes.map((s) => ({ ...s })) : [],
  };
}

function drawCustomBackground(rm, mp) {
  const bg = rm && rm.background;
  if (!bg || bg.mode === "theme") return false;

  // 1. Base Gradient Sky
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, bg.skyTop || mp.skyTop);
  g.addColorStop(1, bg.skyBot || mp.skyBot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, rm.w, H);

  // 2. Image Background (URL, local path, or uploaded file preview)
  if (bg.mode === "image" && bg.imageUrl) {
    const img = getCachedBgImage(bg.imageUrl);
    if (img) {
      ctx.save();
      ctx.globalAlpha = bg.opacity !== undefined ? bg.opacity : 1;
      if (bg.fit === "tile") {
        const pat = ctx.createPattern(img, "repeat");
        if (pat) {
          ctx.fillStyle = pat;
          ctx.fillRect(0, 0, rm.w, H);
        }
      } else if (bg.fit === "cover") {
        const scale = Math.max(rm.w / img.naturalWidth, H / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        ctx.drawImage(img, (rm.w - dw) / 2, (H - dh) / 2, dw, dh);
      } else {
        ctx.drawImage(img, 0, 0, rm.w, H);
      }
      ctx.restore();
    }
  }

  // 3. Built Canvas Shapes (Pillars, Orbs, Blocks — also works layered on top of Image if desired)
  if (Array.isArray(bg.shapes) && bg.shapes.length > 0 && (bg.mode === "build" || bg.mode === "image")) {
    ctx.save();
    bg.shapes.forEach((s) => {
      ctx.fillStyle = s.color || "#94a3b8";
      if (s.type === "circle") {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r || 36, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(s.x, s.y, s.w || 68, s.h || 68);
      }
    });
    ctx.restore();
  }
  return true;
}

function drawMapBackdrop(mp, kind) {
  if (mp.theme === "white_template") return;
  ctx.save();
  if (mp.theme === "prelude") {
    // Prelude: Industrial Hell-Facility (steel girders, glowing furnace vents, pipes & sparks)
    const furnacePulse = 0.72 + Math.sin(globalClock * 2.8) * 0.28;

    // Overhead horizontal industrial exhaust pipes
    ctx.fillStyle = "rgba(68, 64, 60, 0.36)";
    ctx.fillRect(0, 38, W, 16);
    ctx.fillRect(0, 68, W, 9);
    ctx.fillStyle = "rgba(251, 146, 60, 0.14)";
    ctx.fillRect(0, 52, W, 2);

    // Heavy vertical steel girders with rivet seams
    [90, 340, 680, 930].forEach((gx) => {
      ctx.fillStyle = "rgba(41, 37, 36, 0.58)";
      ctx.fillRect(gx - 20, 0, 40, FLOOR_Y);
      ctx.fillStyle = "rgba(120, 113, 108, 0.16)";
      ctx.fillRect(gx - 20, 0, 4, FLOOR_Y);
      ctx.fillRect(gx + 16, 0, 4, FLOOR_Y);
    });

    // Glowing industrial furnace vents along the back wall
    [215, 510, 805].forEach((vx, idx) => {
      const vw = idx === 1 ? 150 : 108;
      const vh = idx === 1 ? 195 : 155;
      const vy = FLOOR_Y - vh - 22;

      // Warm molten furnace aura
      const ventGrad = ctx.createRadialGradient(
        vx,
        vy + vh * 0.55,
        10,
        vx,
        vy + vh * 0.55,
        vw * 0.95
      );
      ventGrad.addColorStop(0, `rgba(249, 115, 22, ${0.22 * furnacePulse})`);
      ventGrad.addColorStop(0.55, `rgba(234, 88, 12, ${0.09 * furnacePulse})`);
      ventGrad.addColorStop(1, "rgba(234, 88, 12, 0)");
      ctx.fillStyle = ventGrad;
      ctx.beginPath();
      ctx.arc(vx, vy + vh * 0.55, vw * 0.95, 0, Math.PI * 2);
      ctx.fill();

      // Furnace frame & grate bars
      ctx.fillStyle = "rgba(28, 25, 23, 0.72)";
      ctx.fillRect(vx - vw / 2, vy, vw, vh);
      ctx.fillStyle = `rgba(251, 146, 60, ${0.24 * furnacePulse})`;
      ctx.fillRect(vx - vw / 2 + 8, vy + 8, vw - 16, vh - 16);

      // Horizontal steel louver grates
      ctx.fillStyle = "rgba(24, 21, 20, 0.78)";
      for (let barY = vy + 18; barY < vy + vh - 10; barY += 18) {
        ctx.fillRect(vx - vw / 2 + 6, barY, vw - 12, 7);
      }
      ctx.strokeStyle = "rgba(251, 146, 60, 0.28)";
      ctx.lineWidth = 2;
      ctx.strokeRect(vx - vw / 2, vy, vw, vh);
    });

    // Subtle industrial caution hazard band along floor base
    ctx.fillStyle = "rgba(250, 204, 21, 0.14)";
    for (let hx = -20; hx < W + 20; hx += 34) {
      ctx.beginPath();
      ctx.moveTo(hx, FLOOR_Y);
      ctx.lineTo(hx + 16, FLOOR_Y);
      ctx.lineTo(hx + 24, FLOOR_Y - 9);
      ctx.lineTo(hx + 8, FLOOR_Y - 9);
      ctx.closePath();
      ctx.fill();
    }

    // Rising furnace sparks
    ctx.fillStyle = "rgba(253, 186, 116, 0.48)";
    for (let i = 0; i < 18; i++) {
      const sx = (i * 79 + Math.sin(globalClock * 1.4 + i) * 28 + W) % W;
      const sy = FLOOR_Y - ((i * 57 + globalClock * 52) % FLOOR_Y);
      ctx.fillRect(sx, sy, 2.5, 2.5);
    }
  } else if (mp.theme === "limbo") {
    // Stained-glass Gothic arches
    ctx.strokeStyle = "rgba(110, 231, 183, 0.14)";
    ctx.fillStyle = "rgba(16, 185, 129, 0.05)";
    ctx.lineWidth = 3;
    [170, 510, 850].forEach((cx) => {
      ctx.beginPath();
      ctx.moveTo(cx - 75, FLOOR_Y);
      ctx.lineTo(cx - 75, 220);
      ctx.arc(cx, 220, 75, Math.PI, 0, false);
      ctx.lineTo(cx + 75, FLOOR_Y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });
  } else if (mp.theme === "lust") {
    // Neon skyline skyscrapers + slanted neon rain
    ctx.fillStyle = "rgba(232, 121, 249, 0.07)";
    const towers = [
      [40, 280, 95],
      [160, 360, 75],
      [270, 240, 110],
      [630, 260, 105],
      [760, 390, 85],
      [875, 300, 95],
    ];
    towers.forEach(([x, h, w]) => {
      ctx.fillRect(x, FLOOR_Y - h, w, h);
      ctx.fillStyle = "rgba(244, 114, 182, 0.16)";
      ctx.fillRect(x, FLOOR_Y - h, w, 3);
      ctx.fillStyle = "rgba(232, 121, 249, 0.07)";
    });
    ctx.strokeStyle = "rgba(244, 114, 182, 0.18)";
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 24; i++) {
      const rx = ((i * 87 + globalClock * 90) % (W + 80)) - 40;
      const ry = (i * 53 + globalClock * 520) % FLOOR_Y;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 6, ry + 18);
      ctx.stroke();
    }
  } else if (mp.theme === "greed") {
    // Blazing desert sun + colossal pyramid silhouette
    const sunGrad = ctx.createRadialGradient(W / 2, 130, 10, W / 2, 130, 175);
    sunGrad.addColorStop(0, "rgba(253, 224, 71, 0.32)");
    sunGrad.addColorStop(0.5, "rgba(245, 158, 11, 0.12)");
    sunGrad.addColorStop(1, "rgba(245, 158, 11, 0)");
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(W / 2, 130, 175, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(250, 204, 21, 0.08)";
    ctx.strokeStyle = "rgba(250, 204, 21, 0.2)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W / 2, 110);
    ctx.lineTo(W / 2 + 340, FLOOR_Y);
    ctx.lineTo(W / 2 - 340, FLOOR_Y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (mp.theme === "violence") {
    // Stark crimson pillars + rising ash embers
    ctx.fillStyle = "rgba(248, 113, 113, 0.08)";
    [110, 310, 710, 910].forEach((px) => {
      ctx.fillRect(px - 22, 0, 44, FLOOR_Y);
      ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
      ctx.fillRect(px - 2, 0, 4, FLOOR_Y);
      ctx.fillStyle = "rgba(248, 113, 113, 0.08)";
    });
    ctx.fillStyle = "rgba(251, 146, 60, 0.45)";
    for (let i = 0; i < 20; i++) {
      const ex = (i * 97 + Math.sin(globalClock * 1.3 + i) * 35 + W) % W;
      const ey = FLOOR_Y - ((i * 61 + globalClock * 65) % FLOOR_Y);
      ctx.fillRect(ex, ey, 3, 3);
    }
  }
  ctx.restore();
}

function drawPuzzleElements() {
  const pulse = 0.65 + Math.sin(globalClock * 6) * 0.35;

  if (puzzle.kind === "sequence" || (puzzle.kind === "omega_trial" && puzzle.stage === 3)) {
    puzzle.switches.forEach((sw) => {
      const isNext = !sw.activated && sw.orderNum === puzzle.nextStep;
      ctx.save();
      ctx.translate(sw.x, sw.y);
      if (isNext) {
        ctx.strokeStyle = `rgba(250, 204, 21, ${pulse})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, sw.r + 8, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = sw.activated ? "#16a34a" : isNext ? "#ca8a04" : "#1e293b";
      ctx.beginPath();
      ctx.arc(0, 0, sw.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = sw.activated ? "#86efac" : "#38bdf8";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = '900 19px "Segoe UI", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(sw.activated ? "OK" : String(sw.orderNum), 0, 1);
      ctx.restore();
    });
  }

  if (puzzle.kind === "parry_conduit" || (puzzle.kind === "omega_trial" && puzzle.stage === 2)) {
    // Turret
    const tur = puzzle.turret;
    ctx.save();
    ctx.translate(tur.x, tur.y);
    ctx.fillStyle = "#334155";
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Shielded Cores
    const cores = puzzle.kind === "parry_conduit" ? puzzle.cores : [puzzle.core];
    cores.forEach((c) => {
      if (c.destroyed) return;
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.strokeStyle = `rgba(56, 189, 248, ${pulse})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, c.r + 7, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#0284c7";
      ctx.beginPath();
      ctx.moveTo(0, -c.r);
      ctx.lineTo(c.r, 0);
      ctx.lineTo(0, c.r);
      ctx.lineTo(-c.r, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#bae6fd";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
    });
  }

  if (puzzle.kind === "slam_plates" || (puzzle.kind === "omega_trial" && puzzle.stage === 1)) {
    const pads = puzzle.kind === "slam_plates" ? puzzle.pads : [puzzle.pad];
    pads.forEach((pad) => {
      ctx.save();
      ctx.fillStyle = pad.charged ? "#16a34a" : "#ea580c";
      ctx.fillRect(pad.x - pad.w / 2, pad.y - pad.h, pad.w, pad.h);
      ctx.strokeStyle = pad.charged ? "#86efac" : "#fde047";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(pad.x - pad.w / 2, pad.y - pad.h, pad.w, pad.h);

      // Down-arrow prompt above uncharged pads
      if (!pad.charged) {
        const bob = Math.sin(globalClock * 7) * 5;
        ctx.fillStyle = "#fde047";
        ctx.font = '800 13px "Segoe UI", sans-serif';
        ctx.textAlign = "center";
        ctx.fillText("SLAM", pad.x, pad.y - 20 + bob);
      } else if (pad.maxTime) {
        // Decay bar
        const pct = Math.max(0, pad.timer / pad.maxTime);
        ctx.fillStyle = "#86efac";
        ctx.fillRect(pad.x - pad.w / 2, pad.y - pad.h - 6, pad.w * pct, 3);
      }
      ctx.restore();
    });
  }

  if (puzzle.kind === "ricoshot_relay") {
    // Laser walls
    puzzle.walls.forEach((w) => {
      ctx.fillStyle = "rgba(239, 68, 68, 0.25)";
      ctx.fillRect(w.x, w.y, w.w, w.h);
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2;
      ctx.strokeRect(w.x, w.y, w.w, w.h);
    });
    // Gold Ricoshot Nodes
    puzzle.nodes.forEach((nd) => {
      if (nd.destroyed) return;
      ctx.save();
      ctx.translate(nd.x, nd.y);
      ctx.strokeStyle = `rgba(250, 204, 21, ${pulse})`;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, nd.r + 6, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#ca8a04";
      ctx.beginPath();
      ctx.arc(0, 0, nd.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fef9c3";
      ctx.font = '900 16px "Segoe UI", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("C", 0, 1);
      ctx.restore();
    });
  }
}

function drawBossBar() {
  if (wave25) {
    const activeBoss = enemies.find((e) => e.isBoxBoss && !e.dead);
    if (!activeBoss) return;

    const barW = 540;
    const barH = 18;
    const bx = (W - barW) / 2;
    const by = 16;

    ctx.save();
    ctx.fillStyle = "rgba(0, 0, 0, 0.74)";
    ctx.beginPath();
    ctx.roundRect(bx - 12, by - 6, barW + 24, 48, 10);
    ctx.fill();

    if (activeBoss.bossId === "w25_piano") {
      const pn = wave25.piano;
      const pct = Math.min(1, pn.noteIndex / pn.totalNotes);
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = '900 13px "Segoe UI", sans-serif';
      ctx.textAlign = "center";
      ctx.fillStyle = "#fde047";
      ctx.fillText(
        `IMMORTAL PIANO [2/3] — RUSH E (${Math.round(pct * 100)}%)`,
        W / 2,
        by + 9
      );

      ctx.fillStyle = "#27272a";
      ctx.fillRect(bx, by + 17, barW, barH);
      const grad = ctx.createLinearGradient(bx, 0, bx + barW, 0);
      grad.addColorStop(0, "#ca8a04");
      grad.addColorStop(1, "#fde047");
      ctx.fillStyle = grad;
      ctx.fillRect(bx, by + 17, barW * pct, barH);
    } else {
      const isSans = activeBoss.bossId === "w25_sans";
      ctx.strokeStyle = isSans ? "#38bdf8" : activeBoss.phase === 2 ? "#ef4444" : "#facc15";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = '900 13px "Segoe UI", sans-serif';
      ctx.textAlign = "center";
      ctx.fillStyle = isSans ? "#7dd3fc" : activeBoss.phase === 2 ? "#fca5a5" : "#fde047";
      ctx.fillText(
        `${activeBoss.bossName}${activeBoss.phase === 2 ? " [ENRAGED]" : ""}`,
        W / 2,
        by + 9
      );

      ctx.fillStyle = "#27272a";
      ctx.fillRect(bx, by + 17, barW, barH);
      const grad = ctx.createLinearGradient(bx, 0, bx + barW, 0);
      if (isSans) {
        grad.addColorStop(0, "#0284c7");
        grad.addColorStop(1, "#38bdf8");
      } else {
        grad.addColorStop(0, "#b91c1c");
        grad.addColorStop(1, activeBoss.phase === 2 ? "#f97316" : "#ef4444");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(bx, by + 17, barW * Math.max(0, activeBoss.hp / activeBoss.maxHp), barH);
    }

    ctx.restore();
    return;
  }

  const bosses = enemies.filter((e) => e.isBoss && !e.dead);
  if (bosses.length === 0) return;

  const barH = 17;
  const by = 14;
  const isMulti = bosses.length > 1;
  const barW = isMulti ? 310 : 540;
  const gap = 28;
  const totalW = bosses.length * barW + (bosses.length - 1) * gap;
  const startX = (W - totalW) / 2;

  ctx.save();
  bosses.forEach((boss, idx) => {
    const bx = startX + idx * (barW + gap);
    const centerX = bx + barW / 2;
    ctx.fillStyle = "rgba(0, 0, 0, 0.74)";
    ctx.beginPath();
    ctx.roundRect(bx - 10, by - 6, barW + 20, 46, 10);
    ctx.fill();
    ctx.strokeStyle = boss.phase >= 3 ? "#fde047" : boss.phase === 2 ? "#ef4444" : boss.bossId === "earthmover" ? "#38bdf8" : "#facc15";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = `900 ${isMulti ? 11.5 : 13}px "Segoe UI", sans-serif`;
    ctx.textAlign = "center";
    ctx.fillStyle = boss.phase >= 3 ? "#fef08a" : boss.phase === 2 ? "#fca5a5" : boss.bossId === "earthmover" ? "#7dd3fc" : "#fde047";
    const phaseTxt = boss.phase >= 3 ? " [OVERDRIVE]" : boss.phase === 2 ? " [ENRAGED]" : "";
    ctx.fillText(
      `${boss.bossName}${phaseTxt}`,
      centerX,
      by + 9
    );

    ctx.fillStyle = "#27272a";
    ctx.fillRect(bx, by + 17, barW, barH);
    const grad = ctx.createLinearGradient(bx, 0, bx + barW, 0);
    if (boss.bossId === "earthmover") {
      grad.addColorStop(0, "#0284c7");
      grad.addColorStop(1, boss.phase >= 2 ? "#ef4444" : "#38bdf8");
    } else {
      grad.addColorStop(0, "#b91c1c");
      grad.addColorStop(1, boss.phase >= 2 ? "#f97316" : "#ef4444");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(bx, by + 17, barW * Math.max(0, boss.hp / boss.maxHp), barH);
  });
  ctx.restore();
}

function drawPuzzleObjectiveBar() {
  if (!puzzle || puzzle.solved) return;
  const barW = 680;
  const bx = (W - barW) / 2;
  const by = 14;
  ctx.save();
  ctx.fillStyle = "rgba(8, 22, 38, 0.84)";
  ctx.beginPath();
  ctx.roundRect(bx, by, barW, 46, 10);
  ctx.fill();
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.font = '900 13px "Segoe UI", sans-serif';
  ctx.fillStyle = "#7dd3fc";
  ctx.fillText(puzzle.title, W / 2, by + 17);
  ctx.font = '700 12.5px "Segoe UI", sans-serif';
  ctx.fillStyle = "#f8fafc";
  ctx.fillText(puzzle.hint, W / 2, by + 36);
  ctx.restore();
}

function drawHookpoints() {
  const pulse = 0.65 + Math.sin(globalClock * 5) * 0.35;
  HOOKPOINTS.forEach((hp) => {
    ctx.save();
    ctx.translate(hp.x, hp.y);

    // Outer pulsing grapple ring
    ctx.strokeStyle = `rgba(74, 222, 128, ${0.4 + pulse * 0.45})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, hp.r + 5 + pulse * 2.5, 0, Math.PI * 2);
    ctx.stroke();

    // Rotating inner diamond
    ctx.rotate(globalClock * 1.4);
    ctx.fillStyle = "rgba(22, 163, 74, 0.32)";
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -hp.r);
    ctx.lineTo(hp.r, 0);
    ctx.lineTo(0, hp.r);
    ctx.lineTo(-hp.r, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Bright center core
    ctx.fillStyle = "#bbf7d0";
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (isTrainingLevel()) {
      ctx.save();
      ctx.font = '900 10px "Segoe UI", sans-serif';
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(9, 11, 16, 0.85)";
      ctx.beginPath();
      ctx.roundRect(hp.x - 32, hp.y - 36, 64, 18, 5);
      ctx.fill();
      ctx.strokeStyle = "#4ade80";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = "#86efac";
      ctx.fillText("[R] HOOK", hp.x, hp.y - 23.5);
      ctx.restore();
    }
  });
}

function drawWhiplash() {
  if (!whiplash || !player || whiplash.mode === "idle") return;
  const sx = player.x;
  const sy = player.y - 4;
  const ex = whiplash.x;
  const ey = whiplash.y;

  ctx.save();
  // Outer neon green tether glow
  ctx.strokeStyle = "rgba(34, 197, 94, 0.7)";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.lineTo(ex, ey);
  ctx.stroke();

  // Inner bright cable core
  ctx.strokeStyle = "#bbf7d0";
  ctx.lineWidth = 2.2;
  ctx.setLineDash([8, 6]);
  ctx.lineDashOffset = -globalClock * 180;
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.lineTo(ex, ey);
  ctx.stroke();
  ctx.setLineDash([]);

  // Emerald Grappling Spearhead
  ctx.translate(ex, ey);
  ctx.rotate(whiplash.angle);
  ctx.fillStyle = "#4ade80";
  ctx.strokeStyle = "#052e16";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(14, 0);
  ctx.lineTo(-7, -8);
  ctx.lineTo(-3, 0);
  ctx.lineTo(-7, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawPlayer(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  if (hellevator && hellevator.freefallActive) {
    ctx.rotate(Math.max(-0.22, Math.min(0.22, p.vx * 0.00055)));
  }
  if (p.invulnTimer > 0 && Math.floor(p.invulnTimer * 24) % 2 === 0) {
    ctx.globalAlpha = 0.55;
  }

  const pStride = p.wallClimbing
    ? Math.abs(p.vy) > 65
      ? Math.sin(globalClock * 20) * 0.85
      : 0.35
    : p.onGround && !p.sliding && Math.abs(p.vx) > 35
      ? Math.sin(globalClock * 17)
      : 0;

  // V1 4-Feather Mechanical Wings — Rainbow RGB wave in God Mode, otherwise health (Golden Yellow -> Orange -> Red)
  const hpRatio = Math.max(0, Math.min(1, p.hp / (p.maxHp || 100)));
  const wingHue = Math.round(hpRatio * 52);
  const wingLight = hpRatio <= 0.25 ? 50 + Math.sin(globalClock * 16) * 8 : 56;
  const isDevFly = isDevNoclipActive();
  if (isDevFly) {
    ctx.save();
    ctx.strokeStyle = "rgba(34, 211, 238, 0.78)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, 30 + Math.sin(globalClock * 8) * 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  const wingCol = isDevFly ? "#4ade80" : `hsl(${wingHue}, 96%, ${wingLight}%)`;
  const isGodRainbow = Boolean(cheats.godMode);
  const f = p.facing;
  const wx = -f * 9;
  ctx.save();
  if (!isGodRainbow) {
    ctx.fillStyle = wingCol;
    ctx.shadowColor = wingCol;
    ctx.shadowBlur = hpRatio <= 0.25 ? 10 + Math.sin(globalClock * 16) * 4 : 6;
  }
  if (p.dashTimer > 0) {
    ctx.strokeStyle = "#7dd3fc";
    ctx.lineWidth = 1.6;
  }
  [
    [-8, -26, -24, -14, -4],
    [-4, -29, -11, -14, 1],
    [0, -27, 2, -12, 6],
    [4, -22, 13, -10, 10],
  ].forEach(([y0, x1, y1, x2, y2], idx) => {
    if (isGodRainbow) {
      const rgbHue = (globalClock * 200 + idx * 42) % 360;
      const rgbCol = `hsl(${rgbHue}, 100%, 58%)`;
      ctx.fillStyle = rgbCol;
      ctx.shadowColor = rgbCol;
      ctx.shadowBlur = 12;
    }
    ctx.beginPath();
    ctx.moveTo(wx, y0);
    ctx.lineTo(wx + f * x1, y1);
    ctx.lineTo(wx + f * x2, y2);
    ctx.closePath();
    ctx.fill();
    if (p.dashTimer > 0) ctx.stroke();
  });
  ctx.restore();

  // V1 Optic Eye Color represents Stamina (Bright Yellow = Full, Orange = Low, Red = Depleted)
  const stamRatio = Math.max(0, Math.min(1, p.stamina / (p.maxStamina || 3)));
  const eyeHue = Math.round(stamRatio * 52);
  const eyeDepleted = p.stamina < 1.0;
  const eyeLight = eyeDepleted ? 52 + Math.sin(globalClock * 16) * 8 : 60;
  const eyeCol = `hsl(${eyeHue}, 96%, ${eyeLight}%)`;
  const eyeGlow = `hsl(${eyeHue}, 96%, 50%)`;

  if (p.sliding) {
    // Low aerodynamic sliding chassis
    ctx.fillStyle = "#1d4ed8";
    ctx.strokeStyle = "#60a5fa";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-p.w / 2 - 4, -p.h / 2, p.w + 8, p.h, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#09090b";
    ctx.fillRect(f > 0 ? 4 : -13, -p.h / 2 + 2, 9, 9);
    ctx.fillStyle = eyeCol;
    ctx.shadowColor = eyeGlow;
    ctx.shadowBlur = eyeDepleted ? 10 : 7;
    ctx.beginPath();
    ctx.arc(f * 9, -p.h / 2 + 6.5, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  } else {
    // V1 Articulated Dark Mechanical Legs + Blue Armor Greaves
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 5.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-4, 7);
    ctx.lineTo(-6 - pStride * 8, 22);
    ctx.moveTo(4, 7);
    ctx.lineTo(6 + pStride * 8, 22);
    ctx.stroke();
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-5 - pStride * 4, 13);
    ctx.lineTo(-6 - pStride * 8, 21);
    ctx.moveTo(5 + pStride * 4, 13);
    ctx.lineTo(6 + pStride * 8, 21);
    ctx.stroke();

    // Sleek Angular V1 Cobalt Torso
    ctx.fillStyle = "#1d4ed8";
    ctx.strokeStyle = "#60a5fa";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-11, -12);
    ctx.lineTo(11, -12);
    ctx.lineTo(8, 9);
    ctx.lineTo(-8, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(-5, 1, 10, 6);

    // Iconic V1 Camera-Box Head + Stamina-Reactive Optic Lens (Yellow -> Red)
    ctx.fillStyle = "#1e40af";
    ctx.beginPath();
    ctx.roundRect(-9, -24, 18, 12, 3);
    ctx.fill();
    ctx.strokeStyle = "#60a5fa";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#09090b";
    ctx.fillRect(f > 0 ? 1 : -10, -23, 9, 10);
    ctx.fillStyle = eyeCol;
    ctx.shadowColor = eyeGlow;
    ctx.shadowBlur = eyeDepleted ? 11 + Math.sin(globalClock * 16) * 3 : 9;
    ctx.beginPath();
    ctx.arc(f * 6, -18, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  // Wall-Climbing Grip Arm & Contact Glint
  if (p.wallClimbing && p.wallDir !== 0) {
    const wd = p.wallDir;
    const reachY = Math.abs(p.vy) > 65 ? Math.sin(globalClock * 20) * 7 : 0;
    ctx.save();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(wd * 6, -6);
    ctx.lineTo(wd * (p.w / 2 + 2), -14 + reachY);
    ctx.stroke();

    ctx.fillStyle = "#7dd3fc";
    ctx.shadowColor = "#38bdf8";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(wd * (p.w / 2 + 2), -14 + reachY, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(wd * (p.w / 2 + 1), 12 - reachY * 0.6, 3.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Weapon arm (distinct silhouette for all 4 slots + Alternate variants!)
  ctx.save();
  ctx.translate(0, -4);
  ctx.rotate(p.aimAngle);
  const wVar = getEquippedVariant(p.weapon);
  const wInfo = WEAPON_CATALOG[p.weapon] && WEAPON_CATALOG[p.weapon][wVar];
  const wCol = (wInfo && wInfo.color) || "#38bdf8";
  if (p.weapon === "pistol") {
    const isSlab = wVar === "alt" || wVar === "alt_piercer" || wVar === "alt_sharpshooter";
    if (isSlab) {
      ctx.fillStyle = "#18181b";
      ctx.fillRect(5, -5.5, 24, 11);
      ctx.fillStyle = wCol;
      ctx.fillRect(7, -3.5, 19, 6);
      ctx.fillStyle = "#fef08a";
      ctx.fillRect(25, -2.5, 5, 5);
    } else {
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(6, -3.5, 20, 7);
      ctx.fillStyle = wCol;
      ctx.fillRect(8, -2, 16, 4);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(22, -1.8, 5, 3.6);
    }
  } else if (p.weapon === "shotgun") {
    if (wVar === "alt") {
      ctx.fillStyle = "#27272a";
      ctx.fillRect(4, -6.5, 20, 13);
      ctx.fillStyle = "#eab308";
      ctx.fillRect(19, -8, 10, 16);
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(26, -6, 4, 12);
    } else {
      ctx.fillStyle = "#27272a";
      ctx.fillRect(4, -5.5, 24, 11);
      ctx.fillStyle = wVar === "pump" ? "#4ade80" : wVar === "sawed_on" ? "#ef4444" : "#f97316";
      ctx.fillRect(6, -4, 19, 8);
      ctx.fillStyle = "#fef08a";
      ctx.fillRect(24, -3.5, 5, 7);
      if (wVar === "pump" && p.shotgunPumps > 0) {
        for (let pi = 0; pi < Math.min(3, p.shotgunPumps); pi++) {
          ctx.fillStyle = p.shotgunPumps >= 4 ? "#ef4444" : "#fde047";
          ctx.fillRect(8 + pi * 5, -7.5, 3.5, 2.5);
        }
      }
    }
  } else if (p.weapon === "nailgun") {
    if (wVar === "alt" || wVar === "alt_overheat") {
      ctx.fillStyle = "#27272a";
      ctx.fillRect(4, -6, 22, 12);
      ctx.fillStyle = wVar === "alt_overheat" ? "#fb923c" : "#facc15";
      ctx.beginPath();
      ctx.arc(24, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#18181b";
      ctx.beginPath();
      ctx.arc(24, 0, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const barrelCol =
        wVar === "overheat" && p.overheatTimer > 0
          ? "#fb923c"
          : wVar === "overheat"
            ? "#4ade80"
            : wVar === "jumpstart"
              ? "#ef4444"
              : "#a855f7";
      ctx.fillStyle = "#1e1b4b";
      ctx.fillRect(4, -5.5, 25, 11);
      ctx.fillStyle = barrelCol;
      ctx.fillRect(7, -4, 21, 3);
      ctx.fillRect(7, 1, 21, 3);
    }
  } else if (p.weapon === "railcannon") {
    const rCol = wVar === "alt" ? "#ef4444" : wVar === "screwdriver" ? "#4ade80" : "#38bdf8";
    ctx.fillStyle = "#18181b";
    ctx.fillRect(4, -5.5, 30, 11);
    ctx.fillStyle = p.railCharge >= 1 ? rCol : "#52525b";
    ctx.fillRect(8, -2, 26, 4);
  }
  ctx.restore();

  // Feedbacker Punch / Parry arc
  if (p.punchAnim > 0) {
    ctx.save();
    ctx.rotate(p.punchAngle);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(14, 0, 46, -0.7, 0.7);
    ctx.stroke();
    ctx.fillStyle = "#60a5fa";
    ctx.beginPath();
    ctx.arc(56, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

function drawEnemy(e) {
  ctx.save();
  const anchorWiggle = e.anchored ? Math.sin(globalClock * 8 + (e.baseX || 0)) * 1.2 : 0;
  ctx.translate(e.x + anchorWiggle, e.y);

  if (e.hitFlash > 0) {
    ctx.filter = "brightness(2.2)";
  }

  // Boss Enrage Aura
  if (e.isBoss && e.phase >= 2) {
    ctx.strokeStyle = "rgba(239, 68, 68, 0.65)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(e.w, e.h) * 0.75 + Math.sin(globalClock * 12) * 4, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Yellow Parriable Flash Ring
  if (e.lungeParriable) {
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(e.w, e.h) * 0.76, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (e.bossId === "w25_sans") {
    // SANS FROM UNDERTALE (Blue Hoodie, White Skull, Grin, Glowing Cyan Left Eye)
    // Pink slippers
    ctx.fillStyle = "#f472b6";
    ctx.fillRect(-13, 25, 11, 7);
    ctx.fillRect(2, 25, 11, 7);
    // Black shorts with white stripe
    ctx.fillStyle = "#09090b";
    ctx.fillRect(-14, 10, 28, 16);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-14, 12, 3, 12);
    ctx.fillRect(11, 12, 3, 12);
    // Iconic Blue Hoodie
    ctx.fillStyle = "#2563eb";
    ctx.beginPath();
    ctx.roundRect(-19, -12, 38, 25, 8);
    ctx.fill();
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(-5, -11, 10, 22);
    // Skull
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.arc(0, -22, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-12, -16, 24, 9);
    // Eye Sockets + Glowing Cyan Eye!
    ctx.fillStyle = "#09090b";
    ctx.beginPath();
    ctx.arc(-6, -24, 4.5, 0, Math.PI * 2);
    ctx.arc(6, -24, 4.5, 0, Math.PI * 2);
    ctx.fill();
    if (e.eyeGlow > 0 || Math.sin(globalClock * 6) > 0.3) {
      ctx.fillStyle = "#38bdf8";
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(6, -24, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    } else {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(-6, -24, 1.5, 0, Math.PI * 2);
      ctx.arc(6, -24, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Classic Skeleton Grin
    ctx.strokeStyle = "#09090b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, -13);
    ctx.lineTo(10, -13);
    for (let tx = -8; tx <= 8; tx += 4) {
      ctx.moveTo(tx, -15);
      ctx.lineTo(tx, -10);
    }
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (e.bossId === "w25_piano") {
    // IMMORTAL GRAND PIANO (Shakes with Rush E + Glowing Keys!)
    const pn = wave25 ? wave25.piano : null;
    const bounce = pn && pn.keyFlash > 0 ? -5 : 0;
    const shake = pn && pn.noteIndex > pn.totalNotes * 0.75 ? (Math.random() - 0.5) * 6 : 0;
    ctx.translate(shake, bounce);

    // Propped Grand Piano Lid
    ctx.fillStyle = "#09090b";
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-40, -10);
    ctx.lineTo(-26, -34);
    ctx.lineTo(38, -22);
    ctx.lineTo(38, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Piano Body
    ctx.fillStyle = "#18181b";
    ctx.fillRect(-42, -10, 84, 34);
    ctx.strokeStyle = pn && pn.keyFlash > 0 ? "#fde047" : "#a1a1aa";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-42, -10, 84, 34);

    // Legs
    ctx.fillStyle = "#09090b";
    ctx.fillRect(-36, 22, 8, 12);
    ctx.fillRect(28, 22, 8, 12);

    // White & Black Piano Keys!
    const kw = 76 / 8;
    for (let k = 0; k < 8; k++) {
      const activeKey = pn && pn.keyFlash > 0 && k === pn.lastMidi % 8;
      ctx.fillStyle = activeKey ? "#fde047" : "#f8fafc";
      ctx.fillRect(-38 + k * kw, 4, kw - 1, 16);
    }
    for (let k = 0; k < 7; k++) {
      if (k === 2 || k === 6) continue;
      ctx.fillStyle = "#09090b";
      ctx.fillRect(-38 + k * kw + kw * 0.65, 4, kw * 0.62, 10);
    }

    // Floating "RUSH E" badge
    ctx.fillStyle = "#fde047";
    ctx.font = '900 11px "Segoe UI", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("RUSH E", 0, -38);
    ctx.restore();
    return;
  }

  if (e.bossId === "w25_v3") {
    // V3 — BIGGER, MEANER VERSION OF V2 (Massive Crimson Armor + Golden Wings + Visor)
    // Giant golden mechanical wings
    ctx.fillStyle = "#facc15";
    [-1, 1].forEach((side) => {
      ctx.beginPath();
      ctx.moveTo(side * 24, -14);
      ctx.lineTo(side * 66, -46);
      ctx.lineTo(side * 48, -6);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(side * 24, 0);
      ctx.lineTo(side * 62, 6);
      ctx.lineTo(side * 42, 22);
      ctx.closePath();
      ctx.fill();
    });

    // Heavy Crimson Chassis
    ctx.fillStyle = "#991b1b";
    ctx.beginPath();
    ctx.roundRect(-e.w / 2, -e.h / 2, e.w, e.h, 9);
    ctx.fill();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Chest Reactor Plate
    ctx.fillStyle = "#450a0a";
    ctx.fillRect(-20, -8, 40, 28);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(-14, -2, 28, 8);

    // Iconic V-Series Glowing Golden Optic Visor
    ctx.fillStyle = "#09090b";
    ctx.beginPath();
    ctx.roundRect(-20, -e.h / 2 + 6, 40, 24, 6);
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.shadowColor = "#facc15";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(0, -e.h / 2 + 18, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // "V3" Crown Label
    ctx.fillStyle = "#fca5a5";
    ctx.font = '900 13px "Segoe UI", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("V3", 0, -e.h / 2 - 8);
    ctx.restore();
    return;
  }

  if (e.animPhase === undefined) e.animPhase = Math.random() * Math.PI * 2;
  const look = player && player.x < e.x ? -1 : 1;
  const aimAng = player ? Math.atan2(player.y - e.y, player.x - e.x) : look > 0 ? 0 : Math.PI;
  const moving = Math.abs(e.vx) > 22;
  const stride = moving ? Math.sin(globalClock * 15 + e.animPhase) : 0;
  const bob = Math.sin(globalClock * 5.5 + e.animPhase);

  // Maurice Malicious Beam & Earthmover Lightning Lance Charge Telegraph Sightline!
  if (((e.isBoss && e.bossId === "maurice" && e.pendingMove === "maurice_beam") || (!e.isBoss && e.type === "mini_maurice" && e.pendingMove === "mini_maurice_beam")) && e.windupTimer > 0) {
    ctx.save();
    const bAng = e.beamAimAngle !== undefined ? e.beamAimAngle : aimAng;
    const locked = e.windupTimer <= 0.24;
    ctx.strokeStyle = locked ? "#fde047" : "rgba(239, 68, 68, 0.85)";
    ctx.lineWidth = locked ? 4 : 2.2;
    ctx.setLineDash(locked ? [] : [12, 8]);
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.lineTo(Math.cos(bAng) * 1250, 8 + Math.sin(bAng) * 1250);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }
  if (e.isBoss && e.bossId === "earthmover" && e.pendingMove === "em_lance" && e.windupTimer > 0) {
    ctx.save();
    const lAng = e.beamAimAngle !== undefined ? e.beamAimAngle : aimAng;
    const locked = e.windupTimer <= 0.34;
    ctx.strokeStyle = locked ? "#ffffff" : "rgba(56, 189, 248, 0.9)";
    ctx.lineWidth = locked ? 5 : 2.8;
    ctx.setLineDash(locked ? [] : [14, 10]);
    ctx.beginPath();
    ctx.moveTo(-18, 44);
    ctx.lineTo(-18 + Math.cos(lAng) * 1300, 44 + Math.sin(lAng) * 1300);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // Sentry Sniper Laser Sightline while charging a shot!
  if (!e.isBoss && e.type === "sniper" && e.windupTimer > 0 && player) {
    ctx.save();
    const blink = Math.floor(globalClock * 26) % 2 === 0;
    ctx.strokeStyle = blink ? "rgba(253, 224, 71, 0.9)" : "rgba(239, 68, 68, 0.75)";
    ctx.lineWidth = blink ? 2.4 : 1.4;
    ctx.beginPath();
    ctx.moveTo(look * 12, -13);
    ctx.lineTo(player.x - e.x, player.y - e.y);
    ctx.stroke();
    ctx.restore();
  }

  // Flip sprite horizontally toward player (unflipped afterwards for HP bar & crisp glints)
  ctx.save();
  ctx.scale(look, 1);

  if ((e.isBoss && e.bossId === "maurice") || (!e.isBoss && e.type === "mini_maurice")) {
    // =====================================================================
    // MAURICE (MALICIOUS FACE) — Stationary Chiseled Stone Demon Head + Spectral Spider Legs!
    // =====================================================================
    ctx.save();
    if (!e.isBoss) ctx.scale(0.68, 0.68);

    // 4 Translucent Spectral Spider-Legs drifting underneath Maurice
    ctx.strokeStyle = "rgba(226, 232, 240, 0.28)";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    [-24, -10, 10, 24].forEach((lx, idx) => {
      const sway = Math.sin(globalClock * 4.5 + idx * 1.3) * 12;
      ctx.beginPath();
      ctx.moveTo(lx, 24);
      ctx.quadraticCurveTo(lx * 1.45 + sway, 46, lx * 1.25 - sway * 0.5, 74);
      ctx.stroke();
    });

    // Monolithic Carved Stone Face Silhouette (Moai / Demon Stone Block)
    ctx.fillStyle = "#78716c";
    ctx.strokeStyle = "#1c1917";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-24, -34);
    ctx.lineTo(24, -34);
    ctx.lineTo(31, -8);
    ctx.lineTo(26, 26);
    ctx.lineTo(14, 35);
    ctx.lineTo(-14, 35);
    ctx.lineTo(-26, 26);
    ctx.lineTo(-31, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Chiseled Cheekbone & Brow Shadow Facets
    ctx.fillStyle = "#57534e";
    ctx.fillRect(-25, -24, 50, 9);
    ctx.fillStyle = "#a8a29e";
    ctx.fillRect(-5, -16, 10, 22);

    // Glowing Molten Cracks in Phase 2 / 3
    if (e.phase >= 2) {
      ctx.strokeStyle = e.phase >= 3 ? "#fde047" : "#ef4444";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-18, -32);
      ctx.lineTo(-8, -10);
      ctx.lineTo(-14, 16);
      ctx.moveTo(20, -28);
      ctx.lineTo(10, -4);
      ctx.lineTo(18, 20);
      ctx.stroke();
    }

    // Deep-Set Glowing Fiery Eyes (flare blinding gold when charging Malicious Beam!)
    const chargingBeam = (e.pendingMove === "maurice_beam" || e.pendingMove === "mini_maurice_beam") && e.windupTimer > 0;
    ctx.fillStyle = "#09090b";
    ctx.fillRect(-20, -15, 13, 8);
    ctx.fillRect(7, -15, 13, 8);
    ctx.fillStyle = chargingBeam ? "#fde047" : "#ef4444";
    ctx.shadowColor = chargingBeam ? "#facc15" : "#ef4444";
    ctx.shadowBlur = chargingBeam ? 18 : 10;
    ctx.beginPath();
    ctx.arc(-13, -11, chargingBeam ? 4.5 : 3.2, 0, Math.PI * 2);
    ctx.arc(13, -11, chargingBeam ? 4.5 : 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Stern Carved Mouth (glows molten orange/gold when charging or firing!)
    const mouthOpen = chargingBeam || e.windupTimer > 0;
    ctx.fillStyle = mouthOpen ? "#f97316" : "#1c1917";
    ctx.beginPath();
    ctx.roundRect(-15, 12, 30, mouthOpen ? 15 : 8, 3);
    ctx.fill();
    if (mouthOpen) {
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(0, 19.5, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  } else if (e.isBoss && e.bossId === "earthmover") {
    // =====================================================================
    // 1000-THR "EARTHMOVER" — Exposed Armored Brain / Defense Core!
    // =====================================================================
    const corePulse = 1 + Math.sin(globalClock * 9) * 0.1;

    // Rotating Outer Security Shield Ring
    ctx.save();
    ctx.rotate(globalClock * 1.2);
    ctx.strokeStyle = e.phase >= 2 ? "#ef4444" : "#38bdf8";
    ctx.lineWidth = 4;
    ctx.setLineDash([20, 10]);
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Armored Octagonal Reactor Housing
    ctx.fillStyle = "#18181f";
    ctx.strokeStyle = "#71717a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-34, -34, 68, 68, 12);
    ctx.fill();
    ctx.stroke();

    // Pulsing Biomechanical Brain / Plasma Core inside
    const coreCol = e.phase >= 3 ? "#fde047" : e.phase === 2 ? "#ef4444" : "#38bdf8";
    ctx.fillStyle = coreCol;
    ctx.shadowColor = coreCol;
    ctx.shadowBlur = 20;
    ctx.beginPath();
    ctx.arc(0, 0, 21 * corePulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0, 0, 9 * corePulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Label tag
    ctx.fillStyle = "#e0f2fe";
    ctx.font = '900 10px "Courier New", monospace';
    ctx.textAlign = "center";
    ctx.fillText("1000-THR CORE", 0, -42);
  } else if (e.isBoss && e.bossId === "red_mirage") {
    // =====================================================================
    // WAVE 10 BOSS: V2 (Red Mirage — Rival Machine with 4 Golden Wings)
    // =====================================================================
    const wingFlare = e.lungeTimer > 0 || e.phase === 2 ? 1.18 : 1.0;

    // 4 Iconic V-Series Golden Mechanical Wings
    ctx.fillStyle = e.phase === 2 ? "#fb923c" : "#facc15";
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 1.2;
    const wings = [
      [-10, -14, -42 * wingFlare, -34 * wingFlare, -22, -8],
      [-10, -8, -46 * wingFlare, -18 * wingFlare, -20, -2],
      [-10, -2, -44 * wingFlare, -2 * wingFlare, -18, 5],
      [-10, 4, -36 * wingFlare, 14 * wingFlare, -16, 10],
    ];
    wings.forEach(([x0, y0, x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    // Articulated Dark Legs + Crimson Shin Guards
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-4, 8);
    ctx.lineTo(-7 - stride * 8, 25);
    ctx.moveTo(4, 8);
    ctx.lineTo(6 + stride * 8, 25);
    ctx.stroke();
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-6 - stride * 4, 15);
    ctx.lineTo(-7 - stride * 8, 24);
    ctx.moveTo(5 + stride * 4, 15);
    ctx.lineTo(6 + stride * 8, 24);
    ctx.stroke();

    // Sleek Angular Crimson Armored Torso
    ctx.fillStyle = "#b91c1c";
    ctx.strokeStyle = "#450a0a";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-12, -14);
    ctx.lineTo(12, -14);
    ctx.lineTo(9, 10);
    ctx.lineTo(-9, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Chest Plate Highlight & Black Trim
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(-8, -11, 16, 10);
    ctx.fillStyle = "#18181b";
    ctx.fillRect(-5, 2, 10, 7);

    // Iconic Angular Camera-Box Head + Piercing Yellow Cyclops Lens
    ctx.fillStyle = "#991b1b";
    ctx.beginPath();
    ctx.moveTo(-10, -27);
    ctx.lineTo(13, -25);
    ctx.lineTo(11, -13);
    ctx.lineTo(-9, -14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#09090b";
    ctx.fillRect(2, -25, 11, 11);
    ctx.fillStyle = "#fde047";
    ctx.shadowColor = "#facc15";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(8.5, -19.5, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Aimed Crimson Revolver / Shotgun Arm
    const localAim = look > 0 ? aimAng : Math.PI - aimAng;
    ctx.save();
    ctx.translate(4, -6);
    ctx.rotate(localAim);
    ctx.fillStyle = "#7f1d1d";
    ctx.fillRect(0, -3.5, 16, 7);
    ctx.fillStyle = "#27272a";
    ctx.fillRect(12, -4.5, 14, 9);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(22, -2.5, 5, 5);
    ctx.restore();
  } else if ((e.isBoss && e.bossId === "obsidian_warden") || (!e.isBoss && e.type === "mini_cerberus")) {
    // =====================================================================
    // CERBERUS (Colossal 1.65x Boss OR Smaller 0.82x Recurring Enemy!)
    // =====================================================================
    ctx.save();
    const cerbScale = e.isBoss ? 1.65 : 0.82;
    ctx.scale(cerbScale, cerbScale);
    const crackGlow = e.phase >= 2 ? "#f97316" : "rgba(249, 115, 22, 0.55)";

    // Massive Stone Legs
    ctx.fillStyle = "#334155";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2;
    ctx.fillRect(-19 - stride * 4, 12, 14, 27);
    ctx.strokeRect(-19 - stride * 4, 12, 14, 27);
    ctx.fillRect(5 + stride * 4, 12, 14, 27);
    ctx.strokeRect(5 + stride * 4, 12, 14, 27);

    // Carved Geometric Stone Torso (Classic Marble Statue Silhouette)
    ctx.fillStyle = "#475569";
    ctx.beginPath();
    ctx.moveTo(-26, -24);
    ctx.lineTo(26, -24);
    ctx.lineTo(20, 14);
    ctx.lineTo(-20, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Chiseled Pectoral & Abdominal Facets
    ctx.fillStyle = "#64748b";
    ctx.fillRect(-20, -21, 18, 13);
    ctx.fillRect(2, -21, 18, 13);
    ctx.fillStyle = "#334155";
    ctx.fillRect(-12, -5, 24, 15);

    // Glowing Molten Cracks across the Stone Body
    ctx.strokeStyle = crackGlow;
    ctx.lineWidth = e.phase === 2 ? 2.6 : 1.6;
    ctx.beginPath();
    ctx.moveTo(-14, -22);
    ctx.lineTo(-4, -8);
    ctx.lineTo(-10, 6);
    ctx.moveTo(16, -18);
    ctx.lineTo(6, -4);
    ctx.lineTo(12, 11);
    ctx.stroke();

    // Featureless Chiseled Stone Head
    ctx.fillStyle = "#64748b";
    ctx.beginPath();
    ctx.moveTo(-11, -39);
    ctx.lineTo(12, -39);
    ctx.lineTo(14, -24);
    ctx.lineTo(-12, -24);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2;
    ctx.stroke();
    // Vertical Stone Facet Line
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(3, -38);
    ctx.lineTo(3, -25);
    ctx.stroke();

    // Outstretched Stone Arm Holding Blazing Apple of Hellfire
    ctx.fillStyle = "#475569";
    ctx.fillRect(16, -20, 16, 12);
    ctx.strokeStyle = "#0f172a";
    ctx.strokeRect(16, -20, 16, 12);

    const orbPulse = 10 + Math.sin(globalClock * 11) * 2;
    ctx.fillStyle = "#f97316";
    ctx.shadowColor = "#f97316";
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.arc(33, -15, orbPulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.arc(33, -15, orbPulse * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
  } else if ((e.isBoss && e.bossId === "crimson_blade") || (!e.isBoss && e.type === "mini_swordsmachine")) {
    // =====================================================================
    // SWORDSMACHINE (Full Boss OR Smaller 0.74x Recurring Enemy!)
    // =====================================================================
    ctx.save();
    if (!e.isBoss) ctx.scale(0.74, 0.74);
    // Industrial Mechanical Legs
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-6, 10);
    ctx.lineTo(-11 - stride * 8, 32);
    ctx.moveTo(6, 10);
    ctx.lineTo(10 + stride * 8, 32);
    ctx.stroke();
    ctx.strokeStyle = "#eab308";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-8 - stride * 4, 18);
    ctx.lineTo(-11 - stride * 8, 30);
    ctx.moveTo(8 + stride * 4, 18);
    ctx.lineTo(10 + stride * 8, 30);
    ctx.stroke();

    // Hunched Scrap-Armored Torso (Yellow Industrial Plates + Black Cables)
    ctx.fillStyle = "#27272a";
    ctx.fillRect(-15, -16, 30, 28);
    ctx.fillStyle = "#eab308";
    ctx.strokeStyle = "#713f12";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-18, -18);
    ctx.lineTo(16, -15);
    ctx.lineTo(13, 6);
    ctx.lineTo(-14, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Industrial Hazard Stripes on Shoulder
    ctx.fillStyle = "#09090b";
    ctx.fillRect(-14, -14, 10, 4);
    ctx.fillRect(-14, -7, 10, 4);

    // Iconic Tall Crested Yellow Industrial Helmet + Red Slit Optic
    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.moveTo(-10, -16);
    ctx.lineTo(-4, -36);
    ctx.lineTo(11, -30);
    ctx.lineTo(13, -15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#09090b";
    ctx.fillRect(2, -26, 10, 7);
    ctx.fillStyle = "#ef4444";
    ctx.shadowColor = "#ef4444";
    ctx.shadowBlur = 10;
    ctx.fillRect(5, -24, 6, 3);
    ctx.shadowBlur = 0;

    // MASSIVE HEATED CHAINSWORD BLADE!
    const swordAng = e.lungeTimer > 0 ? 0.35 : e.windupTimer > 0 ? -1.1 : -0.35 + Math.sin(globalClock * 4) * 0.08;
    ctx.save();
    ctx.translate(10, -4);
    ctx.rotate(swordAng);
    // Motor Housing
    ctx.fillStyle = "#ca8a04";
    ctx.fillRect(-4, -6, 16, 12);
    // Glowing Red-Hot Blade + Saw Teeth
    const hot = e.lungeTimer > 0 || e.windupTimer > 0 || e.phase === 2;
    ctx.fillStyle = hot ? "#fde047" : "#f97316";
    ctx.shadowColor = "#ef4444";
    ctx.shadowBlur = hot ? 16 : 9;
    ctx.beginPath();
    ctx.moveTo(10, -5);
    ctx.lineTo(48, -3);
    ctx.lineTo(54, 0);
    ctx.lineTo(48, 5);
    ctx.lineTo(10, 5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.shadowBlur = 0;
    // Core Dark Spine of Blade
    ctx.fillStyle = "#18181b";
    ctx.fillRect(12, -1.5, 32, 3);
    ctx.restore();
    ctx.restore();
  } else if (e.isBoss && e.bossId === "archangel_zero") {
    // =====================================================================
    // WAVE 40 BOSS: GABRIEL (Judge of Hell — White/Gold Armor, Cross Helm, 4 Wings)
    // =====================================================================
    const wingColor = e.phase === 2 ? "#ef4444" : "#fde047";
    const wingGlow = e.phase === 2 ? "#f97316" : "#facc15";
    const flap = Math.sin(globalClock * 7) * 6;

    // Four Grand Radiant Angelic Energy Wings
    ctx.fillStyle = wingColor;
    ctx.shadowColor = wingGlow;
    ctx.shadowBlur = 14;
    [-1, 1].forEach((side) => {
      // Upper wing
      ctx.beginPath();
      ctx.moveTo(side * 10, -10);
      ctx.lineTo(side * 62, -38 + flap);
      ctx.lineTo(side * 46, -6 + flap * 0.5);
      ctx.closePath();
      ctx.fill();
      // Lower wing
      ctx.beginPath();
      ctx.moveTo(side * 10, -2);
      ctx.lineTo(side * 54, 8 - flap * 0.5);
      ctx.lineTo(side * 34, 22);
      ctx.closePath();
      ctx.fill();
    });
    ctx.shadowBlur = 0;

    // Flowing Royal Crimson/Blue Tabard & Legs
    ctx.fillStyle = e.phase === 2 ? "#7f1d1d" : "#1e3a8a";
    ctx.beginPath();
    ctx.moveTo(-10, 8);
    ctx.lineTo(10, 8);
    ctx.lineTo(14, 30);
    ctx.lineTo(0, 25);
    ctx.lineTo(-14, 30);
    ctx.closePath();
    ctx.fill();

    // Gleaming White & Gold Celestial Chest Armor
    ctx.fillStyle = "#f8fafc";
    ctx.strokeStyle = "#ca8a04";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-15, -16);
    ctx.lineTo(15, -16);
    ctx.lineTo(11, 10);
    ctx.lineTo(-11, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Gold Shoulder Pauldrons & Chest Emblem
    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.arc(-15, -14, 6, 0, Math.PI * 2);
    ctx.arc(15, -14, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-3, -12, 6, 16);

    // Iconic Black Faceless Helmet with Glowing Golden Cross!
    ctx.fillStyle = "#09090b";
    ctx.beginPath();
    ctx.roundRect(-10, -32, 20, 18, 6);
    ctx.fill();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 1.8;
    ctx.stroke();
    // Golden Cross on Visor
    ctx.fillStyle = "#fde047";
    ctx.fillRect(-1.5, -29, 3, 12);
    ctx.fillRect(-6, -25, 12, 3);

    // Floating Radiant Halo
    ctx.strokeStyle = wingColor;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(0, -39 + bob * 1.5, 15, 4, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Dual Celestial Light-Swords (Justice & Splendor)
    ctx.strokeStyle = e.phase === 2 ? "#fb923c" : "#fef08a";
    ctx.lineWidth = 3.5;
    ctx.shadowColor = wingGlow;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(12, -2);
    ctx.lineTo(38, -22);
    ctx.moveTo(-12, 0);
    ctx.lineTo(-34, 18);
    ctx.stroke();
    ctx.shadowBlur = 0;
  } else if (e.isBoss && e.bossId === "judgement_king") {
    // =====================================================================
    // WAVE 50 FINAL BOSS: MINOS PRIME (Translucent Cyan Soul + Void Face + Crown)
    // =====================================================================
    // Radiating Prime Soul Aura
    const soulGrad = ctx.createRadialGradient(0, -4, 6, 0, -4, 46);
    soulGrad.addColorStop(0, "rgba(125, 211, 252, 0.38)");
    soulGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = soulGrad;
    ctx.beginPath();
    ctx.arc(0, -4, 46, 0, Math.PI * 2);
    ctx.fill();

    // Translucent Luminous Cyan Legs
    ctx.strokeStyle = "rgba(125, 211, 252, 0.82)";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-6, 10);
    ctx.lineTo(-9 - stride * 10, 32);
    ctx.moveTo(6, 10);
    ctx.lineTo(9 + stride * 10, 32);
    ctx.stroke();

    // Translucent Cyan Muscular Soul Torso
    ctx.fillStyle = "rgba(56, 189, 248, 0.62)";
    ctx.strokeStyle = "#e0f2fe";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-16, -17);
    ctx.lineTo(16, -17);
    ctx.lineTo(11, 12);
    ctx.lineTo(-11, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Visible Dark-Crimson Circulatory System & Beating Heart inside Translucent Chest!
    const heartBeat = 1 + Math.sin(globalClock * 10) * 0.22;
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(0, 10);
    ctx.moveTo(0, -6);
    ctx.lineTo(-10, -10);
    ctx.moveTo(0, -6);
    ctx.lineTo(10, -10);
    ctx.moveTo(0, 2);
    ctx.lineTo(-7, 7);
    ctx.moveTo(0, 2);
    ctx.lineTo(7, 7);
    ctx.stroke();
    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.arc(2, -5, 4 * heartBeat, 0, Math.PI * 2);
    ctx.fill();

    // Iconic Jagged Skyscraper Prime Crown + Black Void Face Hole!
    ctx.fillStyle = "rgba(186, 230, 253, 0.9)";
    ctx.beginPath();
    ctx.moveTo(-10, -17);
    ctx.lineTo(-11, -37);
    ctx.lineTo(-6, -33);
    ctx.lineTo(-3, -44);
    ctx.lineTo(1, -35);
    ctx.lineTo(5, -45);
    ctx.lineTo(9, -34);
    ctx.lineTo(11, -38);
    ctx.lineTo(10, -17);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Pitch-Black Void Cavity Face
    ctx.fillStyle = "#020617";
    ctx.beginPath();
    ctx.ellipse(2, -25, 6.2, 7.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Glowing Golden Coiled Serpents around Forearms
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 3;
    ctx.shadowColor = "#facc15";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(13, -10);
    ctx.quadraticCurveTo(22, -4, 18, 5);
    ctx.moveTo(-13, -10);
    ctx.quadraticCurveTo(-22, -4, -18, 5);
    ctx.stroke();
    ctx.shadowBlur = 0;
  } else if (e.type === "drone") {
    // =====================================================================
    // DRONE — Floating Angular Violet/Slate Machine with Cyclops Lens
    // =====================================================================
    ctx.translate(0, bob * 3);

    // Subtle Hover Thruster Glow underneath
    ctx.fillStyle = "rgba(168, 85, 247, 0.35)";
    ctx.beginPath();
    ctx.moveTo(-6, 12);
    ctx.lineTo(6, 12);
    ctx.lineTo(0, 21 + Math.abs(bob) * 4);
    ctx.closePath();
    ctx.fill();

    // Swept Back Metallic Wings/Fins
    ctx.fillStyle = "#312e81";
    ctx.strokeStyle = "#818cf8";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-8, -8);
    ctx.lineTo(-20, -14);
    ctx.lineTo(-14, 0);
    ctx.lineTo(-20, 14);
    ctx.lineTo(-8, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Angular Hexagonal Drone Chassis
    ctx.fillStyle = "#4c1d95";
    ctx.strokeStyle = "#c084fc";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-12, -11);
    ctx.lineTo(8, -13);
    ctx.lineTo(17, 0);
    ctx.lineTo(8, 13);
    ctx.lineTo(-12, 11);
    ctx.lineTo(-16, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Dark Lens Housing + Glowing Cyclops Eye (shifts crimson near attack)
    const eyeColor = e.attackCd < 0.45 ? "#ef4444" : "#c084fc";
    ctx.fillStyle = "#09090b";
    ctx.beginPath();
    ctx.arc(5, 0, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = eyeColor;
    ctx.shadowColor = eyeColor;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(6.5, 0, 4.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(7.5, -1, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  } else if (e.type === "husk") {
    // =====================================================================
    // FILTH — Armless Pale-Olive Running Husk with Huge Toothy Maw & No Eyes
    // =====================================================================
    const lean = e.lungeTimer > 0 ? 0.34 : moving ? 0.2 : 0.08;
    ctx.rotate(lean);

    // Frantic Running Legs
    ctx.strokeStyle = "#8a946b";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-3, 6);
    ctx.lineTo(-8 - stride * 9, 21);
    ctx.moveTo(3, 6);
    ctx.lineTo(7 + stride * 9, 21);
    ctx.stroke();

    // Armless Hunched Putrid-Olive Torso
    ctx.fillStyle = "#b4bd8d";
    ctx.strokeStyle = "#4d5336";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-8, -10, 16, 19, 5);
    ctx.fill();
    ctx.stroke();
    // Rib Striations & Blood Stain
    ctx.strokeStyle = "rgba(127, 29, 29, 0.65)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-4, -5);
    ctx.lineTo(5, -5);
    ctx.moveTo(-4, -1);
    ctx.lineTo(5, -1);
    ctx.moveTo(-3, 3);
    ctx.lineTo(4, 3);
    ctx.stroke();

    // Eyeless Head with Iconic Huge Bloody Jagged Maw!
    ctx.fillStyle = "#c2ca9e";
    ctx.beginPath();
    ctx.arc(2, -16, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#4d5336";
    ctx.stroke();

    // Gaping Bloody Mouth (opens wide when winding up/lunging)
    const jawOpen = e.windupTimer > 0 || e.lungeTimer > 0 ? 6.5 : 4.2;
    ctx.fillStyle = "#7f1d1d";
    ctx.beginPath();
    ctx.ellipse(6.5, -14.5, 5.2, jawOpen, 0, 0, Math.PI * 2);
    ctx.fill();
    // Sharp White Teeth
    ctx.fillStyle = "#fef9c3";
    for (let ty = -jawOpen + 1.5; ty <= jawOpen - 1.5; ty += 3) {
      ctx.fillRect(3.5, -15 + ty, 2.2, 1.8);
      ctx.fillRect(7.5, -15 + ty, 2.2, 1.8);
    }
  } else if (e.type === "stray") {
    // =====================================================================
    // STRAY — Tall Flayed Red Muscle Husk + White Ribcage + Charging Hell Orb
    // =====================================================================
    // Thin Flayed Crimson Legs
    ctx.strokeStyle = "#991b1b";
    ctx.lineWidth = 4.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-3, 7);
    ctx.lineTo(-5 - stride * 7, 22);
    ctx.moveTo(3, 7);
    ctx.lineTo(5 + stride * 7, 22);
    ctx.stroke();

    // Gaunt Flayed Red Torso
    ctx.fillStyle = "#b91c1c";
    ctx.strokeStyle = "#450a0a";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-8, -12);
    ctx.lineTo(8, -12);
    ctx.lineTo(5, 8);
    ctx.lineTo(-5, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Exposed Ivory Ribcage
    ctx.strokeStyle = "#f1f5f9";
    ctx.lineWidth = 1.6;
    for (let ry = -9; ry <= 1; ry += 3.5) {
      ctx.beginPath();
      ctx.moveTo(-5.5, ry);
      ctx.lineTo(5.5, ry);
      ctx.stroke();
    }

    // Pale Featureless Skeletal Head
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.ellipse(0, -18, 6.5, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#450a0a";
    ctx.fillRect(1, -20, 4, 2.2);

    // Outstretched Casting Arm + Glowing Orange Hell-Energy Orb!
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(4, -9);
    ctx.lineTo(15, -6);
    ctx.stroke();

    const chargeR = e.attackCd < 0.5 ? 5.5 : 3.6;
    ctx.fillStyle = "#fb923c";
    ctx.shadowColor = "#f97316";
    ctx.shadowBlur = 9;
    ctx.beginPath();
    ctx.arc(17, -6, chargeR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.arc(17, -6, chargeR * 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  } else if (e.type === "schism") {
    // =====================================================================
    // SCHISM — Asymmetric Flayed Husk with Giant Mutated Right Cannon-Arm
    // =====================================================================
    // Heavy Legs
    ctx.strokeStyle = "#7f1d1d";
    ctx.lineWidth = 5.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-5, 8);
    ctx.lineTo(-8 - stride * 6, 24);
    ctx.moveTo(5, 8);
    ctx.lineTo(7 + stride * 6, 24);
    ctx.stroke();

    // Bulky Asymmetric Flayed Torso
    ctx.fillStyle = "#991b1b";
    ctx.strokeStyle = "#450a0a";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-12, -14, 24, 24, 6);
    ctx.fill();
    ctx.stroke();

    // Exposed White Ribcage on Left Side
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1.7;
    for (let ry = -9; ry <= 2; ry += 3.8) {
      ctx.beginPath();
      ctx.moveTo(-9, ry);
      ctx.lineTo(0, ry);
      ctx.stroke();
    }

    // Tilted Split Pale Skull on Left Shoulder
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.arc(-5, -20, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#450a0a";
    ctx.fillRect(-4, -22, 4, 2.5);

    // Grotesquely Enlarged Right Shoulder & Flesh-Cannon Arm!
    ctx.fillStyle = "#b91c1c";
    ctx.beginPath();
    ctx.ellipse(9, -12, 11, 12, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#450a0a";
    ctx.stroke();
    // Cannon Forearm
    ctx.fillStyle = "#7f1d1d";
    ctx.fillRect(8, -11, 14, 11);
    // Volatile Magenta-Red Energy Core in Cannon Mouth
    ctx.fillStyle = "#e879f9";
    ctx.shadowColor = "#f43f5e";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(21, -5.5, 4.8 + Math.sin(globalClock * 9) * 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  } else if (e.type === "sniper") {
    // =====================================================================
    // SENTRY — Bipedal Olive-Green Sniper Machine (Reverse-Joint Legs + Long Barrel)
    // =====================================================================
    // Articulated Digitigrade (Reverse-Joint) Bipedal Sniper Legs — No Arms!
    ctx.strokeStyle = "#1f2937";
    ctx.lineWidth = 4.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    // Back leg
    ctx.beginPath();
    ctx.moveTo(-2, -2);
    ctx.lineTo(-9 - stride * 5, 11);
    ctx.lineTo(-3 - stride * 7, 25);
    // Front leg
    ctx.moveTo(2, -2);
    ctx.lineTo(-3 + stride * 5, 11);
    ctx.lineTo(5 + stride * 7, 25);
    ctx.stroke();
    // Olive Armor Knee Plates
    ctx.fillStyle = "#4d7c0f";
    ctx.fillRect(-11 - stride * 5, 8, 5, 6);
    ctx.fillRect(-5 + stride * 5, 8, 5, 6);

    // Pelvis & Upright Mechanical Spine
    ctx.fillStyle = "#365314";
    ctx.fillRect(-7, -8, 14, 9);

    // Tall Sleek Antenna behind Head
    ctx.strokeStyle = "#a3e635";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-8, -17);
    ctx.lineTo(-14, -31);
    ctx.stroke();

    // Sleek Horizontal Sniper-Turret Head + Long Rifle Barrel
    ctx.fillStyle = "#4d7c0f";
    ctx.strokeStyle = "#1a2e05";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(-12, -23, 24, 15, 4);
    ctx.fill();
    ctx.stroke();

    // Long High-Caliber Sniper Barrel Protruding Forward
    ctx.fillStyle = "#27272a";
    ctx.fillRect(10, -19, 20, 4.5);
    ctx.fillStyle = "#fde047";
    ctx.fillRect(26, -18.5, 4, 3.5);

    // Glowing Yellow/Green Targeting Optic Lens
    ctx.fillStyle = "#09090b";
    ctx.beginPath();
    ctx.arc(5, -15, 4.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = e.windupTimer > 0 ? "#ef4444" : "#fde047";
    ctx.shadowColor = e.windupTimer > 0 ? "#ef4444" : "#facc15";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(6, -15, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  } else if (e.type === "phantom") {
    // =====================================================================
    // MINDFLAYER — Cyan Plastic-Shell Biomech + Glowing Magenta Energy Tentacles
    // =====================================================================
    ctx.translate(0, bob * 3.5);

    // 4 Iconic Undulating Neon-Magenta Energy Tentacles Trailing Behind!
    ctx.strokeStyle = "#ec4899";
    ctx.lineWidth = 2.8;
    ctx.lineCap = "round";
    ctx.shadowColor = "#ec4899";
    ctx.shadowBlur = 8;
    for (let t = 0; t < 4; t++) {
      const oy = -14 + t * 5;
      const wave1 = Math.sin(globalClock * 10 + t * 1.4 + e.animPhase) * 6;
      const wave2 = Math.cos(globalClock * 8 + t * 1.2 + e.animPhase) * 7;
      ctx.beginPath();
      ctx.moveTo(-5, oy);
      ctx.quadraticCurveTo(-18, oy + wave1, -29, oy + 6 + wave2);
      ctx.stroke();
    }
    ctx.shadowBlur = 0;

    // Hovering Cyan/White Biomechanical Legs
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-4, 8);
    ctx.lineTo(-7, 21);
    ctx.moveTo(4, 8);
    ctx.lineTo(6, 20);
    ctx.stroke();

    // Sleek Cyan-Armored Humanoid Shell
    ctx.fillStyle = "#06b6d4";
    ctx.strokeStyle = "#ecfeff";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-9, -11);
    ctx.lineTo(9, -11);
    ctx.lineTo(6, 9);
    ctx.lineTo(-6, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing Pink Chest Core
    ctx.fillStyle = "#f472b6";
    ctx.beginPath();
    ctx.arc(1, -4, 3.8, 0, Math.PI * 2);
    ctx.fill();

    // Crested Horned Cyber-Head + Glowing Pink Visor
    ctx.fillStyle = "#ecfeff";
    ctx.beginPath();
    ctx.moveTo(-7, -12);
    ctx.lineTo(-9, -24);
    ctx.lineTo(0, -20);
    ctx.lineTo(8, -25);
    ctx.lineTo(8, -12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ec4899";
    ctx.fillRect(1, -19, 6, 3.5);
  } else if (e.type === "brute") {
    // =====================================================================
    // GUTTERMAN — Heavy Rusted-Crimson War Machine + Steel Shield + Minigun
    // =====================================================================
    // Heavy Stomping Hydraulic Legs
    ctx.fillStyle = "#27272a";
    ctx.strokeStyle = "#09090b";
    ctx.lineWidth = 2;
    ctx.fillRect(-15 - stride * 4, 12, 12, 20);
    ctx.strokeRect(-15 - stride * 4, 12, 12, 20);
    ctx.fillRect(3 + stride * 4, 12, 12, 20);
    ctx.strokeRect(3 + stride * 4, 12, 12, 20);

    // Back Blood-Coffin Fuel Tank
    ctx.fillStyle = "#450a0a";
    ctx.fillRect(-25, -20, 11, 28);
    ctx.strokeStyle = "#7f1d1d";
    ctx.strokeRect(-25, -20, 11, 28);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(-23, -15, 7, 3);

    // Massive Cylindrical Rusted-Red Armored Hull
    ctx.fillStyle = "#991b1b";
    ctx.strokeStyle = "#27272a";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-18, -24, 34, 38, 8);
    ctx.fill();
    ctx.stroke();

    // Riveted Steel Chest Plate + Slit Helmet Visor
    ctx.fillStyle = "#7f1d1d";
    ctx.fillRect(-12, -20, 22, 14);
    ctx.fillStyle = "#09090b";
    ctx.fillRect(-2, -28, 16, 10);
    ctx.fillStyle = "#fde047";
    ctx.shadowColor = "#facc15";
    ctx.shadowBlur = 8;
    ctx.fillRect(2, -25, 10, 3.5);
    ctx.shadowBlur = 0;

    // Heavy Riveted Steel Riot Shield Mounted on Front Left
    ctx.fillStyle = "#52525b";
    ctx.strokeStyle = "#a1a1aa";
    ctx.lineWidth = 1.8;
    ctx.fillRect(-8, -14, 11, 30);
    ctx.strokeRect(-8, -14, 11, 30);

    // Heavy Rotary Minigun Arm
    ctx.fillStyle = "#18181b";
    ctx.fillRect(8, -7, 22, 10);
    ctx.strokeStyle = "#71717a";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(10, -4);
    ctx.lineTo(30, -4);
    ctx.moveTo(10, 0);
    ctx.lineTo(30, 0);
    ctx.stroke();
    if (e.windupTimer > 0) {
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.arc(31, -2, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Fallback
    ctx.fillStyle = e.color;
    ctx.beginPath();
    ctx.roundRect(-e.w / 2, -e.h / 2, e.w, e.h, 7);
    ctx.fill();
    ctx.strokeStyle = e.accent;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  ctx.restore(); // End horizontal look flip

  // Iconic ULTRAKILL Yellow 4-Point Parry Glint Star when parriable!
  if (e.lungeParriable) {
    const gx = look * (e.w * 0.42);
    const gy = -e.h * 0.36;
    const starR = 12 + Math.sin(globalClock * 28) * 3;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.fillStyle = "#fef08a";
    ctx.shadowColor = "#facc15";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? starR : starR * 0.25;
      const ang = (i * Math.PI) / 4;
      if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
  }

  ctx.filter = "none";

  // Training target anchor base
  if (e.anchored) {
    ctx.save();
    const halfH = e.h / 2;
    const halfW = e.w / 2;
    ctx.fillStyle = "#3f3f46";
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 2;
    ctx.fillRect(-halfW - 8, halfH - 7, e.w + 16, 7);
    ctx.strokeRect(-halfW - 8, halfH - 7, e.w + 16, 7);
    ctx.restore();
  }

  // Regular enemy mini HP bar (boss uses the big top HP bar)
  if (!e.isBoss) {
    const bw = e.w + 8;
    ctx.fillStyle = "rgba(0,0,0,0.65)";
    ctx.fillRect(-bw / 2, -e.h / 2 - 14, bw, 5);
    ctx.fillStyle = e.type === "brute" ? "#facc15" : "#ef4444";
    ctx.fillRect(-bw / 2, -e.h / 2 - 14, bw * Math.max(0, e.hp / e.maxHp), 5);
  }

  // Overhead Task Prompt on top of Training Enemies!
  if (e.taskLabel) {
    ctx.save();
    const bob = Math.sin(globalClock * 4.5 + (e.baseX || 0)) * 2.5;
    ctx.font = '900 10.5px "Segoe UI", sans-serif';
    const tw = ctx.measureText(e.taskLabel).width + 14;
    const py = -e.h / 2 - 42 + bob;
    // Clamp horizontally within this room's bounds so overhead prompts stay above enemies in every seamless room
    const minPromptX = (e.roomX0 !== undefined ? e.roomX0 : 0) + 10;
    const maxPromptX = (e.roomX1 !== undefined ? e.roomX1 : W) - 10;
    let shiftX = 0;
    if (e.x - tw / 2 < minPromptX) shiftX = minPromptX - (e.x - tw / 2);
    else if (e.x + tw / 2 > maxPromptX) shiftX = maxPromptX - (e.x + tw / 2);

    ctx.fillStyle = "rgba(9, 11, 16, 0.88)";
    ctx.beginPath();
    ctx.roundRect(-tw / 2 + shiftX, py, tw, 21, 6);
    ctx.fill();
    ctx.strokeStyle = e.taskColor || "#fde047";
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = e.taskColor || "#fde047";
    ctx.textAlign = "center";
    ctx.fillText(e.taskLabel, shiftX, py + 14);
    ctx.restore();
  }

  ctx.restore();
}

function drawCheatWatermark() {
  const activeList = [];
  if (cheats.godMode) activeList.push("GOD");
  if (cheats.infResources) activeList.push("INF");
  if (cheats.noCooldowns) activeList.push("NO-CD");
  if (cheats.oneHitKill) activeList.push("OHK");
  if (cheats.moonJump) activeList.push("MOON");
  if (cheats.devMode) activeList.push("DEV");
  if (isDevNoclipActive()) activeList.push("NOCLIP");
  if (!areEnemiesTargetingPlayer()) activeList.push("NO-TARGET");
  if (cheats.gameSpeed !== 1) activeList.push(`${cheats.gameSpeed}x`);
  if (activeList.length === 0) return;

  ctx.save();
  const label = `CHEATS: ${activeList.join(" | ")}`;
  ctx.font = '800 11.5px "Segoe UI", sans-serif';
  const tw = ctx.measureText(label).width + 18;
  ctx.fillStyle = "rgba(15, 16, 22, 0.78)";
  ctx.beginPath();
  ctx.roundRect(12, 12, tw, 24, 6);
  ctx.fill();
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#fde047";
  ctx.textAlign = "left";
  ctx.fillText(label, 21, 28);
  ctx.restore();
}

function drawStyleFeed() {
  if (styleFeed.length === 0) return;
  ctx.save();
  ctx.textAlign = "right";
  ctx.font = '800 13px "Segoe UI", sans-serif';
  styleFeed.forEach((item, idx) => {
    ctx.globalAlpha = Math.min(1, item.life);
    ctx.fillStyle = item.color;
    ctx.fillText(`${item.label} (+${item.pts})`, W - 16, 26 + idx * 19);
  });
  ctx.restore();
}

// =========================================================================
// Overlays & Pause System
// =========================================================================
function formatLevelTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const ms = Math.floor((sec % 1) * 100);
  return `${m}:${String(s).padStart(2, "0")}.${String(ms).padStart(2, "0")}`;
}

function showOverlay(mode, data = null) {
  overlay.classList.remove("hidden");
  overlayCard.className = "card bg-dark border-danger shadow-lg text-center overlay-card";
  overlayControls.style.display = "none";
  waveSelectRow.style.display = "none";
  overlayStats.style.display = "none";
  const rankBox = document.getElementById("overlay-rank-box");
  if (rankBox) {
    rankBox.style.display = "none";
    rankBox.innerHTML = "";
  }
  overlayBtns.innerHTML = "";
  const lvl = getCurrentLevel();

  if (mode === "paused") {
    overlayCard.classList.remove("border-danger");
    overlayCard.classList.add("border-info", "paused");
    overlayTitle.textContent = GAME_TEXT.pausedTitle;
    overlayTitle.style.color = "#38bdf8";
    overlaySub.textContent = `${lvl.code}: ${lvl.name} - Room ${currentRoomIndex + 1} / ${getLevelRooms(lvl).length} | ${progression.bankP.toLocaleString()} ${GAME_TEXT.currency}`;
    overlayControls.style.display = "grid";

    const resumeBtn = document.createElement("button");
    resumeBtn.className = "btn btn-info text-dark rounded-pill fw-bold px-4";
    resumeBtn.textContent = "[RESUME_BTN]";
    resumeBtn.onclick = togglePause;

    const restartBtnOverlay = document.createElement("button");
    restartBtnOverlay.className = "btn btn-outline-light rounded-pill fw-semibold px-3";
    restartBtnOverlay.textContent = `[RESTART_BTN] ${lvl.code}`;
    restartBtnOverlay.onclick = () => {
      ensureAudio();
      startCampaignLevel(currentLevelIndex, true);
    };

    overlayBtns.appendChild(resumeBtn);
    overlayBtns.appendChild(restartBtnOverlay);
  } else if (mode === "gameover") {
    overlayTitle.textContent = GAME_TEXT.gameOverTitle;
    overlayTitle.style.color = "#ef4444";
    overlaySub.textContent = GAME_TEXT.gameOverTip;
    overlayStats.style.display = "grid";
    waveSelectRow.style.display = "flex";
    document.getElementById("stat-kills-lbl").textContent = "[STAT_KILLS]";
    document.getElementById("stat-parries-lbl").textContent = "[STAT_PARRIES]";
    document.getElementById("stat-style-lbl").textContent = "[STAT_SCORE]";
    document.getElementById("stat-wave-lbl").textContent = "[STAT_WALLET]";
    document.getElementById("stat-kills").textContent = levelKills;
    document.getElementById("stat-parries").textContent = stats.parries;
    document.getElementById("stat-style").textContent = Math.floor(levelTotalStyleEarned);
    document.getElementById("stat-wave").textContent = `${progression.bankP.toLocaleString()} ${GAME_TEXT.currency}`;

    const retryRoomBtn = document.createElement("button");
    retryRoomBtn.className = "btn btn-danger rounded-pill fw-bold px-4";
    retryRoomBtn.textContent = `[RETRY_BTN] ${lvl.code} (RM ${currentRoomIndex + 1})`;
    retryRoomBtn.onclick = () => {
      ensureAudio();
      levelRestarts++;
      player.hp = player.maxHp;
      player.stamina = player.maxStamina;
      player.coins = player.maxCoins;
      player.railCharge = 1.0;
      state = "playing";
      overlay.classList.add("hidden");
      loadCampaignRoom(currentRoomIndex, false, currentRoomIndex === 1);
    };

    const startSelBtn = document.createElement("button");
    startSelBtn.className = "btn btn-outline-light rounded-pill fw-semibold px-3";
    startSelBtn.textContent = "[PLAY_SELECTED_BTN]";
    startSelBtn.onclick = () => {
      ensureAudio();
      startCampaignLevel(Number(startWaveSelect.value) || 0, false);
    };

    overlayBtns.appendChild(retryRoomBtn);
    overlayBtns.appendChild(startSelBtn);
  } else if (mode === "level_clear") {
    const isFinalCampaignLevel = currentLevelIndex >= CAMPAIGN_LEVELS.length - 1;
    overlayCard.classList.remove("border-danger");
    overlayCard.classList.add("border-warning", "victory");
    overlayTitle.textContent = isFinalCampaignLevel
      ? `${GAME_TEXT.campaignComplete} // ${lvl.code}`
      : `${lvl.code} // ${lvl.name} ${GAME_TEXT.levelCleared}`;
    overlayTitle.style.color = data && data.overall === "P" ? "#fde047" : "#4ade80";
    overlaySub.textContent = `${progression.bankP.toLocaleString()} ${GAME_TEXT.currency} | [LEVEL_CLEAR_SUBTITLE_PLACEHOLDER]`;

    if (rankBox && data) {
      const rankColors = { P: "#fde047", S: "#ef4444", A: "#fb923c", B: "#facc15", C: "#4ade80", D: "#60a5fa" };
      const col = rankColors[data.overall] || "#facc15";
      rankBox.style.display = "block";
      rankBox.innerHTML = `<div class="rank-badge-big" style="color:${col}; box-shadow: 0 0 24px ${col}55">${data.overall}</div>`;
    }

    overlayStats.style.display = "grid";
    document.getElementById("stat-kills-lbl").textContent = `[KILLS] [${data ? data.killsRank : "S"}]`;
    document.getElementById("stat-parries-lbl").textContent = `[TIME] [${data ? data.timeRank : "S"}]`;
    document.getElementById("stat-style-lbl").textContent = `[SCORE] [${data ? data.styleRank : "S"}]`;
    document.getElementById("stat-wave-lbl").textContent = `[EARNED]`;
    document.getElementById("stat-kills").textContent = levelKills;
    document.getElementById("stat-parries").textContent = formatLevelTime(levelElapsed);
    document.getElementById("stat-style").textContent = Math.floor(levelTotalStyleEarned);
    document.getElementById("stat-wave").textContent = `+${levelPEarned.toLocaleString()} ${GAME_TEXT.currency}`;

    if (!isFinalCampaignLevel) {
      const nextLvl = CAMPAIGN_LEVELS[currentLevelIndex + 1];
      const nextBtn = document.createElement("button");
      nextBtn.className = "btn btn-warning text-dark rounded-pill fw-bold px-4";
      nextBtn.textContent = `[NEXT_BTN]: ${nextLvl.code} ${nextLvl.name}`;
      nextBtn.onclick = () => {
        ensureAudio();
        startCampaignLevel(currentLevelIndex + 1, false);
      };
      overlayBtns.appendChild(nextBtn);
    }

    const replayBtn = document.createElement("button");
    replayBtn.className = "btn btn-outline-light rounded-pill fw-semibold px-3";
    replayBtn.textContent = isFinalCampaignLevel ? `[REPLAY_BTN] ${CAMPAIGN_LEVELS[0].code}` : `[REPLAY_BTN] ${lvl.code}`;
    replayBtn.onclick = () => {
      ensureAudio();
      startCampaignLevel(isFinalCampaignLevel ? 0 : currentLevelIndex, false);
    };
    overlayBtns.appendChild(replayBtn);
  }
}

function togglePause() {
  if (state === "playing") {
    state = "paused";
    mouse.down = false;
    touchFireHeld = false;
    aimTouchId = null;
    clearMovePad();
    keys["c"] = false;
    pauseBtn.textContent = "Resume [P]";
    showOverlay("paused");
  } else if (state === "paused") {
    state = "playing";
    pauseBtn.textContent = "Pause [P]";
    overlay.classList.add("hidden");
  }
}

// =========================================================================
// Input Listeners
// =========================================================================
function canvasClientToWorld(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const cx = ((clientX - rect.left) * W) / rect.width;
  const cy = ((clientY - rect.top) * H) / rect.height;
  return {
    x: camera.x + (cx - W / 2) / camera.zoom,
    y: camera.y + (cy - H / 2) / camera.zoom,
  };
}

function updateMousePos(evt) {
  const rect = canvas.getBoundingClientRect();
  mouse.canvasX = ((evt.clientX - rect.left) * W) / rect.width;
  mouse.canvasY = ((evt.clientY - rect.top) * H) / rect.height;
  mouse.hasScreenPos = true;
  mouse.x = camera.x + (mouse.canvasX - W / 2) / camera.zoom;
  mouse.y = camera.y + (mouse.canvasY - H / 2) / camera.zoom;
}

canvas.addEventListener("mousemove", (evt) => {
  updateMousePos(evt);
  if (editorState.open && editorState.dragging) {
    handleEditorCanvasMouseMove(mouse.x, mouse.y);
  }
});
canvas.addEventListener("contextmenu", (evt) => evt.preventDefault());

canvas.addEventListener("mousedown", (evt) => {
  if (state !== "playing") return;
  ensureAudio();
  updateMousePos(evt);
  if (editorState.open && evt.button === 0) {
    if (handleEditorCanvasMouseDown(mouse.x, mouse.y)) return;
  }
  if (
    evt.button === 0 &&
    hellevator &&
    isPlayerAtHellevatorTerminal() &&
    Math.abs(mouse.x - hellevator.terminalX) <= 46 &&
    mouse.y >= FLOOR_Y - 125 &&
    mouse.y <= FLOOR_Y
  ) {
    openTerminalShop();
    return;
  }
  if (evt.button === 0) {
    mouse.down = true;
    firePrimary();
  } else if (evt.button === 2) {
    fireAlt();
  }
});

window.addEventListener("mouseup", (evt) => {
  if (evt.button === 0) {
    mouse.down = false;
    editorState.dragging = null;
  }
});

canvas.addEventListener(
  "wheel",
  (evt) => {
    if (state !== "playing" || !player) return;
    evt.preventDefault();
    cycleUnlockedWeapon(evt.deltaY > 0 ? 1 : -1);
  },
  { passive: false }
);

window.addEventListener("keydown", (evt) => {
  const tag = evt.target && evt.target.tagName ? evt.target.tagName.toUpperCase() : "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
    return;
  }

  const k = evt.key.toLowerCase();

  if (k === "b") {
    evt.preventDefault();
    toggleEditorPanel();
    return;
  }

  if (k === "g" && cheats.unlocked) {
    evt.preventDefault();
    toggleCheatPanel();
    return;
  }

  if (k === "n" && cheats.unlocked && cheats.devMode && state === "playing") {
    evt.preventDefault();
    setDevNoclip(!cheats.noclipFlight);
    return;
  }

  if (k === "t") {
    evt.preventDefault();
    if (terminalOpen) closeTerminalShop();
    else openTerminalShop();
    return;
  }

  if (k === "escape" && terminalOpen) {
    evt.preventDefault();
    closeTerminalShop();
    return;
  }

  if (k === "p" || k === "escape") {
    if (state === "playing" || state === "paused") {
      evt.preventDefault();
      togglePause();
    }
    return;
  }

  if (state !== "playing") return;
  ensureAudio();

  if ([" ", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k)) {
    evt.preventDefault();
  }

  const wasDown = keys[k];
  keys[k] = true;

  if (!wasDown) {
    if (k === " ") doJump(true);
    else if (k === "w" || k === "arrowup") doJump(false);
    else if (k === "shift") doDash();
    else if (k === "s" || k === "arrowdown") triggerSlideOrSlam(false);
    else if (k === "c" || k === "control") triggerSlideOrSlam(true);
    else if (k === "f" || k === "e") doPunchParry();
    else if (k === "r") triggerWhiplash();
    else if (k === "1") setWeapon("pistol", true);
    else if (k === "2") setWeapon("shotgun", true);
    else if (k === "3") setWeapon("nailgun", true);
    else if (k === "4") setWeapon("railcannon", true);
    else if (k === "v") toggleWeaponVariant(player.weapon);
    else if (k === "q") cycleUnlockedWeapon(1);
  }
});

window.addEventListener("keyup", (evt) => {
  keys[evt.key.toLowerCase()] = false;
});

window.addEventListener("blur", () => {
  Object.keys(keys).forEach((k) => (keys[k] = false));
  mouse.down = false;
  touchFireHeld = false;
  aimTouchId = null;
  clearMovePad();
});

// UI Buttons
document.getElementById("start-btn").addEventListener("click", () => {
  ensureAudio();
  startCampaignLevel(Number(startWaveSelect.value) || 0, false);
});

if (shopOpenBtn) shopOpenBtn.addEventListener("click", openTerminalShop);
if (terminalCloseBtn) terminalCloseBtn.addEventListener("click", closeTerminalShop);
const miniShopBtn = document.getElementById("mini-shop-btn");
if (miniShopBtn) miniShopBtn.addEventListener("click", openTerminalShop);

if (startWaveSelect) {
  startWaveSelect.addEventListener("change", () => {
    const lvl = CAMPAIGN_LEVELS[Number(startWaveSelect.value) || 0];
    const sb = document.getElementById("start-btn");
    if (lvl && sb) sb.textContent = `${GAME_TEXT.playBtnPrefix} ${lvl.code}`;
  });
}

pauseBtn.addEventListener("click", togglePause);
restartBtn.addEventListener("click", () => {
  ensureAudio();
  startCampaignLevel(currentLevelIndex, true);
});

muteBtn.addEventListener("click", () => {
  sfxEnabled = !sfxEnabled;
  muteBtn.textContent = `SFX: ${sfxEnabled ? "ON" : "OFF"}`;
  muteBtn.classList.toggle("active", !sfxEnabled);
  syncHellevatorAudio();
});

wepPistolBtn.addEventListener("click", () => setWeapon("pistol", true));
wepShotgunBtn.addEventListener("click", () => setWeapon("shotgun", true));
wepNailgunBtn.addEventListener("click", () => setWeapon("nailgun", true));
wepRailcannonBtn.addEventListener("click", () => setWeapon("railcannon", true));
armWhiplashBtn.addEventListener("click", () => {
  ensureAudio();
  triggerWhiplash();
});


// =========================================================================
// Password-Protected Cheat Menu & Wave Jumper
// =========================================================================
function toggleCheatPanel(forceState = null) {
  if (!cheats.unlocked) return;
  cheats.menuOpen = forceState === null ? !cheats.menuOpen : Boolean(forceState);
  cheatPanel.classList.toggle("open", cheats.menuOpen);
}

function syncCheatButtons() {
  cheatGodBtn.textContent = `God Mode: ${cheats.godMode ? "ON" : "OFF"}`;
  cheatGodBtn.classList.toggle("on", cheats.godMode);

  cheatInfBtn.textContent = `Inf Resources: ${cheats.infResources ? "ON" : "OFF"}`;
  cheatInfBtn.classList.toggle("on", cheats.infResources);

  cheatNoCdBtn.textContent = `No Cooldowns: ${cheats.noCooldowns ? "ON" : "OFF"}`;
  cheatNoCdBtn.classList.toggle("on", cheats.noCooldowns);

  cheatOhkBtn.textContent = `One-Hit Kill: ${cheats.oneHitKill ? "ON" : "OFF"}`;
  cheatOhkBtn.classList.toggle("on", cheats.oneHitKill);

  cheatFlyBtn.textContent = `Moon Jump & Inf Air Jump: ${cheats.moonJump ? "ON" : "OFF"}`;
  cheatFlyBtn.classList.toggle("on", cheats.moonJump);

  if (cheatDevModeBtn && cheatDevControls) {
    cheatDevModeBtn.textContent = `Dev Mode: ${cheats.devMode ? "ON" : "OFF"}`;
    cheatDevModeBtn.classList.toggle("dev-on", cheats.devMode);
    cheatDevControls.style.display = cheats.devMode ? "flex" : "none";
  }
  if (cheatNoclipBtn) {
    cheatNoclipBtn.textContent = `Noclip + Flight [N]: ${cheats.noclipFlight ? "ON" : "OFF"}`;
    cheatNoclipBtn.classList.toggle("on", cheats.noclipFlight);
  }
  if (cheatEnemyTargetBtn) {
    cheatEnemyTargetBtn.textContent = `Enemies Target Player: ${cheats.enemiesTargetPlayer ? "ON" : "OFF"}`;
    cheatEnemyTargetBtn.classList.toggle("on", cheats.enemiesTargetPlayer);
    cheatEnemyTargetBtn.classList.toggle("warn-off", !cheats.enemiesTargetPlayer);
  }

  document.querySelectorAll(".cheat-speed-btn").forEach((btn) => {
    btn.classList.toggle("on", Number(btn.dataset.speed) === cheats.gameSpeed);
  });
}

function setDevNoclip(enabled) {
  cheats.noclipFlight = Boolean(enabled);
  if (player) {
    player.vx = 0;
    player.vy = 0;
    player.sliding = false;
    player.slamming = false;
    player.dashTimer = 0;
    player.h = player.standH;
    if (whiplash && whiplash.mode !== "idle") cancelWhiplash(false);
    if (cheats.noclipFlight && hellevator && hellevator.phase === "start") {
      hellevator.freefallActive = false;
      hellevator.entering = false;
      hellevator.dropping = false;
    }
    spawnFloatingText(
      player.x,
      player.y - 36,
      cheats.noclipFlight ? "NOCLIP + FLIGHT ON" : "NOCLIP + FLIGHT OFF",
      cheats.noclipFlight ? "#22d3ee" : "#facc15",
      15
    );
  }
  syncCheatButtons();
  SFX.chime(cheats.noclipFlight ? 4 : 1);
}

cheatPassForm.addEventListener("submit", (evt) => {
  evt.preventDefault();
  ensureAudio();
  const entered = cheatPassInput.value.trim();
  if (entered === CHEAT_PASSWORD) {
    cheats.unlocked = true;
    cheatPassInput.value = "";
    cheatPassInput.blur();
    cheatPassForm.style.display = "none";
    cheatOpenBtn.classList.add("unlocked");
    SFX.chime(4);
    toggleCheatPanel(true);
    showBanner("CHEAT MENU UNLOCKED", "JUMP LEVELS, ADD P, OR UNLOCK ALL WEAPONS", 2.0);
  } else {
    SFX.buzz();
    cheatPassForm.classList.add("error");
    cheatPassInput.value = "";
    cheatPassInput.placeholder = "Wrong code!";
    setTimeout(() => {
      cheatPassForm.classList.remove("error");
      cheatPassInput.placeholder = "Password...";
    }, 900);
  }
});

cheatOpenBtn.addEventListener("click", () => {
  ensureAudio();
  toggleCheatPanel();
});

cheatCloseBtn.addEventListener("click", () => toggleCheatPanel(false));

function populateLevelSelectors() {
  if (startWaveSelect) {
    startWaveSelect.innerHTML = "";
    CAMPAIGN_LEVELS.forEach((lvl, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = `${lvl.code}: ${lvl.name}`;
      startWaveSelect.appendChild(opt);
    });
    const sb = document.getElementById("start-btn");
    if (sb && CAMPAIGN_LEVELS[0]) {
      sb.textContent = `${GAME_TEXT.playBtnPrefix} ${CAMPAIGN_LEVELS[0].code}`;
    }
  }
  const chipsWrap = document.getElementById("cheat-level-chips");
  if (chipsWrap) {
    chipsWrap.innerHTML = "";
    CAMPAIGN_LEVELS.forEach((lvl, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const hasBoss = Array.isArray(lvl.rooms) && lvl.rooms.some((r) => r.kind === "boss");
      btn.className = `btn btn-sm ${hasBoss ? "btn-outline-danger" : "btn-outline-secondary"} py-0 px-2`;
      btn.dataset.jumpLevel = String(idx);
      btn.textContent = `${lvl.code} ${lvl.name}`.slice(0, 22);
      btn.addEventListener("click", () => {
        ensureAudio();
        startCampaignLevel(idx, false);
        SFX.chime(3);
      });
      chipsWrap.appendChild(btn);
    });
  }
}
populateLevelSelectors();

cheatGodBtn.addEventListener("click", () => {
  cheats.godMode = !cheats.godMode;
  if (cheats.godMode && player) player.hp = player.maxHp;
  syncCheatButtons();
  SFX.chime(0);
});

cheatInfBtn.addEventListener("click", () => {
  cheats.infResources = !cheats.infResources;
  if (cheats.infResources && player) {
    player.stamina = player.maxStamina;
    player.coins = player.maxCoins;
  }
  syncCheatButtons();
  SFX.chime(1);
});

cheatNoCdBtn.addEventListener("click", () => {
  cheats.noCooldowns = !cheats.noCooldowns;
  if (cheats.noCooldowns && player) player.railCharge = 1.0;
  syncCheatButtons();
  SFX.chime(2);
});

cheatOhkBtn.addEventListener("click", () => {
  cheats.oneHitKill = !cheats.oneHitKill;
  syncCheatButtons();
  SFX.chime(3);
});

cheatFlyBtn.addEventListener("click", () => {
  cheats.moonJump = !cheats.moonJump;
  syncCheatButtons();
  SFX.chime(4);
});

cheatDevModeBtn.addEventListener("click", () => {
  ensureAudio();
  cheats.devMode = !cheats.devMode;
  if (!cheats.devMode) {
    cheats.noclipFlight = false;
    cheats.enemiesTargetPlayer = true;
    if (player) {
      player.vx = 0;
      player.vy = 0;
    }
  }
  syncCheatButtons();
  SFX.chime(cheats.devMode ? 3 : 0);
  if (player) {
    spawnFloatingText(
      player.x,
      player.y - 38,
      cheats.devMode ? "DEV MODE ENABLED" : "DEV MODE DISABLED",
      cheats.devMode ? "#22d3ee" : "#94a3b8",
      16
    );
  }
});

cheatNoclipBtn.addEventListener("click", () => {
  ensureAudio();
  if (!cheats.devMode) cheats.devMode = true;
  setDevNoclip(!cheats.noclipFlight);
});

cheatEnemyTargetBtn.addEventListener("click", () => {
  ensureAudio();
  if (!cheats.devMode) cheats.devMode = true;
  cheats.enemiesTargetPlayer = !cheats.enemiesTargetPlayer;
  syncCheatButtons();
  SFX.chime(cheats.enemiesTargetPlayer ? 2 : 0);
  if (player) {
    spawnFloatingText(
      player.x,
      player.y - 36,
      cheats.enemiesTargetPlayer ? "ENEMIES TARGET PLAYER: ON" : "ENEMIES TARGET PLAYER: OFF",
      cheats.enemiesTargetPlayer ? "#4ade80" : "#fb923c",
      15
    );
  }
});

document.querySelectorAll(".cheat-speed-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    cheats.gameSpeed = Number(btn.dataset.speed) || 1;
    syncCheatButtons();
    SFX.chime(2);
  });
});

document.getElementById("cheat-heal-btn").addEventListener("click", () => {
  if (!player) return;
  ensureAudio();
  player.hp = player.maxHp;
  player.stamina = player.maxStamina;
  player.coins = player.maxCoins;
  player.railCharge = 1.0;
  SFX.chime(4);
  spawnShockwave(player.x, player.y, 90, "#4ade80", 4);
  spawnFloatingText(player.x, player.y - 30, "FULL RESTORE!", "#4ade80", 16);
  updateHUD();
});

document.getElementById("cheat-style-btn").addEventListener("click", () => {
  ensureAudio();
  progression.bankP += 10000;
  saveProgression();
  stylePoints = 7500;
  styleDecayTimer = 6.0;
  SFX.win();
  if (player) spawnFloatingText(player.x, player.y - 34, "+10,000 P!", "#fde047", 18);
  if (terminalOpen) renderTerminalShop();
  updateHUD();
});

document.getElementById("cheat-unlock-weps-btn").addEventListener("click", () => {
  ensureAudio();
  Object.keys(progression.owned).forEach((k) => (progression.owned[k] = true));
  saveProgression();
  SFX.win();
  syncWeaponCardsUI();
  if (terminalOpen) renderTerminalShop();
  showBanner("FULL ARSENAL UNLOCKED!", "ALL 4 SLOTS & ALTERNATE WEAPONS READY", 2.0);
});

document.getElementById("cheat-nuke-btn").addEventListener("click", () => {
  ensureAudio();
  spawners = [];
  enemies.forEach((e) => {
    if (e.dead) return;
    e.immortal = false;
    damageEnemy(e, 999999, 0, -200, "+CHEAT NUKE");
  });
  if (puzzle && !puzzle.solved) {
    completePuzzleRound();
  }
  screenShake = 0.35;
  SFX.boom();
});

document.getElementById("cheat-skip-btn").addEventListener("click", () => {
  ensureAudio();
  if (!player || state === "start" || state === "gameover" || state === "level_clear") {
    startCampaignLevel(currentLevelIndex, false);
  } else if (hellevator && hellevator.freefallActive) {
    hellevator.freefallTimer = 0.01;
  } else {
    loadCampaignRoom(currentRoomIndex + 1, false);
  }
});

// =========================================================================
// Fullscreen (PC & Mobile + iOS Fallback) & Mobile Multi-Touch Controls
// =========================================================================
const gameShell = document.getElementById("game-shell");
const fullscreenBtn = document.getElementById("fullscreen-btn");
const touchToggleBtn = document.getElementById("touch-toggle-btn");
const tMovePad = document.getElementById("t-move-pad");
const tLeftEl = document.getElementById("t-left");
const tRightEl = document.getElementById("t-right");
const tDashBtn = document.getElementById("t-dash");
const tSlamBtn = document.getElementById("t-slam");
const tSwapBtn = document.getElementById("t-swap");
const tWhipBtn = document.getElementById("t-whip");
const tParryBtn = document.getElementById("t-parry");
const tAltBtn = document.getElementById("t-alt");
const tJumpBtn = document.getElementById("t-jump");
const tFireBtn = document.getElementById("t-fire");

const isTouchDevice =
  "ontouchstart" in window ||
  navigator.maxTouchPoints > 0 ||
  (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);

let touchControlsOn = isTouchDevice;
let aimTouchId = null;
let moveTouchId = null;
let touchFireHeld = false;
let lastManualAimTime = -10;

function syncTouchModeUI() {
  document.body.classList.toggle("touch-on", touchControlsOn);
  touchToggleBtn.classList.toggle("active", touchControlsOn);
  touchToggleBtn.textContent = touchControlsOn ? "Touch: ON" : "Touch";
}

touchToggleBtn.addEventListener("click", () => {
  touchControlsOn = !touchControlsOn;
  syncTouchModeUI();
});

syncTouchModeUI();

// --- Fullscreen Handling (Works on PC, Android, & iOS Safari) ---
function isFullscreenActive() {
  return Boolean(
    document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.body.classList.contains("pseudo-fullscreen")
  );
}

function syncFullscreenUI() {
  const fs = isFullscreenActive();
  fullscreenBtn.textContent = fs ? "Exit" : "Full";
  fullscreenBtn.classList.toggle("active", fs);
}

async function toggleFullscreen() {
  ensureAudio();
  if (isFullscreenActive()) {
    document.body.classList.remove("pseudo-fullscreen");
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    } catch {}
    syncFullscreenUI();
    return;
  }

  // Try native Fullscreen API first; gracefully fall back to CSS Fullscreen (iOS Safari)
  let enteredNative = false;
  try {
    if (gameShell.requestFullscreen) {
      await gameShell.requestFullscreen({ navigationUI: "hide" });
      enteredNative = true;
    } else if (gameShell.webkitRequestFullscreen) {
      gameShell.webkitRequestFullscreen();
      enteredNative = true;
    }
  } catch {
    enteredNative = false;
  }

  if (!enteredNative) {
    document.body.classList.add("pseudo-fullscreen");
    window.scrollTo(0, 0);
  }

  // Best-effort landscape lock on mobile browsers that allow it
  if (isTouchDevice && screen.orientation && screen.orientation.lock) {
    screen.orientation.lock("landscape").catch(() => {});
  }
  syncFullscreenUI();
}

fullscreenBtn.addEventListener("click", toggleFullscreen);
document.addEventListener("fullscreenchange", syncFullscreenUI);
document.addEventListener("webkitfullscreenchange", syncFullscreenUI);

// --- Smart Touch Auto-Aim Helper (when using FIRE/WHIP/ALT buttons without dragging) ---
function applyTouchAutoAim(forWhiplash = false) {
  if (!player) return;
  const now = performance.now() / 1000;
  // Respect recent direct finger aim on canvas
  if (aimTouchId !== null || now - lastManualAimTime < 0.85) return;

  let targetX = null;
  let targetY = null;
  let bestDist = Infinity;

  // 1. Prioritize active mortal enemies/bosses
  enemies.forEach((e) => {
    if (e.dead || (e.immortal && !forWhiplash)) return;
    const d = Math.hypot(e.x - player.x, e.y - player.y);
    if (d < bestDist) {
      bestDist = d;
      targetX = e.x;
      targetY = e.y;
    }
  });

  // 2. Check active puzzle targets (sequence switches / coins / hookpoints)
  if (targetX === null && puzzle && !puzzle.solved) {
    if (puzzle.kind === "sequence" || (puzzle.kind === "omega_trial" && puzzle.stage === 3)) {
      const nextSw = puzzle.switches.find((s) => !s.activated && s.orderNum === puzzle.nextStep);
      if (nextSw) {
        targetX = nextSw.x;
        targetY = nextSw.y;
      }
    }
  }

  // 3. If Whiplashing and no enemy nearby, aim at nearest green Hookpoint
  if (targetX === null && forWhiplash && HOOKPOINTS.length > 0) {
    HOOKPOINTS.forEach((hp) => {
      const d = Math.hypot(hp.x - player.x, hp.y - player.y);
      if (d < bestDist) {
        bestDist = d;
        targetX = hp.x;
        targetY = hp.y;
      }
    });
  }

  if (targetX !== null && targetY !== null) {
    mouse.x = targetX;
    mouse.y = targetY;
    player.aimAngle = Math.atan2(mouse.y - (player.y - 4), mouse.x - player.x);
    player.facing = Math.cos(player.aimAngle) >= 0 ? 1 : -1;
  }
}

// --- Canvas Direct Multi-Touch Aim & Fire ---
function setMouseFromClient(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  mouse.canvasX = ((clientX - rect.left) * W) / rect.width;
  mouse.canvasY = ((clientY - rect.top) * H) / rect.height;
  mouse.hasScreenPos = true;
  mouse.x = camera.x + (mouse.canvasX - W / 2) / camera.zoom;
  mouse.y = camera.y + (mouse.canvasY - H / 2) / camera.zoom;
  lastManualAimTime = performance.now() / 1000;
}

canvas.addEventListener(
  "touchstart",
  (evt) => {
    if (state !== "playing") return;
    evt.preventDefault();
    ensureAudio();
    for (const t of evt.changedTouches) {
      if (aimTouchId === null) {
        aimTouchId = t.identifier;
        setMouseFromClient(t.clientX, t.clientY);
        mouse.down = true;
        firePrimary();
        break;
      }
    }
  },
  { passive: false }
);

canvas.addEventListener(
  "touchmove",
  (evt) => {
    if (state !== "playing") return;
    evt.preventDefault();
    for (const t of evt.changedTouches) {
      if (t.identifier === aimTouchId) {
        setMouseFromClient(t.clientX, t.clientY);
        break;
      }
    }
  },
  { passive: false }
);

function endCanvasAimTouch(evt) {
  for (const t of evt.changedTouches) {
    if (t.identifier === aimTouchId) {
      aimTouchId = null;
      if (!touchFireHeld) mouse.down = false;
      break;
    }
  }
}
canvas.addEventListener("touchend", endCanvasAimTouch);
canvas.addEventListener("touchcancel", endCanvasAimTouch);

// --- Left Continuous Move Pad (Slide thumb seamlessly between Left & Right) ---
function updateMovePadFromClientX(clientX) {
  const rect = tMovePad.getBoundingClientRect();
  const rel = (clientX - rect.left) / rect.width;
  const goLeft = rel < 0.5;
  keys["a"] = goLeft;
  keys["d"] = !goLeft;
  tLeftEl.classList.toggle("pressed", goLeft);
  tRightEl.classList.toggle("pressed", !goLeft);
}

function clearMovePad() {
  moveTouchId = null;
  keys["a"] = false;
  keys["d"] = false;
  tLeftEl.classList.remove("pressed");
  tRightEl.classList.remove("pressed");
}

tMovePad.addEventListener(
  "touchstart",
  (evt) => {
    evt.preventDefault();
    ensureAudio();
    const t = evt.changedTouches[0];
    moveTouchId = t.identifier;
    updateMovePadFromClientX(t.clientX);
  },
  { passive: false }
);

tMovePad.addEventListener(
  "touchmove",
  (evt) => {
    evt.preventDefault();
    for (const t of evt.changedTouches) {
      if (t.identifier === moveTouchId) {
        updateMovePadFromClientX(t.clientX);
        break;
      }
    }
  },
  { passive: false }
);

tMovePad.addEventListener("touchend", (evt) => {
  for (const t of evt.changedTouches) {
    if (t.identifier === moveTouchId) {
      clearMovePad();
      break;
    }
  }
});
tMovePad.addEventListener("touchcancel", clearMovePad);

// Mouse support for testing touch pad on desktop too
let movePadMouseDown = false;
tMovePad.addEventListener("mousedown", (evt) => {
  evt.preventDefault();
  ensureAudio();
  movePadMouseDown = true;
  updateMovePadFromClientX(evt.clientX);
});
window.addEventListener("mousemove", (evt) => {
  if (movePadMouseDown) updateMovePadFromClientX(evt.clientX);
});
window.addEventListener("mouseup", () => {
  if (movePadMouseDown) {
    movePadMouseDown = false;
    clearMovePad();
  }
});

// Helper to bind tap/hold touch buttons cleanly for both touch & mouse clicks
function bindTouchButton(el, onDown, onUp = null) {
  let activeTouch = null;

  el.addEventListener(
    "touchstart",
    (evt) => {
      evt.preventDefault();
      ensureAudio();
      if (activeTouch === null) {
        activeTouch = evt.changedTouches[0].identifier;
        el.classList.add("pressed");
        onDown();
      }
    },
    { passive: false }
  );

  const releaseTouch = (evt) => {
    for (const t of evt.changedTouches) {
      if (t.identifier === activeTouch) {
        activeTouch = null;
        el.classList.remove("pressed");
        if (onUp) onUp();
        break;
      }
    }
  };
  el.addEventListener("touchend", releaseTouch);
  el.addEventListener("touchcancel", releaseTouch);

  el.addEventListener("mousedown", (evt) => {
    evt.preventDefault();
    ensureAudio();
    el.classList.add("pressed");
    onDown();
  });
  const releaseMouse = () => {
    if (el.classList.contains("pressed") && activeTouch === null) {
      el.classList.remove("pressed");
      if (onUp) onUp();
    }
  };
  el.addEventListener("mouseup", releaseMouse);
  el.addEventListener("mouseleave", releaseMouse);
}

bindTouchButton(tDashBtn, () => doDash());
bindTouchButton(
  tSlamBtn,
  () => {
    keys["c"] = true;
    triggerSlideOrSlam();
  },
  () => {
    keys["c"] = false;
  }
);
bindTouchButton(
  tJumpBtn,
  () => {
    keys["w"] = true;
    doJump(false);
  },
  () => {
    keys["w"] = false;
  }
);
bindTouchButton(tParryBtn, () => {
  applyTouchAutoAim(false);
  doPunchParry();
});
bindTouchButton(tWhipBtn, () => {
  applyTouchAutoAim(true);
  triggerWhiplash();
});
bindTouchButton(tAltBtn, () => {
  applyTouchAutoAim(false);
  fireAlt();
});
bindTouchButton(tSwapBtn, () => {
  cycleUnlockedWeapon(1);
});
bindTouchButton(
  tFireBtn,
  () => {
    touchFireHeld = true;
    mouse.down = true;
    applyTouchAutoAim(false);
    firePrimary();
  },
  () => {
    touchFireHeld = false;
    if (aimTouchId === null) mouse.down = false;
  }
);


// =========================================================================
// Poki-Style Giant Canvas Auto-Fitter & Collapsible Side Rail
// =========================================================================
const stageWrapEl = document.getElementById("stage-wrap");
const sidebarCollapseBtn = document.getElementById("sidebar-collapse-btn");
const sidebarExpandBtn = document.getElementById("sidebar-expand-btn");
const miniPauseBtn = document.getElementById("mini-pause-btn");
const miniFullBtn = document.getElementById("mini-full-btn");

function fitCanvasToStage() {
  if (!stageWrapEl) return;
  const availW = stageWrapEl.clientWidth;
  const availH = stageWrapEl.clientHeight;
  if (availW <= 0 || availH <= 0) return;

  const aspect = W / H; // 1020 / 580
  let drawW = availW;
  let drawH = drawW / aspect;
  if (drawH > availH) {
    drawH = availH;
    drawW = drawH * aspect;
  }
  canvas.style.width = `${Math.floor(drawW)}px`;
  canvas.style.height = `${Math.floor(drawH)}px`;
}

function toggleSideRail(forceCollapse = null) {
  const collapsed =
    forceCollapse === null
      ? !document.body.classList.contains("sidebar-collapsed")
      : Boolean(forceCollapse);
  document.body.classList.toggle("sidebar-collapsed", collapsed);
  requestAnimationFrame(fitCanvasToStage);
}

if (sidebarCollapseBtn) {
  sidebarCollapseBtn.addEventListener("click", () => toggleSideRail(true));
}
if (sidebarExpandBtn) {
  sidebarExpandBtn.addEventListener("click", () => toggleSideRail(false));
}
if (miniPauseBtn) {
  miniPauseBtn.addEventListener("click", togglePause);
}
if (miniFullBtn) {
  miniFullBtn.addEventListener("click", toggleFullscreen);
}

if (typeof ResizeObserver !== "undefined" && stageWrapEl) {
  new ResizeObserver(fitCanvasToStage).observe(stageWrapEl);
}
window.addEventListener("resize", fitCanvasToStage);
document.addEventListener("fullscreenchange", () => setTimeout(fitCanvasToStage, 40));
document.addEventListener("webkitfullscreenchange", () => setTimeout(fitCanvasToStage, 40));
fitCanvasToStage();


// =========================================================================
// >>> [GUIDE 7] LIVE IN-GAME FLOOR & DOOR EDITOR ([EDITOR] [B])
// =========================================================================
const editorPanel = document.getElementById("editor-panel");
const editorOpenBtn = document.getElementById("editor-open-btn");
const editorCloseBtn = document.getElementById("editor-close-btn");
const editorRoomBadge = document.getElementById("editor-room-badge");
const edSegPills = document.getElementById("ed-seg-pills");
const edSegSplitBtn = document.getElementById("ed-seg-split");
const edSegDelBtn = document.getElementById("ed-seg-del");
const edSegFlatBtn = document.getElementById("ed-seg-flat");
const edFlUp20Btn = document.getElementById("ed-fl-up20");
const edFlUp5Btn = document.getElementById("ed-fl-up5");
const edFlDn5Btn = document.getElementById("ed-fl-dn5");
const edFlDn20Btn = document.getElementById("ed-fl-dn20");
const edSegLockFlat = document.getElementById("ed-seg-lock-flat");
const edYStartRange = document.getElementById("ed-ystart-range");
const edYEndRange = document.getElementById("ed-yend-range");
const edYStartVal = document.getElementById("ed-ystart-val");
const edYEndVal = document.getElementById("ed-yend-val");
const edEntLeftBtn = document.getElementById("ed-ent-left");
const edEntMidBtn = document.getElementById("ed-ent-mid");
const edEntRightBtn = document.getElementById("ed-ent-right");
const edEntSnap = document.getElementById("ed-ent-snap");
const edEntX = document.getElementById("ed-ent-x");
const edEntY = document.getElementById("ed-ent-y");
const edEntXRange = document.getElementById("ed-ent-x-range");
const edExtLeftBtn = document.getElementById("ed-ext-left");
const edExtMidBtn = document.getElementById("ed-ext-mid");
const edExtRightBtn = document.getElementById("ed-ext-right");
const edExtSnap = document.getElementById("ed-ext-snap");
const edExtX = document.getElementById("ed-ext-x");
const edExtY = document.getElementById("ed-ext-y");
const edExtXRange = document.getElementById("ed-ext-x-range");
const edExportText = document.getElementById("ed-export-text");
const edCopyBtn = document.getElementById("ed-copy-btn");
const edBgMode = document.getElementById("ed-bg-mode");
const edBgTop = document.getElementById("ed-bg-top");
const edBgBot = document.getElementById("ed-bg-bot");
const edBgImageBox = document.getElementById("ed-bg-image-box");
const edBgUrl = document.getElementById("ed-bg-url");
const edBgFile = document.getElementById("ed-bg-file");
const edBgFit = document.getElementById("ed-bg-fit");
const edBgOpacity = document.getElementById("ed-bg-opacity");
const edBgOpacityVal = document.getElementById("ed-bg-opacity-val");
const edBgShapesBox = document.getElementById("ed-bg-shapes-box");
const edBgShapeColor = document.getElementById("ed-bg-shape-color");
const edBgAddRectBtn = document.getElementById("ed-bg-add-rect");
const edBgAddCircleBtn = document.getElementById("ed-bg-add-circle");
const edBgAddBlockBtn = document.getElementById("ed-bg-add-block");
const edBgUndoBtn = document.getElementById("ed-bg-undo");
const edBgClearBtn = document.getElementById("ed-bg-clear");

const editorState = {
  open: false,
  selectedSeg: 0,
  dragging: null, // { kind: "seg_mid"|"seg_left"|"seg_right"|"entrance"|"exit", segIdx }
};

function getEditableRoom() {
  const rm = worldRooms[currentRoomIndex];
  if (!rm || (rm.kind !== "combat" && rm.kind !== "boss" && rm.kind !== "puzzle")) return null;
  return rm;
}

function ensureEditableRoomData(rm) {
  if (!rm) return;
  if (!rm.floorSegments || rm.floorSegments.length === 0) {
    rm.floorSegments = [
      { x: 0, w: Math.round(rm.w / 3), yStart: FLOOR_Y, yEnd: FLOOR_Y },
      { x: Math.round(rm.w / 3), w: Math.round(rm.w / 3), yStart: FLOOR_Y, yEnd: FLOOR_Y },
      { x: Math.round((rm.w * 2) / 3), w: rm.w - Math.round((rm.w * 2) / 3), yStart: FLOOR_Y, yEnd: FLOOR_Y },
    ];
  }
  if (!rm.entranceDoor) {
    rm.entranceDoor = { x: 0, y: "auto", snapToFloor: true, w: 24, h: 122 };
  }
  if (!rm.exitDoor) {
    rm.exitDoor = { x: rm.w - 24, y: "auto", snapToFloor: true, w: 24, h: 122 };
  }
  if (!rm.background) {
    rm.background = {
      mode: "theme",
      skyTop: "#ffffff",
      skyBot: "#dbeafe",
      imageUrl: "",
      fit: "cover",
      opacity: 1,
      shapes: [],
    };
  }
}

function toggleEditorPanel(forceState = null) {
  editorState.open = forceState === null ? !editorState.open : Boolean(forceState);
  editorState.dragging = null;
  if (editorState.open && cheats.menuOpen) toggleCheatPanel(false);
  if (editorPanel) editorPanel.classList.toggle("open", editorState.open);
  if (editorOpenBtn) editorOpenBtn.classList.toggle("active", editorState.open);
  if (editorState.open) {
    const rm = getEditableRoom();
    if (rm) ensureEditableRoomData(rm);
    syncEditorPanel();
  }
}

function formatRoomExportCode(rm) {
  if (!rm) return "// Enter a Combat or Boss room to edit its floor, doors & background!";
  const segLines = (rm.floorSegments || [])
    .map(
      (s) =>
        `  { x: ${Math.round(s.x)}, w: ${Math.round(s.w)}, yStart: ${Math.round(s.yStart)}, yEnd: ${Math.round(s.yEnd)} },`
    )
    .join("\n");
  const ent = rm.entranceDoor || { x: 0, y: "auto", snapToFloor: true, w: 24, h: 122 };
  const ext = rm.exitDoor || { x: rm.w - 24, y: "auto", snapToFloor: true, w: 24, h: 122 };
  const entY = ent.snapToFloor ? '"auto"' : Math.round(Number(ent.y) || FLOOR_Y);
  const extY = ext.snapToFloor ? '"auto"' : Math.round(Number(ext.y) || FLOOR_Y);
  let out =
    `floorSegments: [\n${segLines}\n],\n` +
    `entranceDoor: { x: ${Math.round(ent.x)}, y: ${entY}, w: ${ent.w || 24}, h: ${ent.h || 122} },\n` +
    `exitDoor:     { x: ${Math.round(ext.x)}, y: ${extY}, w: ${ext.w || 24}, h: ${ext.h || 122} },`;

  const bg = rm.background;
  if (bg && bg.mode !== "theme") {
    const isDataUrl = typeof bg.imageUrl === "string" && bg.imageUrl.startsWith("data:");
    const imgOut = isDataUrl ? "images/your-background.png" : (bg.imageUrl || "");
    const shapeLines = (bg.shapes || [])
      .map((s) =>
        s.type === "circle"
          ? `    { type: "circle", x: ${Math.round(s.x)}, y: ${Math.round(s.y)}, r: ${Math.round(s.r || 48)}, color: "${s.color || "#fde047"}" },`
          : `    { type: "rect", x: ${Math.round(s.x)}, y: ${Math.round(s.y)}, w: ${Math.round(s.w || 68)}, h: ${Math.round(s.h || 68)}, color: "${s.color || "#94a3b8"}" },`
      )
      .join("\n");
    out +=
      `\nbackground: {\n` +
      `  mode: "${bg.mode}",\n` +
      `  skyTop: "${bg.skyTop}",\n` +
      `  skyBot: "${bg.skyBot}",\n` +
      `  imageUrl: "${imgOut}",${isDataUrl ? " // Save your uploaded image into images/ for GitHub Pages" : ""}\n` +
      `  fit: "${bg.fit || "cover"}",\n` +
      `  opacity: ${Number((bg.opacity ?? 1).toFixed(2))},\n` +
      (shapeLines ? `  shapes: [\n${shapeLines}\n  ],\n` : `  shapes: [],\n`) +
      `},`;
  }
  return out;
}

function keepEntitiesAboveEditedFloor(rm) {
  if (!rm) return;
  if (player && getWorldRoomAtX(player.x) === rm) {
    const fy = getRoomFloorYAt(rm, player.x);
    if (player.y + player.h / 2 > fy) {
      player.y = fy - player.h / 2;
      player.vy = 0;
      player.onGround = true;
    }
  }
  enemies.forEach((e) => {
    if (!e.flying && e.x >= rm.x0 && e.x <= rm.x1) {
      const fy = getRoomFloorYAt(rm, e.x);
      if (e.y + e.h / 2 > fy) {
        e.y = fy - e.h / 2;
        e.vy = 0;
        e.onGround = true;
      }
    }
  });
}

function syncEditorPanel() {
  if (!editorPanel) return;
  const rm = getEditableRoom();
  if (!rm) {
    if (editorRoomBadge) editorRoomBadge.textContent = "Walk into a Combat/Boss room to edit its floor & doors!";
    if (edSegPills) edSegPills.innerHTML = "";
    if (edExportText) edExportText.value = formatRoomExportCode(null);
    return;
  }
  ensureEditableRoomData(rm);
  if (editorState.selectedSeg >= rm.floorSegments.length) {
    editorState.selectedSeg = Math.max(0, rm.floorSegments.length - 1);
  }
  if (editorRoomBadge) {
    editorRoomBadge.textContent = `Editing: ${rm.title} (Room ${rm.idx + 1} | ${rm.floorSegments.length} Floor Segments)`;
  }

  // Segment pills
  if (edSegPills) {
    edSegPills.innerHTML = "";
    rm.floorSegments.forEach((s, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `btn btn-sm py-0 px-2 ${idx === editorState.selectedSeg ? "btn-info text-dark fw-bold" : "btn-outline-secondary"}`;
      b.textContent = `#${idx + 1} (Y:${Math.round(s.yStart)}${Math.round(s.yStart) !== Math.round(s.yEnd) ? "->" + Math.round(s.yEnd) : ""})`;
      b.addEventListener("click", () => {
        editorState.selectedSeg = idx;
        syncEditorPanel();
      });
      edSegPills.appendChild(b);
    });
  }

  const seg = rm.floorSegments[editorState.selectedSeg];
  if (seg) {
    const isFlat = Math.abs(seg.yStart - seg.yEnd) < 1;
    if (edYStartRange) edYStartRange.value = String(Math.round(seg.yStart));
    if (edYEndRange) edYEndRange.value = String(Math.round(seg.yEnd));
    if (edYStartVal) edYStartVal.textContent = String(Math.round(seg.yStart));
    if (edYEndVal) edYEndVal.textContent = String(Math.round(seg.yEnd));
    if (edSegLockFlat && !isFlat && edSegLockFlat.checked) {
      edSegLockFlat.checked = false;
    }
  }

  // Entrance & Exit door fields
  const entRect = getDoorRect(rm, "entrance");
  const extRect = getDoorRect(rm, "exit");
  if (edEntSnap) edEntSnap.checked = Boolean(rm.entranceDoor.snapToFloor);
  if (edEntX) edEntX.value = String(Math.round(entRect.x));
  if (edEntXRange) edEntXRange.value = String(Math.round(entRect.x));
  if (edEntY) {
    edEntY.value = String(Math.round(entRect.yBot));
    edEntY.disabled = Boolean(rm.entranceDoor.snapToFloor);
  }
  if (edExtSnap) edExtSnap.checked = Boolean(rm.exitDoor.snapToFloor);
  if (edExtX) edExtX.value = String(Math.round(extRect.x));
  if (edExtXRange) edExtXRange.value = String(Math.round(extRect.x));
  if (edExtY) {
    edExtY.value = String(Math.round(extRect.yBot));
    edExtY.disabled = Boolean(rm.exitDoor.snapToFloor);
  }

  // Background controls sync
  const bg = rm.background;
  if (bg) {
    if (edBgMode) edBgMode.value = bg.mode || "theme";
    if (edBgTop) edBgTop.value = bg.skyTop || "#ffffff";
    if (edBgBot) edBgBot.value = bg.skyBot || "#dbeafe";
    if (edBgUrl && document.activeElement !== edBgUrl) {
      edBgUrl.value = bg.imageUrl && bg.imageUrl.startsWith("data:") ? "[Uploaded Image Preview]" : (bg.imageUrl || "");
    }
    if (edBgFit) edBgFit.value = bg.fit || "cover";
    const pct = Math.round((bg.opacity !== undefined ? bg.opacity : 1) * 100);
    if (edBgOpacity) edBgOpacity.value = String(pct);
    if (edBgOpacityVal) edBgOpacityVal.textContent = `${pct}%`;
    if (edBgImageBox) edBgImageBox.style.display = bg.mode === "image" ? "flex" : "none";
    if (edBgShapesBox) edBgShapesBox.style.display = bg.mode === "theme" ? "none" : "flex";
  }

  if (edExportText) edExportText.value = formatRoomExportCode(rm);
}

function drawEditorRoomOverlay(rm) {
  if (!rm || !rm.floorSegments) return;
  ctx.save();
  // Segment handles
  rm.floorSegments.forEach((seg, idx) => {
    const isSel = idx === editorState.selectedSeg;
    const midX = seg.x + seg.w / 2;
    const midY = (seg.yStart + seg.yEnd) / 2;

    // Center UP/DOWN drag pill
    ctx.fillStyle = isSel ? "#0ea5e9" : "rgba(30, 41, 59, 0.9)";
    ctx.strokeStyle = isSel ? "#ffffff" : "#38bdf8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(midX - 24, midY - 12, 48, 22, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isSel ? "#09090b" : "#e0f2fe";
    ctx.font = '800 10px "Segoe UI", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(`#${idx + 1}`, midX, midY + 3);

    // Left & Right slope corner handles on selected segment
    if (isSel) {
      [
        { x: seg.x + 8, y: seg.yStart },
        { x: seg.x + seg.w - 8, y: seg.yEnd },
      ].forEach((pt) => {
        ctx.fillStyle = "#fde047";
        ctx.strokeStyle = "#09090b";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    }
  });

  // Draggable Entrance & Exit Door handles
  const ent = getDoorRect(rm, "entrance");
  const ext = getDoorRect(rm, "exit");
  [
    { rect: ent, label: "IN", col: "#38bdf8" },
    { rect: ext, label: "OUT", col: "#4ade80" },
  ].forEach((d) => {
    const cx = Math.max(18, Math.min(rm.w - 18, d.rect.x + d.rect.w / 2));
    const cy = d.rect.yTop + d.rect.h / 2;
    ctx.fillStyle = d.col;
    ctx.strokeStyle = "#09090b";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#09090b";
    ctx.font = '900 9.5px "Segoe UI", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(d.label, cx, cy + 3.5);
  });

  // Draggable Built Background Shapes outlines
  if (rm.background && rm.background.mode !== "theme" && Array.isArray(rm.background.shapes)) {
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 1.5;
    rm.background.shapes.forEach((s, idx) => {
      if (s.type === "circle") {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r || 36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "rgba(15, 23, 42, 0.8)";
        ctx.fillRect(s.x - 14, s.y - 8, 28, 16);
        ctx.fillStyle = "#fde047";
        ctx.font = '800 9px "Segoe UI", sans-serif';
        ctx.textAlign = "center";
        ctx.fillText(`S${idx + 1}`, s.x, s.y + 3);
      } else {
        const sw = s.w || 68;
        const sh = s.h || 68;
        ctx.strokeRect(s.x, s.y, sw, sh);
        ctx.fillStyle = "rgba(15, 23, 42, 0.8)";
        ctx.fillRect(s.x + sw / 2 - 14, s.y + sh / 2 - 8, 28, 16);
        ctx.fillStyle = "#fde047";
        ctx.font = '800 9px "Segoe UI", sans-serif';
        ctx.textAlign = "center";
        ctx.fillText(`S${idx + 1}`, s.x + sw / 2, s.y + sh / 2 + 3);
      }
    });
    ctx.setLineDash([]);
  }
  ctx.restore();
}

function handleEditorCanvasMouseDown(wx, wy) {
  const rm = getEditableRoom();
  if (!rm) return false;
  ensureEditableRoomData(rm);
  const lx = wx - rm.x0;
  const ly = wy;

  // 1. Check Entrance / Exit door drag handles first
  const ent = getDoorRect(rm, "entrance");
  const entCx = Math.max(18, Math.min(rm.w - 18, ent.x + ent.w / 2));
  const entCy = ent.yTop + ent.h / 2;
  if (Math.hypot(lx - entCx, ly - entCy) <= 20) {
    editorState.dragging = { kind: "entrance" };
    return true;
  }

  const ext = getDoorRect(rm, "exit");
  const extCx = Math.max(18, Math.min(rm.w - 18, ext.x + ext.w / 2));
  const extCy = ext.yTop + ext.h / 2;
  if (Math.hypot(lx - extCx, ly - extCy) <= 20) {
    editorState.dragging = { kind: "exit" };
    return true;
  }

  // 2. Check selected segment corner slope handles
  const sel = rm.floorSegments[editorState.selectedSeg];
  if (sel) {
    if (Math.hypot(lx - (sel.x + 8), ly - sel.yStart) <= 14) {
      editorState.dragging = { kind: "seg_left", segIdx: editorState.selectedSeg };
      return true;
    }
    if (Math.hypot(lx - (sel.x + sel.w - 8), ly - sel.yEnd) <= 14) {
      editorState.dragging = { kind: "seg_right", segIdx: editorState.selectedSeg };
      return true;
    }
  }

  // 3. Check any segment center handle or top edge
  for (let i = 0; i < rm.floorSegments.length; i++) {
    const s = rm.floorSegments[i];
    if (lx >= s.x && lx <= s.x + s.w) {
      const t = s.w > 0 ? (lx - s.x) / s.w : 0;
      const topY = s.yStart + (s.yEnd - s.yStart) * t;
      if (Math.abs(ly - topY) <= 28 || ly >= topY) {
        editorState.selectedSeg = i;
        editorState.dragging = { kind: "seg_mid", segIdx: i, startY: ly, origStart: s.yStart, origEnd: s.yEnd };
        syncEditorPanel();
        return true;
      }
    }
  }

  // 4. Check built background shapes (top-most first)
  if (rm.background && rm.background.mode !== "theme" && Array.isArray(rm.background.shapes)) {
    for (let i = rm.background.shapes.length - 1; i >= 0; i--) {
      const s = rm.background.shapes[i];
      if (s.type === "circle") {
        if (Math.hypot(lx - s.x, ly - s.y) <= (s.r || 36)) {
          editorState.dragging = { kind: "bg_shape", shapeIdx: i, offX: lx - s.x, offY: ly - s.y };
          return true;
        }
      } else {
        const sw = s.w || 68;
        const sh = s.h || 68;
        if (lx >= s.x && lx <= s.x + sw && ly >= s.y && ly <= s.y + sh) {
          editorState.dragging = { kind: "bg_shape", shapeIdx: i, offX: lx - s.x, offY: ly - s.y };
          return true;
        }
      }
    }
  }
  return false;
}

function handleEditorCanvasMouseMove(wx, wy) {
  if (!editorState.open || !editorState.dragging) return;
  const rm = getEditableRoom();
  if (!rm || !rm.floorSegments) return;
  const lx = Math.max(0, Math.min(rm.w - 24, wx - rm.x0));
  const ly = Math.max(160, Math.min(FLOOR_Y, wy));
  const d = editorState.dragging;

  if (d.kind === "entrance") {
    rm.entranceDoor.x = Math.round(lx / 4) * 4;
    if (!rm.entranceDoor.snapToFloor) {
      rm.entranceDoor.y = Math.max(140, Math.min(FLOOR_Y, Math.round((wy + 61) / 4) * 4));
    }
  } else if (d.kind === "exit") {
    rm.exitDoor.x = Math.round(lx / 4) * 4;
    if (!rm.exitDoor.snapToFloor) {
      rm.exitDoor.y = Math.max(140, Math.min(FLOOR_Y, Math.round((wy + 61) / 4) * 4));
    }
  } else if (d.kind === "seg_left") {
    const s = rm.floorSegments[d.segIdx];
    if (s) {
      s.yStart = Math.round(ly / 2) * 2;
      if (edSegLockFlat && edSegLockFlat.checked) s.yEnd = s.yStart;
    }
  } else if (d.kind === "seg_right") {
    const s = rm.floorSegments[d.segIdx];
    if (s) {
      s.yEnd = Math.round(ly / 2) * 2;
      if (edSegLockFlat && edSegLockFlat.checked) s.yStart = s.yEnd;
    }
  } else if (d.kind === "seg_mid") {
    const s = rm.floorSegments[d.segIdx];
    if (s) {
      const delta = Math.round((wy - d.startY) / 2) * 2;
      s.yStart = Math.max(160, Math.min(FLOOR_Y, d.origStart + delta));
      s.yEnd = Math.max(160, Math.min(FLOOR_Y, d.origEnd + delta));
    }
  } else if (d.kind === "bg_shape" && rm.background && rm.background.shapes[d.shapeIdx]) {
    const sh = rm.background.shapes[d.shapeIdx];
    const rawLx = wx - rm.x0;
    sh.x = Math.round((rawLx - d.offX) / 2) * 2;
    sh.y = Math.round((wy - d.offY) / 2) * 2;
  }
  keepEntitiesAboveEditedFloor(rm);
  syncEditorPanel();
}

function nudgeSelectedFloor(deltaY) {
  const rm = getEditableRoom();
  if (!rm) return;
  ensureEditableRoomData(rm);
  const s = rm.floorSegments[editorState.selectedSeg];
  if (!s) return;
  s.yStart = Math.max(160, Math.min(FLOOR_Y, s.yStart + deltaY));
  s.yEnd = Math.max(160, Math.min(FLOOR_Y, s.yEnd + deltaY));
  keepEntitiesAboveEditedFloor(rm);
  syncEditorPanel();
}

if (editorOpenBtn) editorOpenBtn.addEventListener("click", () => toggleEditorPanel());
if (editorCloseBtn) editorCloseBtn.addEventListener("click", () => toggleEditorPanel(false));

if (edFlUp20Btn) edFlUp20Btn.addEventListener("click", () => nudgeSelectedFloor(-20));
if (edFlUp5Btn) edFlUp5Btn.addEventListener("click", () => nudgeSelectedFloor(-5));
if (edFlDn5Btn) edFlDn5Btn.addEventListener("click", () => nudgeSelectedFloor(5));
if (edFlDn20Btn) edFlDn20Btn.addEventListener("click", () => nudgeSelectedFloor(20));

if (edYStartRange) {
  edYStartRange.addEventListener("input", () => {
    const rm = getEditableRoom();
    if (!rm) return;
    ensureEditableRoomData(rm);
    const s = rm.floorSegments[editorState.selectedSeg];
    if (!s) return;
    s.yStart = Number(edYStartRange.value);
    if (edSegLockFlat && edSegLockFlat.checked) s.yEnd = s.yStart;
    keepEntitiesAboveEditedFloor(rm);
    syncEditorPanel();
  });
}

if (edYEndRange) {
  edYEndRange.addEventListener("input", () => {
    const rm = getEditableRoom();
    if (!rm) return;
    ensureEditableRoomData(rm);
    const s = rm.floorSegments[editorState.selectedSeg];
    if (!s) return;
    s.yEnd = Number(edYEndRange.value);
    if (edSegLockFlat && edSegLockFlat.checked) s.yStart = s.yEnd;
    keepEntitiesAboveEditedFloor(rm);
    syncEditorPanel();
  });
}

if (edSegLockFlat) {
  edSegLockFlat.addEventListener("change", () => {
    const rm = getEditableRoom();
    if (!rm || !edSegLockFlat.checked) return;
    const s = rm.floorSegments && rm.floorSegments[editorState.selectedSeg];
    if (s) {
      s.yEnd = s.yStart;
      keepEntitiesAboveEditedFloor(rm);
      syncEditorPanel();
    }
  });
}

if (edSegSplitBtn) {
  edSegSplitBtn.addEventListener("click", () => {
    const rm = getEditableRoom();
    if (!rm) return;
    ensureEditableRoomData(rm);
    const idx = editorState.selectedSeg;
    const s = rm.floorSegments[idx];
    if (!s || s.w < 60) return;
    const w1 = Math.floor(s.w / 2);
    const w2 = s.w - w1;
    const midY = Math.round((s.yStart + s.yEnd) / 2);
    rm.floorSegments.splice(
      idx,
      1,
      { x: s.x, w: w1, yStart: s.yStart, yEnd: midY },
      { x: s.x + w1, w: w2, yStart: midY, yEnd: s.yEnd }
    );
    syncEditorPanel();
  });
}

if (edSegDelBtn) {
  edSegDelBtn.addEventListener("click", () => {
    const rm = getEditableRoom();
    if (!rm || !rm.floorSegments || rm.floorSegments.length <= 1) return;
    const idx = editorState.selectedSeg;
    const removed = rm.floorSegments.splice(idx, 1)[0];
    // Expand neighbor to fill the gap cleanly
    const neighbor = rm.floorSegments[Math.min(idx, rm.floorSegments.length - 1)];
    if (idx === 0) {
      neighbor.x = removed.x;
      neighbor.w += removed.w;
    } else {
      rm.floorSegments[idx - 1].w += removed.w;
    }
    editorState.selectedSeg = Math.max(0, idx - 1);
    keepEntitiesAboveEditedFloor(rm);
    syncEditorPanel();
  });
}

if (edSegFlatBtn) {
  edSegFlatBtn.addEventListener("click", () => {
    const rm = getEditableRoom();
    if (!rm) return;
    rm.floorSegments = [
      { x: 0, w: Math.round(rm.w / 3), yStart: FLOOR_Y, yEnd: FLOOR_Y },
      { x: Math.round(rm.w / 3), w: Math.round(rm.w / 3), yStart: FLOOR_Y, yEnd: FLOOR_Y },
      { x: Math.round((rm.w * 2) / 3), w: rm.w - Math.round((rm.w * 2) / 3), yStart: FLOOR_Y, yEnd: FLOOR_Y },
    ];
    editorState.selectedSeg = 0;
    keepEntitiesAboveEditedFloor(rm);
    syncEditorPanel();
  });
}

function setDoorFromEditor(which, opts) {
  const rm = getEditableRoom();
  if (!rm) return;
  ensureEditableRoomData(rm);
  const target = which === "entrance" ? rm.entranceDoor : rm.exitDoor;
  if (opts.x !== undefined) target.x = Math.max(0, Math.min(rm.w - (target.w || 24), Number(opts.x) || 0));
  if (opts.snapToFloor !== undefined) {
    target.snapToFloor = Boolean(opts.snapToFloor);
    target.y = target.snapToFloor ? "auto" : getDoorRect(rm, which).yBot;
  }
  if (opts.y !== undefined) {
    target.snapToFloor = false;
    target.y = Math.max(140, Math.min(FLOOR_Y, Number(opts.y) || FLOOR_Y));
  }
  syncEditorPanel();
}

if (edEntLeftBtn) edEntLeftBtn.addEventListener("click", () => setDoorFromEditor("entrance", { x: 0 }));
if (edEntMidBtn) edEntMidBtn.addEventListener("click", () => setDoorFromEditor("entrance", { x: 498 }));
if (edEntRightBtn) edEntRightBtn.addEventListener("click", () => setDoorFromEditor("entrance", { x: 996 }));
if (edEntSnap) edEntSnap.addEventListener("change", () => setDoorFromEditor("entrance", { snapToFloor: edEntSnap.checked }));
if (edEntX) edEntX.addEventListener("input", () => setDoorFromEditor("entrance", { x: edEntX.value }));
if (edEntXRange) edEntXRange.addEventListener("input", () => setDoorFromEditor("entrance", { x: edEntXRange.value }));
if (edEntY) edEntY.addEventListener("input", () => setDoorFromEditor("entrance", { y: edEntY.value }));

if (edExtLeftBtn) edExtLeftBtn.addEventListener("click", () => setDoorFromEditor("exit", { x: 0 }));
if (edExtMidBtn) edExtMidBtn.addEventListener("click", () => setDoorFromEditor("exit", { x: 498 }));
if (edExtRightBtn) edExtRightBtn.addEventListener("click", () => setDoorFromEditor("exit", { x: 996 }));
if (edExtSnap) edExtSnap.addEventListener("change", () => setDoorFromEditor("exit", { snapToFloor: edExtSnap.checked }));
if (edExtX) edExtX.addEventListener("input", () => setDoorFromEditor("exit", { x: edExtX.value }));
if (edExtXRange) edExtXRange.addEventListener("input", () => setDoorFromEditor("exit", { x: edExtXRange.value }));
if (edExtY) edExtY.addEventListener("input", () => setDoorFromEditor("exit", { y: edExtY.value }));


if (edBgMode) {
  edBgMode.addEventListener("change", () => {
    const rm = getEditableRoom();
    if (!rm) return;
    ensureEditableRoomData(rm);
    rm.background.mode = edBgMode.value;
    syncEditorPanel();
  });
}

if (edBgTop) {
  edBgTop.addEventListener("input", () => {
    const rm = getEditableRoom();
    if (!rm) return;
    ensureEditableRoomData(rm);
    if (rm.background.mode === "theme") rm.background.mode = "build";
    rm.background.skyTop = edBgTop.value;
    syncEditorPanel();
  });
}

if (edBgBot) {
  edBgBot.addEventListener("input", () => {
    const rm = getEditableRoom();
    if (!rm) return;
    ensureEditableRoomData(rm);
    if (rm.background.mode === "theme") rm.background.mode = "build";
    rm.background.skyBot = edBgBot.value;
    syncEditorPanel();
  });
}

if (edBgUrl) {
  edBgUrl.addEventListener("change", () => {
    const rm = getEditableRoom();
    if (!rm) return;
    ensureEditableRoomData(rm);
    const val = edBgUrl.value.trim();
    if (val && val !== "[Uploaded Image Preview]") {
      rm.background.mode = "image";
      rm.background.imageUrl = val;
      getCachedBgImage(val);
    } else if (!val) {
      rm.background.imageUrl = "";
    }
    syncEditorPanel();
  });
}

if (edBgFile) {
  edBgFile.addEventListener("change", () => {
    const file = edBgFile.files && edBgFile.files[0];
    const rm = getEditableRoom();
    if (!file || !rm) return;
    const reader = new FileReader();
    reader.onload = () => {
      ensureEditableRoomData(rm);
      rm.background.mode = "image";
      rm.background.imageUrl = String(reader.result || "");
      getCachedBgImage(rm.background.imageUrl);
      syncEditorPanel();
    };
    reader.readAsDataURL(file);
  });
}

if (edBgFit) {
  edBgFit.addEventListener("change", () => {
    const rm = getEditableRoom();
    if (!rm) return;
    ensureEditableRoomData(rm);
    rm.background.fit = edBgFit.value;
    syncEditorPanel();
  });
}

if (edBgOpacity) {
  edBgOpacity.addEventListener("input", () => {
    const rm = getEditableRoom();
    if (!rm) return;
    ensureEditableRoomData(rm);
    rm.background.opacity = Math.max(0.1, Math.min(1, Number(edBgOpacity.value) / 100));
    syncEditorPanel();
  });
}

function addBackgroundShape(kind) {
  const rm = getEditableRoom();
  if (!rm) return;
  ensureEditableRoomData(rm);
  if (rm.background.mode === "theme") rm.background.mode = "build";
  const col = (edBgShapeColor && edBgShapeColor.value) || "#94a3b8";
  if (kind === "circle") {
    rm.background.shapes.push({ type: "circle", x: Math.round(rm.w / 2), y: 130, r: 54, color: col });
  } else if (kind === "block") {
    rm.background.shapes.push({ type: "rect", x: Math.round(rm.w / 2 - 70), y: 240, w: 140, h: 90, color: col });
  } else {
    const px = 90 + ((rm.background.shapes.length * 140) % Math.max(200, rm.w - 220));
    rm.background.shapes.push({ type: "rect", x: px, y: 120, w: 68, h: FLOOR_Y - 120, color: col });
  }
  syncEditorPanel();
}

if (edBgAddRectBtn) edBgAddRectBtn.addEventListener("click", () => addBackgroundShape("pillar"));
if (edBgAddCircleBtn) edBgAddCircleBtn.addEventListener("click", () => addBackgroundShape("circle"));
if (edBgAddBlockBtn) edBgAddBlockBtn.addEventListener("click", () => addBackgroundShape("block"));

if (edBgUndoBtn) {
  edBgUndoBtn.addEventListener("click", () => {
    const rm = getEditableRoom();
    if (!rm || !rm.background || !rm.background.shapes.length) return;
    rm.background.shapes.pop();
    syncEditorPanel();
  });
}

if (edBgClearBtn) {
  edBgClearBtn.addEventListener("click", () => {
    const rm = getEditableRoom();
    if (!rm || !rm.background) return;
    rm.background.shapes = [];
    syncEditorPanel();
  });
}

if (edCopyBtn) {
  edCopyBtn.addEventListener("click", () => {
    if (!edExportText) return;
    const text = edExportText.value;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    } else {
      edExportText.select();
      document.execCommand("copy");
    }
    edCopyBtn.textContent = "Copied!";
    setTimeout(() => {
      edCopyBtn.textContent = "Copy JS";
    }, 1200);
  });
}


// =========================================================================
// Main Loop
// =========================================================================
let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  syncHellevatorAudio();
  update(dt * cheats.gameSpeed);
  draw();
  requestAnimationFrame(loop);
}

const backHubBtn = document.getElementById("back-hub-btn");
if (backHubBtn && sessionStorage.getItem("tooltab_access_mode") === "owner") {
  backHubBtn.title = "Back to Tool Tab";
  backHubBtn.innerHTML = '<span class="back-label-text">Tool Tab</span>';
}
if (bankPill) bankPill.textContent = `${progression.bankP.toLocaleString()} ${GAME_TEXT.currency}`;
syncWeaponCardsUI();
requestAnimationFrame(loop);
