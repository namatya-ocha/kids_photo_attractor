import { PRESETS } from "./presets.js";
import {
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
  getAllCustomChars,
  addCustomChar,
  deleteCustomChar,
  resizeImageFile
} from "./storage.js";

// 状態管理
let settings = loadSettings();
let customChars = [];
let activeChars = [];
let currentIndex = 0;

// センサー・メディア関連
let audioCtx = null;
let micAnalyser = null;
let micData = null;
let micActive = false;

let flashActive = false;
let flashMode = "none"; // 'processor' | 'video' | 'none'
let flashStream = null;
let lastStripLuma = new Float32Array(8);
let lumaInitialized = false;

let speechRec = null;
let wakeLock = null;
let lastTriggerTime = 0;

// DOM要素
const $ = (id) => document.getElementById(id);
const startScreen = $("start-screen");
const stageScreen = $("stage-screen");
const startPresetSelect = $("start-preset-select");
const settingPresetSelect = $("setting-preset-select");
const startStatus = $("start-status");

const charStage = $("char-stage");
const charWrapper = $("char-wrapper");
const charVisual = $("char-visual");
const charCaption = $("char-caption");

const pillMic = $("pill-mic");
const pillFlash = $("pill-flash");
const pillPreset = $("pill-preset");

const modal = $("settings-modal");
const flashVideo = $("flash-video");
const flashPreviewCanvas = $("flash-preview-canvas");
const flashPreviewCtx = flashPreviewCanvas.getContext("2d", { willReadFrequently: true });
const flashStatusText = $("flash-status-text");

const fxCanvas = $("fx-canvas");
const fxCtx = fxCanvas.getContext("2d");
let particles = [];

// 初期化
async function init() {
  setupPwaAssets();
  populatePresetSelects();
  customChars = await getAllCustomChars();
  syncSettingsUI();
  renderCustomCharList();
  applyPreset(settings.presetId);
  bindEvents();
  resizeFxCanvas();
  requestAnimationFrame(mainLoop);
}

// 単一リポジトリ完結の動的PWAアイコン＆Manifest生成
function setupPwaAssets() {
  try {
    const c = document.createElement("canvas");
    c.width = 180;
    c.height = 180;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#FF9F1C";
    ctx.fillRect(0, 0, 180, 180);
    ctx.fillStyle = "#FCD34D";
    ctx.beginPath();
    ctx.arc(90, 95, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(70, 88, 9, 0, Math.PI * 2);
    ctx.arc(110, 88, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#78350F";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(90, 102, 20, 0.2, Math.PI - 0.2);
    ctx.stroke();

    const iconUrl = c.toDataURL("image/png");
    const appleIcon = document.createElement("link");
    appleIcon.rel = "apple-touch-icon";
    appleIcon.href = iconUrl;
    document.head.appendChild(appleIcon);

    const manifest = {
      name: "キッズ・スマイル・トリガー",
      short_name: "スマイルトリガー",
      start_url: "./",
      display: "standalone",
      background_color: "#FF9F1C",
      theme_color: "#FF9F1C",
      icons: [{ src: iconUrl, sizes: "180x180", type: "image/png" }]
    };
    const blob = new Blob([JSON.stringify(manifest)], { type: "application/manifest+json" });
    const link = document.createElement("link");
    link.rel = "manifest";
    link.href = URL.createObjectURL(blob);
    document.head.appendChild(link);
  } catch {}
}

function populatePresetSelects() {
  const html = Object.values(PRESETS)
    .map((p) => `<option value="${p.id}">${p.label}</option>`)
    .join("");
  startPresetSelect.innerHTML = html;
  settingPresetSelect.innerHTML = html;
}

function syncSettingsUI() {
  startPresetSelect.value = settings.presetId;
  settingPresetSelect.value = settings.presetId;
  $("custom-mode-select").value = settings.customMode;
  $("mic-thresh").value = settings.micThreshold;
  $("mic-thresh-val").textContent = settings.micThreshold;
  $("flash-thresh").value = settings.flashThreshold;
  $("flash-thresh-val").textContent = settings.flashThreshold;
  $("speech-enabled").checked = settings.speechEnabled;
  $("custom-keywords-input").value = settings.customKeywords;
  $("sound-enabled").checked = settings.soundEnabled;
}

function rebuildActiveChars() {
  const preset = PRESETS[settings.presetId] || PRESETS.default;
  const base = preset.characters.map((c) => ({ ...c, type: "svg" }));
  const mine = customChars.map((c) => ({ ...c, type: "img" }));

  if (settings.customMode === "only" && mine.length > 0) {
    activeChars = mine;
  } else if (settings.customMode === "mix") {
    activeChars = [...base, ...mine];
  } else {
    activeChars = base;
  }
  if (currentIndex >= activeChars.length) currentIndex = 0;
}

function applyPreset(presetId) {
  const preset = PRESETS[presetId] || PRESETS.default;
  settings.presetId = preset.id;
  saveSettings(settings);

  document.documentElement.style.setProperty("--bg-1", preset.bg[0]);
  document.documentElement.style.setProperty("--bg-2", preset.bg[1]);
  pillPreset.textContent = preset.label.replace(/^.+?\s/, "");
  $("preset-keywords-hint").textContent = `プリセット標準ワード: ${preset.keywords.join(" / ")}`;

  rebuildActiveChars();
  renderCurrentChar();
}

function renderCurrentChar() {
  if (!activeChars.length) return;
  const ch = activeChars[currentIndex];
  if (ch.type === "img") {
    charVisual.innerHTML = `<img src="${ch.dataUrl}" alt="${ch.name}">`;
  } else {
    charVisual.innerHTML = ch.svg;
  }
  charCaption.textContent = ch.name || "";
}

function renderCustomCharList() {
  const list = $("custom-char-list");
  if (!customChars.length) {
    list.innerHTML = `<p class="hint" style="grid-column:1/-1;">まだ追加された画像はありません。</p>`;
    return;
  }
  list.innerHTML = customChars
    .map(
      (c) => `
      <div class="custom-char-item">
        <img src="${c.dataUrl}" alt="${c.name}">
        <div class="custom-char-name">${c.name}</div>
        <button class="custom-char-del" data-del-id="${c.id}">削除</button>
      </div>`
    )
    .join("");
}

// イベントバインド
function bindEvents() {
  window.addEventListener("resize", resizeFxCanvas);

  startPresetSelect.addEventListener("change", (e) => {
    settingPresetSelect.value = e.target.value;
    applyPreset(e.target.value);
  });
  settingPresetSelect.addEventListener("change", (e) => {
    startPresetSelect.value = e.target.value;
    applyPreset(e.target.value);
  });

  $("btn-start-sensors").addEventListener("click", () => startApp(true));
  $("btn-start-demo").addEventListener("click", () => startApp(false));

  charStage.addEventListener("click", () => triggerReaction("voice"));

  $("btn-open-settings").addEventListener("click", () => {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };
  $("btn-close-settings").addEventListener("click", closeModal);
  $("modal-backdrop").addEventListener("click", closeModal);

  $("custom-char-input").addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      try {
        const dataUrl = await resizeImageFile(file, 512);
        const baseName = file.name.replace(/\.[^.]+$/, "").slice(0, 16) || "マイキャラ";
        const item = {
          id: "custom_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
          name: baseName,
          keywords: [baseName],
          dataUrl
        };
        await addCustomChar(item);
        customChars.push(item);
      } catch (err) {
        console.warn("画像追加エラー:", err);
      }
    }
    e.target.value = "";
    renderCustomCharList();
    rebuildActiveChars();
    renderCurrentChar();
  });

  $("custom-char-list").addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-del-id]");
    if (!btn) return;
    const id = btn.dataset.delId;
    await deleteCustomChar(id);
    customChars = customChars.filter((c) => c.id !== id);
    renderCustomCharList();
    rebuildActiveChars();
    renderCurrentChar();
  });

  $("custom-mode-select").addEventListener("change", (e) => {
    settings.customMode = e.target.value;
    saveSettings(settings);
    rebuildActiveChars();
    renderCurrentChar();
  });

  $("mic-thresh").addEventListener("input", (e) => {
    settings.micThreshold = Number(e.target.value);
    $("mic-thresh-val").textContent = settings.micThreshold;
    saveSettings(settings);
  });

  $("flash-thresh").addEventListener("input", (e) => {
    settings.flashThreshold = Number(e.target.value);
    $("flash-thresh-val").textContent = settings.flashThreshold;
    saveSettings(settings);
  });

  $("speech-enabled").addEventListener("change", (e) => {
    settings.speechEnabled = e.target.checked;
    saveSettings(settings);
    if (settings.speechEnabled) startSpeechRecognition();
    else stopSpeechRecognition();
  });

  $("custom-keywords-input").addEventListener("input", (e) => {
    settings.customKeywords = e.target.value;
    saveSettings(settings);
  });

  $("sound-enabled").addEventListener("change", (e) => {
    settings.soundEnabled = e.target.checked;
    saveSettings(settings);
  });

  $("btn-test-voice").addEventListener("click", () => triggerReaction("voice"));
  $("btn-test-flash").addEventListener("click", () => triggerReaction("flash"));

  $("btn-reset-settings").addEventListener("click", () => {
    settings = { ...DEFAULT_SETTINGS };
    saveSettings(settings);
    syncSettingsUI();
    applyPreset(settings.presetId);
  });
}

// アプリ起動（堅牢化：失敗しても必ずステージへ遷移）
async function startApp(useSensors) {
  const btn = $("btn-start-sensors");
  btn.disabled = true;
  startStatus.textContent = useSensors ? "センサーを起動中..." : "デモモードで開始中...";

  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC && !audioCtx) audioCtx = new AC();
    if (audioCtx && audioCtx.state === "suspended") await audioCtx.resume();
  } catch {}

  requestWakeLock();

  if (useSensors) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      startStatus.textContent = "HTTPS環境または対応ブラウザで開いてください（デモで続行）";
    } else {
      await initSensors();
    }
    if (settings.speechEnabled) startSpeechRecognition();
  }

  startScreen.classList.remove("active");
  stageScreen.classList.add("active");
  btn.disabled = false;
  startStatus.textContent = "";
}

async function initSensors() {
  // マイク取得
  try {
    const micStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    if (audioCtx) {
      const src = audioCtx.createMediaStreamSource(micStream);
      micAnalyser = audioCtx.createAnalyser();
      micAnalyser.fftSize = 256;
      src.connect(micAnalyser);
      micData = new Uint8Array(micAnalyser.frequencyBinCount);
      micActive = true;
      pillMic.textContent = "🎤 ON";
      pillMic.classList.add("on");
    }
  } catch (e) {
    console.warn("マイク取得スキップ:", e);
  }

  // フロントカメラ取得（フラッシュ検知用）
  try {
    flashStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: "user", width: { ideal: 160 }, height: { ideal: 120 } }
    });
    startFlashMonitor(flashStream);
  } catch (e) {
    console.warn("カメラ取得スキップ:", e);
    flashStatusText.textContent = "カメラ未許可";
  }
}

// ハイブリッドフラッシュ監視（MediaStreamTrackProcessor優先＋Videoインラインフォールバック）
function startFlashMonitor(stream) {
  const track = stream.getVideoTracks()[0];
  if (!track) return;

  if (typeof window.MediaStreamTrackProcessor === "function") {
    try {
      const processor = new window.MediaStreamTrackProcessor({ track });
      const reader = processor.readable.getReader();
      flashMode = "processor";
      flashActive = true;
      pillFlash.textContent = "⚡ ON";
      pillFlash.classList.add("on");
      flashStatusText.textContent = "● 監視中（直接フレーム読取）";

      let gotFrame = false;
      setTimeout(() => {
        if (!gotFrame && flashMode === "processor") {
          startVideoFallback(stream);
        }
      }, 1500);

      (async () => {
        try {
          while (flashMode === "processor") {
            const { value: frame, done } = await reader.read();
            if (done || !frame) break;
            gotFrame = true;
            flashPreviewCtx.drawImage(frame, 0, 0, 96, 72);
            frame.close();
            analyzeFlashFrame();
          }
        } catch {
          if (flashMode === "processor") startVideoFallback(stream);
        }
      })();
      return;
    } catch {}
  }

  startVideoFallback(stream);
}

function startVideoFallback(stream) {
  flashMode = "video";
  flashVideo.setAttribute("playsinline", "");
  flashVideo.setAttribute("webkit-playsinline", "");
  flashVideo.muted = true;
  flashVideo.autoplay = true;
  flashVideo.srcObject = stream;
  flashVideo.play().catch(() => {});

  flashActive = true;
  pillFlash.textContent = "⚡ ON";
  pillFlash.classList.add("on");
  flashStatusText.textContent = "● 監視中（Videoインライン）";

  flashVideo.addEventListener("pause", () => {
    flashStatusText.textContent = "⚠ 停止中（Safari本体で開いてください）";
  });
}

// 8分割水平ストリップ輝度解析（ローリングシャッター対策）
function analyzeFlashFrame() {
  const img = flashPreviewCtx.getImageData(0, 0, 96, 72).data;
  const strips = 8;
  const rowsPerStrip = 72 / strips;
  let maxDelta = 0;

  for (let s = 0; s < strips; s++) {
    let sum = 0;
    let count = 0;
    const yStart = s * rowsPerStrip;
    const yEnd = yStart + rowsPerStrip;
    for (let y = yStart; y < yEnd; y += 2) {
      for (let x = 0; x < 96; x += 3) {
        const idx = (y * 96 + x) * 4;
        sum += img[idx] * 0.299 + img[idx + 1] * 0.587 + img[idx + 2] * 0.114;
        count++;
      }
    }
    const avg = sum / count;
    if (lumaInitialized) {
      const delta = avg - lastStripLuma[s];
      if (delta > maxDelta) maxDelta = delta;
    }
    lastStripLuma[s] = avg;
  }
  lumaInitialized = true;

  const score = Math.min(100, Math.round(maxDelta * 1.4));
  $("flash-meter-fill").style.width = `${score}%`;
  $("flash-val-label").textContent = score;

  if (score >= settings.flashThreshold) {
    triggerReaction("flash");
  }
}

// 音声キーワード認識（補助）
function startSpeechRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return;
  try {
    speechRec = new SR();
    speechRec.lang = "ja-JP";
    speechRec.continuous = true;
    speechRec.interimResults = true;
    speechRec.onresult = (e) => {
      const transcript = Array.from(e.results)
        .map((r) => r[0].transcript)
        .join(" ");
      handleSpeechText(transcript);
    };
    speechRec.onend = () => {
      if (settings.speechEnabled && stageScreen.classList.contains("active")) {
        try { speechRec.start(); } catch {}
      }
    };
    speechRec.start();
  } catch {}
}

function stopSpeechRecognition() {
  if (speechRec) {
    try { speechRec.stop(); } catch {}
    speechRec = null;
  }
}

function handleSpeechText(text) {
  if (!text) return;
  // キャラ別キーワード一致チェック
  for (let i = 0; i < activeChars.length; i++) {
    const kws = activeChars[i].keywords || [];
    if (kws.some((k) => k && text.includes(k))) {
      currentIndex = i;
      renderCurrentChar();
      triggerReaction("voice", false);
      return;
    }
  }
  // 汎用ワード・プリセットワードチェック
  const preset = PRESETS[settings.presetId] || PRESETS.default;
  const userWords = settings.customKeywords
    .split(/[,、\s]+/)
    .map((w) => w.trim())
    .filter(Boolean);
  const allWords = [...preset.keywords, ...userWords];
  if (allWords.some((w) => text.includes(w))) {
    triggerReaction("voice");
  }
}

// リアクション発動
function triggerReaction(type, advance = true) {
  const now = performance.now();
  if (now - lastTriggerTime < 420) return;
  lastTriggerTime = now;

  if (advance && activeChars.length > 1) {
    currentIndex = (currentIndex + 1) % activeChars.length;
    renderCurrentChar();
  }

  charWrapper.classList.remove("idle", "jump", "flash-boom");
  void charWrapper.offsetWidth;
  charWrapper.classList.add(type === "flash" ? "flash-boom" : "jump");
  setTimeout(() => {
    charWrapper.classList.remove("jump", "flash-boom");
    charWrapper.classList.add("idle");
  }, 720);

  const preset = PRESETS[settings.presetId] || PRESETS.default;
  spawnParticles(type === "flash" ? 48 : 20, preset.effect);
  if (settings.soundEnabled) playSynthSound(type);
}

// シンセ効果音
function playSynthSound(type) {
  if (!audioCtx) return;
  try {
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === "flash") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523, now);
      osc.frequency.exponentialRampToValueAtTime(1046, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(1568, now + 0.28);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.36);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  } catch {}
}

// パーティクル演出
function resizeFxCanvas() {
  fxCanvas.width = window.innerWidth;
  fxCanvas.height = window.innerHeight;
}

function spawnParticles(count, style) {
  const colors =
    style === "snow"
      ? ["#ffffff", "#e0f2fe", "#bae6fd"]
      : style === "sakura"
      ? ["#fbcfe8", "#f9a8d4", "#ffffff"]
      : ["#fde047", "#fb7185", "#38bdf8", "#4ade80", "#ffffff"];

  const cx = fxCanvas.width / 2;
  const cy = fxCanvas.height / 2;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 9;
    particles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3,
      size: 6 + Math.random() * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1,
      shape: style === "snow" ? "circle" : "rect",
      rot: Math.random() * Math.PI
    });
  }
}

async function requestWakeLock() {
  try {
    if ("wakeLock" in navigator) {
      wakeLock = await navigator.wakeLock.request("screen");
    }
  } catch {}
}

// メインループ
function mainLoop() {
  // マイク音量解析
  if (micActive && micAnalyser) {
    micAnalyser.getByteTimeDomainData(micData);
    let maxAmp = 0;
    for (let i = 0; i < micData.length; i++) {
      const v = Math.abs(micData[i] - 128);
      if (v > maxAmp) maxAmp = v;
    }
    const level = Math.min(100, Math.round((maxAmp / 128) * 140));
    $("mic-meter-fill").style.width = `${level}%`;
    $("mic-val-label").textContent = level;
    if (level >= settings.micThreshold) {
      triggerReaction("voice");
    }
  }

  // Videoフォールバック時のフラッシュ解析
  if (flashActive && flashMode === "video" && flashVideo.readyState >= 2) {
    flashPreviewCtx.drawImage(flashVideo, 0, 0, 96, 72);
    analyzeFlashFrame();
  }

  // パーティクル描画
  if (particles.length > 0) {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.life -= 0.02;
      p.rot += 0.12;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      fxCtx.save();
      fxCtx.globalAlpha = p.life;
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rot);
      fxCtx.fillStyle = p.color;
      if (p.shape === "circle") {
        fxCtx.beginPath();
        fxCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        fxCtx.fill();
      } else {
        fxCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      }
      fxCtx.restore();
    }
  } else {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
  }

  requestAnimationFrame(mainLoop);
}

init();
