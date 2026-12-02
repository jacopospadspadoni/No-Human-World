"use strict";
/* ==========================================================================
   nhw-art.js — MODULO C (Assemblato e allineato a v157_Fix1)
   Motore di Rendering Diorama Canvas 2D + VFX
   Vanilla ES5/ES6, zero librerie, 100% offline
   API: window.NHW_ART { version, init, syncSceneHost, triggerVfx, drawSprite, getSpriteStyle }
   ========================================================================== */
(function (global) {
  "use strict";

  var VERSION = 3;
  var W = 180;
  var H = 132;
  var MAX_PARTICLES = 32;
  var SPRITE_FPS = 7;
  var TARGET_FPS = 30;
  var FRAME_MS = 1000 / TARGET_FPS;
  var BLINK_MS = 80;

  var PALETTE = {
    room: "#161210",
    roomShadow: "#0D0A09",
    cardboard: "#8C633E",
    cardboardLight: "#B8895C",
    cardboardShadow: "#5C4028",
    paper: "#E7D3AE",
    wood: "#5C3A22",
    woodDark: "#3E2716",
    brass: "#B58932",
    brassLight: "#E8C468",
    brassShadow: "#694B18"
  };

  var ALERTS = {
    war: "#EF4444",
    revolt: "#EF4444",
    caprice: "#D946EF",
    attention: "#FACC15",
    sap: "#4ADE80",
    linfa: "#4ADE80",
    echo: "#67E8F9",
    ash: "#94A3B8",
    cenere: "#94A3B8"
  };

  var BIOMES = [
    { idx: 0, name: "Verdal", key: "bosco", border: "#22C55E", ground: "#1B4D2E", grass: "#286E40", light: "#4ADE80", rect: { x: 8, y: 38, w: 54, h: 44 } },
    { idx: 1, name: "Sbaria", key: "savana", border: "#F59E0B", ground: "#8A5624", grass: "#C2842B", light: "#FBBF24", rect: { x: 64, y: 38, w: 52, h: 44 } },
    { idx: 2, name: "Baccania", key: "oceano", border: "#38BDF8", ground: "#12486B", grass: "#1D75A8", light: "#67E8F9", rect: { x: 8, y: 84, w: 98, h: 40 } },
    { idx: 3, name: "Roccara", key: "montagna", border: "#CBD5E1", ground: "#6B788A", grass: "#E2E8F0", light: "#F1F5F9", rect: { x: 118, y: 38, w: 54, h: 44 } },
    { idx: 4, name: "Arcontia", key: "prateria", border: "#A3E635", ground: "#4D6924", grass: "#749C2F", light: "#D9F99D", rect: { x: 108, y: 84, w: 64, h: 40 } }
  ];

  var KAOS = {
    body: "#3B3942",
    dark: "#232129",
    muzzle: "#E6DCC8",
    eye: "#FBBF24",
    stripe: "#232129",
    x: 58,
    y: 0,
    w: 64,
    h: 48
  };

  var MOOD_ROWS = { bored: 0, curious: 1, lively: 2, content: 3, sleeping: 4 };
  var MOOD_ALIASES = {
    bored: "bored", annoiato: "bored", annoiata: "bored", noia: "bored", boredom: "bored", idle: "bored",
    curious: "curious", curioso: "curious", curiosa: "curious", curiosita: "curious",
    lively: "lively", vivace: "lively", energico: "lively", energica: "lively", giocoso: "lively", giocosa: "lively", play: "lively", playful: "lively",
    content: "content", contento: "content", contenta: "content", soddisfatto: "content", soddisfatta: "content", felice: "content", happy: "content", calm: "content",
    sleeping: "sleeping", dormiente: "sleeping", sonno: "sleeping", addormentato: "sleeping", addormentata: "sleeping", dorme: "sleeping", sleep: "sleeping", asleep: "sleeping", nap: "sleeping"
  };

  var state = {
    ready: false,
    manifestLoaded: false,
    host: null,
    canvas: null,
    ctx: null,
    attrs: { mood: "bored", selectedBiome: 0, climates: [], war: [], pacts: [], caprice: null },
    rafId: 0,
    running: false,
    lastTick: 0,
    time: 0,
    currentMood: "bored",
    lastMood: "bored",
    blinkUntil: 0,
    shakeUntil: 0,
    shakeMag: 0,
    flashUntil: 0,
    flashColor: "#FFFFFF",
    sprayUntil: 0,
    sprayBiome: -1,
    reducedMotion: false,
    boundVisibility: false,
    pointerBound: false,
    lastTouchTime: 0
  };

  var particles = [];
  for (var pi = 0; pi < MAX_PARTICLES; pi++) {
    particles.push({ active: false, x: 0, y: 0, vx: 0, vy: 0, life: 0, maxLife: 1, size: 2, color: "#FFFFFF", gravity: 0, shape: "square" });
  }

  var atlases = {};
  var manifestData = null;

  function isReducedMotion() {
    try {
      return !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (e) {
      return false;
    }
  }

  function clamp(v, a, b) {
    return v < a ? a : (v > b ? b : v);
  }

  function hash2(x, y) {
    var h = (x * 374761393 + y * 668265263) | 0;
    h = (h ^ (h >> 13)) | 0;
    h = Math.imul(h, 1274126177);
    h = (h ^ (h >> 16)) >>> 0;
    return h / 4294967295;
  }

  function makeFrames(x, y, w, h, count, stepX) {
    var out = [];
    for (var i = 0; i < count; i++) {
      out.push({ x: x + i * stepX, y: y, w: w, h: h });
    }
    return out;
  }

  function buildFallbackManifest() {
    var m = { atlases: {} };

    var ui = { file: "./assets/art/atlas-ui.png", width: 256, height: 256, sprites: {} };
    ui.sprites.frame_stone = { x: 0, y: 0, w: 24, h: 24 };
    ui.sprites.frame_cardboard = { x: 24, y: 0, w: 24, h: 24 };
    ui.sprites.frame_brass = { x: 48, y: 0, w: 24, h: 24 };
    ui.sprites.res_att = { x: 0, y: 24, w: 16, h: 16 };
    ui.sprites.res_sap = { x: 16, y: 24, w: 16, h: 16 };
    ui.sprites.res_echo = { x: 32, y: 24, w: 16, h: 16 };
    ui.sprites.res_ash = { x: 48, y: 24, w: 16, h: 16 };
    ui.sprites.die_lock = { x: 64, y: 24, w: 16, h: 16 };
    var tabNames = ["tab_kaos", "tab_bioma", "tab_mappa", "tab_sviluppo", "tab_opzioni"];
    for (var t = 0; t < tabNames.length; t++) {
      ui.sprites[tabNames[t]] = { x: t * 24, y: 40, w: 24, h: 24 };
    }
    var glyphNames = [
      "clim_serene", "clim_unrest", "clim_turmoil",
      "evt_war", "evt_caprice",
      "pact_fragile", "pact_truce", "pact_support",
      "glyph_monarch", "glyph_prophet", "glyph_dissident", "glyph_champion",
      "stage_0", "stage_1", "stage_2", "stage_3"
    ];
    for (var gl = 0; gl < glyphNames.length; gl++) {
      ui.sprites[glyphNames[gl]] = { x: gl * 16, y: 64, w: 16, h: 16 };
    }
    ui.sprites.stage_4 = { x: 0, y: 80, w: 16, h: 16 };
    m.atlases["atlas-ui"] = ui;

    var cr = { file: "./assets/art/atlas-creatures.png", width: 512, height: 256, sprites: {} };
    for (var b = 0; b < 5; b++) {
      for (var gr = 1; gr <= 5; gr++) {
        cr.sprites["sp16_" + b + "_" + gr] = { x: (gr - 1) * 16, y: b * 16, w: 16, h: 16 };
        cr.sprites["sp24_" + b + "_" + gr] = { x: (gr - 1) * 24, y: 80 + b * 24, w: 24, h: 24 };
      }
    }
    var roleNames = ["role_monarch", "role_prophet", "role_dissident", "role_champion"];
    for (var r = 0; r < roleNames.length; r++) {
      cr.sprites[roleNames[r]] = { x: r * 16, y: 200, w: 16, h: 16 };
    }
    m.atlases["atlas-creatures"] = cr;

    var wo = { file: "./assets/art/atlas-world.png", width: 512, height: 256, sprites: {} };
    for (var wb = 0; wb < 5; wb++) {
      for (var v = 0; v < 3; v++) {
        wo.sprites["tile_" + wb + "_" + v] = { x: v * 16, y: wb * 16, w: 16, h: 16 };
      }
    }
    wo.sprites.div_wood = { x: 48, y: 0, w: 16, h: 16 };
    wo.sprites.div_war = { x: 64, y: 0, w: 16, h: 16 };
    wo.sprites.div_tape = { x: 80, y: 0, w: 16, h: 16 };
    for (var c = 0; c < 5; c++) {
      wo.sprites["cap_" + c] = { x: c * 32, y: 80, w: 32, h: 32 };
      wo.sprites["era_" + c] = { x: 160 + c * 32, y: 80, w: 32, h: 32 };
    }
    var toolNames = ["tool_laser", "tool_blanket", "tool_tape", "tool_spray"];
    for (var ti = 0; ti < toolNames.length; ti++) {
      wo.sprites[toolNames[ti]] = { x: ti * 24, y: 112, w: 24, h: 24 };
    }
    m.atlases["atlas-world"] = wo;

    var ka = { file: "./assets/art/atlas-kaos.png", width: 256, height: 256, sprites: {} };
    var moods = ["bored", "curious", "lively", "content", "sleeping"];
    for (var mi = 0; mi < moods.length; mi++) {
      var mFrames = makeFrames(0, mi * 48, 64, 48, 4, 64);
      ka.sprites[moods[mi]] = { x: 0, y: mi * 48, w: 64, h: 48, frames: mFrames };
    }
    var pawFrames = makeFrames(0, 240, 16, 16, 4, 16);
    for (var pf = 0; pf < 4; pf++) {
      ka.sprites["paw_" + pf] = pawFrames[pf];
    }
    ka.sprites.paw_swipe = { x: 0, y: 240, w: 16, h: 16, frames: pawFrames };
    m.atlases["atlas-kaos"] = ka;

    return m;
  }

  function drawProceduralTile(ctx, biomeIdx, varIdx, x, y) {
    var bio = BIOMES[biomeIdx] || BIOMES[0];
    ctx.fillStyle = bio.ground;
    ctx.fillRect(x, y, 16, 16);
    ctx.fillStyle = bio.grass;
    ctx.fillRect(x + (varIdx % 3) * 4, y + 3, 4, 3);
    ctx.fillRect(x + 8, y + 10, 5, 3);
    ctx.fillStyle = bio.light;
    ctx.fillRect(x + 3, y + 8, 2, 2);
  }

  function drawProceduralCap(ctx, idx, x, y) {
    var bio = BIOMES[idx] || BIOMES[0];
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(x + 4, y + 12, 24, 16);
    ctx.fillStyle = bio.border;
    ctx.fillRect(x + 2, y + 8, 28, 6);
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(x + 14, y + 4, 4, 6);
    ctx.fillStyle = "#0D0A09";
    ctx.fillRect(x + 13, y + 18, 6, 10);
  }

  function drawProceduralCreature(ctx, biomeIdx, gradoIdx, x, y, big) {
    var bio = BIOMES[biomeIdx] || BIOMES[0];
    var s = big ? 24 : 16;
    ctx.fillStyle = bio.border;
    ctx.fillRect(x + 2, y + 4, s - 4, s - 7);
    ctx.fillStyle = KAOS.muzzle;
    ctx.fillRect(x + Math.floor(s / 2) - 2, y + Math.floor(s / 2), 4, 3);
    ctx.fillStyle = "#0D0A09";
    ctx.fillRect(x + Math.floor(s / 2) - 3, y + Math.floor(s / 2) - 2, 2, 2);
    ctx.fillRect(x + Math.floor(s / 2) + 1, y + Math.floor(s / 2) - 2, 2, 2);
  }

  function drawProceduralKaos(ctx, mood, frame, x, y) {
    var bob = mood === "lively" ? (frame % 2 === 0 ? 0 : -1) : (mood === "sleeping" ? (frame % 2 === 0 ? 0 : 1) : 0);
    var yy = y + bob;
    ctx.fillStyle = KAOS.body;
    ctx.fillRect(x + 6, yy + 18, 52, 24);
    ctx.fillRect(x + 10, yy + 4, 36, 22);
    ctx.fillStyle = KAOS.stripe;
    ctx.fillRect(x + 14, yy + 6, 3, 8);
    ctx.fillRect(x + 22, yy + 6, 3, 8);
    ctx.fillRect(x + 30, yy + 6, 3, 8);
    ctx.fillStyle = KAOS.muzzle;
    ctx.fillRect(x + 16, yy + 18, 24, 10);
    ctx.fillStyle = mood === "sleeping" ? "#0D0A09" : KAOS.eye;
    ctx.fillRect(x + 17, yy + 13, 4, mood === "sleeping" ? 1 : 4);
    ctx.fillRect(x + 31, yy + 13, 4, mood === "sleeping" ? 1 : 4);
  }

  function buildProceduralAtlas(key, manifestAtlas) {
    var c = document.createElement("canvas");
    c.width = manifestAtlas.width;
    c.height = manifestAtlas.height;
    var ctx = c.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, c.width, c.height);
    var sprites = manifestAtlas.sprites || {};
    Object.keys(sprites).forEach(function (id) {
      var f = sprites[id];
      if (!f || typeof f.x !== "number") return;
      if (key === "atlas-world") {
        if (id.indexOf("tile_") === 0) {
          var parts = id.split("_");
          drawProceduralTile(ctx, parseInt(parts[1], 10) || 0, parseInt(parts[2], 10) || 0, f.x, f.y);
        } else if (id.indexOf("cap_") === 0) {
          drawProceduralCap(ctx, parseInt(id.split("_")[1], 10) || 0, f.x, f.y);
        } else {
          ctx.fillStyle = PALETTE.brass;
          ctx.fillRect(f.x + 2, f.y + 2, f.w - 4, f.h - 4);
        }
      } else if (key === "atlas-creatures") {
        if (id.indexOf("sp24_") === 0) {
          var p24 = id.split("_");
          drawProceduralCreature(ctx, parseInt(p24[1], 10) || 0, parseInt(p24[2], 10) || 1, f.x, f.y, true);
        } else if (id.indexOf("sp16_") === 0) {
          var p16 = id.split("_");
          drawProceduralCreature(ctx, parseInt(p16[1], 10) || 0, parseInt(p16[2], 10) || 1, f.x, f.y, false);
        } else {
          ctx.fillStyle = PALETTE.brassLight;
          ctx.fillRect(f.x + 3, f.y + 3, f.w - 6, f.h - 6);
        }
      } else if (key === "atlas-kaos") {
        var mKey = id in MOOD_ROWS ? id : "bored";
        var flist = Array.isArray(f.frames) && f.frames.length ? f.frames : [f];
        for (var fi = 0; fi < flist.length; fi++) {
          drawProceduralKaos(ctx, mKey, fi, flist[fi].x, flist[fi].y);
        }
      } else if (key === "atlas-ui") {
        ctx.fillStyle = "#2A211C";
        ctx.fillRect(f.x, f.y, f.w, f.h);
        ctx.fillStyle = PALETTE.brass;
        ctx.fillRect(f.x, f.y, f.w, 2);
        ctx.fillRect(f.x, f.y + f.h - 2, f.w, 2);
      }
    });
    return c;
  }

  function normalizeManifest(raw) {
    var fallback = buildFallbackManifest();
    if (!raw || typeof raw !== "object") return fallback;
    var src = raw.atlases || raw;
    var out = { atlases: {} };
    ["atlas-ui", "atlas-creatures", "atlas-world", "atlas-kaos"].forEach(function (key) {
      var fb = fallback.atlases[key];
      var entry = src[key] || src[key.replace("atlas-", "")] || null;
      if (!entry || typeof entry !== "object") {
        out.atlases[key] = fb;
        return;
      }
      var mergedSprites = {};
      Object.keys(fb.sprites).forEach(function (sid) {
        mergedSprites[sid] = fb.sprites[sid];
      });
      var rawSprites = entry.sprites || entry.frames || null;
      if (rawSprites && typeof rawSprites === "object" && !Array.isArray(rawSprites)) {
        Object.keys(rawSprites).forEach(function (sid) {
          var item = rawSprites[sid];
          if (item && typeof item.x === "number") {
            mergedSprites[sid] = item;
          }
        });
      }
      var fileName = entry.file || fb.file;
      if (fileName.indexOf("./") !== 0 && fileName.indexOf("assets/art/") !== 0) {
        fileName = "./assets/art/" + fileName;
      }
      out.atlases[key] = {
        file: fileName,
        width: entry.width || entry.w || fb.width,
        height: entry.height || entry.h || fb.height,
        sprites: mergedSprites
      };
    });
    return out;
  }

  function loadImage(src) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = src;
    });
  }

  function init() {
    state.reducedMotion = isReducedMotion();
    if (state.ready) return Promise.resolve(true);
    var manifestPromise;
    try {
      manifestPromise = fetch("./assets/art/atlas-manifest.json").then(function (r) {
        if (!r.ok) throw new Error("manifest not found");
        return r.json();
      }).catch(function () { return null; });
    } catch (e) {
      manifestPromise = Promise.resolve(null);
    }
    return manifestPromise.then(function (raw) {
      manifestData = normalizeManifest(raw);
      state.manifestLoaded = !!raw;
      var keys = ["atlas-ui", "atlas-creatures", "atlas-world", "atlas-kaos"];
      var loaders = keys.map(function (key) {
        var entry = manifestData.atlases[key];
        var proc = buildProceduralAtlas(key, entry);
        atlases[key] = {
          file: entry.file,
          width: entry.width,
          height: entry.height,
          sprites: entry.sprites,
          canvas: proc,
          img: null
        };
        var url = entry.file.indexOf("./") === 0 ? entry.file : ("./assets/art/" + entry.file);
        return loadImage(url).then(function (img) {
          if (img) atlases[key].img = img;
          return true;
        });
      });
      return Promise.all(loaders).then(function () {
        state.ready = true;
        return true;
      });
    });
  }

  function normalizeMood(mood) {
    if (!mood) return "bored";
    var s = String(mood).toLowerCase().trim().replace(/_/g, " ").replace(/\s+/g, " ");
    if (MOOD_ALIASES[s]) return MOOD_ALIASES[s];
    var first = s.split(" ")[0];
    if (MOOD_ALIASES[first]) return MOOD_ALIASES[first];
    if (s in MOOD_ROWS) return s;
    return "bored";
  }

  function normalizeWar(war) {
    var pairs = [];
    if (!war) return pairs;
    if (war === true) return [[0, 1], [1, 3], [2, 4]];
    if (Array.isArray(war)) {
      war.forEach(function (item) {
        if (Array.isArray(item) && item.length >= 2) pairs.push([item[0], item[1]]);
        else if (item && typeof item === "object" && ("a" in item || "from" in item)) {
          pairs.push([item.a != null ? item.a : item.from, item.b != null ? item.b : item.to]);
        } else if (typeof item === "number") {
          pairs.push([item, -1]);
        }
      });
    } else if (typeof war === "object") {
      Object.keys(war).forEach(function (k) {
        if (war[k]) {
          var parts = String(k).split(/[-_:>]/);
          if (parts.length >= 2) pairs.push([parseInt(parts[0], 10), parseInt(parts[1], 10)]);
          else pairs.push([parseInt(k, 10), -1]);
        }
      });
    }
    return pairs;
  }

  function normalizePacts(pacts) {
    var pairs = [];
    if (!pacts || !Array.isArray(pacts)) return pairs;
    pacts.forEach(function (item) {
      if (Array.isArray(item) && item.length >= 2) pairs.push([item[0], item[1]]);
      else if (item && typeof item === "object") {
        var a = item.a != null ? item.a : item.from;
        var b = item.b != null ? item.b : item.to;
        if (a != null && b != null) pairs.push([a, b]);
      }
    });
    return pairs;
  }

  function normalizeClimates(climates) {
    var out = ["", "", "", "", ""];
    if (!climates) return out;
    if (Array.isArray(climates)) {
      climates.forEach(function (c, i) {
        if (i < 5) out[i] = c ? String(c).toLowerCase() : "";
      });
    } else if (typeof climates === "object") {
      Object.keys(climates).forEach(function (k) {
        var idx = parseInt(k, 10);
        if (!isNaN(idx) && idx >= 0 && idx < 5) out[idx] = String(climates[k]).toLowerCase();
      });
    }
    return out;
  }

  function resolveSpriteRect(atlasKey, spriteId, frameIdx) {
    var a = atlases[atlasKey];
    var fb = buildFallbackManifest().atlases[atlasKey];
    var entry = (a && a.sprites && a.sprites[spriteId]) || (fb && fb.sprites && fb.sprites[spriteId]) || null;
    if (!entry) return null;
    if (Array.isArray(entry.frames) && entry.frames.length > 0) {
      var idx = (frameIdx || 0) % entry.frames.length;
      return entry.frames[idx];
    }
    return entry;
  }

  function drawSprite(ctx, atlasKey, spriteId, dx, dy, dw, dh, frameIdx) {
    if (!ctx) return false;
    var rect = resolveSpriteRect(atlasKey, spriteId, frameIdx);
    if (!rect) {
      ctx.fillStyle = "#EF4444";
      ctx.fillRect(dx, dy, dw || 16, dh || 16);
      return false;
    }
    var w = dw != null ? dw : rect.w;
    var h = dh != null ? dh : rect.h;
    var a = atlases[atlasKey];
    var src = a ? (a.img || a.canvas) : null;
    if (src) {
      try {
        ctx.drawImage(src, rect.x, rect.y, rect.w, rect.h, dx, dy, w, h);
        return true;
      } catch (e) {}
    }
    ctx.fillStyle = "#B58932";
    ctx.fillRect(dx, dy, w, h);
    return false;
  }

  function getSpriteStyle(atlasKey, spriteId, frameIdx) {
    var rect = resolveSpriteRect(atlasKey, spriteId, frameIdx);
    var a = atlases[atlasKey];
    var fb = buildFallbackManifest().atlases[atlasKey];
    var meta = a || fb;
    if (!rect || !meta) {
      return { backgroundImage: "none", backgroundPosition: "0px 0px", backgroundSize: "0px 0px", width: 0, height: 0 };
    }
    var bgW = meta.width || 256;
    var bgH = meta.height || 256;
    var bgImage = "url("" + (meta.file.indexOf("./") === 0 ? meta.file : ("./assets/art/" + meta.file)) + "")";
    if (a && !a.img && a.canvas) {
      try {
        bgImage = "url("" + a.canvas.toDataURL() + "")";
      } catch (e) {}
    }
    return {
      backgroundImage: bgImage,
      backgroundPosition: (-rect.x) + "px " + (-rect.y) + "px",
      backgroundSize: bgW + "px " + bgH + "px",
      width: rect.w,
      height: rect.h
    };
  }

  function spawnParticle(x, y, vx, vy, life, size, color, gravity, shape) {
    for (var i = 0; i < MAX_PARTICLES; i++) {
      if (!particles[i].active) {
        var p = particles[i];
        p.active = true;
        p.x = x; p.y = y; p.vx = vx; p.vy = vy;
        p.life = life; p.maxLife = life;
        p.size = size || 2; p.color = color || "#FFFFFF";
        p.gravity = gravity != null ? gravity : 0;
        p.shape = shape || "square";
        return p;
      }
    }
    var oldest = particles[0];
    for (var j = 1; j < MAX_PARTICLES; j++) {
      if (particles[j].life < oldest.life) oldest = particles[j];
    }
    oldest.active = true;
    oldest.x = x; oldest.y = y; oldest.vx = vx; oldest.vy = vy;
    oldest.life = life; oldest.maxLife = life;
    oldest.size = size || 2; oldest.color = color || "#FFFFFF";
    oldest.gravity = gravity != null ? gravity : 0;
    oldest.shape = shape || "square";
    return oldest;
  }

  function burst(x, y, count, colors, speed, opts) {
    opts = opts || {};
    for (var i = 0; i < count; i++) {
      var ang = (i / count) * Math.PI * 2 + hash2(i, Math.floor(state.time * 1000)) * 0.6;
      var sp = (0.4 + hash2(i + 7, 3) * 0.6) * (speed || 18);
      spawnParticle(
        x, y,
        Math.cos(ang) * sp,
        Math.sin(ang) * sp - (opts.up || 0),
        0.45 + hash2(i, 11) * 0.5,
        opts.size || (hash2(i, 5) > 0.5 ? 3 : 2),
        colors[i % colors.length],
        opts.gravity != null ? opts.gravity : 22,
        opts.shape || "square"
      );
    }
  }

  function triggerVfx(type, payload) {
    payload = payload || {};
    if (state.reducedMotion && (type === "dice_roll" || type === "caprice_spray")) {
      state.flashUntil = state.time + 0.12;
      state.flashColor = ALERTS.attention;
      return true;
    }
    var now = state.time;
    var bx = 90, by = 80;
    if (payload.biome != null && BIOMES[payload.biome]) {
      var r = BIOMES[payload.biome].rect;
      bx = r.x + r.w / 2;
      by = r.y + r.h / 2;
    } else if (payload.x != null && payload.y != null) {
      bx = payload.x;
      by = payload.y;
    }
    if (type === "dice_roll") {
      state.shakeUntil = now + 0.28;
      state.shakeMag = 2;
      burst(bx, by, 10, [ALERTS.attention, "#FFFFFF", PALETTE.brassLight, ALERTS.echo], 20, { size: 2, gravity: 18 });
    } else if (type === "dice_lock") {
      state.flashUntil = now + 0.14;
      state.flashColor = ALERTS.ash;
      burst(bx, by, 6, [ALERTS.ash, "#E2E8F0", PALETTE.brass], 10, { size: 2, gravity: 6 });
    } else if (type === "birth_spark") {
      state.flashUntil = now + 0.18;
      state.flashColor = ALERTS.sap;
      burst(bx, by, 12, [ALERTS.sap, "#D9F99D", "#FFFFFF", ALERTS.echo], 14, { size: 2, gravity: -6, up: 10 });
    } else if (type === "caprice_spray") {
      state.sprayUntil = now + 0.55;
      state.sprayBiome = payload.biome != null ? payload.biome : state.attrs.selectedBiome;
      for (var i = 0; i < 12; i++) {
        var vx = (hash2(i, 21) - 0.5) * 26;
        var vy = 8 + hash2(i, 31) * 14;
        spawnParticle(bx + (hash2(i, 41) - 0.5) * 24, by - 10, vx, vy, 0.4 + hash2(i, 51) * 0.3, 2, ALERTS.caprice, 30, "square");
      }
    } else if (type === "pet_kaos") {
      burst(KAOS.x + 32, KAOS.y + 16, 8, ["#F472B6", "#F9A8D4", "#FFFFFF"], 10, { size: 2, gravity: -4, up: 6, shape: "heart" });
    } else if (type === "play_kaos") {
      burst(KAOS.x + 32, KAOS.y + 20, 10, [ALERTS.attention, "#FFFFFF", ALERTS.echo], 16, { size: 2, gravity: 10, shape: "star" });
    } else if (type === "treat_kaos") {
      burst(KAOS.x + 34, KAOS.y + 28, 8, [ALERTS.sap, ALERTS.attention, "#FFFFFF"], 9, { size: 2, gravity: 4, shape: "square" });
    } else {
      burst(bx, by, 6, ["#FFFFFF", ALERTS.echo], 12, { size: 2, gravity: 10 });
    }
    return true;
  }

  function getInhabitants(biomeIdx) {
    var out = [];
    try {
      var S = global.S;
      if (S) {
        if (S.biomes && S.biomes[biomeIdx] && Array.isArray(S.biomes[biomeIdx].species)) {
          S.biomes[biomeIdx].species.forEach(function (sp) {
            var rawGr = sp.grado != null ? sp.grado : (sp.gradoIdx != null ? sp.gradoIdx : (sp.grade || 1));
            var g = clamp(parseInt(rawGr, 10) || 1, 1, 5);
            var n = sp.count != null ? sp.count : (sp.n != null ? sp.n : 1);
            for (var k = 0; k < Math.min(3, n); k++) out.push({ grado: g, big: false });
          });
          if (out.length) return out.slice(0, 3);
        }
        if (S.population && typeof S.population[biomeIdx] === "number") {
          var pop = S.population[biomeIdx];
          var cnt = pop > 24 ? 3 : (pop > 8 ? 2 : 1);
          for (var c2 = 0; c2 < cnt; c2++) out.push({ grado: ((biomeIdx + c2) % 5) + 1, big: false });
          return out;
        }
      }
    } catch (e) {}
    out.push({ grado: (biomeIdx % 5) + 1, big: false });
    out.push({ grado: ((biomeIdx + 2) % 5) + 1, big: false });
    return out.slice(0, 3);
  }

  function drawRoom(ctx) {
    ctx.fillStyle = PALETTE.room;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = PALETTE.roomShadow;
    ctx.fillRect(0, 0, W, 4);
  }

  function drawBox(ctx) {
    ctx.fillStyle = PALETTE.cardboard;
    ctx.fillRect(0, 34, W, H - 34);
    for (var x = 0; x < W; x += 4) {
      ctx.fillStyle = (x / 4) % 2 === 0 ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.12)";
      ctx.fillRect(x, 36, 1, H - 38);
    }
    ctx.fillStyle = PALETTE.cardboardLight;
    ctx.fillRect(0, 34, W, 2);
    ctx.fillRect(0, 34, 2, H - 34);
    ctx.fillStyle = PALETTE.cardboardShadow;
    ctx.fillRect(0, H - 3, W, 3);
    ctx.fillRect(W - 2, 34, 2, H - 34);
    var corners = [[0, 34], [W - 10, 34], [0, H - 10], [W - 10, H - 10]];
    corners.forEach(function (c) {
      ctx.fillStyle = PALETTE.brass;
      ctx.fillRect(c[0] + 1, c[1] + 1, 8, 2);
      ctx.fillRect(c[0] + 1, c[1] + 1, 2, 8);
      ctx.fillStyle = PALETTE.brassLight;
      ctx.fillRect(c[0] + 1, c[1] + 1, 8, 1);
    });
  }

  function drawBiomes(ctx, climates, selectedBiome) {
    for (var i = 0; i < BIOMES.length; i++) {
      var bio = BIOMES[i];
      var r = bio.rect;
      ctx.save();
      ctx.beginPath();
      ctx.rect(r.x, r.y, r.w, r.h);
      ctx.clip();
      for (var ty = Math.floor(r.y / 16) * 16; ty < r.y + r.h; ty += 16) {
        for (var tx = Math.floor(r.x / 16) * 16; tx < r.x + r.w; tx += 16) {
          var v = Math.floor(hash2(tx, ty) * 3);
          drawSprite(ctx, "atlas-world", "tile_" + i + "_" + v, tx, ty, 16, 16);
        }
      }
      if (state.sprayUntil > state.time && state.sprayBiome === i) {
        ctx.fillStyle = "rgba(217,70,239,0.22)";
        ctx.fillRect(r.x, r.y, r.w, r.h);
      }
      ctx.restore();
      if (selectedBiome === i) {
        ctx.fillStyle = bio.border;
        ctx.fillRect(r.x, r.y, r.w, 2);
        ctx.fillRect(r.x, r.y + r.h - 2, r.w, 2);
        ctx.fillRect(r.x, r.y, 2, r.h);
        ctx.fillRect(r.x + r.w - 2, r.y, 2, r.h);
      } else {
        ctx.fillStyle = "rgba(0,0,0,0.38)";
        ctx.fillRect(r.x, r.y, r.w, 1);
        ctx.fillRect(r.x, r.y + r.h - 1, r.w, 1);
        ctx.fillRect(r.x, r.y, 1, r.h);
        ctx.fillRect(r.x + r.w - 1, r.y, 1, r.h);
      }
    }
  }

  function adjacencyLine(a, b) {
    var key = [Math.min(a, b), Math.max(a, b)].join("-");
    var map = {
      "0-1": { x1: 63, y1: 38, x2: 63, y2: 82, vertical: true },
      "1-3": { x1: 117, y1: 38, x2: 117, y2: 82, vertical: true },
      "2-4": { x1: 107, y1: 84, x2: 107, y2: 124, vertical: true },
      "0-2": { x1: 8, y1: 83, x2: 62, y2: 83, vertical: false },
      "1-2": { x1: 64, y1: 83, x2: 106, y2: 83, vertical: false },
      "3-4": { x1: 118, y1: 83, x2: 172, y2: 83, vertical: false }
    };
    return map[key] || null;
  }

  function drawDividersWarPacts(ctx, warPairs, pactPairs) {
    ctx.fillStyle = PALETTE.wood;
    ctx.fillRect(8, 82, 164, 2);
    ctx.fillRect(62, 38, 2, 44);
    ctx.fillRect(116, 38, 2, 44);
    ctx.fillRect(106, 84, 2, 40);

    warPairs.forEach(function (pair) {
      var line = adjacencyLine(pair[0], pair[1]);
      if (!line) return;
      ctx.fillStyle = ALERTS.war;
      var o = state.reducedMotion ? 0 : Math.floor(state.time * 16) % 4;
      if (line.vertical) {
        for (var yy = line.y1 + o; yy <= line.y2; yy += 4) ctx.fillRect(line.x1 - 1, yy, 3, 2);
      } else {
        for (var xx = line.x1 + o; xx <= line.x2; xx += 4) ctx.fillRect(xx, line.y1 - 1, 2, 3);
      }
    });

    pactPairs.forEach(function (pair) {
      var line2 = adjacencyLine(pair[0], pair[1]);
      if (!line2) return;
      var mx = (line2.x1 + line2.x2) / 2;
      var my = (line2.y1 + line2.y2) / 2;
      ctx.fillStyle = PALETTE.paper;
      ctx.fillRect(mx - 5, my - 6, 10, 6);
    });
  }

  function drawLandmarksAndInhabitants(ctx) {
    for (var i = 0; i < BIOMES.length; i++) {
      var bio = BIOMES[i];
      var r = bio.rect;
      var capX = r.x + Math.floor((r.w - 32) / 2);
      var capY = r.y + Math.floor((r.h - 32) / 2) - 2;
      drawSprite(ctx, "atlas-world", "cap_" + i, capX, capY, 32, 32);
      var inh = getInhabitants(i);
      inh.forEach(function (it, k) {
        var offX = k === 0 ? -20 : 16;
        var offY = k === 0 ? 12 : 12;
        var hx = clamp(capX + 16 + offX, r.x + 1, r.x + r.w - 17);
        var hy = clamp(capY + 10 + offY, r.y + 1, r.y + r.h - 17);
        var bob = state.reducedMotion ? 0 : Math.round(Math.sin(state.time * 2.2 + k * 1.7 + i) * 1);
        var sid = it.big ? ("sp24_" + i + "_" + it.grado) : ("sp16_" + i + "_" + it.grado);
        drawSprite(ctx, "atlas-creatures", sid, hx, hy + bob, it.big ? 24 : 16, it.big ? 24 : 16);
      });
    }
  }

  function drawKaos(ctx, mood) {
    if (Date.now() < state.blinkUntil) {
      ctx.fillStyle = PALETTE.room;
      ctx.fillRect(KAOS.x, KAOS.y, KAOS.w, KAOS.h);
      ctx.fillStyle = "#0D0A09";
      ctx.fillRect(KAOS.x + 22, KAOS.y + 16, 6, 1);
      ctx.fillRect(KAOS.x + 38, KAOS.y + 16, 6, 1);
      return;
    }
    var frameIdx = 0;
    if (!state.reducedMotion) {
      frameIdx = mood === "sleeping"
        ? Math.floor(state.time * 2) % 4
        : Math.floor(state.time * SPRITE_FPS) % 4;
    }
    drawSprite(ctx, "atlas-kaos", mood, KAOS.x, KAOS.y, KAOS.w, KAOS.h, frameIdx);
  }

  function updateParticles(dt) {
    for (var i = 0; i < MAX_PARTICLES; i++) {
      var p = particles[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += p.gravity * dt;
    }
  }

  function drawParticles(ctx) {
    for (var i = 0; i < MAX_PARTICLES; i++) {
      var p = particles[i];
      if (!p.active) continue;
      ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
      ctx.globalAlpha = 1;
    }
  }

  function render() {
    var ctx = state.ctx;
    if (!ctx) return;
    var climates = normalizeClimates(state.attrs.climates);
    var warPairs = normalizeWar(state.attrs.war);
    var pactPairs = normalizePacts(state.attrs.pacts || state.attrs.pact || state.attrs.alliances);
    var selectedBiome = state.attrs.selectedBiome != null ? parseInt(state.attrs.selectedBiome, 10) : 0;
    if (isNaN(selectedBiome)) selectedBiome = 0;

    ctx.save();
    if (state.shakeUntil > state.time && !state.reducedMotion) {
      var dx = (hash2(Math.floor(state.time * 60), 1) - 0.5) * state.shakeMag * 2;
      var dy = (hash2(Math.floor(state.time * 60), 2) - 0.5) * state.shakeMag * 2;
      ctx.translate(Math.round(dx), Math.round(dy));
    }
    drawRoom(ctx);
    drawBox(ctx);
    drawBiomes(ctx, climates, selectedBiome);
    drawDividersWarPacts(ctx, warPairs, pactPairs);
    drawLandmarksAndInhabitants(ctx);
    drawKaos(ctx, state.currentMood);
    drawParticles(ctx);
    ctx.restore();

    if (state.flashUntil > state.time) {
      ctx.fillStyle = state.flashColor;
      ctx.globalAlpha = 0.18;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }
  }

  function tick(ts) {
    if (!state.running) return;
    var now = ts / 1000;
    if (!state.lastTick) state.lastTick = now;
    var dt = now - state.lastTick;
    if (dt < FRAME_MS / 1000) {
      state.rafId = requestAnimationFrame(tick);
      return;
    }
    state.lastTick = now;
    state.time += dt;
    if (!state.reducedMotion) updateParticles(Math.min(dt, 0.05));
    else for (var i = 0; i < MAX_PARTICLES; i++) particles[i].active = false;
    render();
    state.rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (state.running) return;
    state.running = true;
    state.lastTick = 0;
    state.rafId = requestAnimationFrame(tick);
    if (!state.boundVisibility) {
      state.boundVisibility = true;
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
          state.running = false;
          if (state.rafId) cancelAnimationFrame(state.rafId);
          state.rafId = 0;
        } else {
          startLoop();
        }
      });
    }
  }

  function biomeAt(x, y) {
    for (var i = 0; i < BIOMES.length; i++) {
      var r = BIOMES[i].rect;
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
    }
    return -1;
  }

  function attachTouch(canvas) {
    if (state.pointerBound) return;
    state.pointerBound = true;
    function handle(ev) {
      var now = Date.now();
      if (now - state.lastTouchTime < 180) return;
      state.lastTouchTime = now;
      try {
        var rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var cx = (ev.clientX - rect.left) * (W / rect.width);
        var cy = (ev.clientY - rect.top) * (H / rect.height);
        var idx = biomeAt(cx, cy);
        if (idx === -1) return;
        var btn = document.querySelector(".biome-chip[data-biome-idx="" + idx + ""]") || document.querySelectorAll(".biome-chip")[idx];
        if (btn) btn.click();
      } catch (e) {}
    }
    canvas.addEventListener("click", handle);
    canvas.style.touchAction = "manipulation";
    canvas.style.cursor = "pointer";
  }

  function syncSceneHost(hostEl, attrs) {
    if (!hostEl) return false;
    state.host = hostEl;
    state.reducedMotion = isReducedMotion();
    if (attrs && typeof attrs === "object") {
      var nextMood = normalizeMood(attrs.mood != null ? attrs.mood : state.attrs.mood);
      if (nextMood !== state.currentMood) {
        state.lastMood = state.currentMood;
        state.currentMood = nextMood;
        state.blinkUntil = Date.now() + BLINK_MS;
      }
      state.attrs = {
        mood: attrs.mood != null ? attrs.mood : state.attrs.mood,
        selectedBiome: attrs.selectedBiome != null ? attrs.selectedBiome : state.attrs.selectedBiome,
        climates: attrs.climates != null ? attrs.climates : state.attrs.climates,
        war: attrs.war != null ? attrs.war : state.attrs.war,
        pacts: attrs.pacts != null ? attrs.pacts : (attrs.pact != null ? attrs.pact : state.attrs.pacts),
        caprice: attrs.caprice != null ? attrs.caprice : state.attrs.caprice,
        alliances: attrs.alliances != null ? attrs.alliances : state.attrs.alliances
      };
    }
    var canvas = hostEl.querySelector("#nhw-diorama-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "nhw-diorama-canvas";
      canvas.width = W;
      canvas.height = H;
      canvas.setAttribute("width", String(W));
      canvas.setAttribute("height", String(H));
      canvas.style.width = "100%";
      canvas.style.height = "auto";
      canvas.style.display = "block";
      canvas.style.imageRendering = "pixelated";
      hostEl.appendChild(canvas);
    }
    state.canvas = canvas;
    var ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    state.ctx = ctx;
    attachTouch(canvas);
    if (!state.ready) {
      init().then(function () { render(); }).catch(function () { render(); });
    }
    render();
    startLoop();
    return true;
  }

  global.NHW_ART = {
    version: VERSION,
    init: init,
    syncSceneHost: syncSceneHost,
    triggerVfx: triggerVfx,
    drawSprite: drawSprite,
    getSpriteStyle: getSpriteStyle
  };

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () { init().catch(function () {}); });
    } else {
      setTimeout(function () { init().catch(function () {}); }, 0);
    }
  }
})(typeof window !== "undefined" ? window : this);
