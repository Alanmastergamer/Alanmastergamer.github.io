const OWNER_PASSWORD = "tueminh@123";
const FRIENDS_PASSWORD = "yesnoyes@";
const ACCESS_SESSION_KEY = "tooltab_access_mode";
const STORAGE_KEY = "tooltab_shortcuts_v6";
const BG_STORAGE_KEY = "tooltab_custom_bg";
const NOTES_LOCAL_KEY = "tooltab_notes_local";

const FIREBASE_DB_URL =
  "https://notetoself-tuesdayinnit-default-rtdb.asia-southeast1.firebasedatabase.app";

// Bookmarks Bar Items
const BOOKMARKS = [
  { name: "YouTube", url: "https://www.youtube.com" },
  { name: "Discord", url: "https://discord.com/app" },
  { name: "Drive của tôi - Google Drive", url: "https://drive.google.com" },
  { name: "goodnice | Blooket", url: "https://dashboard.blooket.com" },
  { name: "Google Gemini", url: "https://gemini.google.com" },
  { name: "Perplexity mechs", url: "https://www.perplexity.ai" },
  {
    name: "Free Games | Epic Games",
    url: "https://store.epicgames.com/en-US/free-games",
  },
  { name: "Pick Colors from Image", url: "https://imagecolorpicker.com/" },
  { name: "Remove Background", url: "https://www.remove.bg/" },
  { name: "Speedtest by Ookla", url: "https://www.speedtest.net/" },
  { name: "1 Second CPS Test", url: "https://cpstest.org/1-second.php" },
  { name: "25:00 - Time to focus!", url: "https://pomofocus.io/" },
];

// Password Gate Elements
const passwordForm = document.getElementById("password-form");
const passwordInput = document.getElementById("password-input");
const passwordGate = document.getElementById("password-gate");
const lockoutScreen = document.getElementById("lockout-screen");
const mainContent = document.getElementById("main-content");
const friendsGamingHub = document.getElementById("friends-gaming-hub");
const ownerLockBtn = document.getElementById("owner-lock-btn");
const friendsLockBtn = document.getElementById("friends-lock-btn");

// Top Bar Elements
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchClearBtn = document.getElementById("search-clear-btn");
const bookmarksBar = document.getElementById("bookmarks-bar");

// Shortcut Elements
const shortcutsGrid = document.getElementById("shortcuts-grid");
const shortcutForm = document.getElementById("shortcut-form");
const shortcutNameInput = document.getElementById("shortcut-name");
const shortcutUrlInput = document.getElementById("shortcut-url");
const shortcutModalEl = document.getElementById("shortcutModal");
const shortcutModalTitle = document.getElementById("shortcutModalLabel");
const deleteShortcutBtn = document.getElementById("delete-shortcut-btn");
const shortcutModal = new bootstrap.Modal(shortcutModalEl);

// Background Elements
const bgForm = document.getElementById("bg-form");
const bgUrlInput = document.getElementById("bg-url-input");
const bgFileInput = document.getElementById("bg-file-input");
const bgResetBtn = document.getElementById("bg-reset-btn");
const bgError = document.getElementById("bg-error");
const bgModalEl = document.getElementById("bgModal");
const bgModal = new bootstrap.Modal(bgModalEl);

// Note to Self Elements
const notesStatus = document.getElementById("notes-status");
const notesRefreshBtn = document.getElementById("notes-refresh-btn");
const notesToggleBtn = document.getElementById("notes-toggle-btn");
const notesBody = document.getElementById("notes-body");
const notesList = document.getElementById("notes-list");
const notesForm = document.getElementById("notes-form");
const notesInput = document.getElementById("notes-input");
const notesSendBtn = document.getElementById("notes-send-btn");

let shortcuts = loadShortcuts();
let editingIndex = null;
let notes = [];

// Apply saved or CSS-defined background immediately
initBackground();

// --- Background Image Logic ---
function applyBackground(imgValue) {
  if (imgValue) {
    document.documentElement.style.setProperty(
      "--bg-image",
      `url("${imgValue.replace(/"/g, '\\"')}")`,
    );
    document.body.classList.add("has-bg-image");
  } else {
    document.documentElement.style.removeProperty("--bg-image");
    const cssBg = getComputedStyle(document.documentElement)
      .getPropertyValue("--bg-image")
      .trim();
    if (cssBg && cssBg !== "none") {
      document.body.classList.add("has-bg-image");
    } else {
      document.body.classList.remove("has-bg-image");
    }
  }
}

function initBackground() {
  const savedBg = localStorage.getItem(BG_STORAGE_KEY);
  applyBackground(savedBg);
}

bgModalEl.addEventListener("show.bs.modal", () => {
  const savedBg = localStorage.getItem(BG_STORAGE_KEY) || "";
  bgUrlInput.value = savedBg.startsWith("data:") ? "" : savedBg;
  bgFileInput.value = "";
  bgError.classList.add("d-none");
  bgError.textContent = "";
});

bgForm.addEventListener("submit", function (event) {
  event.preventDefault();
  bgError.classList.add("d-none");

  const file = bgFileInput.files[0];
  const urlValue = bgUrlInput.value.trim();

  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        localStorage.setItem(BG_STORAGE_KEY, reader.result);
        applyBackground(reader.result);
        bgModal.hide();
      } catch {
        bgError.textContent =
          "Image is too large for browser storage. Use a smaller image, paste an image URL, or set --bg-image in index.html.";
        bgError.classList.remove("d-none");
      }
    };
    reader.readAsDataURL(file);
  } else if (urlValue) {
    localStorage.setItem(BG_STORAGE_KEY, urlValue);
    applyBackground(urlValue);
    bgModal.hide();
  } else {
    bgModal.hide();
  }
});

bgResetBtn.addEventListener("click", function () {
  localStorage.removeItem(BG_STORAGE_KEY);
  applyBackground(null);
  bgUrlInput.value = "";
  bgFileInput.value = "";
  bgModal.hide();
});

// --- Dual Password Logic (Owner Tool Tab vs. Friends Gaming-Only Web) ---
function unlockOwnerMode() {
  sessionStorage.setItem(ACCESS_SESSION_KEY, "owner");
  passwordGate.classList.add("d-none");
  if (friendsGamingHub) friendsGamingHub.classList.add("d-none");
  mainContent.classList.remove("d-none");
  renderBookmarks();
  renderShortcuts();
  loadNotes();
  searchInput.focus();
}

function unlockFriendsMode() {
  sessionStorage.setItem(ACCESS_SESSION_KEY, "friends");
  passwordGate.classList.add("d-none");
  mainContent.classList.add("d-none");
  if (friendsGamingHub) friendsGamingHub.classList.remove("d-none");
}

function lockWebsite() {
  sessionStorage.removeItem(ACCESS_SESSION_KEY);
  mainContent.classList.add("d-none");
  if (friendsGamingHub) friendsGamingHub.classList.add("d-none");
  lockoutScreen.classList.add("d-none");
  lockoutScreen.classList.remove("d-flex");
  passwordGate.classList.remove("d-none");
  passwordInput.disabled = false;
  passwordInput.value = "";
  passwordInput.focus();
}

if (ownerLockBtn) ownerLockBtn.addEventListener("click", lockWebsite);
if (friendsLockBtn) friendsLockBtn.addEventListener("click", lockWebsite);

// Restore active session seamlessly when returning via the Back button from a game
(function restoreAccessSession() {
  const mode = sessionStorage.getItem(ACCESS_SESSION_KEY);
  if (mode === "owner") {
    unlockOwnerMode();
  } else if (mode === "friends") {
    unlockFriendsMode();
  }
})();

passwordForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const entered = passwordInput.value;

  if (entered === OWNER_PASSWORD) {
    passwordInput.value = "";
    unlockOwnerMode();
  } else if (entered === FRIENDS_PASSWORD) {
    passwordInput.value = "";
    unlockFriendsMode();
  } else {
    passwordInput.value = "";
    passwordInput.disabled = true;
    passwordGate.classList.add("d-none");
    lockoutScreen.classList.remove("d-none");
    lockoutScreen.classList.add("d-flex");
  }
});

// --- Google-Style Search & URL Logic ---
function resolveSearchOrUrl(rawInput) {
  const input = rawInput.trim();
  if (!input) return null;

  if (/^https?:\/\//i.test(input)) {
    return input;
  }

  const hasSpaces = /\s/.test(input);
  const isDomain = /^([a-z0-9-]+\.)+[a-z]{2,}(:\d+)?(\/.*)?$/i.test(input);
  const isLocalOrIp = /^(localhost|(\d{1,3}\.){3}\d{1,3})(:\d+)?(\/.*)?$/i.test(
    input,
  );

  if (!hasSpaces && isLocalOrIp) {
    return "http://" + input;
  }

  if (!hasSpaces && isDomain) {
    return "https://" + input;
  }

  return `https://www.google.com/search?q=${encodeURIComponent(input)}`;
}

searchInput.addEventListener("input", function () {
  if (searchInput.value.length > 0) {
    searchClearBtn.classList.remove("d-none");
  } else {
    searchClearBtn.classList.add("d-none");
  }
});

searchClearBtn.addEventListener("click", function () {
  searchInput.value = "";
  searchClearBtn.classList.add("d-none");
  searchInput.focus();
});

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const targetUrl = resolveSearchOrUrl(searchInput.value);
  if (!targetUrl) return;

  window.open(targetUrl, "_blank", "noopener,noreferrer");
  searchInput.value = "";
  searchClearBtn.classList.add("d-none");
});

// --- Bookmarks Bar Render ---
function renderBookmarks() {
  bookmarksBar.innerHTML = "";

  BOOKMARKS.forEach((bm) => {
    const link = document.createElement("a");
    link.className = "bookmark-item";
    link.href = bm.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.title = `${bm.name}\n${bm.url}`;

    const img = document.createElement("img");
    img.src = getFaviconUrl(bm.url);
    img.alt = "";

    const span = document.createElement("span");
    span.className = "bookmark-label";
    span.textContent = bm.name;

    link.appendChild(img);
    link.appendChild(span);
    bookmarksBar.appendChild(link);
  });
}

// --- Shortcut Storage ---
function loadShortcuts() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return [];
    }
  }
  return [
    // Row 1 (10 shortcuts)
    { name: "Roblox", url: "https://www.roblox.com" },
    { name: "Netflix", url: "https://www.netflix.com" },
    { name: "YouTube", url: "https://www.youtube.com" },
    { name: "Fandom", url: "https://www.fandom.com" },
    {
      name: "Blox Fruits Stock",
      url: "https://www.youtube.com/watch?v=Ay7NzcSm4iE",
    },
    { name: "Canva", url: "https://www.canva.com" },
    {
      name: "Every Wiki",
      url: "https://docs.google.com/spreadsheets/d/1ABVByPejcZxs2mx5XYp974ICNFyrj3K1QEWH5VcaNzA/edit?gid=0#gid=0",
    },
    {
      name: "What is my number?",
      url: "https://docs.google.com/spreadsheets/d/1LA8gWLRjtJFvhRJKMKjbDEflsVhHZSiaOvjZ7nEVQFg/edit?usp=sharing",
    },
    { name: "Lumibach", url: "https://lumibach.com/" },
    {
      name: "Lịch năm học",
      url: "https://docs.google.com/spreadsheets/d/1E6lNBbUSZXbAllfIbsGxHOoY10rgrSbUuiVTs1W1Av8/edit?gid=635392417#gid=635392417",
    },

    // Row 2 (10 shortcuts)
    { name: "VirusTotal", url: "https://www.virustotal.com/" },
    { name: "Online Python", url: "https://www.online-python.com/" },
    { name: "Padlet", url: "https://padlet.com/" },
    { name: "Tinkercad", url: "https://www.tinkercad.com/" },
    { name: "Zalo Web", url: "https://chat.zalo.me/" },
    { name: "Cryptii", url: "https://cryptii.com/" },
    { name: "MediaFire", url: "https://www.mediafire.com/" },
    { name: "Moto X3M", url: "https://poki.com/en/g/moto-x3m" },
    {
      name: "Moto X3M Spooky Land",
      url: "https://poki.com/en/g/moto-x3m-spooky-land",
    },
    {
      name: "Moto X3M 4 Winter",
      url: "https://poki.com/en/g/moto-x3m-4-winter",
    },

    // Row 3
    {
      name: "Moto X3M 5 Pool Party",
      url: "https://poki.com/en/g/moto-x3m-5-pool-party",
    },
    { name: "LMS", url: "https://lms.has.edu.vn/" },
  ];
}

function saveShortcuts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(shortcuts));
}

function normalizeUrl(rawUrl) {
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return "https://" + trimmed;
}

function getFaviconUrl(url) {
  try {
    const parsed = new URL(url);
    const domain =
      parsed.hostname === "docs.google.com" &&
      parsed.pathname.startsWith("/spreadsheets")
        ? "sheets.google.com"
        : parsed.hostname;
    return `https://www.google.com/s2/favicons?sz=64&domain=${encodeURIComponent(domain)}`;
  } catch {
    return "";
  }
}

// --- Render Shortcuts Grid ---
function renderShortcuts() {
  shortcutsGrid.innerHTML = "";

  shortcuts.forEach((shortcut, index) => {
    const tile = document.createElement("a");
    tile.className = "shortcut-tile";
    tile.href = shortcut.url;
    tile.target = "_blank";
    tile.rel = "noopener noreferrer";
    tile.title = `${shortcut.name}\n${shortcut.url}`;

    const actions = document.createElement("div");
    actions.className = "shortcut-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "shortcut-edit-btn";
    editBtn.title = "Edit shortcut";
    editBtn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
        <circle cx="8" cy="3" r="1.5"></circle>
        <circle cx="8" cy="8" r="1.5"></circle>
        <circle cx="8" cy="13" r="1.5"></circle>
      </svg>
    `;
    editBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openEditModal(index);
    });
    actions.appendChild(editBtn);

    const iconBox = document.createElement("div");
    iconBox.className = "shortcut-icon";

    const img = document.createElement("img");
    img.src = getFaviconUrl(shortcut.url);
    img.alt = "";
    img.onerror = () => {
      iconBox.textContent = shortcut.name.charAt(0).toUpperCase() || "?";
    };
    iconBox.appendChild(img);

    const label = document.createElement("span");
    label.className = "shortcut-title";
    label.textContent = shortcut.name;

    tile.appendChild(actions);
    tile.appendChild(iconBox);
    tile.appendChild(label);
    shortcutsGrid.appendChild(tile);
  });

  // "+ Add shortcut" tile at the end
  const addTile = document.createElement("button");
  addTile.type = "button";
  addTile.className = "shortcut-tile";
  addTile.innerHTML = `
    <div class="shortcut-icon">
      <svg width="22" height="22" viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 2a.75.75 0 0 1 .75.75v4.5h4.5a.75.75 0 0 1 0 1.5h-4.5v4.5a.75.75 0 0 1-1.5 0v-4.5h-4.5a.75.75 0 0 1 0-1.5h4.5v-4.5A.75.75 0 0 1 8 2Z"/>
      </svg>
    </div>
    <span class="shortcut-title">Add shortcut</span>
  `;
  addTile.addEventListener("click", openAddModal);
  shortcutsGrid.appendChild(addTile);
}

// --- Modal Handlers ---
shortcutModalEl.addEventListener("shown.bs.modal", () => {
  shortcutNameInput.focus();
});

function openAddModal() {
  editingIndex = null;
  shortcutModalTitle.textContent = "Add shortcut";
  shortcutNameInput.value = "";
  shortcutUrlInput.value = "";
  deleteShortcutBtn.classList.add("d-none");
  shortcutModal.show();
}

function openEditModal(index) {
  editingIndex = index;
  const item = shortcuts[index];
  shortcutModalTitle.textContent = "Edit shortcut";
  shortcutNameInput.value = item.name;
  shortcutUrlInput.value = item.url;
  deleteShortcutBtn.classList.remove("d-none");
  shortcutModal.show();
}

shortcutForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = shortcutNameInput.value.trim();
  const url = normalizeUrl(shortcutUrlInput.value);
  if (!name || !url) return;

  if (editingIndex === null) {
    shortcuts.push({ name, url });
  } else {
    shortcuts[editingIndex] = { name, url };
  }

  saveShortcuts();
  renderShortcuts();
  shortcutModal.hide();
});

deleteShortcutBtn.addEventListener("click", function () {
  if (editingIndex !== null) {
    shortcuts.splice(editingIndex, 1);
    saveShortcuts();
    renderShortcuts();
    shortcutModal.hide();
  }
});

// --- Note to Self Logic (Cloud Sync + Local Fallback) ---
function getCleanDbUrl() {
  return FIREBASE_DB_URL.trim().replace(/\/+$/, "");
}

function setNotesStatus(label, stateClass = "") {
  notesStatus.textContent = label;
  notesStatus.className = "notes-status" + (stateClass ? ` ${stateClass}` : "");
}

function formatNoteTime(timestamp) {
  try {
    return new Date(timestamp).toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

function renderNotes() {
  notesList.innerHTML = "";

  if (!notes.length) {
    const empty = document.createElement("div");
    empty.className = "notes-empty";
    empty.textContent = "No notes yet.";
    notesList.appendChild(empty);
    return;
  }

  notes.forEach((note) => {
    const item = document.createElement("div");
    item.className = "note-item";

    const content = document.createElement("div");
    content.className = "note-content";

    const textEl = document.createElement("div");
    textEl.className = "note-text";
    textEl.textContent = note.text;

    const timeEl = document.createElement("div");
    timeEl.className = "note-time";
    timeEl.textContent = formatNoteTime(note.createdAt);

    content.appendChild(textEl);
    content.appendChild(timeEl);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "note-delete-btn";
    delBtn.title = "Delete note";
    delBtn.textContent = "×";
    delBtn.addEventListener("click", () => deleteNote(note.id));

    item.appendChild(content);
    item.appendChild(delBtn);
    notesList.appendChild(item);
  });
}

async function loadNotes() {
  const dbUrl = getCleanDbUrl();

  if (!dbUrl) {
    setNotesStatus("Local");
    try {
      notes = JSON.parse(localStorage.getItem(NOTES_LOCAL_KEY) || "[]");
    } catch {
      notes = [];
    }
    renderNotes();
    return;
  }

  setNotesStatus("Syncing...");
  try {
    const res = await fetch(`${dbUrl}/notes.json`);
    if (!res.ok) throw new Error("Failed to fetch");
    const data = await res.json();

    if (data && typeof data === "object") {
      notes = Object.entries(data)
        .map(([id, value]) => ({
          id,
          text: value.text || "",
          createdAt: value.createdAt || 0,
        }))
        .sort((a, b) => b.createdAt - a.createdAt);
    } else {
      notes = [];
    }

    setNotesStatus("Cloud", "synced");
    renderNotes();
  } catch {
    setNotesStatus("Sync error", "error");
  }
}

async function addNote(text) {
  const dbUrl = getCleanDbUrl();
  const payload = { text, createdAt: Date.now() };

  if (!dbUrl) {
    notes.unshift({ id: String(Date.now()), ...payload });
    localStorage.setItem(NOTES_LOCAL_KEY, JSON.stringify(notes));
    renderNotes();
    return;
  }

  notesSendBtn.disabled = true;
  setNotesStatus("Sending...");
  try {
    const res = await fetch(`${dbUrl}/notes.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to send");
    const result = await res.json();
    notes.unshift({ id: result.name, ...payload });
    setNotesStatus("Cloud", "synced");
    renderNotes();
  } catch {
    setNotesStatus("Send failed", "error");
  } finally {
    notesSendBtn.disabled = false;
  }
}

async function deleteNote(id) {
  const dbUrl = getCleanDbUrl();

  if (!dbUrl) {
    notes = notes.filter((n) => n.id !== id);
    localStorage.setItem(NOTES_LOCAL_KEY, JSON.stringify(notes));
    renderNotes();
    return;
  }

  setNotesStatus("Updating...");
  try {
    const res = await fetch(`${dbUrl}/notes/${encodeURIComponent(id)}.json`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete");
    notes = notes.filter((n) => n.id !== id);
    setNotesStatus("Cloud", "synced");
    renderNotes();
  } catch {
    setNotesStatus("Delete failed", "error");
  }
}

notesForm.addEventListener("submit", async function (event) {
  event.preventDefault();
  const text = notesInput.value.trim();
  if (!text) return;
  notesInput.value = "";
  await addNote(text);
  notesInput.focus();
});

notesRefreshBtn.addEventListener("click", loadNotes);

notesToggleBtn.addEventListener("click", () => {
  notesBody.classList.toggle("d-none");
});

// =========================================================================
// Compact Mini Music Player (Supports YouTube Music Videos & Playlists)
// =========================================================================
(function initMiniMusicPlayer() {
  const MUSIC_STORAGE_KEY = "tooltab_music_player_v1";

  const barEl = document.getElementById("mini-music-bar");
  const titleEl = document.getElementById("music-track-title");
  const prevBtn = document.getElementById("music-prev-btn");
  const playBtn = document.getElementById("music-play-btn");
  const nextBtn = document.getElementById("music-next-btn");
  const videoToggleBtn = document.getElementById("music-video-toggle");
  const queueToggleBtn = document.getElementById("music-queue-toggle");
  const drawerEl = document.getElementById("mini-music-drawer");
  const videoWrapEl = document.getElementById("mini-video-frame-wrap");
  const iframeEl = document.getElementById("mini-music-iframe");
  const playlistPanelEl = document.getElementById("mini-playlist-panel");
  const playlistFormEl = document.getElementById("mini-playlist-form");
  const playlistInputEl = document.getElementById("mini-playlist-input");
  const queueListEl = document.getElementById("mini-queue-list");

  if (!barEl || !iframeEl) return;

  const DEFAULT_ITEMS = [
    {
      title: "Lofi Hip Hop Radio (Beats)",
      kind: "video",
      videoId: "jfKfPfyJRdk",
      listId: "",
    },
    {
      title: "Synthwave / Chillwave Radio",
      kind: "video",
      videoId: "4xDzrJKXOOY",
      listId: "",
    },
    {
      title: "ULTRAKILL OST — The Cyber Grind",
      kind: "video",
      videoId: "e9vrfEoc8_g",
      listId: "",
    },
  ];

  let state = {
    items: DEFAULT_ITEMS.slice(),
    currentIndex: 0,
    isPlaying: false,
    showVideo: false,
    showQueue: false,
  };

  try {
    const raw = localStorage.getItem(MUSIC_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.items) && parsed.items.length > 0) {
        state.items = parsed.items;
        state.currentIndex = Math.max(
          0,
          Math.min(parsed.items.length - 1, Number(parsed.currentIndex) || 0),
        );
      }
      state.showVideo = Boolean(parsed.showVideo);
    }
  } catch {}

  function saveMusicState() {
    try {
      localStorage.setItem(
        MUSIC_STORAGE_KEY,
        JSON.stringify({
          items: state.items,
          currentIndex: state.currentIndex,
          showVideo: state.showVideo,
        }),
      );
    } catch {}
  }

  function parseYouTubeInput(rawInput) {
    const trimmed = (rawInput || "").trim();
    if (!trimmed) return null;

    let listId = "";
    let videoId = "";

    try {
      const withProto = /^https?:\/\//i.test(trimmed)
        ? trimmed
        : "https://" + trimmed;
      const u = new URL(withProto);
      const host = u.hostname.replace(/^www\./, "").toLowerCase();

      if (u.searchParams.get("list")) {
        listId = u.searchParams.get("list");
      }
      if (host === "youtu.be") {
        videoId = u.pathname.replace(/^\//, "").split("/")[0];
      } else if (host.includes("youtube.com")) {
        if (u.pathname === "/watch") {
          videoId = u.searchParams.get("v") || "";
        } else if (u.pathname.startsWith("/shorts/")) {
          videoId = u.pathname.split("/")[2] || "";
        } else if (u.pathname.startsWith("/embed/")) {
          const seg = u.pathname.split("/")[2] || "";
          if (seg !== "videoseries") videoId = seg;
        }
      }
    } catch {
      // Allow raw 11-char video ID or PL... playlist ID
      if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
        videoId = trimmed;
      } else if (/^(PL|UU|OLAK5uy_|RD)[a-zA-Z0-9_-]+$/.test(trimmed)) {
        listId = trimmed;
      }
    }

    if (!videoId && !listId) return null;

    if (listId) {
      return {
        title: videoId
          ? `Playlist + Video (${listId.slice(0, 10)}...)`
          : `YouTube Playlist (${listId.slice(0, 12)}...)`,
        kind: "playlist",
        videoId,
        listId,
      };
    }
    return {
      title: `YouTube Video (${videoId})`,
      kind: "video",
      videoId,
      listId: "",
    };
  }

  function buildEmbedUrl(item, autoplay) {
    const auto = autoplay ? 1 : 0;
    if (item.kind === "playlist" && item.listId) {
      const base = item.videoId
        ? `https://www.youtube.com/embed/${encodeURIComponent(item.videoId)}`
        : "https://www.youtube.com/embed/videoseries";
      return `${base}?list=${encodeURIComponent(item.listId)}&autoplay=${auto}&loop=1&enablejsapi=1`;
    }

    // Build a continuous loop queue from all saved single videos starting at currentIndex
    const videoItems = state.items.filter(
      (it) => it.kind === "video" && it.videoId,
    );
    const orderedIds = [];
    if (item.videoId) orderedIds.push(item.videoId);
    videoItems.forEach((it) => {
      if (it.videoId && it.videoId !== item.videoId)
        orderedIds.push(it.videoId);
    });
    const playlistParam =
      orderedIds.length > 0
        ? `&playlist=${orderedIds.map(encodeURIComponent).join(",")}`
        : "";
    return `https://www.youtube.com/embed/${encodeURIComponent(item.videoId)}?autoplay=${auto}&loop=1${playlistParam}&enablejsapi=1`;
  }

  function postPlayerCommand(funcName) {
    if (!iframeEl.contentWindow) return;
    iframeEl.contentWindow.postMessage(
      JSON.stringify({ event: "command", func: funcName, args: [] }),
      "*",
    );
  }

  function syncDrawerVisibility() {
    const anyOpen = state.showVideo || state.showQueue;
    drawerEl.classList.toggle("d-none", !anyOpen);
    videoWrapEl.classList.toggle("collapsed", !state.showVideo);
    playlistPanelEl.classList.toggle("d-none", !state.showQueue);
    videoToggleBtn.classList.toggle("active", state.showVideo);
    queueToggleBtn.classList.toggle("active", state.showQueue);
  }

  function renderQueueList() {
    queueListEl.innerHTML = "";
    state.items.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className =
        "mini-queue-item" + (idx === state.currentIndex ? " active" : "");

      const nameSpan = document.createElement("span");
      nameSpan.className = "mini-queue-name";
      nameSpan.textContent = `${idx + 1}. ${item.title}`;
      row.appendChild(nameSpan);

      if (state.items.length > 1) {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "mini-queue-del";
        delBtn.textContent = "×";
        delBtn.title = "Remove from playlist";
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          state.items.splice(idx, 1);
          if (state.currentIndex >= state.items.length) {
            state.currentIndex = Math.max(0, state.items.length - 1);
          }
          saveMusicState();
          loadTrack(state.currentIndex, state.isPlaying);
        });
        row.appendChild(delBtn);
      }

      row.addEventListener("click", () => {
        loadTrack(idx, true);
      });

      queueListEl.appendChild(row);
    });
  }

  function loadTrack(idx, autoplay) {
    if (state.items.length === 0) return;
    state.currentIndex =
      ((idx % state.items.length) + state.items.length) % state.items.length;
    const item = state.items[state.currentIndex];
    titleEl.textContent = item.title;
    state.isPlaying = Boolean(autoplay);
    barEl.classList.toggle("playing", state.isPlaying);
    playBtn.innerHTML = state.isPlaying ? "&#9208;" : "&#9654;";
    iframeEl.src = buildEmbedUrl(item, state.isPlaying);
    saveMusicState();
    renderQueueList();
  }

  playBtn.addEventListener("click", () => {
    if (!iframeEl.src) {
      loadTrack(state.currentIndex, true);
      return;
    }
    state.isPlaying = !state.isPlaying;
    barEl.classList.toggle("playing", state.isPlaying);
    playBtn.innerHTML = state.isPlaying ? "&#9208;" : "&#9654;";
    if (state.isPlaying) {
      postPlayerCommand("playVideo");
    } else {
      postPlayerCommand("pauseVideo");
    }
  });

  prevBtn.addEventListener("click", () => {
    const cur = state.items[state.currentIndex];
    if (cur && cur.kind === "playlist" && state.items.length === 1) {
      postPlayerCommand("previousVideo");
    } else {
      loadTrack(state.currentIndex - 1, true);
    }
  });

  nextBtn.addEventListener("click", () => {
    const cur = state.items[state.currentIndex];
    if (cur && cur.kind === "playlist" && state.items.length === 1) {
      postPlayerCommand("nextVideo");
    } else {
      loadTrack(state.currentIndex + 1, true);
    }
  });

  videoToggleBtn.addEventListener("click", () => {
    state.showVideo = !state.showVideo;
    if (state.showVideo && !iframeEl.src) {
      loadTrack(state.currentIndex, state.isPlaying);
    }
    syncDrawerVisibility();
    saveMusicState();
  });

  queueToggleBtn.addEventListener("click", () => {
    state.showQueue = !state.showQueue;
    syncDrawerVisibility();
    if (state.showQueue) {
      setTimeout(() => playlistInputEl.focus(), 40);
    }
  });

  playlistFormEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const parsed = parseYouTubeInput(playlistInputEl.value);
    if (!parsed) {
      playlistInputEl.style.borderColor = "#f28b82";
      setTimeout(() => (playlistInputEl.style.borderColor = ""), 900);
      return;
    }
    playlistInputEl.value = "";
    state.items.unshift(parsed);
    if (state.items.length > 25) state.items.pop();
    loadTrack(0, true);
  });

  // Initialize display without auto-blasting audio until user hits Play or pastes a link
  titleEl.textContent = state.items[state.currentIndex].title;
  syncDrawerVisibility();
  renderQueueList();
})();
// =========================================================================
// Consent-based IP notice
// - Nothing is sent unless the user clicks "Allow".
// - Replace IP_ENDPOINT with your own backend (see notes below).
// =========================================================================
// =========================================================================
// Consent-based IP notice — uses hidden iframe form POST (no CORS)
// =========================================================================
// =========================================================================
// Consent-based IP notice (Google Sheets via Apps Script hidden form)
// =========================================================================
(function initIpConsent() {
  const DECISION_KEY = "tooltab_ip_consent_v1";

  const widget = document.getElementById("ip-consent-widget");
  const allowBtn = document.getElementById("ip-consent-allow");
  const declineBtn = document.getElementById("ip-consent-decline");
  const moreLink = document.getElementById("ip-consent-more");
  const ipForm = document.getElementById("ip-form");
  const ipPayload = document.getElementById("ip-payload");

  if (!widget || !ipForm) return;

  if (localStorage.getItem(DECISION_KEY)) {
    widget.classList.add("hidden");
    return;
  }

  moreLink.addEventListener("click", (e) => {
    e.preventDefault();
    alert(
      "When you click Allow, your public IP address is fetched from " +
        "api.ip.sb and sent to the site owner's Google Sheet, together " +
        "with your browser's User-Agent and the current time. It is not " +
        "shared with anyone else. Declining leaves the site fully functional.",
    );
  });

  allowBtn.addEventListener("click", async () => {
    allowBtn.disabled = true;
    allowBtn.textContent = "Sending...";
    try {
      const res = await fetch("https://api.ip.sb/geoip");
      const data = await res.json();
      if (!data || !data.ip) throw new Error("No IP returned");

      ipPayload.value = JSON.stringify({
        ip: data.ip,
        userAgent: navigator.userAgent,
        source: "tooltab",
      });
      ipForm.submit();

      setTimeout(() => {
        localStorage.setItem(DECISION_KEY, "allowed");
        widget.classList.add("hidden");
      }, 800);
    } catch (err) {
      allowBtn.disabled = false;
      allowBtn.textContent = "Allow";
      alert("Couldn't send IP: " + (err.message || err));
    }
  });
})();
