/* =====================================================================
   COMPOST MASTER — Turn Waste Into Wonders!
   Custom 2.5D HTML5 Canvas Engine, Articulated Character (Coco),
   Illustrated Organic Materials, Interactive Compost Machines & 5 Levels
   ===================================================================== */

(() => {
  'use strict';

  // ---- Palette ----
  const PALETTE = {
    forest: '#174C36',
    forestDeep: '#0E3223',
    leaf: '#78B957',
    leafBright: '#97D96C',
    gold: '#F2C66D',
    goldDeep: '#D99F38',
    soil: '#8C5738',
    soilDark: '#54321E',
    cream: '#F1E6CC',
    creamSoft: '#FAF4E6',
    orange: '#E58B52',
    danger: '#D4553D',
    skyTop: '#7EC4CF',
    skyMid: '#B9E2C8',
    skyLow: '#F5E7C4',
  };

  // ---- Organic Material Catalog ----
  const MATERIALS = [
    // GREEN (Nitrogen)
    {
      id: 'appleCore', name: 'Apple Core', category: 'green', minLevel: 1,
      tip: 'Apple cores are rich in nitrogen and moisture — perfect Green compost!'
    },
    {
      id: 'bananaPeel', name: 'Banana Peel', category: 'green', minLevel: 1,
      tip: 'Banana peels add potassium and nitrogen to energize compost microbes.'
    },
    {
      id: 'carrotTops', name: 'Carrot Scraps', category: 'green', minLevel: 1,
      tip: 'Vegetable scraps are fast-breaking Green materials that fuel active heat.'
    },
    {
      id: 'leafyGreens', name: 'Green Leaves', category: 'green', minLevel: 1,
      tip: 'Fresh green leaves are packed with nitrogen and moisture to feed microbes!'
    },
    {
      id: 'onion', name: 'Onion Scraps', category: 'green', minLevel: 1,
      tip: 'Onion skins and scraps are nitrogen-rich Green materials that break down into fertile compost.'
    },
    {
      id: 'grassClippings', name: 'Grass Clippings', category: 'green', minLevel: 2,
      tip: 'Grass clippings pack lots of nitrogen — mix with Browns to prevent matting!'
    },
    {
      id: 'coffeeGrounds', name: 'Coffee Grounds', category: 'green', minLevel: 2,
      tip: 'Despite their dark color, coffee grounds are a nitrogen-rich Green!'
    },

    // BROWN (Carbon)
    {
      id: 'dryLeaf', name: 'Dry Leaf', category: 'brown', minLevel: 1,
      tip: 'Dry autumn leaves are classic Carbon (Brown) fuel that balances moisture.'
    },
    {
      id: 'twigs', name: 'Dry Twigs', category: 'brown', minLevel: 1,
      tip: 'Small twigs create air pockets inside the heap so microbes can breathe.'
    },
    {
      id: 'dryStraw', name: 'Dry Straw', category: 'brown', minLevel: 1,
      tip: 'Dry straw is carbon-rich Brown matter that absorbs excess wetness.'
    },
    {
      id: 'cardboard', name: 'Cardboard', category: 'brown', minLevel: 2,
      tip: 'Plain shredded cardboard is a great Brown carbon source for healthy soil.'
    },

    // FINISHED COMPOST (Mature Humus & Mineral Mix)
    {
      id: 'matureCompost', name: 'Mature Humus', category: 'finished', minLevel: 1,
      tip: 'Dark, crumbly, earthy-smelling compost is ready to nourish garden beds!'
    },
    {
      id: 'richSoil', name: 'Fertile Soil', category: 'finished', minLevel: 1,
      tip: 'Finished compost turns into living humus packed with plant nutrients.'
    },
    {
      id: 'eggshells', name: 'Eggshell Mix', category: 'finished', minLevel: 2,
      tip: 'Crushed eggshells add calcium directly to mature compost soil!'
    },
  ];

  const CATEGORY_META = {
    green: {
      label: 'GREEN',
      sub: 'Nitrogen',
      color: PALETTE.leaf,
      bright: PALETTE.leafBright,
      dark: '#1D5C34',
      trim: '#A8E07B',
      hint: 'Fresh peels, veggies, grass & coffee grounds',
    },
    brown: {
      label: 'BROWN',
      sub: 'Carbon',
      color: PALETTE.orange,
      bright: '#F3AD76',
      dark: '#753B19',
      trim: '#F6BE8E',
      hint: 'Dry leaves, twigs, straw & shredded cardboard',
    },
    finished: {
      label: 'FINISHED',
      sub: 'Mature Soil',
      color: PALETTE.gold,
      bright: '#FCE09B',
      dark: '#52341A',
      trim: '#F5D482',
      hint: 'Mature humus, fertile soil & crushed eggshells',
    },
  };

  // ---- 5 Distinct Playable Levels ----
  const LEVELS = [
    {
      id: 1,
      name: 'Garden Awakening',
      difficulty: 'Easy',
      objective: 'Sort organic scraps into the 3 glowing bins',
      targetScore: 500,
      timeLimit: 0, // no strict countdown
      maxMistakes: 0, // unlimited in tutorial level
      conveyor: false,
      tumbler: false,
      movingBins: false,
      gateBlocks: false,
      bonusRate: 0,
      spawnInterval: 2.3,
      maxItems: 5,
      sky: ['#78C4D4', '#BCE5CA', '#F6EBC9'],
      hillTint: ['#4E9A62', '#3B7F4F'],
      desc: 'Meet Coco & learn Green, Brown, and Finished compost.',
    },
    {
      id: 2,
      name: 'The Green Workshop',
      difficulty: 'Easy',
      objective: 'Sort items off the wooden conveyor & build combos',
      targetScore: 800,
      timeLimit: 105,
      maxMistakes: 6,
      conveyor: true,
      tumbler: false,
      movingBins: false,
      gateBlocks: false,
      bonusRate: 0.08,
      spawnInterval: 2.0,
      maxItems: 6,
      sky: ['#69B7C9', '#A8DCBE', '#F2E4BA'],
      hillTint: ['#438B5A', '#2F6E44'],
      desc: 'New materials, conveyor belt & limited mistakes.',
    },
    {
      id: 3,
      name: 'The Living Compost',
      difficulty: 'Medium',
      objective: 'Balance Moisture & Heat while sorting active stages',
      targetScore: 1050,
      timeLimit: 95,
      maxMistakes: 5,
      conveyor: false,
      tumbler: true,
      movingBins: false,
      gateBlocks: false,
      bonusRate: 0.14,
      spawnInterval: 1.8,
      maxItems: 7,
      sky: ['#5BA6BA', '#9ED1B5', '#F3D8A8'],
      hillTint: ['#3A7B52', '#265E3C'],
      desc: 'Compost tumbler gauges & Golden Earthworm bonuses.',
    },
    {
      id: 4,
      name: "Nature's Clockwork",
      difficulty: 'Hard',
      objective: 'Track moving bins & avoid blocked vine gates!',
      targetScore: 1300,
      timeLimit: 88,
      maxMistakes: 4,
      conveyor: false,
      tumbler: true,
      movingBins: true,
      gateBlocks: true,
      bonusRate: 0.15,
      spawnInterval: 1.55,
      maxItems: 7,
      sky: ['#6B8FA8', '#C6B79F', '#F4C98C'],
      hillTint: ['#4F6F4E', '#33523B'],
      desc: 'Shifting bins, clockwork gates & countdown pressure.',
    },
    {
      id: 5,
      name: 'Ultimate Guardian',
      difficulty: 'Hard',
      objective: 'Master every machine to win the Guardian Trophy!',
      targetScore: 1650,
      timeLimit: 95,
      maxMistakes: 4,
      conveyor: true,
      tumbler: true,
      movingBins: true,
      gateBlocks: true,
      bonusRate: 0.18,
      spawnInterval: 1.38,
      maxItems: 8,
      sky: ['#4B7C8C', '#A9CFA8', '#F4CE88'],
      hillTint: ['#2F6B4C', '#1B4B34'],
      desc: 'All mechanics combined for the final golden harvest.',
    },
  ];

  // ---- Save Data (localStorage) ----
  const SAVE_KEY = 'compost_master_save_v1';
  const defaultSave = () => ({
    playerName: '',
    unlocked: 1,
    bestScores: {},
    stars: {},
    leaderboard: [],
    soundOn: true,
    volume: 0.7,
    showLegend: true,
  });

  // Starter guardians so the leaderboard looks vibrant before the player climbs to #1
  const SEED_LEADERBOARD = [
    { name: 'Flora', score: 6200, stars: 15, seeded: true },
    { name: 'Rowan', score: 4850, stars: 12, seeded: true },
    { name: 'Mira', score: 3420, stars: 9, seeded: true },
    { name: 'Sprout', score: 2150, stars: 6, seeded: true },
    { name: 'Oakley', score: 1100, stars: 3, seeded: true },
  ];

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return defaultSave();
      const parsed = JSON.parse(raw);
      const base = defaultSave();
      return {
        ...base,
        ...parsed,
        bestScores: parsed && typeof parsed.bestScores === 'object' && !Array.isArray(parsed.bestScores)
          ? parsed.bestScores : {},
        stars: parsed && typeof parsed.stars === 'object' && !Array.isArray(parsed.stars)
          ? parsed.stars : {},
        leaderboard: Array.isArray(parsed && parsed.leaderboard) ? parsed.leaderboard : [],
      };
    } catch {
      return defaultSave();
    }
  }

  function persistSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
    } catch { /* ignore storage restrictions */ }
  }

  const saveData = loadSave();

  // ---- Web Audio Synthesizer ----
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.birdTimer = 0;
    }

    unlock() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = saveData.soundOn ? saveData.volume : 0;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    updateGain() {
      if (this.master) {
        this.master.gain.setTargetAtTime(
          saveData.soundOn ? saveData.volume : 0,
          this.ctx.currentTime,
          0.04
        );
      }
    }

    tone(freq, dur = 0.14, type = 'sine', vol = 0.18, slideTo = null, delay = 0) {
      if (!saveData.soundOn || !this.ctx || !this.master) return;
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }

    pickup() {
      this.tone(360, 0.09, 'triangle', 0.14, 540);
    }

    correct(combo = 1) {
      const base = 440 * Math.pow(1.06, Math.min(combo, 8));
      this.tone(base, 0.14, 'triangle', 0.18, base * 1.15, 0);
      this.tone(base * 1.25, 0.18, 'sine', 0.16, base * 1.35, 0.07);
    }

    bonus() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => this.tone(n, 0.22, 'triangle', 0.18, null, i * 0.065));
    }

    wrong() {
      this.tone(220, 0.16, 'sawtooth', 0.09, 145);
      this.tone(175, 0.22, 'triangle', 0.12, 120, 0.08);
    }

    click() {
      this.tone(520, 0.06, 'sine', 0.08, 620);
    }

    victory() {
      const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      chord.forEach((n, i) => this.tone(n, 0.42, 'triangle', 0.18, null, i * 0.09));
    }

    gameOver() {
      const notes = [392, 349.23, 311.13, 261.63];
      notes.forEach((n, i) => this.tone(n, 0.32, 'triangle', 0.14, null, i * 0.12));
    }

    tickAmbience(dt) {
      if (!saveData.soundOn || !this.ctx || this.ctx.state !== 'running') return;
      this.birdTimer -= dt;
      if (this.birdTimer <= 0) {
        this.birdTimer = 4.5 + Math.random() * 6.5;
        // Soft distant bird chirp
        const f = 1850 + Math.random() * 650;
        this.tone(f, 0.09, 'sine', 0.022, f * 1.24, 0);
        this.tone(f * 1.15, 0.1, 'sine', 0.018, f * 0.96, 0.11);
      }
    }
  }

  const audio = new SoundEngine();

  // ---- DOM References ----
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  const ui = {
    hud: document.getElementById('hud'),
    hudLevelTag: document.getElementById('hudLevelTag'),
    hudLevelName: document.getElementById('hudLevelName'),
    hudScore: document.getElementById('hudScore'),
    hudCombo: document.getElementById('hudCombo'),
    comboPill: document.getElementById('comboPill'),
    hudObjective: document.getElementById('hudObjective'),
    hudProgressPct: document.getElementById('hudProgressPct'),
    hudProgressFill: document.getElementById('hudProgressFill'),
    hudTimer: document.getElementById('hudTimer'),
    timerPill: document.getElementById('timerPill'),
    hudMistakes: document.getElementById('hudMistakes'),
    ecoGauges: document.getElementById('ecoGauges'),
    moistureFill: document.getElementById('moistureFill'),
    moistureVal: document.getElementById('moistureVal'),
    tempFill: document.getElementById('tempFill'),
    tempVal: document.getElementById('tempVal'),
    legendBar: document.getElementById('legendBar'),
    collectionBar: document.getElementById('collectionBar'),
    colGreen: document.getElementById('colGreen'),
    colBrown: document.getElementById('colBrown'),
    colFinished: document.getElementById('colFinished'),
    colBonus: document.getElementById('colBonus'),
    cnGreenBar: document.getElementById('cnGreenBar'),
    cnBrownBar: document.getElementById('cnBrownBar'),
    stageStepper: document.getElementById('stageStepper'),
    stageBanner: document.getElementById('stageBanner'),
    bannerTag: document.getElementById('bannerTag'),
    bannerTitle: document.getElementById('bannerTitle'),
    bannerSub: document.getElementById('bannerSub'),
    eduToast: document.getElementById('eduToast'),
    toastSvg: document.getElementById('toastSvg'),
    toastTitle: document.getElementById('toastTitle'),
    toastMsg: document.getElementById('toastMsg'),
    mainMenu: document.getElementById('mainMenu'),
    menuBestScore: document.getElementById('menuBestScore'),
    menuTotalStars: document.getElementById('menuTotalStars'),
    menuPlayerName: document.getElementById('menuPlayerName'),
    nameModal: document.getElementById('nameModal'),
    nameForm: document.getElementById('nameForm'),
    playerNameInput: document.getElementById('playerNameInput'),
    leaderboardModal: document.getElementById('leaderboardModal'),
    leaderboardList: document.getElementById('leaderboardList'),
    levelSelect: document.getElementById('levelSelect'),
    levelsGrid: document.getElementById('levelsGrid'),
    howToModal: document.getElementById('howToModal'),
    settingsModal: document.getElementById('settingsModal'),
    pauseMenu: document.getElementById('pauseMenu'),
    victoryScreen: document.getElementById('victoryScreen'),
    victoryTrophySvg: document.getElementById('victoryTrophySvg'),
    victoryStars: document.getElementById('victoryStars'),
    victoryTitle: document.getElementById('victoryTitle'),
    victorySubtitle: document.getElementById('victorySubtitle'),
    vicScore: document.getElementById('vicScore'),
    vicAccuracy: document.getElementById('vicAccuracy'),
    vicSorted: document.getElementById('vicSorted'),
    vicTimeBonus: document.getElementById('vicTimeBonus'),
    btnNextLevel: document.getElementById('btnNextLevel'),
    gameOverScreen: document.getElementById('gameOverScreen'),
    gameOverReason: document.getElementById('gameOverReason'),
    goScore: document.getElementById('goScore'),
    goSorted: document.getElementById('goSorted'),
    volumeSlider: document.getElementById('volumeSlider'),
    volumeVal: document.getElementById('volumeVal'),
    soundToggle: document.getElementById('soundToggle'),
    legendToggle: document.getElementById('legendToggle'),
    btnMuteHud: document.getElementById('btnMuteHud'),
    btnMuteMenu: document.getElementById('btnMuteMenu'),
    loadingScreen: document.getElementById('loadingScreen'),
    loaderTag: document.getElementById('loaderTag'),
    loaderTitle: document.getElementById('loaderTitle'),
    loaderSub: document.getElementById('loaderSub'),
    loaderBarFill: document.getElementById('loaderBarFill'),
    loaderPct: document.getElementById('loaderPct'),
    loaderTip: document.getElementById('loaderTip'),
  };

  // Educational tips shown during loading & level transitions
  const ECO_TIPS = [
    'Mixing Green (Nitrogen) and Brown (Carbon) creates dark, nutrient-rich compost faster!',
    'Onion scraps, coffee grounds, and green leaves are all nitrogen-rich Green materials.',
    'Dry leaves, twigs, and cardboard create tiny air pockets so microbes can breathe.',
    'Healthy active compost warms up naturally between 42°C and 65°C!',
    'Golden Earthworms aerate the heap and supercharge your score in any bin.',
    'Click the spinning compost tumbler in Levels 3–5 to balance moisture and earn bonus points!',
    'Press 1, 2, or 3 on your keyboard to quick-sort the active organic item into a bin.',
  ];

  // Clean, reusable Loading Screen controller (used on launch & between levels)
  let loaderTimer = null;
  function showLoadingScreen({ tag, title, subtitle, duration = 1200, onComplete }) {
    if (!ui.loadingScreen) {
      if (onComplete) onComplete();
      return;
    }
    clearInterval(loaderTimer);
    state.isLoading = true;
    ui.loaderTag.textContent = tag;
    ui.loaderTitle.textContent = title;
    ui.loaderSub.textContent = subtitle;
    ui.loaderTip.textContent = `Eco Tip: ${ECO_TIPS[Math.floor(Math.random() * ECO_TIPS.length)]}`;
    ui.loaderBarFill.style.width = '0%';
    ui.loaderPct.textContent = '0%';
    ui.loadingScreen.classList.remove('fade-out');

    const start = performance.now();
    loaderTimer = setInterval(() => {
      const progress = Math.min(1, (performance.now() - start) / duration);
      // Smooth ease-out curve so the bar feels snappy & alive
      const eased = 1 - Math.pow(1 - progress, 2.2);
      const pct = Math.round(eased * 100);
      ui.loaderBarFill.style.width = `${pct}%`;
      ui.loaderPct.textContent = `${pct}%`;

      if (progress >= 1) {
        clearInterval(loaderTimer);
        if (onComplete) onComplete();
        setTimeout(() => {
          ui.loadingScreen.classList.add('fade-out');
          state.isLoading = false;
        }, 120);
      }
    }, 30);
  }

  // ---- Game State ----
  const state = {
    mode: 'menu', // menu | playing | paused | victory | gameover
    levelIdx: 0,
    level: LEVELS[0],
    width: window.innerWidth,
    height: window.innerHeight,
    dpr: 1,
    time: 0,
    score: 0,
    sortedCount: 0,
    correctAttempts: 0,
    mistakes: 0,
    combo: 0,
    maxCombo: 0,
    timeLeft: 0,
    moisture: 55,
    temperature: 52,
    spawnTimer: 0.4,
    gateTimer: 6.5,
    shake: 0,
    toastTimer: 0,
    beltOffset: 0,
    tumblerAngle: 0,
    draggedItem: null,
    dragOffsetX: 0,
    dragOffsetY: 0,
    pointerX: 0,
    pointerY: 0,
    bins: [],
    items: [],
    particles: [],
    ripples: [],
    floatingTexts: [],
    collected: { green: 0, brown: 0, finished: 0, bonus: 0 },
    clouds: [],
    butterflies: [],
    pollen: [],
    leaves: [],
    flowers: [],
    fireworkTimer: 0,
    coco: {
      x: 0.16,
      y: 0.72,
      targetX: 0.16,
      facing: 1,
      anim: 'idle', // idle | walk | carry | sort | celebrate | confused | win | lose
      animTimer: 0,
      bobPhase: 0,
      blinkTimer: 2.5,
    },
  };

  // ---- Helpers ----
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (min, max) => min + Math.random() * (max - min);

  function roundRectPath(c, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.arcTo(x + w, y, x + w, y + h, rad);
    c.arcTo(x + w, y + h, x, y + h, rad);
    c.arcTo(x, y + h, x, y, rad);
    c.arcTo(x, y, x + w, y, rad);
    c.closePath();
  }

  // ---- Resize & Responsive DPR Canvas ----
  function resizeCanvas() {
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(state.width * state.dpr);
    canvas.height = Math.floor(state.height * state.dpr);
    canvas.style.width = `${state.width}px`;
    canvas.style.height = `${state.height}px`;
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    layoutBins();
    if (!state.flowers.length) initScenery();
  }

  function initScenery() {
    state.clouds = Array.from({ length: 5 }, (_, i) => ({
      x: i * 0.24 + Math.random() * 0.08,
      y: 0.09 + Math.random() * 0.14,
      scale: 0.65 + Math.random() * 0.7,
      speed: 0.008 + Math.random() * 0.009,
    }));

    state.butterflies = Array.from({ length: 4 }, () => ({
      x: rand(0.1, 0.9),
      y: rand(0.28, 0.62),
      vx: rand(0.015, 0.032) * (Math.random() < 0.5 ? 1 : -1),
      phase: rand(0, Math.PI * 2),
      color: ['#F2C66D', '#E58B52', '#B5E48C', '#FCE1A6'][Math.floor(Math.random() * 4)],
    }));

    state.pollen = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: rand(1.4, 3.2),
      vx: rand(0.004, 0.013),
      vy: rand(-0.006, 0.006),
      alpha: rand(0.25, 0.72),
      phase: rand(0, Math.PI * 2),
    }));

    state.leaves = Array.from({ length: 8 }, () => ({
      x: Math.random(),
      y: rand(-0.1, 0.9),
      vx: rand(0.01, 0.025),
      vy: rand(0.022, 0.048),
      rot: rand(0, Math.PI * 2),
      vrot: rand(-2, 2),
      size: rand(6, 11),
      color: ['#E58B52', '#F2C66D', '#78B957', '#D6753D'][Math.floor(Math.random() * 4)],
    }));

    state.flowers = Array.from({ length: 18 }, (_, i) => ({
      x: (i / 17) * 0.96 + 0.02 + rand(-0.015, 0.015),
      h: rand(18, 36),
      petal: ['#F2C66D', '#FAF4E6', '#E58B52', '#F6D8AE'][i % 4],
      phase: rand(0, Math.PI * 2),
    }));
  }

  function layoutBins() {
    const w = state.width;
    const h = state.height;
    const binW = clamp(w * 0.21, 118, 198);
    const binH = clamp(h * 0.19, 110, 148);
    const gap = clamp(w * 0.04, 18, 48);
    const totalW = binW * 3 + gap * 2;
    const startX = (w - totalW) * 0.5;
    const y = h - binH - (h < 680 ? 38 : 52);

    const order = ['green', 'brown', 'finished'];
    if (state.bins.length === 3) {
      state.bins.forEach((b) => {
        const slot = b.slotIndex;
        b.baseX = startX + slot * (binW + gap);
        b.w = binW;
        b.h = binH;
        b.y = y;
        if (!state.level.movingBins) b.x = b.baseX;
      });
    } else {
      state.bins = order.map((cat, idx) => ({
        category: cat,
        slotIndex: idx,
        baseX: startX + idx * (binW + gap),
        x: startX + idx * (binW + gap),
        y,
        w: binW,
        h: binH,
        bounce: 0,
        glow: 0,
        warn: 0,
        blocked: false,
        blockTimer: 0,
      }));
    }
  }

  // ---- Particle & Floating Text FX ----
  function spawnParticles(x, y, count, colors, speed = 150, gravity = 280, leafShape = false) {
    if (state.particles.length > 160) state.particles.splice(0, state.particles.length - 160);
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const s = rand(speed * 0.35, speed);
      state.particles.push({
        x, y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - rand(40, 120),
        size: rand(leafShape ? 6 : 3, leafShape ? 11 : 7),
        color: colors[i % colors.length],
        life: rand(0.45, 0.95),
        maxLife: 0.95,
        rot: rand(0, Math.PI * 2),
        vrot: rand(-6, 6),
        gravity,
        leafShape,
      });
    }
  }

  function addFloatingText(x, y, text, color = '#FAF4E6', scale = 1) {
    if (state.floatingTexts.length > 18) state.floatingTexts.shift();
    state.floatingTexts.push({ x, y, text, color, scale, life: 1.05, maxLife: 1.05 });
  }

  function setSvgUse(svgEl, iconId) {
    if (!svgEl) return;
    const use = svgEl.querySelector('use');
    if (use) use.setAttribute('href', `#${iconId}`);
  }

  function showToast(icon, title, msg, variant = 'good', duration = 3.1) {
    const iconId =
      variant === 'warn' ? 'ico-flame' :
      variant === 'bonus' ? 'ico-star' :
      icon === '⚙️' ? 'ico-gear' : 'ico-leaf';
    setSvgUse(ui.toastSvg, iconId);
    ui.toastTitle.textContent = title;
    ui.toastMsg.textContent = msg;
    ui.eduToast.className = `edu-toast${variant === 'warn' ? ' warn' : variant === 'bonus' ? ' bonus' : ''}`;
    ui.eduToast.classList.remove('hidden');
    state.toastTimer = duration;
  }

  function showStageBanner(lv) {
    if (!ui.stageBanner) return;
    ui.bannerTag.textContent = `LEVEL ${lv.id} OF ${LEVELS.length} · ${lv.difficulty.toUpperCase()}`;
    ui.bannerTitle.textContent = lv.name;
    ui.bannerSub.textContent = lv.objective;
    ui.stageBanner.classList.remove('hidden');
    void ui.stageBanner.offsetWidth; // restart CSS animation
    ui.stageBanner.style.animation = 'none';
    void ui.stageBanner.offsetWidth;
    ui.stageBanner.style.animation = '';
    clearTimeout(showStageBanner._t);
    showStageBanner._t = setTimeout(() => {
      ui.stageBanner.classList.add('hidden');
    }, 2250);
  }

  function renderStageStepper() {
    if (!ui.stageStepper) return;
    ui.stageStepper.innerHTML = LEVELS.map((lv) => {
      const active = lv.id === state.level.id;
      const done = lv.id < state.level.id || (saveData.stars[lv.id] || 0) > 0;
      const cls = `step-node${active ? ' active' : done ? ' done' : ''}`;
      return `<span class="${cls}" title="Level ${lv.id}: ${lv.name}">${lv.id}</span>`;
    }).join('');
  }

  // ---- Spawning Organic Materials ----
  function spawnItem() {
    if (state.items.length >= state.level.maxItems) return;

    const w = state.width;
    const h = state.height;
    const isBonus = Math.random() < state.level.bonusRate;
    let mat;
    if (isBonus) {
      mat = {
        id: 'goldenWorm',
        name: 'Golden Worm',
        category: 'any',
        tip: 'Earthworms supercharge compost aeration and balance moisture!',
      };
    } else {
      const pool = MATERIALS.filter((m) => m.minLevel <= state.level.id);
      mat = pool[Math.floor(Math.random() * pool.length)];
    }

    const r = clamp(Math.min(w, h) * 0.048, 28, 38);
    let x, y;
    const onBelt = state.level.conveyor && Math.random() < 0.7;

    if (onBelt) {
      x = -r - 12;
      y = h * 0.48 - r * 0.15;
    } else {
      // Find a spot in the garden meadow tray above the bins
      for (let tries = 0; tries < 10; tries++) {
        const cx = rand(w * 0.18, w * 0.82);
        const cy = rand(h * 0.34, h * 0.56);
        const clear = state.items.every((it) => Math.hypot(it.x - cx, it.y - cy) > r * 2.1);
        x = cx; y = cy;
        if (clear) break;
      }
    }

    state.items.push({
      uid: Math.random().toString(36).slice(2),
      ...mat,
      isBonus,
      onBelt,
      x,
      y,
      homeX: x,
      homeY: y,
      r,
      scale: 0.1,
      rot: rand(-0.22, 0.22),
      bobPhase: rand(0, Math.PI * 2),
      wobble: 0,
      returning: false,
      dragging: false,
    });
  }

  // ---- Start / Manage Levels ----
  function startLevel(idx) {
    audio.unlock();
    state.levelIdx = clamp(idx, 0, LEVELS.length - 1);
    state.level = LEVELS[state.levelIdx];
    state.mode = 'playing';
    state.score = 0;
    state.sortedCount = 0;
    state.correctAttempts = 0;
    state.mistakes = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.timeLeft = state.level.timeLimit;
    state.moisture = 56;
    state.temperature = 52;
    state.spawnTimer = 0.25;
    state.gateTimer = 6.0;
    state.items = [];
    state.particles = [];
    state.ripples = [];
    state.floatingTexts = [];
    state.collected = { green: 0, brown: 0, finished: 0, bonus: 0 };
    state.draggedItem = null;
    state.bins = [];
    layoutBins();
    state.coco.x = 0.16;
    state.coco.targetX = 0.16;
    state.coco.anim = 'celebrate';
    state.coco.animTimer = 0.85;

    // Seed initial items so the garden feels immediately alive
    const seedCount = Math.min(3, state.level.maxItems);
    for (let i = 0; i < seedCount; i++) {
      spawnItem();
      if (state.items[i] && state.items[i].onBelt) {
        state.items[i].x = state.width * (0.2 + i * 0.22);
      }
    }

    hideAllOverlays();
    ui.hud.classList.remove('hidden');
    ui.collectionBar.classList.remove('hidden');
    ui.ecoGauges.classList.toggle('hidden', !state.level.tumbler);
    ui.legendBar.classList.toggle('hidden', !saveData.showLegend);
    renderStageStepper();
    lastHudKey = '';
    updateHUD();
    showStageBanner(state.level);
  }

  function hideAllOverlays() {
    [
      ui.mainMenu,
      ui.levelSelect,
      ui.howToModal,
      ui.settingsModal,
      ui.pauseMenu,
      ui.victoryScreen,
      ui.gameOverScreen,
    ].forEach((el) => el.classList.add('hidden'));
  }

  function formatTimer(totalSeconds) {
    const s = Math.max(0, Math.ceil(totalSeconds));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  let lastHudKey = '';
  function updateHUD() {
    const lv = state.level;
    const secsLeft = lv.timeLimit > 0 ? Math.ceil(state.timeLeft) : -1;
    const mRound = Math.round(state.moisture);
    const tRound = Math.round(state.temperature);
    const key = `${lv.id}|${state.score}|${state.combo}|${secsLeft}|${state.mistakes}|${mRound}|${tRound}`;
    if (key === lastHudKey) return;
    lastHudKey = key;

    ui.hudLevelTag.textContent = `LEVEL ${lv.id} / ${LEVELS.length}`;
    ui.hudLevelName.textContent = lv.name;
    ui.hudScore.textContent = `${state.score} / ${lv.targetScore}`;
    ui.hudObjective.textContent = lv.objective;

    const pct = clamp(Math.round((state.score / lv.targetScore) * 100), 0, 100);
    ui.hudProgressPct.textContent = `${pct}%`;
    ui.hudProgressFill.style.width = `${pct}%`;

    if (state.combo >= 2) {
      ui.comboPill.classList.remove('hidden');
      ui.hudCombo.textContent = `x${Math.min(state.combo, 6)}`;
      ui.comboPill.title = `Current streak: ${state.combo} · Best streak: ${state.maxCombo}`;
    } else {
      ui.comboPill.classList.add('hidden');
    }

    if (lv.timeLimit > 0) {
      ui.hudTimer.textContent = formatTimer(secsLeft);
      ui.timerPill.classList.toggle('urgent', state.timeLeft <= 15);
    } else {
      ui.hudTimer.textContent = '∞';
      ui.timerPill.classList.remove('urgent');
    }

    ui.hudMistakes.textContent = lv.maxMistakes > 0
      ? `${state.mistakes} / ${lv.maxMistakes}`
      : `${state.mistakes}`;

    if (lv.tumbler) {
      ui.moistureFill.style.width = `${clamp(state.moisture, 5, 100)}%`;
      ui.moistureVal.textContent = `${mRound}%`;
      const tempPct = clamp(((state.temperature - 20) / 60) * 100, 5, 100);
      ui.tempFill.style.width = `${tempPct}%`;
      ui.tempVal.textContent = `${tRound}°C`;
    }

    // Collection counters & C:N balance bar
    const c = state.collected;
    if (ui.colGreen) {
      ui.colGreen.textContent = c.green;
      ui.colBrown.textContent = c.brown;
      ui.colFinished.textContent = c.finished;
      ui.colBonus.textContent = c.bonus;
      const gn = c.green + c.brown;
      const gPct = gn > 0 ? Math.round((c.green / gn) * 100) : 50;
      ui.cnGreenBar.style.width = `${gPct}%`;
      ui.cnBrownBar.style.width = `${100 - gPct}%`;
    }
  }

  function getPlayerTotals() {
    const score = Object.values(saveData.bestScores).reduce((a, b) => a + b, 0);
    const stars = Object.values(saveData.stars).reduce((a, b) => a + b, 0);
    return { score, stars };
  }

  function upsertLeaderboard() {
    const name = (saveData.playerName || 'Guardian').trim();
    const { score, stars } = getPlayerTotals();
    if (!Array.isArray(saveData.leaderboard)) saveData.leaderboard = [];
    const existing = saveData.leaderboard.find((e) => e.isCurrent);
    if (existing) {
      existing.name = name;
      existing.score = Math.max(existing.score, score);
      existing.stars = Math.max(existing.stars, stars);
    } else {
      saveData.leaderboard.push({ name, score, stars, isCurrent: true });
    }
    persistSave();
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[ch]));
  }

  function renderLeaderboard() {
    if (!ui.leaderboardList) return;
    upsertLeaderboard();
    const merged = [...SEED_LEADERBOARD, ...saveData.leaderboard]
      .sort((a, b) => b.score - a.score || b.stars - a.stars)
      .slice(0, 10);

    ui.leaderboardList.innerHTML = merged.map((entry, idx) => {
      const rank = idx + 1;
      const rankCls = rank <= 3 ? ` r${rank}` : '';
      const youCls = entry.isCurrent ? ' you' : '';
      return `
        <div class="lb-row${youCls}">
          <span class="lb-rank${rankCls}">${rank}</span>
          <span class="lb-name">${escapeHtml(entry.name)}${entry.isCurrent ? ' (You)' : ''}</span>
          <span class="lb-stars"><svg class="svg-ico sm"><use href="#ico-star"/></svg>${entry.stars}</span>
          <span class="lb-score">${entry.score.toLocaleString()}</span>
        </div>
      `;
    }).join('');
  }

  function openNameModal() {
    if (!ui.nameModal) return;
    ui.playerNameInput.value = saveData.playerName || '';
    ui.nameModal.classList.remove('hidden');
    setTimeout(() => ui.playerNameInput.focus(), 60);
  }

  function refreshMenuStats() {
    const { score, stars } = getPlayerTotals();
    ui.menuBestScore.textContent = score.toLocaleString();
    ui.menuTotalStars.textContent = `${stars} / ${LEVELS.length * 3}`;
    if (ui.menuPlayerName) {
      ui.menuPlayerName.textContent = saveData.playerName || 'New Player';
    }
  }

  function svgStars(count, cls = '') {
    let html = '';
    for (let s = 0; s < 3; s++) {
      const dim = s >= count ? ` ${cls || 'star-dim'}` : '';
      html += `<svg class="svg-ico${dim}" aria-hidden="true"><use href="#ico-star"/></svg>`;
    }
    return html;
  }

  function renderLevelSelect() {
    ui.levelsGrid.innerHTML = '';
    LEVELS.forEach((lv, i) => {
      const unlocked = lv.id <= saveData.unlocked;
      const best = saveData.bestScores[lv.id] || 0;
      const stars = saveData.stars[lv.id] || 0;
      const diffCls = lv.difficulty.toLowerCase();

      const card = document.createElement('button');
      card.className = `level-card${unlocked ? '' : ' locked'}`;
      card.innerHTML = `
        <div class="lc-top">
          <span class="lc-num">LV ${lv.id}</span>
          <span class="lc-diff ${diffCls}">${lv.difficulty}</span>
        </div>
        <div class="lc-title">${lv.name}</div>
        <div class="lc-desc">${lv.desc}</div>
        <div class="lc-meta">
          <span class="lc-stars">${
            unlocked
              ? svgStars(stars, 'lc-star-dim')
              : '<svg class="svg-ico sm" aria-hidden="true"><use href="#ico-lock"/></svg> Locked'
          }</span>
          <span>${best ? `Best: ${best}` : `Goal: ${lv.targetScore}`}</span>
        </div>
      `;
      if (unlocked) {
        card.addEventListener('click', () => {
          audio.click();
          startLevel(i);
        });
      }
      ui.levelsGrid.appendChild(card);
    });
  }

  // ---- Victory / Game Over ----
  function triggerVictory() {
    state.mode = 'victory';
    state.coco.anim = 'win';
    state.coco.animTimer = 999;
    audio.victory();

    const lv = state.level;
    const totalAttempts = Math.max(1, state.correctAttempts + state.mistakes);
    const accuracy = Math.round((state.correctAttempts / totalAttempts) * 100);
    const timeBonus = lv.timeLimit > 0 ? Math.round(state.timeLeft * 4) : 0;
    const finalScore = state.score + timeBonus;

    let stars = 1;
    if (accuracy >= 85 && state.mistakes <= 2) stars = 3;
    else if (accuracy >= 65) stars = 2;

    saveData.unlocked = Math.max(saveData.unlocked, Math.min(LEVELS.length, lv.id + 1));
    saveData.bestScores[lv.id] = Math.max(saveData.bestScores[lv.id] || 0, finalScore);
    saveData.stars[lv.id] = Math.max(saveData.stars[lv.id] || 0, stars);
    upsertLeaderboard();
    persistSave();
    refreshMenuStats();

    const isFinal = lv.id === LEVELS.length;
    setSvgUse(ui.victoryTrophySvg, isFinal ? 'ico-crown' : 'ico-trophy');
    ui.victoryTitle.textContent = isFinal ? 'Compost Guardian Crowned!' : `${lv.name} Complete!`;
    ui.victorySubtitle.textContent = isFinal
      ? 'You mastered every compost machine and restored the entire garden!'
      : 'Your rich organic soil brought new blooms to life!';
    ui.victoryStars.innerHTML = svgStars(stars);
    ui.vicScore.textContent = finalScore;
    ui.vicAccuracy.textContent = `${accuracy}%`;
    ui.vicSorted.textContent = state.sortedCount;
    ui.vicTimeBonus.textContent = `+${timeBonus}`;
    ui.btnNextLevel.textContent = isFinal ? '↻ Play Again from Lv 1' : 'Next Level →';

    ui.eduToast.classList.add('hidden');
    ui.victoryScreen.classList.remove('hidden');

    // Burst leaf & flower fireworks immediately
    for (let i = 0; i < 3; i++) {
      spawnParticles(
        rand(state.width * 0.2, state.width * 0.8),
        rand(state.height * 0.2, state.height * 0.45),
        22,
        [PALETTE.leafBright, PALETTE.gold, PALETTE.orange, PALETTE.creamSoft],
        220,
        240,
        true
      );
    }
  }

  function triggerGameOver(reason) {
    state.mode = 'gameover';
    state.coco.anim = 'lose';
    state.coco.animTimer = 999;
    audio.gameOver();
    ui.gameOverReason.textContent = reason;
    ui.goScore.textContent = state.score;
    ui.goSorted.textContent = state.sortedCount;
    ui.eduToast.classList.add('hidden');
    ui.gameOverScreen.classList.remove('hidden');
  }

  // ---- Input Handling (Mouse & Touch) ----
  function getPointerPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    audio.unlock();
    if (state.mode !== 'playing') return;
    const p = getPointerPos(e);
    state.pointerX = p.x;
    state.pointerY = p.y;

    // Interactive Compost Tumbler click/tap boost (Levels 3–5)
    if (state.level.tumbler) {
      const tx = state.width * 0.87;
      const ty = state.height * 0.56;
      if (Math.hypot(p.x - tx, p.y - ty) <= 44 && (state.tumblerBoostCd || 0) <= 0) {
        state.tumblerBoostCd = 1.6;
        state.tumblerAngle += 2.2;
        state.moisture = lerp(state.moisture, 55, 0.25);
        state.temperature = lerp(state.temperature, 54, 0.25);
        state.score += 15;
        spawnParticles(tx, ty - 16, 12, [PALETTE.gold, PALETTE.creamSoft, PALETTE.leafBright], 130, 120, false);
        addFloatingText(tx, ty - 38, '+15 Spin!', PALETTE.gold, 0.95);
        audio.bonus();
        updateHUD();
        if (state.score >= state.level.targetScore) triggerVictory();
        return;
      }
    }

    // Pick topmost item under pointer
    for (let i = state.items.length - 1; i >= 0; i--) {
      const it = state.items[i];
      if (Math.hypot(p.x - it.x, p.y - it.y) <= it.r + 12) {
        state.draggedItem = it;
        it.dragging = true;
        it.returning = false;
        it.onBelt = false;
        state.dragOffsetX = it.x - p.x;
        state.dragOffsetY = it.y - p.y;
        // Move to front
        state.items.splice(i, 1);
        state.items.push(it);
        canvas.classList.add('dragging');
        canvas.setPointerCapture(e.pointerId);
        audio.pickup();

        state.coco.targetX = clamp(p.x / state.width, 0.1, 0.9);
        state.coco.anim = 'carry';
        state.coco.animTimer = 0.6;
        spawnParticles(it.x, it.y, 6, [PALETTE.gold, PALETTE.creamSoft], 80, 120, false);
        break;
      }
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    const p = getPointerPos(e);
    state.pointerX = p.x;
    state.pointerY = p.y;
    if (state.draggedItem && state.mode === 'playing') {
      state.draggedItem.x = p.x + state.dragOffsetX;
      state.draggedItem.y = p.y + state.dragOffsetY;
      state.coco.targetX = clamp(p.x / state.width, 0.1, 0.9);
    }
  });

  function releaseDrag() {
    const it = state.draggedItem;
    if (!it) return;
    it.dragging = false;
    state.draggedItem = null;
    canvas.classList.remove('dragging');

    // Check drop against bins
    const hitBin = state.bins.find(
      (b) =>
        it.x >= b.x - 10 &&
        it.x <= b.x + b.w + 10 &&
        it.y >= b.y - 26 &&
        it.y <= b.y + b.h + 10
    );

    if (!hitBin) {
      it.returning = true;
      state.coco.anim = 'idle';
      return;
    }

    if (hitBin.blocked) {
      hitBin.warn = 1;
      it.returning = true;
      it.wobble = 1;
      state.shake = 6;
      audio.wrong();
      showToast(
        '🌿',
        'Gate Temporarily Closed!',
        'Wait for the clockwork vine gate to open before dropping here.',
        'warn',
        2.4
      );
      return;
    }

    const correct = it.category === 'any' || hitBin.category === it.category;
    if (correct) {
      handleCorrectSort(it, hitBin);
    } else {
      handleWrongSort(it, hitBin);
    }
  }

  canvas.addEventListener('pointerup', releaseDrag);
  canvas.addEventListener('pointercancel', releaseDrag);

  function handleCorrectSort(it, bin) {
    state.sortedCount += 1;
    state.correctAttempts += 1;
    state.combo += 1;
    state.maxCombo = Math.max(state.maxCombo, state.combo);

    const mult = Math.min(1 + (state.combo - 1) * 0.25, 2.5);
    const basePts = it.isBonus ? 180 : 100;
    const pts = Math.round(basePts * mult);
    state.score += pts;

    // Update living compost gauges (Level 3+)
    if (state.level.tumbler) {
      if (it.isBonus) {
        state.moisture = lerp(state.moisture, 55, 0.55);
        state.temperature = lerp(state.temperature, 55, 0.55);
      } else if (it.category === 'green') {
        state.moisture = clamp(state.moisture + 6, 15, 95);
        state.temperature = clamp(state.temperature + 4, 25, 75);
      } else if (it.category === 'brown') {
        state.moisture = clamp(state.moisture - 7, 15, 95);
        state.temperature = clamp(state.temperature - 1, 25, 75);
      } else {
        state.moisture = lerp(state.moisture, 55, 0.2);
        state.temperature = lerp(state.temperature, 55, 0.2);
      }
    }

    if (it.isBonus) {
      state.collected.bonus += 1;
    } else if (state.collected[bin.category] !== undefined) {
      state.collected[bin.category] += 1;
    }

    // Remove sorted item
    const idx = state.items.indexOf(it);
    if (idx !== -1) state.items.splice(idx, 1);

    bin.bounce = 1;
    bin.glow = 1;
    state.coco.targetX = clamp((bin.x + bin.w * 0.5) / state.width, 0.1, 0.9);
    state.coco.anim = 'sort';
    state.coco.animTimer = 0.65;

    const cx = bin.x + bin.w * 0.5;
    const cy = bin.y + 18;
    if (state.ripples.length > 12) state.ripples.shift();
    state.ripples.push({
      x: cx,
      y: cy,
      r: 18,
      maxR: bin.w * 0.68,
      color: it.isBonus ? PALETTE.gold : CATEGORY_META[bin.category].bright,
      life: 0.55,
      maxLife: 0.55,
    });
    const colors = it.isBonus
      ? [PALETTE.gold, '#FFF3B0', PALETTE.leafBright]
      : [CATEGORY_META[bin.category].bright, PALETTE.gold, PALETTE.creamSoft];

    spawnParticles(cx, cy, it.isBonus ? 26 : 16, colors, 190, 290, true);
    addFloatingText(
      cx,
      cy - 16,
      state.combo >= 2 ? `+${pts}  🔥x${state.combo}` : `+${pts}`,
      it.isBonus ? PALETTE.gold : PALETTE.creamSoft,
      it.isBonus ? 1.3 : 1.05
    );

    if (it.isBonus) {
      audio.bonus();
      showToast('✨', 'Golden Earthworm Bonus!', it.tip, 'bonus', 2.8);
    } else {
      audio.correct(state.combo);
      showToast('✅', `${it.name} → ${CATEGORY_META[bin.category].label}`, it.tip, 'good', 2.4);
    }

    updateHUD();

    if (state.score >= state.level.targetScore) {
      triggerVictory();
    }
  }

  function handleWrongSort(it, bin) {
    state.mistakes += 1;
    state.combo = 0;
    bin.warn = 1;
    it.wobble = 1;
    it.returning = true;
    state.shake = 9;
    state.coco.targetX = clamp((bin.x + bin.w * 0.5) / state.width, 0.1, 0.9);
    state.coco.anim = 'confused';
    state.coco.animTimer = 0.9;

    audio.wrong();
    const rightCat = CATEGORY_META[it.category];
    showToast(
      '💡',
      `Not quite! Try the ${rightCat.label} bin`,
      `${it.name}: ${it.tip}`,
      'warn',
      3.8
    );

    addFloatingText(bin.x + bin.w * 0.5, bin.y + 10, 'Oops!', '#FFD2C6', 1.0);
    updateHUD();

    if (state.level.maxMistakes > 0 && state.mistakes >= state.level.maxMistakes) {
      triggerGameOver(`You reached ${state.level.maxMistakes} mistakes. Review the compost guide and try again!`);
    }
  }

  // ---- Main Simulation Update ----
  function update(dt) {
    state.time += dt;
    audio.tickAmbience(dt);

    // Ambient scenery always animates (makes main menu alive!)
    state.clouds.forEach((c) => {
      c.x += c.speed * dt;
      if (c.x > 1.2) c.x = -0.2;
    });
    state.butterflies.forEach((b) => {
      b.x += b.vx * dt;
      b.y += Math.sin(state.time * 2.2 + b.phase) * 0.025 * dt;
      if (b.x > 1.06) b.vx = -Math.abs(b.vx);
      if (b.x < -0.06) b.vx = Math.abs(b.vx);
    });
    state.pollen.forEach((p) => {
      p.x += (p.vx + Math.sin(state.time + p.phase) * 0.004) * dt;
      p.y += p.vy * dt;
      if (p.x > 1.04) p.x = -0.04;
      if (p.y < -0.04) p.y = 1.04;
      if (p.y > 1.04) p.y = -0.04;
    });
    state.leaves.forEach((l) => {
      l.x += (l.vx + Math.sin(state.time * 1.4 + l.rot) * 0.014) * dt;
      l.y += l.vy * dt;
      l.rot += l.vrot * dt;
      if (l.y > 1.06) { l.y = -0.08; l.x = Math.random(); }
      if (l.x > 1.08) l.x = -0.06;
    });

    // Update particles & floating texts
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += p.gravity * dt;
      p.rot += p.vrot * dt;
      if (p.life <= 0) state.particles.splice(i, 1);
    }
    for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
      const f = state.floatingTexts[i];
      f.life -= dt;
      f.y -= 52 * dt;
      if (f.life <= 0) state.floatingTexts.splice(i, 1);
    }
    for (let i = state.ripples.length - 1; i >= 0; i--) {
      const rp = state.ripples[i];
      rp.life -= dt;
      rp.r = lerp(rp.r, rp.maxR, Math.min(1, dt * 8));
      if (rp.life <= 0) state.ripples.splice(i, 1);
    }

    // Screen shake decay
    state.shake = Math.max(0, state.shake - dt * 32);

    // Victory fireworks loop
    if (state.mode === 'victory') {
      state.fireworkTimer -= dt;
      if (state.fireworkTimer <= 0) {
        state.fireworkTimer = 0.7;
        spawnParticles(
          rand(state.width * 0.15, state.width * 0.85),
          rand(state.height * 0.16, state.height * 0.45),
          14,
          [PALETTE.leafBright, PALETTE.gold, PALETTE.orange],
          170,
          200,
          true
        );
      }
    }

    // Toast timer
    if (state.toastTimer > 0) {
      state.toastTimer -= dt;
      if (state.toastTimer <= 0) {
        ui.eduToast.classList.add('hidden');
      }
    }

    // Coco movement & animations
    const coco = state.coco;
    const dx = coco.targetX - coco.x;
    if (Math.abs(dx) > 0.004) {
      coco.x += dx * Math.min(1, dt * 4.5);
      coco.facing = dx > 0 ? 1 : -1;
      if (coco.anim === 'idle') coco.anim = 'walk';
    } else if (coco.anim === 'walk') {
      coco.anim = 'idle';
    }
    if (coco.animTimer > 0 && state.mode === 'playing') {
      coco.animTimer -= dt;
      if (coco.animTimer <= 0 && !state.draggedItem) coco.anim = 'idle';
    }
    coco.bobPhase += dt * (Math.abs(dx) > 0.01 ? 10 : 3.2);
    coco.blinkTimer -= dt;
    if (coco.blinkTimer < -0.14) coco.blinkTimer = 2.4 + Math.random() * 2.5;

    if (state.mode !== 'playing') return;

    // Level timers & machines
    const lv = state.level;
    if (lv.conveyor) state.beltOffset = (state.beltOffset + 62 * dt) % 42;
    if (lv.tumbler) {
      state.tumblerAngle += dt * 1.15;
      state.tumblerBoostCd = Math.max(0, (state.tumblerBoostCd || 0) - dt);
      // Gentle natural drift so gauges stay lively
      state.moisture = clamp(state.moisture - dt * 0.35, 20, 90);
      state.temperature = clamp(state.temperature + Math.sin(state.time * 0.5) * dt * 0.4, 25, 72);
    }

    // Shifting moving bins (Levels 4 & 5)
    if (lv.movingBins) {
      const sway = Math.sin(state.time * 0.65) * clamp(state.width * 0.045, 16, 46);
      state.bins.forEach((b, idx) => {
        b.x = b.baseX + sway * (idx === 1 ? -0.55 : 1);
      });
    }

    // Temporary vine gate blocking (Levels 4 & 5)
    if (lv.gateBlocks) {
      state.gateTimer -= dt;
      if (state.gateTimer <= 0) {
        state.gateTimer = lv.id === 5 ? 6.2 : 7.5;
        state.bins.forEach((b) => { b.blocked = false; b.blockTimer = 0; });
        const pick = state.bins[Math.floor(Math.random() * state.bins.length)];
        pick.blocked = true;
        pick.blockTimer = 3.2;
      }
      state.bins.forEach((b) => {
        if (b.blocked) {
          b.blockTimer -= dt;
          if (b.blockTimer <= 0) b.blocked = false;
        }
      });
    }

    // Bin reaction decay
    state.bins.forEach((b) => {
      b.bounce = Math.max(0, b.bounce - dt * 4.5);
      b.glow = Math.max(0, b.glow - dt * 2.5);
      b.warn = Math.max(0, b.warn - dt * 2.5);
    });

    // Countdown timer
    if (lv.timeLimit > 0) {
      state.timeLeft = Math.max(0, state.timeLeft - dt);
      if (state.timeLeft <= 0) {
        triggerGameOver('Time ran out before the compost reached its goal!');
        return;
      }
    }

    // Spawn new items
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      spawnItem();
      state.spawnTimer = lv.spawnInterval;
    }

    // Animate items
    for (let i = state.items.length - 1; i >= 0; i--) {
      const it = state.items[i];
      it.scale = lerp(it.scale, it.dragging ? 1.18 : 1, Math.min(1, dt * 11));
      it.wobble = Math.max(0, it.wobble - dt * 3);

      if (it.dragging) continue;

      if (it.onBelt) {
        it.x += 62 * dt;
        it.homeX = it.x;
        it.homeY = it.y;
        if (it.x > state.width + it.r + 30) {
          // Loop gently back to start so items are never unfairly destroyed
          it.x = -it.r - 12;
        }
      } else if (it.returning) {
        it.x = lerp(it.x, it.homeX, Math.min(1, dt * 10));
        it.y = lerp(it.y, it.homeY, Math.min(1, dt * 10));
        if (Math.hypot(it.x - it.homeX, it.y - it.homeY) < 2) it.returning = false;
      }
    }

    // Refresh HUD periodically for smooth countdown & gauges
    updateHUD();
  }

  // ---- Drawing: 2.5D Layered Nature Environment ----
  function drawBackground() {
    const w = state.width;
    const h = state.height;
    const lv = state.level;

    // 1. Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.65);
    sky.addColorStop(0, lv.sky[0]);
    sky.addColorStop(0.55, lv.sky[1]);
    sky.addColorStop(1, lv.sky[2]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // 2. Warm Sun & Volumetric Rays
    const sunX = w * 0.82;
    const sunY = h * 0.16;
    ctx.save();
    const glow = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, 180);
    glow.addColorStop(0, 'rgba(255, 245, 200, 0.95)');
    glow.addColorStop(0.35, 'rgba(242, 198, 109, 0.35)');
    glow.addColorStop(1, 'rgba(242, 198, 109, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 180, 0, Math.PI * 2);
    ctx.fill();

    // Soft rotating god-rays
    ctx.translate(sunX, sunY);
    ctx.rotate(state.time * 0.04);
    ctx.fillStyle = 'rgba(255, 244, 204, 0.075)';
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-32, 420);
      ctx.lineTo(32, 420);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 3. Drifting Clouds
    state.clouds.forEach((c) => {
      const cx = c.x * w;
      const cy = c.y * h;
      const s = c.scale * 36;
      ctx.fillStyle = 'rgba(250, 244, 230, 0.78)';
      ctx.beginPath();
      ctx.arc(cx, cy, s, 0, Math.PI * 2);
      ctx.arc(cx + s * 0.8, cy - s * 0.25, s * 0.82, 0, Math.PI * 2);
      ctx.arc(cx + s * 1.55, cy + s * 0.04, s * 0.72, 0, Math.PI * 2);
      ctx.arc(cx - s * 0.72, cy + s * 0.12, s * 0.65, 0, Math.PI * 2);
      ctx.fill();
    });

    // 4. Distant Rolling Hills (Parallax Layer 1)
    ctx.fillStyle = lv.hillTint[0];
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.56);
    ctx.quadraticCurveTo(w * 0.22, h * 0.43, w * 0.48, h * 0.54);
    ctx.quadraticCurveTo(w * 0.76, h * 0.4, w, h * 0.52);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // 5. Wooden Greenhouse / Garden Shed (Environmental Storytelling)
    drawGardenShed(w * 0.12, h * 0.47, clamp(w * 0.09, 76, 128));

    // 6. Mid-ground Rolling Meadow (Parallax Layer 2)
    ctx.fillStyle = lv.hillTint[1];
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.6);
    ctx.quadraticCurveTo(w * 0.32, h * 0.52, w * 0.62, h * 0.6);
    ctx.quadraticCurveTo(w * 0.86, h * 0.54, w, h * 0.6);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Background trees along the ridge
    drawTree(w * 0.04, h * 0.58, 1.05);
    drawTree(w * 0.28, h * 0.56, 0.85);
    drawTree(w * 0.91, h * 0.57, 1.12);
    drawTree(w * 0.74, h * 0.57, 0.78);

    // 7. Rich Garden Soil & Wooden Workdeck Ground
    const groundY = h * 0.61;
    const deck = ctx.createLinearGradient(0, groundY, 0, h);
    deck.addColorStop(0, '#6F9F4E');
    deck.addColorStop(0.28, '#537E39');
    deck.addColorStop(0.55, '#6B4229');
    deck.addColorStop(1, '#3D2213');
    ctx.fillStyle = deck;
    ctx.fillRect(0, groundY, w, h - groundY);

    // Picket fence along ground edge
    ctx.fillStyle = '#C9A473';
    ctx.strokeStyle = '#6E4826';
    ctx.lineWidth = 1.5;
    for (let fx = 16; fx < w; fx += 46) {
      roundRectPath(ctx, fx, groundY - 26, 14, 30, 4);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#B08A5A';
    ctx.fillRect(0, groundY - 14, w, 6);

    // Subtle wooden/stone workpath under the bins
    const pathY = h * 0.71;
    ctx.fillStyle = '#8C5738';
    ctx.fillRect(0, pathY, w, h - pathY);
    ctx.fillStyle = 'rgba(241, 230, 204, 0.14)';
    ctx.fillRect(0, pathY, w, 5);
    // Cobblestone highlights
    for (let i = 0; i < 14; i++) {
      const sx = (i / 13) * w;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(241,230,204,0.12)' : 'rgba(60,34,19,0.22)';
      ctx.beginPath();
      ctx.ellipse(sx, pathY + 26 + (i % 3) * 14, 34, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Compost Tumbler Machine (Levels 3–5)
    if (lv.tumbler) {
      drawCompostTumbler(w * 0.87, h * 0.56);
    }

    // Moving Wooden Conveyor Belt (Levels 2 & 5)
    if (lv.conveyor) {
      drawConveyorBelt(h * 0.48);
    }

    // Track rails for moving bins (Levels 4 & 5)
    if (lv.movingBins && state.bins.length) {
      const ry = state.bins[0].y + state.bins[0].h - 6;
      ctx.fillStyle = '#3B281B';
      ctx.fillRect(w * 0.06, ry, w * 0.88, 10);
      ctx.fillStyle = PALETTE.goldDeep;
      ctx.fillRect(w * 0.06, ry + 2, w * 0.88, 3);
    }
  }

  function drawGardenShed(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    // Body
    ctx.fillStyle = '#8C5738';
    ctx.strokeStyle = '#4A2B18';
    ctx.lineWidth = 2.5;
    roundRectPath(ctx, -s * 0.5, -s * 0.42, s, s * 0.72, 6);
    ctx.fill(); ctx.stroke();
    // Vertical planks
    ctx.strokeStyle = 'rgba(64,34,16,0.35)';
    ctx.lineWidth = 1.5;
    for (let px = -s * 0.3; px < s * 0.45; px += s * 0.2) {
      ctx.beginPath(); ctx.moveTo(px, -s * 0.42); ctx.lineTo(px, s * 0.3); ctx.stroke();
    }
    // Roof
    ctx.fillStyle = '#174C36';
    ctx.strokeStyle = '#0E2E20';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-s * 0.62, -s * 0.36);
    ctx.lineTo(0, -s * 0.82);
    ctx.lineTo(s * 0.62, -s * 0.36);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Warm glowing window
    ctx.fillStyle = '#F2C66D';
    roundRectPath(ctx, -s * 0.17, -s * 0.2, s * 0.34, s * 0.28, 5);
    ctx.fill();
    ctx.strokeStyle = '#4A2B18';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.2); ctx.lineTo(0, s * 0.08);
    ctx.moveTo(-s * 0.17, -s * 0.06); ctx.lineTo(s * 0.17, -s * 0.06);
    ctx.stroke();
    ctx.restore();
  }

  function drawTree(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    // Trunk
    ctx.fillStyle = '#6B4229';
    roundRectPath(ctx, -9, -12, 18, 56, 4);
    ctx.fill();
    // Swaying foliage canopy
    const sway = Math.sin(state.time * 1.4 + x * 0.01) * 2.5;
    ctx.fillStyle = '#1F5E3F';
    ctx.beginPath();
    ctx.arc(sway - 22, -26, 28, 0, Math.PI * 2);
    ctx.arc(sway + 22, -24, 26, 0, Math.PI * 2);
    ctx.arc(sway, -48, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.leaf;
    ctx.beginPath();
    ctx.arc(sway - 12, -46, 18, 0, Math.PI * 2);
    ctx.arc(sway + 14, -34, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawConveyorBelt(y) {
    const w = state.width;
    ctx.save();
    // Support legs
    ctx.fillStyle = '#5B3720';
    ctx.fillRect(w * 0.14, y + 18, 12, 46);
    ctx.fillRect(w * 0.86, y + 18, 12, 46);
    // Belt frame
    ctx.fillStyle = '#4A2E1C';
    ctx.strokeStyle = '#2A180D';
    ctx.lineWidth = 3;
    roundRectPath(ctx, -10, y - 6, w + 20, 30, 14);
    ctx.fill(); ctx.stroke();

    // Moving wooden slats
    ctx.save();
    roundRectPath(ctx, -8, y - 3, w + 16, 24, 12);
    ctx.clip();
    for (let sx = -42 + state.beltOffset; sx < w + 42; sx += 42) {
      ctx.fillStyle = '#8C5738';
      ctx.fillRect(sx, y - 3, 24, 24);
      ctx.fillStyle = 'rgba(242,198,109,0.22)';
      ctx.fillRect(sx, y - 3, 4, 24);
    }
    ctx.restore();

    // Spinning brass end gears
    [w * 0.12, w * 0.88].forEach((gx) => {
      ctx.save();
      ctx.translate(gx, y + 9);
      ctx.rotate(state.time * 2.5);
      ctx.fillStyle = PALETTE.gold;
      ctx.strokeStyle = '#6B421A';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.fillRect(-2, -14, 4, 28);
      }
      ctx.fillStyle = '#6B421A';
      ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
    ctx.restore();
  }

  function drawCompostTumbler(x, y) {
    ctx.save();
    ctx.translate(x, y);
    // A-frame stand
    ctx.strokeStyle = '#4A2B18';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-36, 46); ctx.lineTo(-22, -6);
    ctx.moveTo(36, 46); ctx.lineTo(22, -6);
    ctx.stroke();

    // Glowing drum
    const ideal = state.moisture >= 40 && state.moisture <= 70 && state.temperature >= 42 && state.temperature <= 65;
    const aura = ctx.createRadialGradient(0, 0, 10, 0, 0, 58);
    aura.addColorStop(0, ideal ? 'rgba(151, 217, 108, 0.35)' : 'rgba(229, 139, 82, 0.35)');
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.beginPath(); ctx.arc(0, 0, 58, 0, Math.PI * 2); ctx.fill();

    // Rotating cylinder
    ctx.save();
    ctx.rotate(state.tumblerAngle * 0.25);
    ctx.fillStyle = '#2B5B40';
    ctx.strokeStyle = '#143322';
    ctx.lineWidth = 3;
    roundRectPath(ctx, -34, -26, 68, 52, 16);
    ctx.fill(); ctx.stroke();
    // Ribs & gold emblem
    ctx.fillStyle = '#1B422C';
    ctx.fillRect(-14, -26, 6, 52);
    ctx.fillRect(8, -26, 6, 52);
    ctx.fillStyle = ideal ? PALETTE.leafBright : PALETTE.orange;
    ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Soft rising steam wisps
    for (let i = 0; i < 3; i++) {
      const p = (state.time * 0.8 + i * 0.33) % 1;
      ctx.fillStyle = `rgba(250, 244, 230, ${(1 - p) * 0.42})`;
      ctx.beginPath();
      ctx.arc(Math.sin(p * 6 + i) * 12, -32 - p * 38, 6 + p * 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // ---- Drawing: Compost Bins ----
  function drawBins() {
    const dragged = state.draggedItem;
    state.bins.forEach((b) => {
      const meta = CATEGORY_META[b.category];
      const compatible =
        dragged && !b.blocked && (dragged.category === 'any' || dragged.category === b.category);
      const lift = Math.sin(b.bounce * Math.PI) * 14;
      const shakeX = Math.sin(b.warn * Math.PI * 6) * 6;
      const x = b.x + shakeX;
      const y = b.y - lift;

      ctx.save();
      // Ambient ground shadow
      ctx.fillStyle = 'rgba(18, 28, 16, 0.36)';
      ctx.beginPath();
      ctx.ellipse(x + b.w * 0.5, b.y + b.h + 2, b.w * 0.48, 11, 0, 0, Math.PI * 2);
      ctx.fill();

      // Soft celebration glow flash after sorting (no pre-drop guiding highlight)
      if (b.glow > 0.05) {
        ctx.strokeStyle = meta.bright;
        ctx.lineWidth = 5;
        ctx.globalAlpha = b.glow * 0.72;
        roundRectPath(ctx, x - 5, y - 5, b.w + 10, b.h + 10, 20);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Wooden Bin Body (2.5D trapezoid front)
      ctx.fillStyle = meta.dark;
      ctx.strokeStyle = '#2B170A';
      ctx.lineWidth = 3;
      roundRectPath(ctx, x, y + 14, b.w, b.h - 14, 14);
      ctx.fill(); ctx.stroke();

      // Wooden slats texture
      ctx.fillStyle = 'rgba(255, 240, 210, 0.08)';
      ctx.fillRect(x + 8, y + 28, b.w - 16, 12);
      ctx.fillRect(x + 8, y + 54, b.w - 16, 12);
      ctx.fillRect(x + 8, y + 80, b.w - 16, 12);

      // Open bin mouth rim (2.5D depth)
      ctx.fillStyle = meta.color;
      roundRectPath(ctx, x - 6, y, b.w + 12, 26, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(18, 28, 16, 0.46)';
      roundRectPath(ctx, x + 8, y + 6, b.w - 16, 14, 6);
      ctx.fill();

      // Inner emblem badge
      const cx = x + b.w * 0.5;
      const cy = y + b.h * 0.56;
      ctx.fillStyle = PALETTE.creamSoft;
      ctx.strokeStyle = meta.dark;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy - 10, 19, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Simple crisp icon inside emblem
      if (b.category === 'green') {
        ctx.fillStyle = PALETTE.leaf;
        ctx.beginPath(); ctx.ellipse(cx, cy - 10, 9, 6, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = PALETTE.forest; ctx.lineWidth = 1.6; ctx.stroke();
      } else if (b.category === 'brown') {
        ctx.fillStyle = PALETTE.orange;
        ctx.beginPath(); ctx.moveTo(cx - 8, cy - 4); ctx.lineTo(cx + 8, cy - 16); ctx.lineTo(cx + 4, cy - 3); ctx.closePath(); ctx.fill();
      } else {
        ctx.fillStyle = PALETTE.goldDeep;
        ctx.beginPath(); ctx.arc(cx, cy - 10, 8, Math.PI, 0); ctx.closePath(); ctx.fill();
      }

      // Label plaque
      ctx.fillStyle = PALETTE.cream;
      ctx.font = '700 16px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(meta.label, cx, y + b.h - 24);
      ctx.fillStyle = meta.trim;
      ctx.font = '800 11px Nunito, sans-serif';
      ctx.fillText(meta.sub.toUpperCase(), cx, y + b.h - 9);

      // Clockwork Vine Gate Overlay (when temporarily blocked)
      if (b.blocked) {
        ctx.fillStyle = 'rgba(30, 18, 12, 0.72)';
        roundRectPath(ctx, x - 4, y - 2, b.w + 8, b.h + 4, 14);
        ctx.fill();
        ctx.strokeStyle = PALETTE.gold;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x + 12, y + 18); ctx.lineTo(x + b.w - 12, y + b.h - 18);
        ctx.moveTo(x + b.w - 12, y + 18); ctx.lineTo(x + 12, y + b.h - 18);
        ctx.stroke();
        ctx.fillStyle = PALETTE.gold;
        ctx.font = '700 14px Fredoka, sans-serif';
        ctx.fillText(`WAIT ${b.blockTimer.toFixed(1)}s`, cx, y + b.h * 0.54);
      }

      ctx.restore();
    });
  }

  // ---- Drawing: COCO — The Compost Guardian ----
  function drawCoco() {
    const c = state.coco;
    const x = c.x * state.width;
    const y = state.height * 0.695;
    const bob = Math.sin(c.bobPhase) * (c.anim === 'win' || c.anim === 'celebrate' ? 8 : 3.2);
    const breath = 1 + Math.sin(state.time * 3.1) * 0.025;
    const armWave = c.anim === 'sort' || c.anim === 'celebrate' || c.anim === 'win'
      ? -1.15 + Math.sin(state.time * 12) * 0.25
      : c.anim === 'carry' ? -0.75 : Math.sin(c.bobPhase) * 0.14;

    ctx.save();
    ctx.translate(x, y);

    // Soft ambient shadow
    ctx.fillStyle = 'rgba(18, 28, 16, 0.36)';
    ctx.beginPath();
    ctx.ellipse(0, 32, 28, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, bob);
    ctx.scale(c.facing, breath);

    // Boots
    ctx.fillStyle = '#54321E';
    ctx.strokeStyle = '#2B170A';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -16, 18, 13, 14, 5); ctx.fill(); ctx.stroke();
    roundRectPath(ctx, 4, 18, 13, 14, 5); ctx.fill(); ctx.stroke();

    // Body / Overalls (Forest Green & Harvest Gold buckle)
    ctx.fillStyle = PALETTE.forest;
    roundRectPath(ctx, -18, -14, 36, 36, 13);
    ctx.fill(); ctx.stroke();
    // Apron pocket + golden leaf buckle
    ctx.fillStyle = PALETTE.soil;
    roundRectPath(ctx, -12, -2, 24, 18, 7);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath(); ctx.arc(0, 7, 4.5, 0, Math.PI * 2); ctx.fill();

    // Back arm
    ctx.save();
    ctx.translate(-16, -6);
    ctx.rotate(-armWave * 0.6);
    ctx.fillStyle = PALETTE.leaf;
    roundRectPath(ctx, -6, -4, 12, 20, 6);
    ctx.fill(); ctx.stroke();
    ctx.restore();

    // Head (warm acorn-cream silhouette)
    ctx.fillStyle = '#F7E7C8';
    ctx.beginPath();
    ctx.arc(0, -32, 22, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Rosy cheeks
    ctx.fillStyle = 'rgba(229, 139, 82, 0.48)';
    ctx.beginPath();
    ctx.ellipse(-11, -26, 5, 3, 0, 0, Math.PI * 2);
    ctx.ellipse(11, -26, 5, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Expressive eyes (blink + happy arcs)
    const blinking = c.blinkTimer < 0;
    ctx.fillStyle = '#1D2D21';
    if (blinking || c.anim === 'win' || c.anim === 'celebrate') {
      ctx.strokeStyle = '#1D2D21';
      ctx.lineWidth = 2.6;
      [-7, 7].forEach((ex) => {
        ctx.beginPath(); ctx.arc(ex, -32, 4, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      });
    } else {
      ctx.beginPath();
      ctx.arc(-7, -33, 3.6, 0, Math.PI * 2);
      ctx.arc(7, -33, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-6, -34.2, 1.3, 0, Math.PI * 2);
      ctx.arc(8, -34.2, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Smile / surprised mouth
    ctx.strokeStyle = '#4A2B18';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    if (c.anim === 'confused' || c.anim === 'lose') {
      ctx.arc(0, -21, 4.5, Math.PI * 1.15, Math.PI * 1.85);
    } else {
      ctx.arc(0, -27, 6, 0.15 * Math.PI, 0.85 * Math.PI);
    }
    ctx.stroke();

    // Leaf Hat / Sprout Crown (iconic Coco silhouette!)
    ctx.fillStyle = PALETTE.leaf;
    ctx.strokeStyle = PALETTE.forestDeep;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-21, -46);
    ctx.quadraticCurveTo(0, -64, 21, -46);
    ctx.quadraticCurveTo(0, -40, -21, -46);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Bouncing twin sprout leaves on top
    const sproutTilt = Math.sin(state.time * 4) * 0.16;
    ctx.save();
    ctx.translate(0, -56);
    ctx.rotate(sproutTilt);
    ctx.strokeStyle = PALETTE.forest;
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(0, -10); ctx.stroke();
    ctx.fillStyle = PALETTE.leafBright;
    ctx.beginPath(); ctx.ellipse(-7, -11, 8, 4.5, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(7, -11, 8, 4.5, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Front waving arm
    ctx.save();
    ctx.translate(16, -6);
    ctx.rotate(armWave);
    ctx.fillStyle = PALETTE.leaf;
    roundRectPath(ctx, -6, -4, 12, 20, 6);
    ctx.fill(); ctx.stroke();
    ctx.restore();

    // Confused question swirl
    if (c.anim === 'confused') {
      ctx.scale(c.facing, 1);
      ctx.fillStyle = PALETTE.orange;
      ctx.font = '700 22px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('?', 0, -82 - Math.sin(state.time * 8) * 4);
    }

    ctx.restore();
  }

  // ---- Drawing: Custom-Illustrated Organic Items ----
  function drawItemGraphic(c, id, r) {
    c.lineWidth = 2.4;
    c.strokeStyle = '#2B170A';

    switch (id) {
      case 'appleCore': {
        c.fillStyle = '#D94F3D';
        c.beginPath(); c.ellipse(0, -r * 0.45, r * 0.52, r * 0.25, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.beginPath(); c.ellipse(0, r * 0.42, r * 0.48, r * 0.22, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#F6EBC9';
        roundRectPath(c, -r * 0.16, -r * 0.34, r * 0.32, r * 0.68, 6); c.fill(); c.stroke();
        c.fillStyle = '#4A2B18';
        c.beginPath(); c.arc(-4, 0, 2.2, 0, Math.PI * 2); c.arc(4, 2, 2.2, 0, Math.PI * 2); c.fill();
        c.fillStyle = PALETTE.leaf;
        c.beginPath(); c.ellipse(7, -r * 0.66, 7, 4, -0.5, 0, Math.PI * 2); c.fill(); c.stroke();
        break;
      }
      case 'bananaPeel': {
        c.fillStyle = '#F2C66D';
        for (const a of [-0.65, 0, 0.65]) {
          c.save(); c.rotate(a);
          c.beginPath();
          c.moveTo(-6, -r * 0.35);
          c.quadraticCurveTo(0, r * 0.8, 12, r * 0.25);
          c.quadraticCurveTo(4, 0, 6, -r * 0.35);
          c.closePath();
          c.fill(); c.stroke();
          c.restore();
        }
        c.fillStyle = '#6E4826';
        roundRectPath(c, -5, -r * 0.55, 10, 9, 3); c.fill(); c.stroke();
        break;
      }
      case 'carrotTops': {
        c.fillStyle = PALETTE.leafBright;
        [-0.45, 0, 0.45].forEach((a) => {
          c.save(); c.rotate(a);
          c.beginPath(); c.ellipse(0, -r * 0.34, 6, 12, 0, 0, Math.PI * 2); c.fill(); c.stroke();
          c.restore();
        });
        c.fillStyle = PALETTE.orange;
        c.beginPath();
        c.moveTo(-14, -2); c.lineTo(14, -2); c.lineTo(0, r * 0.65); c.closePath();
        c.fill(); c.stroke();
        break;
      }
      case 'leafyGreens': {
        // Rich layered fresh green leaves with midribs & veins
        const leaves = [
          { rx: -0.45, scale: 0.88, col: '#4F9E3C' },
          { rx: 0.45, scale: 0.88, col: '#5FB145' },
          { rx: 0, scale: 1.0, col: PALETTE.leafBright },
        ];
        leaves.forEach((lf) => {
          c.save();
          c.rotate(lf.rx);
          c.scale(lf.scale, lf.scale);
          c.fillStyle = lf.col;
          c.strokeStyle = '#174C36';
          c.lineWidth = 2.1;
          c.beginPath();
          c.moveTo(0, r * 0.62);
          c.quadraticCurveTo(-r * 0.46, r * 0.05, 0, -r * 0.72);
          c.quadraticCurveTo(r * 0.46, r * 0.05, 0, r * 0.62);
          c.closePath();
          c.fill(); c.stroke();
          // Leaf midrib & tiny side veins
          c.strokeStyle = 'rgba(241, 230, 204, 0.72)';
          c.lineWidth = 1.6;
          c.beginPath();
          c.moveTo(0, r * 0.5);
          c.lineTo(0, -r * 0.52);
          c.moveTo(0, r * 0.14); c.lineTo(-r * 0.18, -r * 0.06);
          c.moveTo(0, r * 0.14); c.lineTo(r * 0.18, -r * 0.06);
          c.moveTo(0, -r * 0.18); c.lineTo(-r * 0.13, -r * 0.34);
          c.moveTo(0, -r * 0.18); c.lineTo(r * 0.13, -r * 0.34);
          c.stroke();
          c.restore();
        });
        break;
      }
      case 'onion': {
        // Layered purple-red onion bulb with roots, papery ribs & specular gleam
        c.strokeStyle = '#431838';
        c.lineWidth = 2.2;
        const bodyGrad = c.createRadialGradient(-r * 0.18, -r * 0.12, r * 0.08, 0, r * 0.1, r * 0.72);
        bodyGrad.addColorStop(0, '#E397C2');
        bodyGrad.addColorStop(0.5, '#A6467C');
        bodyGrad.addColorStop(1, '#68214A');
        c.fillStyle = bodyGrad;
        c.beginPath();
        c.moveTo(0, -r * 0.74);
        c.bezierCurveTo(r * 0.24, -r * 0.42, r * 0.74, -r * 0.16, r * 0.62, r * 0.34);
        c.quadraticCurveTo(r * 0.36, r * 0.68, 0, r * 0.66);
        c.quadraticCurveTo(-r * 0.36, r * 0.68, -r * 0.62, r * 0.34);
        c.bezierCurveTo(-r * 0.74, -r * 0.16, -r * 0.24, -r * 0.42, 0, -r * 0.74);
        c.closePath();
        c.fill(); c.stroke();

        // Subtle curved layer striations
        c.strokeStyle = 'rgba(250, 224, 240, 0.42)';
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(0, -r * 0.56); c.quadraticCurveTo(-r * 0.32, r * 0.08, -r * 0.18, r * 0.58);
        c.moveTo(0, -r * 0.56); c.quadraticCurveTo(r * 0.32, r * 0.08, r * 0.18, r * 0.58);
        c.moveTo(0, -r * 0.56); c.lineTo(0, r * 0.6);
        c.stroke();

        // Specular highlight
        c.fillStyle = 'rgba(255, 245, 252, 0.46)';
        c.beginPath();
        c.ellipse(-r * 0.22, -r * 0.06, r * 0.1, r * 0.22, -0.35, 0, Math.PI * 2);
        c.fill();

        // Tiny root whiskers
        c.strokeStyle = '#E8D6B5';
        c.lineWidth = 1.8;
        c.beginPath();
        c.moveTo(-4, r * 0.65); c.lineTo(-7, r * 0.82);
        c.moveTo(0, r * 0.66); c.lineTo(0, r * 0.85);
        c.moveTo(4, r * 0.65); c.lineTo(7, r * 0.82);
        c.stroke();

        // Crisp papery top tuft
        c.fillStyle = '#D7B98E';
        c.strokeStyle = '#5A3A1E';
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(-4, -r * 0.68); c.lineTo(-7, -r * 0.84); c.lineTo(0, -r * 0.72);
        c.lineTo(6, -r * 0.86); c.lineTo(4, -r * 0.68);
        c.closePath();
        c.fill(); c.stroke();
        break;
      }
      case 'grassClippings': {
        c.fillStyle = '#5DAA40';
        for (let i = -2; i <= 2; i++) {
          c.save(); c.rotate(i * 0.32);
          c.beginPath(); c.ellipse(0, -4, 7, r * 0.58, 0, 0, Math.PI * 2);
          c.fill(); c.stroke();
          c.restore();
        }
        break;
      }
      case 'coffeeGrounds': {
        c.fillStyle = '#4B2E1E';
        c.beginPath();
        c.moveTo(-r * 0.68, r * 0.35);
        c.quadraticCurveTo(0, -r * 0.72, r * 0.68, r * 0.35);
        c.closePath();
        c.fill(); c.stroke();
        c.fillStyle = '#734A32';
        for (let i = 0; i < 6; i++) {
          c.beginPath(); c.arc((i - 2.5) * 6, (i % 2) * 5 - 2, 2.6, 0, Math.PI * 2); c.fill();
        }
        break;
      }
      case 'dryLeaf': {
        c.fillStyle = PALETTE.orange;
        c.beginPath();
        c.moveTo(0, -r * 0.62);
        c.quadraticCurveTo(r * 0.75, -r * 0.1, 0, r * 0.58);
        c.quadraticCurveTo(-r * 0.75, -r * 0.1, 0, -r * 0.62);
        c.fill(); c.stroke();
        c.strokeStyle = '#6E3516';
        c.lineWidth = 2;
        c.beginPath(); c.moveTo(0, -r * 0.48); c.lineTo(0, r * 0.7); c.stroke();
        break;
      }
      case 'twigs': {
        c.strokeStyle = '#54321E';
        c.lineWidth = 6;
        c.lineCap = 'round';
        c.beginPath(); c.moveTo(-18, 12); c.lineTo(18, -12); c.stroke();
        c.beginPath(); c.moveTo(-14, -10); c.lineTo(16, 12); c.stroke();
        c.strokeStyle = '#9C6B43';
        c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(-16, 10); c.lineTo(16, -12); c.stroke();
        break;
      }
      case 'dryStraw': {
        c.strokeStyle = '#C99B3B';
        c.lineWidth = 5;
        c.lineCap = 'round';
        [-0.35, -0.1, 0.15, 0.4].forEach((a) => {
          c.save(); c.rotate(a);
          c.beginPath(); c.moveTo(-20, 0); c.lineTo(20, 0); c.stroke();
          c.restore();
        });
        c.fillStyle = '#8C5738';
        c.fillRect(-5, -8, 10, 16);
        break;
      }
      case 'cardboard': {
        c.fillStyle = '#C79B65';
        roundRectPath(c, -r * 0.58, -r * 0.44, r * 1.16, r * 0.88, 6);
        c.fill(); c.stroke();
        c.strokeStyle = '#7A542B';
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(-r * 0.56, 0); c.lineTo(r * 0.56, 0);
        c.moveTo(0, -r * 0.42); c.lineTo(0, r * 0.42);
        c.stroke();
        break;
      }
      case 'matureCompost':
      case 'richSoil': {
        c.fillStyle = id === 'matureCompost' ? '#3B2416' : '#52321E';
        c.beginPath();
        c.moveTo(-r * 0.72, r * 0.36);
        c.quadraticCurveTo(-r * 0.25, -r * 0.65, 0, -r * 0.52);
        c.quadraticCurveTo(r * 0.32, -r * 0.68, r * 0.72, r * 0.36);
        c.closePath();
        c.fill(); c.stroke();
        // Golden sparkle specks (nutrient humus)
        c.fillStyle = PALETTE.gold;
        c.beginPath(); c.arc(-7, -2, 2.5, 0, Math.PI * 2); c.arc(8, 2, 2.2, 0, Math.PI * 2); c.fill();
        c.fillStyle = PALETTE.leafBright;
        c.beginPath(); c.arc(1, -r * 0.52, 4, 0, Math.PI * 2); c.fill();
        break;
      }
      case 'eggshells': {
        c.fillStyle = '#FAF4E6';
        c.beginPath();
        c.arc(0, 2, r * 0.5, 0, Math.PI);
        c.lineTo(-r * 0.25, -4); c.lineTo(-4, 4); c.lineTo(6, -6); c.lineTo(r * 0.32, 3);
        c.closePath();
        c.fill(); c.stroke();
        break;
      }
      case 'goldenWorm': {
        c.strokeStyle = '#73420A';
        c.lineWidth = 10;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(-16, 4);
        c.bezierCurveTo(-8, -14, 8, 16, 16, -4);
        c.stroke();
        c.strokeStyle = PALETTE.gold;
        c.lineWidth = 6.5;
        c.stroke();
        c.fillStyle = '#FFF7C4';
        c.beginPath(); c.arc(16, -4, 3, 0, Math.PI * 2); c.fill();
        break;
      }
      default:
        c.fillStyle = PALETTE.leaf;
        c.beginPath(); c.arc(0, 0, r * 0.5, 0, Math.PI * 2); c.fill(); c.stroke();
    }
  }

  function drawItems() {
    state.items.forEach((it) => {
      const bob = it.dragging ? 0 : Math.sin(state.time * 3 + it.bobPhase) * 4;
      const wob = Math.sin(it.wobble * Math.PI * 6) * 0.25;
      ctx.save();
      ctx.translate(it.x, it.y + bob);
      ctx.scale(it.scale, it.scale);
      ctx.rotate(it.rot + wob);

      // Soft ground/card shadow
      ctx.fillStyle = it.dragging ? 'rgba(10, 22, 12, 0.36)' : 'rgba(18, 28, 16, 0.24)';
      ctx.beginPath();
      ctx.ellipse(0, it.r * 0.72, it.r * 0.72, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Tactile cream disc backing for instant clarity
      ctx.fillStyle = it.isBonus ? '#FFF4C2' : 'rgba(250, 244, 230, 0.92)';
      ctx.strokeStyle = it.isBonus ? PALETTE.goldDeep : PALETTE.soil;
      ctx.lineWidth = it.isBonus ? 3.5 : 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, it.r, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Subtle golden halo for bonus earthworm
      if (it.isBonus) {
        ctx.strokeStyle = `rgba(242, 198, 109, ${0.45 + Math.sin(state.time * 8) * 0.3})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, it.r + 6, 0, Math.PI * 2);
        ctx.stroke();
      }

      drawItemGraphic(ctx, it.id, it.r * 0.85);
      ctx.restore();

      // Clean name pill below item
      ctx.save();
      ctx.font = '800 11px Nunito, sans-serif';
      const tw = ctx.measureText(it.name).width;
      const py = it.y + bob + it.r + 12;
      ctx.fillStyle = 'rgba(23, 76, 54, 0.86)';
      roundRectPath(ctx, it.x - tw * 0.5 - 7, py - 9, tw + 14, 17, 8);
      ctx.fill();
      ctx.fillStyle = it.isBonus ? PALETTE.gold : PALETTE.creamSoft;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(it.name, it.x, py);
      ctx.restore();
    });
  }

  // ---- Drawing: Foreground Flora, Butterflies, Pollen & FX ----
  function drawForeground() {
    const w = state.width;
    const h = state.height;

    // Butterflies
    state.butterflies.forEach((b) => {
      const bx = b.x * w;
      const by = b.y * h;
      const wing = Math.abs(Math.sin(state.time * 12 + b.phase)) * 8 + 2;
      ctx.save();
      ctx.translate(bx, by);
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.ellipse(-5, 0, wing, 5, -0.35, 0, Math.PI * 2);
      ctx.ellipse(5, 0, wing, 5, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Wind-blown falling leaves
    state.leaves.forEach((l) => {
      ctx.save();
      ctx.translate(l.x * w, l.y * h);
      ctx.rotate(l.rot);
      ctx.fillStyle = l.color;
      ctx.globalAlpha = 0.78;
      ctx.beginPath();
      ctx.ellipse(0, 0, l.size, l.size * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Floating golden pollen
    state.pollen.forEach((p) => {
      ctx.fillStyle = `rgba(255, 242, 190, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Subtle foreground corner grass & blossoms (bloom taller as score climbs!)
    const bloomBoost = clamp(state.score / Math.max(1, state.level.targetScore), 0, 1);
    state.flowers.forEach((f) => {
      const fx = f.x * w;
      const sway = Math.sin(state.time * 2.1 + f.phase) * 4;
      const fh = f.h * (0.78 + bloomBoost * 0.58);
      ctx.strokeStyle = '#1E5D39';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(fx, h);
      ctx.quadraticCurveTo(fx + sway * 0.6, h - fh * 0.6, fx + sway, h - fh);
      ctx.stroke();
      ctx.fillStyle = f.petal;
      ctx.beginPath();
      ctx.arc(fx + sway, h - fh, 3.8 + bloomBoost * 2.4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Organic Expanding Ripple Rings on collection
    state.ripples.forEach((rp) => {
      const alpha = clamp(rp.life / rp.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha * 0.72;
      ctx.strokeStyle = rp.color;
      ctx.lineWidth = 4 * alpha;
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.36, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // Burst Particles
    state.particles.forEach((p) => {
      const alpha = clamp(p.life / p.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.leafShape) {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    // Floating Score Text
    state.floatingTexts.forEach((f) => {
      const alpha = clamp(f.life / f.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `700 ${Math.round(22 * f.scale)}px Fredoka, sans-serif`;
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#1B2A1E';
      ctx.lineWidth = 4;
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    });
  }

  function render() {
    ctx.save();
    if (state.shake > 0.2) {
      ctx.translate(rand(-state.shake, state.shake), rand(-state.shake, state.shake));
    }
    drawBackground();
    drawCoco();
    if (state.mode !== 'menu') {
      drawBins();
      drawItems();
    }
    drawForeground();
    ctx.restore();
  }

  // ---- Main Game Loop (Delta Time + requestAnimationFrame) ----
  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // ---- UI Button Wiring ----
  function syncAudioUI() {
    ui.soundToggle.checked = saveData.soundOn;
    ui.volumeSlider.value = Math.round(saveData.volume * 100);
    ui.volumeVal.textContent = `${Math.round(saveData.volume * 100)}%`;
    ui.legendToggle.checked = saveData.showLegend;
    const ico = saveData.soundOn ? '#ico-sound' : '#ico-mute';
    const hudUse = ui.btnMuteHud.querySelector('use');
    if (hudUse) hudUse.setAttribute('href', ico);
    const menuUse = ui.btnMuteMenu.querySelector('use');
    if (menuUse) menuUse.setAttribute('href', ico);
    const menuSpan = ui.btnMuteMenu.querySelector('span');
    if (menuSpan) menuSpan.textContent = saveData.soundOn ? 'Sound On' : 'Sound Off';
    audio.updateGain();
  }

  document.getElementById('btnPlay').addEventListener('click', () => {
    audio.unlock(); audio.click();
    startLevel(Math.min(saveData.unlocked - 1, LEVELS.length - 1));
  });

  document.getElementById('btnLevels').addEventListener('click', () => {
    audio.unlock(); audio.click();
    renderLevelSelect();
    ui.levelSelect.classList.remove('hidden');
  });

  document.getElementById('btnLeaderboard').addEventListener('click', () => {
    audio.unlock(); audio.click();
    renderLeaderboard();
    ui.leaderboardModal.classList.remove('hidden');
  });

  document.getElementById('btnEditName').addEventListener('click', () => {
    audio.unlock(); audio.click();
    openNameModal();
  });

  ui.nameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const entered = ui.playerNameInput.value.trim();
    if (!entered) return;
    audio.unlock(); audio.click();
    saveData.playerName = entered.slice(0, 18);
    upsertLeaderboard();
    persistSave();
    refreshMenuStats();
    ui.nameModal.classList.add('hidden');
    showToast('🌱', `Welcome, ${saveData.playerName}!`, 'Your scores will appear on the Leaderboard.', 'good', 2.8);
  });

  document.getElementById('btnHowTo').addEventListener('click', () => {
    audio.unlock(); audio.click();
    ui.howToModal.classList.remove('hidden');
  });

  document.getElementById('btnHint').addEventListener('click', () => {
    audio.click();
    if (state.mode === 'playing') state.mode = 'paused';
    ui.howToModal.classList.remove('hidden');
  });

  document.getElementById('btnSettings').addEventListener('click', () => {
    audio.unlock(); audio.click();
    ui.settingsModal.classList.remove('hidden');
  });

  document.getElementById('btnSettingsPause').addEventListener('click', () => {
    audio.click();
    ui.settingsModal.classList.remove('hidden');
  });

  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.click();
      const target = btn.getAttribute('data-close');
      document.getElementById(target).classList.add('hidden');
      if (target === 'howToModal' && state.mode === 'paused' && ui.pauseMenu.classList.contains('hidden')) {
        state.mode = 'playing';
      }
    });
  });

  document.getElementById('btnPause').addEventListener('click', () => {
    if (state.mode !== 'playing') return;
    audio.click();
    state.mode = 'paused';
    ui.pauseMenu.classList.remove('hidden');
  });

  document.getElementById('btnResume').addEventListener('click', () => {
    audio.click();
    ui.pauseMenu.classList.add('hidden');
    state.mode = 'playing';
  });

  document.getElementById('btnRestartPause').addEventListener('click', () => {
    audio.click();
    startLevel(state.levelIdx);
  });

  function returnToMenu() {
    audio.click();
    state.mode = 'menu';
    state.items = [];
    hideAllOverlays();
    ui.hud.classList.add('hidden');
    ui.collectionBar.classList.add('hidden');
    ui.legendBar.classList.add('hidden');
    ui.eduToast.classList.add('hidden');
    refreshMenuStats();
    ui.mainMenu.classList.remove('hidden');
  }

  document.getElementById('btnMainMenuPause').addEventListener('click', returnToMenu);
  document.getElementById('btnMenuVictory').addEventListener('click', returnToMenu);
  document.getElementById('btnMenuGameOver').addEventListener('click', returnToMenu);

  document.getElementById('btnNextLevel').addEventListener('click', () => {
    audio.click();
    const nextIdx = state.levelIdx + 1 < LEVELS.length ? state.levelIdx + 1 : 0;
    const nextLv = LEVELS[nextIdx];
    hideAllOverlays();
    showLoadingScreen({
      tag: `LEVEL ${nextLv.id} OF ${LEVELS.length} · ${nextLv.difficulty.toUpperCase()}`,
      title: nextLv.name,
      subtitle: nextLv.objective,
      duration: 1150,
      onComplete: () => startLevel(nextIdx),
    });
  });

  document.getElementById('btnReplayVictory').addEventListener('click', () => startLevel(state.levelIdx));
  document.getElementById('btnRetry').addEventListener('click', () => startLevel(state.levelIdx));

  function toggleMute() {
    audio.unlock();
    saveData.soundOn = !saveData.soundOn;
    persistSave();
    syncAudioUI();
  }

  ui.btnMuteHud.addEventListener('click', toggleMute);
  ui.btnMuteMenu.addEventListener('click', toggleMute);

  ui.soundToggle.addEventListener('change', () => {
    saveData.soundOn = ui.soundToggle.checked;
    persistSave();
    syncAudioUI();
  });

  ui.volumeSlider.addEventListener('input', () => {
    saveData.volume = Number(ui.volumeSlider.value) / 100;
    persistSave();
    syncAudioUI();
  });

  ui.legendToggle.addEventListener('change', () => {
    saveData.showLegend = ui.legendToggle.checked;
    persistSave();
    if (state.mode === 'playing') {
      ui.legendBar.classList.toggle('hidden', !saveData.showLegend);
    }
  });

  document.getElementById('btnResetProgress').addEventListener('click', () => {
    if (!confirm('Reset all saved scores, stars, and unlocked levels?')) return;
    localStorage.removeItem(SAVE_KEY);
    Object.assign(saveData, defaultSave());
    syncAudioUI();
    refreshMenuStats();
    renderLevelSelect();
    showToast('🌱', 'Progress Reset', 'Starting fresh from Level 1!', 'good', 2.4);
  });

  // Keyboard shortcuts: Escape / P to pause, R to restart level, 1 / 2 / 3 to quick-sort
  window.addEventListener('keydown', (e) => {
    if (state.isLoading) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key.toLowerCase() === 'r' && state.mode === 'playing') {
      audio.click();
      startLevel(state.levelIdx);
      return;
    }
    if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
      if (state.mode === 'playing') {
        state.mode = 'paused';
        ui.pauseMenu.classList.remove('hidden');
      } else if (state.mode === 'paused' && !ui.pauseMenu.classList.contains('hidden')) {
        ui.pauseMenu.classList.add('hidden');
        state.mode = 'playing';
      }
      return;
    }

    if (state.mode === 'playing' && ['1', '2', '3'].includes(e.key)) {
      const targetBin = state.bins[Number(e.key) - 1];
      const it = state.draggedItem || state.items[state.items.length - 1];
      if (!targetBin || !it) return;
      if (targetBin.blocked) {
        audio.wrong();
        targetBin.warn = 1;
        return;
      }
      state.draggedItem = null;
      it.dragging = false;
      canvas.classList.remove('dragging');
      if (it.category === 'any' || it.category === targetBin.category) {
        handleCorrectSort(it, targetBin);
      } else {
        handleWrongSort(it, targetBin);
      }
    }
  });

  // ---- Init ----
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  syncAudioUI();
  refreshMenuStats();
  requestAnimationFrame(loop);

  // Brief welcome loading screen when the game first opens
  showLoadingScreen({
    tag: 'COMPOST MASTER · G0494',
    title: 'Growing Your Garden...',
    subtitle: 'Loading 5 levels, Coco & organic materials',
    duration: 1100,
    onComplete: () => {
      if (!saveData.playerName) {
        openNameModal();
      }
    },
  });
})();
