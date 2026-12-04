
øÑ
ôÑnhw-diorama-skin.jsžÊ(function () { "use strict";  
  
if (window.NHW\_DIORAMA\_SKIN) { return; }  
  
var FLAG = "data-skinned";  
var LANG = ((document.documentElement && document.documentElement.lang) || "it")  
 .toLowerCase().indexOf("en") === 0 ? "en" : "it";  
  
var SPECIES = \[  
 \[\["Ghiro", "Dormouse"\], \["Lepre", "Hare"\], \["Cervo", "Deer"\], \["Lupo", "Wolf"\], \["Gufo", "Owl"\]\],  
 \[\["Suricato", "Meerkat"\], \["Gazzella", "Gazelle"\], \["Zebra", "Zebra"\], \["Iena", "Hyena"\], \["Leone", "Lion"\]\],  
 \[\["Cavalluccio", "Seahorse"\], \["Tartaruga", "Turtle"\], \["Delfino", "Dolphin"\], \["Squalo", "Shark"\], \["Orca", "Orca"\]\],  
 \[\["Marmotta", "Marmot"\], \["Stambecco", "Ibex"\], \["Aquila", "Eagle"\], \["Lince", "Lynx"\], \["Orso", "Bear"\]\],  
 \[\["Talpa", "Mole"\], \["Allodola", "Lark"\], \["Volpe", "Fox"\], \["Falco", "Hawk"\], \["Bisonte", "Bison"\]\]  
\];  
  
var LIFE\_PHASES = \[  
 { it: "Cucciolo", en: "Cub", sprite: "stage\_0" },  
 { it: "Giovane", en: "Young", sprite: "stage\_1" },  
 { it: "Adulto", en: "Adult", sprite: "stage\_2" },  
 { it: "Anziano", en: "Elder", sprite: "stage\_3" },  
 { it: "Morente", en: "Dying", sprite: "stage\_4" }  
\];  
  
var CLIMES = \[  
 { it: "Sereno", en: "Serene", re: /seren|calm/, sprite: "clim\_serene" },  
 { it: "Inquieto", en: "Restless", re: /inquiet|restless/, sprite: "clim\_unrest" },  
 { it: "In fermento", en: "In turmoil", re: /ferment|turmoil/, sprite: "clim\_turmoil" }  
\];  
  
var PACTS = \[  
 { it: "Patto fragile", en: "Fragile pact", re: /fragile/, sprite: "pact\_fragile" },  
 { it: "Tregua e scambio", en: "Truce & trade", re: /tregua|truce|scambio|trade/, sprite: "pact\_truce" },  
 { it: "Patto di sostegno", en: "Support pact", re: /sosten|support/, sprite: "pact\_support" }  
\];  
  
var ROLES = \[  
 { it: "Monarca", en: "Monarch", sprite: "role\_monarch" },  
 { it: "Profeta", en: "Prophet", sprite: "role\_prophet" },  
 { it: "Dissidente", en: "Dissident", sprite: "role\_dissident" },  
 { it: "Campione", en: "Champion", sprite: "role\_champion" }  
\];  
  
function norm(s) {  
 return String(s == null ? "" : s)  
 .toLowerCase()  
 .normalize("NFD")  
 .replace(/\[\\u0300-\\u036f\]/g, "");  
}  
  
var SPECIES\_INDEX = (function () {  
 var arr = \[\];  
 for (var b = 0; b \< SPECIES.length; b++) {  
 for (var g = 0; g \< SPECIES\[b\].length; g++) {  
 arr.push({ n: norm(SPECIES\[b\]\[g\]\[0\]), b: b, g: g + 1 });  
 if (norm(SPECIES\[b\]\[g\]\[1\]) \!== norm(SPECIES\[b\]\[g\]\[0\])) {  
 arr.push({ n: norm(SPECIES\[b\]\[g\]\[1\]), b: b, g: g + 1 });  
 }  
 }  
 }  
 arr.sort(function (a, c) { return c.n.length - a.n.length; });  
 return arr;  
})();  
  
function hash(s) {  
 var h = 2166136261;  
 for (var i = 0; i \< s.length; i++) {  
 h ^= s.charCodeAt(i);  
 h = Math.imul(h, 16777619);  
 }  
 return h \>\>\> 0;  
}  
  
function eraIndexFromText(t) {  
 var m = String(t || "").match(/\[0-5\]/);  
 var n = m ? parseInt(m\[0\], 10) : 0;  
 if (isNaN(n)) n = 0;  
 return Math.max(0, Math.min(4, n));  
}  
  
function matchSpecies(text) {  
 var t = norm(text);  
 if (\!t) return null;  
 for (var i = 0; i \< SPECIES\_INDEX.length; i++) {  
 if (t.indexOf(SPECIES\_INDEX\[i\].n) \>= 0) return SPECIES\_INDEX\[i\];  
 }  
 return null;  
}  
  
function vfx(name, payload) {  
 var art = window.NHW\_ART;  
 if (art && typeof art.triggerVfx === "function") {  
 try { art.triggerVfx(name, payload || {}); } catch (e) {}  
 }  
}  
  
function detectMoodFromDom(main) {  
 var titleEl = main && main.querySelector(".kaos-title");  
 var subEl = main && main.querySelector(".kaos-sub");  
 var txt = norm(((titleEl && titleEl.textContent) || "") + " " + ((subEl && subEl.textContent) || ""));  
 if (/dorm|sonn|sleep|nap/.test(txt)) return "sleeping";  
 if (/content|soddisfatt|felic|calm|happy/.test(txt)) return "content";  
 if (/vivac|energ|giocos|play/.test(txt)) return "lively";  
 if (/curios/.test(txt)) return "curious";  
 return "bored";  
}  
  
function detectSelectedBiome(main) {  
 if (\!main) return 0;  
 var active = main.querySelector(".biome-chip.active");  
 if (active) {  
 var idxAttr = active.getAttribute("data-biome-idx");  
 if (idxAttr \!= null && \!isNaN(parseInt(idxAttr, 10))) {  
 return Math.max(0, Math.min(4, parseInt(idxAttr, 10)));  
 }  
 var t = norm(active.textContent || "");  
 if (/sbaria|savann/.test(t)) return 1;  
 if (/baccania|ocean/.test(t)) return 2;  
 if (/roccara|montagn|mountain/.test(t)) return 3;  
 if (/arcontia|prateri|meadow/.test(t)) return 4;  
 if (/verdal|bosc|forest/.test(t)) return 0;  
 }  
 return 0;  
}  
  
function detectClimates(main) {  
 var out = \["", "", "", "", ""\];  
 if (\!main) return out;  
 var names = \["bosco", "savana", "oceano", "montagna", "prateria"\];  
 var rows = main.querySelectorAll(".map-row");  
 for (var i = 0; i \< rows.length; i++) {  
 var t = norm(rows\[i\].textContent || "");  
 for (var b = 0; b \< names.length; b++) {  
 if (t.indexOf(names\[b\]) \>= 0) {  
 out\[b\] = t;  
 }  
 }  
 }  
 return out;  
}  
  
function ensureDioramaHost(main) {  
 var stage = main.querySelector(".home-stage");  
 if (\!stage) return null;  
  
 var host = main.querySelector("\#box-scene-host");  
 if (\!host) {  
 host = document.createElement("div");  
 host.id = "box-scene-host";  
 host.setAttribute(FLAG, "1");  
 var card = stage.querySelector(".kaos-card");  
 if (card && card.parentNode === stage) {  
 stage.insertBefore(host, card);  
 } else {  
 stage.insertBefore(host, stage.firstChild);  
 }  
 }  
  
 var art = window.NHW\_ART;  
 if (art && typeof art.syncSceneHost === "function") {  
 try {  
 art.syncSceneHost(host, {  
 mood: detectMoodFromDom(main),  
 selectedBiome: detectSelectedBiome(main),  
 climates: detectClimates(main),  
 war: \[\],  
 pacts: \[\],  
 caprice: false  
 });  
 } catch (e) {}  
 }  
 return host;  
}  
  
function fallbackSprite(spriteId) {  
 var h = hash(spriteId);  
 var hue = h % 360;  
 var fg = "hsl(" + hue + ",60%,62%)";  
 var bg = "hsl(" + ((h \>\> 7) % 360) + ",45%,40%)";  
 var svg = '\<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"\>\<rect x="2" y="2" width="12" height="12" fill="' + bg + '"/\>\<rect x="5" y="5" width="6" height="6" fill="' + fg + '"/\>\</svg\>';  
 return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);  
}  
  
function paintSprite(el, targetPx) {  
 var atlas = el.dataset.spriteAtlas;  
 var id = el.dataset.spriteId;  
 if (\!id) return;  
 var boxPx = targetPx || parseInt(el.dataset.spritePx || "16", 10) || 16;  
 el.dataset.spritePx = String(boxPx);  
 el.style.width = boxPx + "px";  
 el.style.height = boxPx + "px";  
 el.style.display = "inline-block";  
 el.style.verticalAlign = "middle";  
 el.style.imageRendering = "pixelated";  
 el.style.overflow = "hidden";  
  
 var ok = false;  
 var art = window.NHW\_ART;  
 if (art && typeof art.getSpriteStyle === "function") {  
 try {  
 var st = art.getSpriteStyle(atlas, id);  
 if (st && typeof st === "object" && st.backgroundImage && st.backgroundImage \!== "none" && st.width && st.height) {  
 var scale = boxPx / Math.max(st.width, st.height);  
 var posMatch = String(st.backgroundPosition || "0px 0px").match(/(-?\[\\d.\]+)px\\s+(-?\[\\d.\]+)px/);  
 var sizeMatch = String(st.backgroundSize || "256px 256px").match(/(\[\\d.\]+)px\\s+(\[\\d.\]+)px/);  
 var ox = posMatch ? parseFloat(posMatch\[1\]) : 0;  
 var oy = posMatch ? parseFloat(posMatch\[2\]) : 0;  
 var sw = sizeMatch ? parseFloat(sizeMatch\[1\]) : 256;  
 var sh = sizeMatch ? parseFloat(sizeMatch\[2\]) : 256;  
 el.style.backgroundImage = st.backgroundImage;  
 el.style.backgroundRepeat = "no-repeat";  
 el.style.backgroundSize = (sw \* scale).toFixed(2) + "px " + (sh \* scale).toFixed(2) + "px";  
 el.style.backgroundPosition = (ox \* scale).toFixed(2) + "px " + (oy \* scale).toFixed(2) + "px";  
 ok = true;  
 }  
 } catch (e) {  
 ok = false;  
 }  
 }  
 if (\!ok) {  
 el.style.backgroundImage = 'url("' + fallbackSprite(id) + '")';  
 el.style.backgroundRepeat = "no-repeat";  
 el.style.backgroundSize = "100% 100%";  
 el.style.backgroundPosition = "center";  
 }  
}  
  
function applySprite(el, atlas, spriteId, px) {  
 el.dataset.spriteAtlas = atlas;  
 el.dataset.spriteId = spriteId;  
 paintSprite(el, px);  
}  
  
function spriteEl(atlas, spriteId, px) {  
 var s = document.createElement("span");  
 s.className = "nhw-sprite";  
 s.setAttribute("aria-hidden", "true");  
 applySprite(s, atlas, spriteId, px);  
 return s;  
}  
  
function refreshSprites() {  
 var els = document.querySelectorAll("\[data-sprite-id\]");  
 for (var i = 0; i \< els.length; i++) paintSprite(els\[i\]);  
}  
  
var artPollCount = 0;  
function watchArt() {  
 if (window.NHW\_ART && typeof window.NHW\_ART.getSpriteStyle === "function") {  
 process();  
 refreshSprites();  
 setTimeout(function () { process(); refreshSprites(); }, 600);  
 setTimeout(function () { process(); refreshSprites(); }, 2000);  
 return;  
 }  
 if (artPollCount++ \> 200) return;  
 setTimeout(watchArt, 100);  
}  
  
var CSS = \[  
 ".nhw-hidden{display:none\!important}",  
 ".nhw-sprite{flex:0 0 auto;border-radius:0\!important}",  
 ".nhw-needle-hidden{display:none\!important}",  
 ".skin-gauge-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}",  
 ".skin-tick{stroke:\#4a4f42;stroke-width:3.4;stroke-linecap:round;transition:stroke .2s ease}",  
 ".skin-tick.on{stroke:\#e8c15a}",  
 ".skin-gauge-ico{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);width:14px;height:14px;color:\#e8c15a;pointer-events:none}",  
 ".skin-gauge-ico svg{width:100%;height:100%;display:block;fill:currentColor}",  
 ".skin-pill-lbl{font-size:9px;opacity:.85;white-space:nowrap}",  
 ".skin-pill-val{font-size:10px;font-weight:900;color:\#F3EAD8;font-variant-numeric:tabular-nums;white-space:nowrap}",  
 ".skin-era-line{display:flex;align-items:center;gap:6px;font-size:10px;color:\#B5A995;margin:2px 0 4px}",  
 ".skin-news-glyph{margin-top:1px;flex:0 0 auto}",  
 ".skin-txt-sprite{margin-right:4px;flex:0 0 auto}",  
 "nav.bottom-nav .nav-tab\[aria-selected=\\"true\\"\] .nhw-sprite{filter:drop-shadow(0 0 3px rgba(232,193,90,.75))}"  
\].join("\\n");  
  
function injectCss() {  
 if (document.getElementById("nhw-diorama-skin-css")) return;  
 var st = document.createElement("style");  
 st.id = "nhw-diorama-skin-css";  
 st.textContent = CSS;  
 document.head.appendChild(st);  
}  
  
var NEEDLES = \[  
 { id: "needle-kaos", ico: "cat" },  
 { id: "needle-serenity", ico: "leaf" },  
 { id: "needle-freedom", ico: "door" },  
 { id: "needle-memory", ico: "star" }  
\];  
  
var PICTOS = {  
 cat: '\<svg viewBox="0 0 24 24" aria-hidden="true"\>\<path d="M4 10 L5.5 3 L10 7.5 L14 7.5 L18.5 3 L20 10 A8 7.5 0 1 1 4 10 Z"/\>\</svg\>',  
 leaf: '\<svg viewBox="0 0 24 24" aria-hidden="true"\>\<path d="M12 21 C6 16.5 6 8 12 3 C18 8 18 16.5 12 21 Z"/\>\</svg\>',  
 door: '\<svg viewBox="0 0 24 24" aria-hidden="true"\>\<rect x="4" y="3" width="3.4" height="18"/\>\<path d="M9.5 21 L9.5 4.5 L20 3 L20 21 Z"/\>\</svg\>',  
 star: '\<svg viewBox="0 0 24 24" aria-hidden="true"\>\<polygon points="12,2 14.9,8.6 22,9.2 16.6,13.9 18.2,21 12,17.3 5.8,21 7.4,13.9 2,9.2 9.1,8.6"/\>\</svg\>'  
};  
  
function needlePct(needle) {  
 var t = (needle && needle.style && needle.style.transform) || "";  
 var m = t.match(/rotate\\(\\s\*(-?\[\\d.\]+)\\s\*deg\\s\*\\)/);  
 var deg = m ? parseFloat(m\[1\]) : -90;  
 var pct = Math.round(((deg + 90) / 180) \* 100);  
 return Math.max(0, Math.min(100, pct));  
}  
  
function gaugeSvgMarkup() {  
 var ticks = "";  
 for (var i = 0; i \< 12; i++) {  
 var a = Math.PI \* (1 - i / 11);  
 var cx = 50, cy = 54;  
 var x1 = cx + Math.cos(a) \* 34, y1 = cy - Math.sin(a) \* 34;  
 var x2 = cx + Math.cos(a) \* 46, y2 = cy - Math.sin(a) \* 46;  
 ticks += '\<line class="skin-tick" data-tick="' + i + '" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/\>';  
 }  
 return '\<svg class="skin-gauge-svg" viewBox="0 0 100 64" preserveAspectRatio="xMidYMid meet" aria-hidden="true"\>' + ticks + '\</svg\>';  
}  
  
function updateGauge(arc) {  
 var ticks = arc.\_skinTicks;  
 var needle = arc.\_skinNeedle;  
 if (\!ticks || \!needle || \!needle.isConnected) return;  
 var pct = needlePct(needle);  
 for (var i = 0; i \< ticks.length; i++) {  
 ticks\[i\].classList.toggle("on", pct \>= Math.round(i \* 100 / (ticks.length - 1)));  
 }  
 var val = arc.querySelector(".gauge-val");  
 if (val) val.textContent = String(pct);  
}  
  
function skinGauges(header) {  
 NEEDLES.forEach(function (meta) {  
 var needle = header.querySelector("\#" + meta.id);  
 if (\!needle) return;  
 var arc = needle.closest(".gauge-arc");  
 if (\!arc || arc.getAttribute(FLAG)) return;  
 arc.setAttribute(FLAG, "1");  
 needle.classList.add("nhw-needle-hidden");  
 arc.insertAdjacentHTML("afterbegin", gaugeSvgMarkup());  
 var ico = document.createElement("span");  
 ico.className = "skin-gauge-ico";  
 ico.innerHTML = PICTOS\[meta.ico\] || "";  
 arc.appendChild(ico);  
 var val = document.createElement("div");  
 val.className = "gauge-val";  
 val.textContent = "0";  
 arc.appendChild(val);  
 arc.\_skinNeedle = needle;  
 arc.\_skinTicks = Array.prototype.slice.call(arc.querySelectorAll(".skin-tick"));  
 updateGauge(arc);  
 });  
}  
  
var PILLS = \[  
 { id: "pill-att", sprite: "res\_att" },  
 { id: "pill-sap", sprite: "res\_sap" },  
 { id: "pill-echo", sprite: "res\_echo" },  
 { id: "pill-ash", sprite: "res\_ash" }  
\];  
  
function skinPills(header) {  
 PILLS.forEach(function (meta) {  
 var pill = header.querySelector("\#" + meta.id);  
 if (\!pill) return;  
 if (pill.getAttribute(FLAG) && pill.querySelector(".skin-pill-val")) return;  
 var m = (pill.textContent || "").match(/^\\s\*(\[^\\d\]+?)\\s\*\[:\\s-\]\*\\s\*(-?\[\\d.,\]+)\\s\*$/);  
 if (\!m) return;  
 var label = m\[1\].trim();  
 var value = m\[2\];  
 pill.setAttribute(FLAG, "1");  
 pill.textContent = "";  
 pill.appendChild(spriteEl("atlas-ui", meta.sprite, 16));  
 var l = document.createElement("span");  
 l.className = "skin-pill-lbl";  
 l.textContent = label;  
 var v = document.createElement("span");  
 v.className = "skin-pill-val";  
 v.textContent = value;  
 pill.appendChild(l);  
 pill.appendChild(v);  
 });  
}  
  
function skinKaos(main) {  
 var card = main.querySelector(".kaos-card");  
 if (\!card) return;  
 var av = card.querySelector(".kaos-avatar");  
 if (av) av.classList.add("nhw-hidden");  
 if (\!card.getAttribute(FLAG)) {  
 card.setAttribute(FLAG, "1");  
 card.classList.add("frame-stone");  
 var hdrEra = document.getElementById("hdr-era");  
 if (hdrEra) {  
 var line = document.createElement("div");  
 line.className = "skin-era-line";  
 line.appendChild(spriteEl("atlas-world", "era\_" + eraIndexFromText(hdrEra.textContent), 18));  
 var span = document.createElement("span");  
 span.textContent = hdrEra.textContent.trim();  
 line.appendChild(span);  
 var title = card.querySelector(".kaos-title");  
 if (title && title.parentNode === card) title.parentNode.insertBefore(line, title.nextSibling);  
 else card.insertBefore(line, card.firstChild);  
 }  
 }  
 var vfxNames = \["pet\_kaos", "play\_kaos", "treat\_kaos"\];  
 var acts = card.querySelectorAll(".kaos-act-btn");  
 for (var i = 0; i \< acts.length; i++) {  
 (function (btn, idx) {  
 if (btn.dataset.skinVfx) return;  
 btn.dataset.skinVfx = vfxNames\[idx\] || "pet\_kaos";  
 btn.addEventListener("click", function () { vfx(btn.dataset.skinVfx); });  
 })(acts\[i\], i);  
 }  
}  
  
function skinTools(main) {  
 var stage = main.querySelector(".home-stage");  
 if (\!stage) return;  
 var grid = stage.querySelector(".tools-grid");  
 if (\!grid) return;  
 var drawer = stage.querySelector(":scope \> .hand-drawer") || stage.querySelector(".hand-drawer");  
 if (\!drawer) {  
 drawer = document.createElement("div");  
 drawer.className = "hand-drawer";  
 drawer.setAttribute(FLAG, "1");  
 var tab = document.createElement("button");  
 tab.type = "button";  
 tab.className = "hand-drawer-tab";  
 tab.innerHTML = '\<span aria-hidden="true"\>âœ‹\</span\>\<span class="hand-drawer-txt"\>\</span\>\<span class="hand-drawer-chev" aria-hidden="true"\>â–¾\</span\>';  
 tab.querySelector(".hand-drawer-txt").textContent = LANG === "en" ? "Hand Gestures" : "Gesti della Mano";  
 var scrim = document.createElement("div");  
 scrim.className = "hand-drawer-scrim";  
 var sheet = document.createElement("div");  
 sheet.className = "hand-drawer-sheet";  
 var inner = document.createElement("div");  
 inner.className = "hand-drawer-inner frame-cardboard";  
 sheet.appendChild(inner);  
 drawer.appendChild(tab);  
 drawer.appendChild(scrim);  
 drawer.appendChild(sheet);  
 tab.addEventListener("click", function () { drawer.classList.toggle("open"); });  
 scrim.addEventListener("click", function () { drawer.classList.remove("open"); });  
 var card = stage.querySelector(".kaos-card");  
 if (card && card.parentNode === stage) card.parentNode.insertBefore(drawer, card.nextSibling);  
 else stage.appendChild(drawer);  
 }  
 var inner2 = drawer.querySelector(".hand-drawer-inner");  
 if (inner2 && grid.parentNode \!== inner2) inner2.appendChild(grid);  
}  
  
function skinDice(main) {  
 var stage = main.querySelector(".home-stage");  
 if (\!stage) return;  
 var grid = stage.querySelector(".dice-grid");  
 if (\!grid) return;  
 var tray = grid.closest(".dice-tray");  
 if (\!tray) {  
 tray = document.createElement("div");  
 tray.className = "dice-tray frame-brass";  
 tray.setAttribute(FLAG, "1");  
 grid.parentNode.insertBefore(tray, grid);  
 tray.appendChild(grid);  
 }  
 var dies = grid.querySelectorAll(".die-btn, .die-cell");  
 for (var i = 0; i \< dies.length; i++) {  
 var die = dies\[i\];  
 if (die.getAttribute(FLAG)) continue;  
 die.setAttribute(FLAG, "1");  
 var spEl = die.querySelector(".die-sp");  
 var match = matchSpecies(spEl ? spEl.textContent : "");  
 var spriteId = match ? ("sp16\_" + match.b + "\_" + match.g) : "sp16\_0\_1";  
 var art = spriteEl("atlas-creatures", spriteId, 24);  
 art.classList.add("skin-die-sp");  
 die.insertBefore(art, die.firstChild);  
 var lock = spriteEl("atlas-ui", "die\_lock", 12);  
 lock.classList.add("skin-die-lock");  
 die.appendChild(lock);  
 }  
}  
  
function bindDiceVfx(main) {  
 var stage = main.querySelector(".home-stage");  
 if (\!stage) return;  
 var grid = stage.querySelector(".dice-grid");  
 if (grid && \!grid.dataset.skinVfxBound) {  
 grid.dataset.skinVfxBound = "1";  
 grid.addEventListener("click", function (e) {  
 var die = e.target.closest ? e.target.closest(".die-btn, .die-cell") : null;  
 if (die) vfx(die.classList.contains("held") ? "dice\_lock" : "dice\_roll");  
 });  
 }  
 var bars = stage.querySelectorAll(".dice-actions, .dice-bar");  
 for (var i = 0; i \< bars.length; i++) {  
 (function (bar) {  
 if (bar.dataset.skinVfxBound) return;  
 bar.dataset.skinVfxBound = "1";  
 bar.addEventListener("click", function (e) {  
 var btn = e.target.closest ? e.target.closest("button, \[role=\\"button\\"\]") : null;  
 if (\!btn) return;  
 var t = norm(btn.textContent || "");  
 if (/nasc|birth|cucc|spark/.test(t)) vfx("birth\_spark");  
 else if (/blocc|lock|tieni|hold/.test(t)) vfx("dice\_lock");  
 else vfx("dice\_roll");  
 });  
 })(bars\[i\]);  
 }  
}  
  
function skinJournal(main) {  
 var box = main.querySelector(".journal-box");  
 if (\!box) return;  
 if (\!box.getAttribute(FLAG)) {  
 box.setAttribute(FLAG, "1");  
 box.classList.add("frame-cardboard");  
 }  
 var items = box.querySelectorAll(".news-item");  
 for (var i = 0; i \< items.length; i++) {  
 var item = items\[i\];  
 if (item.getAttribute(FLAG)) continue;  
 item.setAttribute(FLAG, "1");  
 var t = norm(item.textContent || "") + " " + norm(item.className || "");  
 var spriteId = /guerra|war|battagl|battl/.test(t) ? "evt\_war" : "evt\_caprice";  
 var g = spriteEl("atlas-ui", spriteId, 14);  
 g.classList.add("skin-news-glyph");  
 item.insertBefore(g, item.firstChild);  
 }  
}  
  
function skinBanners(main) {  
 \[  
 { sel: ".war-banner", sprite: "evt\_war" },  
 { sel: ".caprice-banner", sprite: "evt\_caprice" }  
 \].forEach(function (p) {  
 var el = main.querySelector(p.sel);  
 if (\!el || el.getAttribute(FLAG)) return;  
 el.setAttribute(FLAG, "1");  
 el.classList.add("frame-brass");  
 var g = spriteEl("atlas-ui", p.sprite, 16);  
 g.classList.add("skin-news-glyph");  
 el.insertBefore(g, el.firstChild);  
 });  
}  
  
function skinSecondary(main) {  
 main.querySelectorAll(".biome-chip").forEach(function (chip, idx) {  
 if (\!chip.hasAttribute("data-biome-idx")) chip.setAttribute("data-biome-idx", String(idx));  
 if (\!chip.getAttribute(FLAG)) {  
 chip.setAttribute(FLAG, "1");  
 chip.classList.add("frame-stone");  
 }  
 });  
 main.querySelectorAll(".cand-card, .ind-chip, .cycle-card, .cyc-card, .cycle-box").forEach(function (el) {  
 if (el.getAttribute(FLAG)) return;  
 el.setAttribute(FLAG, "1");  
 el.classList.add("frame-stone");  
 });  
 main.querySelectorAll(".map-row \> \*, .pact-row \> \*, .upg-row \> \*").forEach(function (el) {  
 if (el.nodeType \!== 1 || el.getAttribute(FLAG)) return;  
 el.setAttribute(FLAG, "1");  
 el.classList.add("frame-brass");  
 });  
}  
  
function textSpriteFor(text) {  
 var t = norm(text);  
 if (\!t) return null;  
 var i, hit;  
 for (i = 0; i \< ROLES.length; i++) {  
 if (t.indexOf(norm(ROLES\[i\].it)) \>= 0 || t.indexOf(norm(ROLES\[i\].en)) \>= 0) {  
 return \["atlas-creatures", ROLES\[i\].sprite, 14\];  
 }  
 }  
 for (i = 0; i \< CLIMES.length; i++) {  
 if (CLIMES\[i\].re.test(t)) return \["atlas-ui", CLIMES\[i\].sprite, 14\];  
 }  
 for (i = 0; i \< PACTS.length; i++) {  
 if (PACTS\[i\].re.test(t)) return \["atlas-ui", PACTS\[i\].sprite, 14\];  
 }  
 for (i = 0; i \< LIFE\_PHASES.length; i++) {  
 if (t.indexOf(norm(LIFE\_PHASES\[i\].it)) \>= 0 || t.indexOf(norm(LIFE\_PHASES\[i\].en)) \>= 0) {  
 return \["atlas-ui", LIFE\_PHASES\[i\].sprite, 14\];  
 }  
 }  
 hit = t.match(/\\bera\\s\*(\[0-4\])\\b/);  
 if (hit) return \["atlas-world", "era\_" + hit\[1\], 16\];  
 return null;  
}  
  
function injectTextSprites(main) {  
 var zones = main.querySelectorAll(  
 ".biome-strip, .cands-grid, .chips-wrap, .map-row, .pact-row, .upg-row, " +  
 ".cycle-card, .cyc-card, .cycle-box, \[class\*=\\"cycle\\"\], \[class\*=\\"cyc-\\"\]"  
 );  
 zones.forEach(function (zone) {  
 var els = zone.querySelectorAll("span, div, p, h3, h4, h5, li, strong, b, em");  
 for (var i = els.length - 1; i \>= 0; i--) {  
 var el = els\[i\];  
 if (el.hasAttribute("data-skin-txt") || el.querySelector("\[data-skin-txt\]")) continue;  
 var t = (el.textContent || "").trim();  
 if (\!t || t.length \> 48) continue;  
 var hit = textSpriteFor(t);  
 if (hit) {  
 el.setAttribute("data-skin-txt", "1");  
 var s = spriteEl(hit\[0\], hit\[1\], hit\[2\]);  
 s.classList.add("skin-txt-sprite");  
 el.insertBefore(s, el.firstChild);  
 }  
 }  
 });  
}  
  
function skinNav() {  
 var map = {  
 "tab-kaos": "tab\_kaos",  
 "tab-bioma": "tab\_bioma",  
 "tab-mappa": "tab\_mappa",  
 "tab-sviluppo": "tab\_sviluppo",  
 "tab-opzioni": "tab\_opzioni"  
 };  
 Object.keys(map).forEach(function (id) {  
 var tab = document.getElementById(id);  
 if (\!tab || tab.getAttribute(FLAG)) return;  
 tab.setAttribute(FLAG, "1");  
 var ico = spriteEl("atlas-ui", map\[id\], 20);  
 ico.classList.add("skin-tab-ico");  
 tab.insertBefore(ico, tab.firstChild);  
 });  
}  
  
function safe(fn, arg) {  
 try { fn(arg); } catch (e) {}  
}  
  
function process() {  
 var hdr = document.querySelector("header.app-hdr");  
 if (hdr) {  
 safe(skinGauges, hdr);  
 safe(skinPills, hdr);  
 }  
 var main = document.getElementById("app-main");  
 if (main) {  
 safe(ensureDioramaHost, main);  
 safe(skinKaos, main);  
 safe(skinTools, main);  
 safe(skinDice, main);  
 safe(bindDiceVfx, main);  
 safe(skinJournal, main);  
 safe(skinBanners, main);  
 safe(skinSecondary, main);  
 safe(injectTextSprites, main);  
 }  
 safe(skinNav, null);  
}  
  
var processTimer = null;  
function scheduleProcess() {  
 if (processTimer) return;  
 processTimer = setTimeout(function () {  
 processTimer = null;  
 process();  
 }, 120);  
}  
  
var gaugePending = false;  
function scheduleGaugeUpdate() {  
 if (gaugePending) return;  
 gaugePending = true;  
 requestAnimationFrame(function () {  
 gaugePending = false;  
 document.querySelectorAll(".gauge-arc").forEach(function (arc) {  
 if (arc.\_skinTicks) safe(updateGauge, arc);  
 });  
 });  
}  
  
function boot() {  
 injectCss();  
 process();  
  
 var hdr = document.querySelector("header.app-hdr");  
 var main = document.getElementById("app-main");  
 var nav = document.querySelector("nav.bottom-nav");  
  
 var mo = new MutationObserver(scheduleProcess);  
 var opts = { childList: true, subtree: true };  
 if (hdr) mo.observe(hdr, opts);  
 if (main) mo.observe(main, opts);  
 if (nav) mo.observe(nav, opts);  
  
 if (hdr) {  
 var ao = new MutationObserver(function (muts) {  
 for (var i = 0; i \< muts.length; i++) {  
 var tg = muts\[i\].target;  
 if (tg && tg.id && tg.id.indexOf("needle-") === 0) {  
 scheduleGaugeUpdate();  
 break;  
 }  
 }  
 });  
 ao.observe(hdr, { attributes: true, attributeFilter: \["style"\], subtree: true });  
 }  
  
 watchArt();  
}  
  
if (document.readyState === "loading") {  
 document.addEventListener("DOMContentLoaded", boot);  
} else {  
 boot();  
}  
  
window.NHW\_DIORAMA\_SKIN = {  
 version: "1.0.1",  
 refresh: process,  
 refreshSprites: refreshSprites  
};  
})();"Bhttps://drive.google.com/open?id=1oTDhYTkAlV_RAo6p2aEihqJABcSqzZuf*#
!1oTDhYTkAlV_RAo6p2aEihqJABcSqzZuf2text/javascriptr ‚ ²¿…žÊ(function () { "use strict";  
  
if (window.NHW\_DIORAMA\_SKIN) { return; }  
  
var FLAG = "data-skinned";  
var LANG = ((document.documentElement && document.documentElement.lang) || "it")  
 .toLowerCase().indexOf("en") === 0 ? "en" : "it";  
  
var SPECIES = \[  
 \[\["Ghiro", "Dormouse"\], \["Lepre", "Hare"\], \["Cervo", "Deer"\], \["Lupo", "Wolf"\], \["Gufo", "Owl"\]\],  
 \[\["Suricato", "Meerkat"\], \["Gazzella", "Gazelle"\], \["Zebra", "Zebra"\], \["Iena", "Hyena"\], \["Leone", "Lion"\]\],  
 \[\["Cavalluccio", "Seahorse"\], \["Tartaruga", "Turtle"\], \["Delfino", "Dolphin"\], \["Squalo", "Shark"\], \["Orca", "Orca"\]\],  
 \[\["Marmotta", "Marmot"\], \["Stambecco", "Ibex"\], \["Aquila", "Eagle"\], \["Lince", "Lynx"\], \["Orso", "Bear"\]\],  
 \[\["Talpa", "Mole"\], \["Allodola", "Lark"\], \["Volpe", "Fox"\], \["Falco", "Hawk"\], \["Bisonte", "Bison"\]\]  
\];  
  
var LIFE\_PHASES = \[  
 { it: "Cucciolo", en: "Cub", sprite: "stage\_0" },  
 { it: "Giovane", en: "Young", sprite: "stage\_1" },  
 { it: "Adulto", en: "Adult", sprite: "stage\_2" },  
 { it: "Anziano", en: "Elder", sprite: "stage\_3" },  
 { it: "Morente", en: "Dying", sprite: "stage\_4" }  
\];  
  
var CLIMES = \[  
 { it: "Sereno", en: "Serene", re: /seren|calm/, sprite: "clim\_serene" },  
 { it: "Inquieto", en: "Restless", re: /inquiet|restless/, sprite: "clim\_unrest" },  
 { it: "In fermento", en: "In turmoil", re: /ferment|turmoil/, sprite: "clim\_turmoil" }  
\];  
  
var PACTS = \[  
 { it: "Patto fragile", en: "Fragile pact", re: /fragile/, sprite: "pact\_fragile" },  
 { it: "Tregua e scambio", en: "Truce & trade", re: /tregua|truce|scambio|trade/, sprite: "pact\_truce" },  
 { it: "Patto di sostegno", en: "Support pact", re: /sosten|support/, sprite: "pact\_support" }  
\];  
  
var ROLES = \[  
 { it: "Monarca", en: "Monarch", sprite: "role\_monarch" },  
 { it: "Profeta", en: "Prophet", sprite: "role\_prophet" },  
 { it: "Dissidente", en: "Dissident", sprite: "role\_dissident" },  
 { it: "Campione", en: "Champion", sprite: "role\_champion" }  
\];  
  
function norm(s) {  
 return String(s == null ? "" : s)  
 .toLowerCase()  
 .normalize("NFD")  
 .replace(/\[\\u0300-\\u036f\]/g, "");  
}  
  
var SPECIES\_INDEX = (function () {  
 var arr = \[\];  
 for (var b = 0; b \< SPECIES.length; b++) {  
 for (var g = 0; g \< SPECIES\[b\].length; g++) {  
 arr.push({ n: norm(SPECIES\[b\]\[g\]\[0\]), b: b, g: g + 1 });  
 if (norm(SPECIES\[b\]\[g\]\[1\]) \!== norm(SPECIES\[b\]\[g\]\[0\])) {  
 arr.push({ n: norm(SPECIES\[b\]\[g\]\[1\]), b: b, g: g + 1 });  
 }  
 }  
 }  
 arr.sort(function (a, c) { return c.n.length - a.n.length; });  
 return arr;  
})();  
  
function hash(s) {  
 var h = 2166136261;  
 for (var i = 0; i \< s.length; i++) {  
 h ^= s.charCodeAt(i);  
 h = Math.imul(h, 16777619);  
 }  
 return h \>\>\> 0;  
}  
  
function eraIndexFromText(t) {  
 var m = String(t || "").match(/\[0-5\]/);  
 var n = m ? parseInt(m\[0\], 10) : 0;  
 if (isNaN(n)) n = 0;  
 return Math.max(0, Math.min(4, n));  
}  
  
function matchSpecies(text) {  
 var t = norm(text);  
 if (\!t) return null;  
 for (var i = 0; i \< SPECIES\_INDEX.length; i++) {  
 if (t.indexOf(SPECIES\_INDEX\[i\].n) \>= 0) return SPECIES\_INDEX\[i\];  
 }  
 return null;  
}  
  
function vfx(name, payload) {  
 var art = window.NHW\_ART;  
 if (art && typeof art.triggerVfx === "function") {  
 try { art.triggerVfx(name, payload || {}); } catch (e) {}  
 }  
}  
  
function detectMoodFromDom(main) {  
 var titleEl = main && main.querySelector(".kaos-title");  
 var subEl = main && main.querySelector(".kaos-sub");  
 var txt = norm(((titleEl && titleEl.textContent) || "") + " " + ((subEl && subEl.textContent) || ""));  
 if (/dorm|sonn|sleep|nap/.test(txt)) return "sleeping";  
 if (/content|soddisfatt|felic|calm|happy/.test(txt)) return "content";  
 if (/vivac|energ|giocos|play/.test(txt)) return "lively";  
 if (/curios/.test(txt)) return "curious";  
 return "bored";  
}  
  
function detectSelectedBiome(main) {  
 if (\!main) return 0;  
 var active = main.querySelector(".biome-chip.active");  
 if (active) {  
 var idxAttr = active.getAttribute("data-biome-idx");  
 if (idxAttr \!= null && \!isNaN(parseInt(idxAttr, 10))) {  
 return Math.max(0, Math.min(4, parseInt(idxAttr, 10)));  
 }  
 var t = norm(active.textContent || "");  
 if (/sbaria|savann/.test(t)) return 1;  
 if (/baccania|ocean/.test(t)) return 2;  
 if (/roccara|montagn|mountain/.test(t)) return 3;  
 if (/arcontia|prateri|meadow/.test(t)) return 4;  
 if (/verdal|bosc|forest/.test(t)) return 0;  
 }  
 return 0;  
}  
  
function detectClimates(main) {  
 var out = \["", "", "", "", ""\];  
 if (\!main) return out;  
 var names = \["bosco", "savana", "oceano", "montagna", "prateria"\];  
 var rows = main.querySelectorAll(".map-row");  
 for (var i = 0; i \< rows.length; i++) {  
 var t = norm(rows\[i\].textContent || "");  
 for (var b = 0; b \< names.length; b++) {  
 if (t.indexOf(names\[b\]) \>= 0) {  
 out\[b\] = t;  
 }  
 }  
 }  
 return out;  
}  
  
function ensureDioramaHost(main) {  
 var stage = main.querySelector(".home-stage");  
 if (\!stage) return null;  
  
 var host = main.querySelector("\#box-scene-host");  
 if (\!host) {  
 host = document.createElement("div");  
 host.id = "box-scene-host";  
 host.setAttribute(FLAG, "1");  
 var card = stage.querySelector(".kaos-card");  
 if (card && card.parentNode === stage) {  
 stage.insertBefore(host, card);  
 } else {  
 stage.insertBefore(host, stage.firstChild);  
 }  
 }  
  
 var art = window.NHW\_ART;  
 if (art && typeof art.syncSceneHost === "function") {  
 try {  
 art.syncSceneHost(host, {  
 mood: detectMoodFromDom(main),  
 selectedBiome: detectSelectedBiome(main),  
 climates: detectClimates(main),  
 war: \[\],  
 pacts: \[\],  
 caprice: false  
 });  
 } catch (e) {}  
 }  
 return host;  
}  
  
function fallbackSprite(spriteId) {  
 var h = hash(spriteId);  
 var hue = h % 360;  
 var fg = "hsl(" + hue + ",60%,62%)";  
 var bg = "hsl(" + ((h \>\> 7) % 360) + ",45%,40%)";  
 var svg = '\<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"\>\<rect x="2" y="2" width="12" height="12" fill="' + bg + '"/\>\<rect x="5" y="5" width="6" height="6" fill="' + fg + '"/\>\</svg\>';  
 return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);  
}  
  
function paintSprite(el, targetPx) {  
 var atlas = el.dataset.spriteAtlas;  
 var id = el.dataset.spriteId;  
 if (\!id) return;  
 var boxPx = targetPx || parseInt(el.dataset.spritePx || "16", 10) || 16;  
 el.dataset.spritePx = String(boxPx);  
 el.style.width = boxPx + "px";  
 el.style.height = boxPx + "px";  
 el.style.display = "inline-block";  
 el.style.verticalAlign = "middle";  
 el.style.imageRendering = "pixelated";  
 el.style.overflow = "hidden";  
  
 var ok = false;  
 var art = window.NHW\_ART;  
 if (art && typeof art.getSpriteStyle === "function") {  
 try {  
 var st = art.getSpriteStyle(atlas, id);  
 if (st && typeof st === "object" && st.backgroundImage && st.backgroundImage \!== "none" && st.width && st.height) {  
 var scale = boxPx / Math.max(st.width, st.height);  
 var posMatch = String(st.backgroundPosition || "0px 0px").match(/(-?\[\\d.\]+)px\\s+(-?\[\\d.\]+)px/);  
 var sizeMatch = String(st.backgroundSize || "256px 256px").match(/(\[\\d.\]+)px\\s+(\[\\d.\]+)px/);  
 var ox = posMatch ? parseFloat(posMatch\[1\]) : 0;  
 var oy = posMatch ? parseFloat(posMatch\[2\]) : 0;  
 var sw = sizeMatch ? parseFloat(sizeMatch\[1\]) : 256;  
 var sh = sizeMatch ? parseFloat(sizeMatch\[2\]) : 256;  
 el.style.backgroundImage = st.backgroundImage;  
 el.style.backgroundRepeat = "no-repeat";  
 el.style.backgroundSize = (sw \* scale).toFixed(2) + "px " + (sh \* scale).toFixed(2) + "px";  
 el.style.backgroundPosition = (ox \* scale).toFixed(2) + "px " + (oy \* scale).toFixed(2) + "px";  
 ok = true;  
 }  
 } catch (e) {  
 ok = false;  
 }  
 }  
 if (\!ok) {  
 el.style.backgroundImage = 'url("' + fallbackSprite(id) + '")';  
 el.style.backgroundRepeat = "no-repeat";  
 el.style.backgroundSize = "100% 100%";  
 el.style.backgroundPosition = "center";  
 }  
}  
  
function applySprite(el, atlas, spriteId, px) {  
 el.dataset.spriteAtlas = atlas;  
 el.dataset.spriteId = spriteId;  
 paintSprite(el, px);  
}  
  
function spriteEl(atlas, spriteId, px) {  
 var s = document.createElement("span");  
 s.className = "nhw-sprite";  
 s.setAttribute("aria-hidden", "true");  
 applySprite(s, atlas, spriteId, px);  
 return s;  
}  
  
function refreshSprites() {  
 var els = document.querySelectorAll("\[data-sprite-id\]");  
 for (var i = 0; i \< els.length; i++) paintSprite(els\[i\]);  
}  
  
var artPollCount = 0;  
function watchArt() {  
 if (window.NHW\_ART && typeof window.NHW\_ART.getSpriteStyle === "function") {  
 process();  
 refreshSprites();  
 setTimeout(function () { process(); refreshSprites(); }, 600);  
 setTimeout(function () { process(); refreshSprites(); }, 2000);  
 return;  
 }  
 if (artPollCount++ \> 200) return;  
 setTimeout(watchArt, 100);  
}  
  
var CSS = \[  
 ".nhw-hidden{display:none\!important}",  
 ".nhw-sprite{flex:0 0 auto;border-radius:0\!important}",  
 ".nhw-needle-hidden{display:none\!important}",  
 ".skin-gauge-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}",  
 ".skin-tick{stroke:\#4a4f42;stroke-width:3.4;stroke-linecap:round;transition:stroke .2s ease}",  
 ".skin-tick.on{stroke:\#e8c15a}",  
 ".skin-gauge-ico{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);width:14px;height:14px;color:\#e8c15a;pointer-events:none}",  
 ".skin-gauge-ico svg{width:100%;height:100%;display:block;fill:currentColor}",  
 ".skin-pill-lbl{font-size:9px;opacity:.85;white-space:nowrap}",  
 ".skin-pill-val{font-size:10px;font-weight:900;color:\#F3EAD8;font-variant-numeric:tabular-nums;white-space:nowrap}",  
 ".skin-era-line{display:flex;align-items:center;gap:6px;font-size:10px;color:\#B5A995;margin:2px 0 4px}",  
 ".skin-news-glyph{margin-top:1px;flex:0 0 auto}",  
 ".skin-txt-sprite{margin-right:4px;flex:0 0 auto}",  
 "nav.bottom-nav .nav-tab\[aria-selected=\\"true\\"\] .nhw-sprite{filter:drop-shadow(0 0 3px rgba(232,193,90,.75))}"  
\].join("\\n");  
  
function injectCss() {  
 if (document.getElementById("nhw-diorama-skin-css")) return;  
 var st = document.createElement("style");  
 st.id = "nhw-diorama-skin-css";  
 st.textContent = CSS;  
 document.head.appendChild(st);  
}  
  
var NEEDLES = \[  
 { id: "needle-kaos", ico: "cat" },  
 { id: "needle-serenity", ico: "leaf" },  
 { id: "needle-freedom", ico: "door" },  
 { id: "needle-memory", ico: "star" }  
\];  
  
var PICTOS = {  
 cat: '\<svg viewBox="0 0 24 24" aria-hidden="true"\>\<path d="M4 10 L5.5 3 L10 7.5 L14 7.5 L18.5 3 L20 10 A8 7.5 0 1 1 4 10 Z"/\>\</svg\>',  
 leaf: '\<svg viewBox="0 0 24 24" aria-hidden="true"\>\<path d="M12 21 C6 16.5 6 8 12 3 C18 8 18 16.5 12 21 Z"/\>\</svg\>',  
 door: '\<svg viewBox="0 0 24 24" aria-hidden="true"\>\<rect x="4" y="3" width="3.4" height="18"/\>\<path d="M9.5 21 L9.5 4.5 L20 3 L20 21 Z"/\>\</svg\>',  
 star: '\<svg viewBox="0 0 24 24" aria-hidden="true"\>\<polygon points="12,2 14.9,8.6 22,9.2 16.6,13.9 18.2,21 12,17.3 5.8,21 7.4,13.9 2,9.2 9.1,8.6"/\>\</svg\>'  
};  
  
function needlePct(needle) {  
 var t = (needle && needle.style && needle.style.transform) || "";  
 var m = t.match(/rotate\\(\\s\*(-?\[\\d.\]+)\\s\*deg\\s\*\\)/);  
 var deg = m ? parseFloat(m\[1\]) : -90;  
 var pct = Math.round(((deg + 90) / 180) \* 100);  
 return Math.max(0, Math.min(100, pct));  
}  
  
function gaugeSvgMarkup() {  
 var ticks = "";  
 for (var i = 0; i \< 12; i++) {  
 var a = Math.PI \* (1 - i / 11);  
 var cx = 50, cy = 54;  
 var x1 = cx + Math.cos(a) \* 34, y1 = cy - Math.sin(a) \* 34;  
 var x2 = cx + Math.cos(a) \* 46, y2 = cy - Math.sin(a) \* 46;  
 ticks += '\<line class="skin-tick" data-tick="' + i + '" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/\>';  
 }  
 return '\<svg class="skin-gauge-svg" viewBox="0 0 100 64" preserveAspectRatio="xMidYMid meet" aria-hidden="true"\>' + ticks + '\</svg\>';  
}  
  
function updateGauge(arc) {  
 var ticks = arc.\_skinTicks;  
 var needle = arc.\_skinNeedle;  
 if (\!ticks || \!needle || \!needle.isConnected) return;  
 var pct = needlePct(needle);  
 for (var i = 0; i \< ticks.length; i++) {  
 ticks\[i\].classList.toggle("on", pct \>= Math.round(i \* 100 / (ticks.length - 1)));  
 }  
 var val = arc.querySelector(".gauge-val");  
 if (val) val.textContent = String(pct);  
}  
  
function skinGauges(header) {  
 NEEDLES.forEach(function (meta) {  
 var needle = header.querySelector("\#" + meta.id);  
 if (\!needle) return;  
 var arc = needle.closest(".gauge-arc");  
 if (\!arc || arc.getAttribute(FLAG)) return;  
 arc.setAttribute(FLAG, "1");  
 needle.classList.add("nhw-needle-hidden");  
 arc.insertAdjacentHTML("afterbegin", gaugeSvgMarkup());  
 var ico = document.createElement("span");  
 ico.className = "skin-gauge-ico";  
 ico.innerHTML = PICTOS\[meta.ico\] || "";  
 arc.appendChild(ico);  
 var val = document.createElement("div");  
 val.className = "gauge-val";  
 val.textContent = "0";  
 arc.appendChild(val);  
 arc.\_skinNeedle = needle;  
 arc.\_skinTicks = Array.prototype.slice.call(arc.querySelectorAll(".skin-tick"));  
 updateGauge(arc);  
 });  
}  
  
var PILLS = \[  
 { id: "pill-att", sprite: "res\_att" },  
 { id: "pill-sap", sprite: "res\_sap" },  
 { id: "pill-echo", sprite: "res\_echo" },  
 { id: "pill-ash", sprite: "res\_ash" }  
\];  
  
function skinPills(header) {  
 PILLS.forEach(function (meta) {  
 var pill = header.querySelector("\#" + meta.id);  
 if (\!pill) return;  
 if (pill.getAttribute(FLAG) && pill.querySelector(".skin-pill-val")) return;  
 var m = (pill.textContent || "").match(/^\\s\*(\[^\\d\]+?)\\s\*\[:\\s-\]\*\\s\*(-?\[\\d.,\]+)\\s\*$/);  
 if (\!m) return;  
 var label = m\[1\].trim();  
 var value = m\[2\];  
 pill.setAttribute(FLAG, "1");  
 pill.textContent = "";  
 pill.appendChild(spriteEl("atlas-ui", meta.sprite, 16));  
 var l = document.createElement("span");  
 l.className = "skin-pill-lbl";  
 l.textContent = label;  
 var v = document.createElement("span");  
 v.className = "skin-pill-val";  
 v.textContent = value;  
 pill.appendChild(l);  
 pill.appendChild(v);  
 });  
}  
  
function skinKaos(main) {  
 var card = main.querySelector(".kaos-card");  
 if (\!card) return;  
 var av = card.querySelector(".kaos-avatar");  
 if (av) av.classList.add("nhw-hidden");  
 if (\!card.getAttribute(FLAG)) {  
 card.setAttribute(FLAG, "1");  
 card.classList.add("frame-stone");  
 var hdrEra = document.getElementById("hdr-era");  
 if (hdrEra) {  
 var line = document.createElement("div");  
 line.className = "skin-era-line";  
 line.appendChild(spriteEl("atlas-world", "era\_" + eraIndexFromText(hdrEra.textContent), 18));  
 var span = document.createElement("span");  
 span.textContent = hdrEra.textContent.trim();  
 line.appendChild(span);  
 var title = card.querySelector(".kaos-title");  
 if (title && title.parentNode === card) title.parentNode.insertBefore(line, title.nextSibling);  
 else card.insertBefore(line, card.firstChild);  
 }  
 }  
 var vfxNames = \["pet\_kaos", "play\_kaos", "treat\_kaos"\];  
 var acts = card.querySelectorAll(".kaos-act-btn");  
 for (var i = 0; i \< acts.length; i++) {  
 (function (btn, idx) {  
 if (btn.dataset.skinVfx) return;  
 btn.dataset.skinVfx = vfxNames\[idx\] || "pet\_kaos";  
 btn.addEventListener("click", function () { vfx(btn.dataset.skinVfx); });  
 })(acts\[i\], i);  
 }  
}  
  
function skinTools(main) {  
 var stage = main.querySelector(".home-stage");  
 if (\!stage) return;  
 var grid = stage.querySelector(".tools-grid");  
 if (\!grid) return;  
 var drawer = stage.querySelector(":scope \> .hand-drawer") || stage.querySelector(".hand-drawer");  
 if (\!drawer) {  
 drawer = document.createElement("div");  
 drawer.className = "hand-drawer";  
 drawer.setAttribute(FLAG, "1");  
 var tab = document.createElement("button");  
 tab.type = "button";  
 tab.className = "hand-drawer-tab";  
 tab.innerHTML = '\<span aria-hidden="true"\>âœ‹\</span\>\<span class="hand-drawer-txt"\>\</span\>\<span class="hand-drawer-chev" aria-hidden="true"\>â–¾\</span\>';  
 tab.querySelector(".hand-drawer-txt").textContent = LANG === "en" ? "Hand Gestures" : "Gesti della Mano";  
 var scrim = document.createElement("div");  
 scrim.className = "hand-drawer-scrim";  
 var sheet = document.createElement("div");  
 sheet.className = "hand-drawer-sheet";  
 var inner = document.createElement("div");  
 inner.className = "hand-drawer-inner frame-cardboard";  
 sheet.appendChild(inner);  
 drawer.appendChild(tab);  
 drawer.appendChild(scrim);  
 drawer.appendChild(sheet);  
 tab.addEventListener("click", function () { drawer.classList.toggle("open"); });  
 scrim.addEventListener("click", function () { drawer.classList.remove("open"); });  
 var card = stage.querySelector(".kaos-card");  
 if (card && card.parentNode === stage) card.parentNode.insertBefore(drawer, card.nextSibling);  
 else stage.appendChild(drawer);  
 }  
 var inner2 = drawer.querySelector(".hand-drawer-inner");  
 if (inner2 && grid.parentNode \!== inner2) inner2.appendChild(grid);  
}  
  
function skinDice(main) {  
 var stage = main.querySelector(".home-stage");  
 if (\!stage) return;  
 var grid = stage.querySelector(".dice-grid");  
 if (\!grid) return;  
 var tray = grid.closest(".dice-tray");  
 if (\!tray) {  
 tray = document.createElement("div");  
 tray.className = "dice-tray frame-brass";  
 tray.setAttribute(FLAG, "1");  
 grid.parentNode.insertBefore(tray, grid);  
 tray.appendChild(grid);  
 }  
 var dies = grid.querySelectorAll(".die-btn, .die-cell");  
 for (var i = 0; i \< dies.length; i++) {  
 var die = dies\[i\];  
 if (die.getAttribute(FLAG)) continue;  
 die.setAttribute(FLAG, "1");  
 var spEl = die.querySelector(".die-sp");  
 var match = matchSpecies(spEl ? spEl.textContent : "");  
 var spriteId = match ? ("sp16\_" + match.b + "\_" + match.g) : "sp16\_0\_1";  
 var art = spriteEl("atlas-creatures", spriteId, 24);  
 art.classList.add("skin-die-sp");  
 die.insertBefore(art, die.firstChild);  
 var lock = spriteEl("atlas-ui", "die\_lock", 12);  
 lock.classList.add("skin-die-lock");  
 die.appendChild(lock);  
 }  
}  
  
function bindDiceVfx(main) {  
 var stage = main.querySelector(".home-stage");  
 if (\!stage) return;  
 var grid = stage.querySelector(".dice-grid");  
 if (grid && \!grid.dataset.skinVfxBound) {  
 grid.dataset.skinVfxBound = "1";  
 grid.addEventListener("click", function (e) {  
 var die = e.target.closest ? e.target.closest(".die-btn, .die-cell") : null;  
 if (die) vfx(die.classList.contains("held") ? "dice\_lock" : "dice\_roll");  
 });  
 }  
 var bars = stage.querySelectorAll(".dice-actions, .dice-bar");  
 for (var i = 0; i \< bars.length; i++) {  
 (function (bar) {  
 if (bar.dataset.skinVfxBound) return;  
 bar.dataset.skinVfxBound = "1";  
 bar.addEventListener("click", function (e) {  
 var btn = e.target.closest ? e.target.closest("button, \[role=\\"button\\"\]") : null;  
 if (\!btn) return;  
 var t = norm(btn.textContent || "");  
 if (/nasc|birth|cucc|spark/.test(t)) vfx("birth\_spark");  
 else if (/blocc|lock|tieni|hold/.test(t)) vfx("dice\_lock");  
 else vfx("dice\_roll");  
 });  
 })(bars\[i\]);  
 }  
}  
  
function skinJournal(main) {  
 var box = main.querySelector(".journal-box");  
 if (\!box) return;  
 if (\!box.getAttribute(FLAG)) {  
 box.setAttribute(FLAG, "1");  
 box.classList.add("frame-cardboard");  
 }  
 var items = box.querySelectorAll(".news-item");  
 for (var i = 0; i \< items.length; i++) {  
 var item = items\[i\];  
 if (item.getAttribute(FLAG)) continue;  
 item.setAttribute(FLAG, "1");  
 var t = norm(item.textContent || "") + " " + norm(item.className || "");  
 var spriteId = /guerra|war|battagl|battl/.test(t) ? "evt\_war" : "evt\_caprice";  
 var g = spriteEl("atlas-ui", spriteId, 14);  
 g.classList.add("skin-news-glyph");  
 item.insertBefore(g, item.firstChild);  
 }  
}  
  
function skinBanners(main) {  
 \[  
 { sel: ".war-banner", sprite: "evt\_war" },  
 { sel: ".caprice-banner", sprite: "evt\_caprice" }  
 \].forEach(function (p) {  
 var el = main.querySelector(p.sel);  
 if (\!el || el.getAttribute(FLAG)) return;  
 el.setAttribute(FLAG, "1");  
 el.classList.add("frame-brass");  
 var g = spriteEl("atlas-ui", p.sprite, 16);  
 g.classList.add("skin-news-glyph");  
 el.insertBefore(g, el.firstChild);  
 });  
}  
  
function skinSecondary(main) {  
 main.querySelectorAll(".biome-chip").forEach(function (chip, idx) {  
 if (\!chip.hasAttribute("data-biome-idx")) chip.setAttribute("data-biome-idx", String(idx));  
 if (\!chip.getAttribute(FLAG)) {  
 chip.setAttribute(FLAG, "1");  
 chip.classList.add("frame-stone");  
 }  
 });  
 main.querySelectorAll(".cand-card, .ind-chip, .cycle-card, .cyc-card, .cycle-box").forEach(function (el) {  
 if (el.getAttribute(FLAG)) return;  
 el.setAttribute(FLAG, "1");  
 el.classList.add("frame-stone");  
 });  
 main.querySelectorAll(".map-row \> \*, .pact-row \> \*, .upg-row \> \*").forEach(function (el) {  
 if (el.nodeType \!== 1 || el.getAttribute(FLAG)) return;  
 el.setAttribute(FLAG, "1");  
 el.classList.add("frame-brass");  
 });  
}  
  
function textSpriteFor(text) {  
 var t = norm(text);  
 if (\!t) return null;  
 var i, hit;  
 for (i = 0; i \< ROLES.length; i++) {  
 if (t.indexOf(norm(ROLES\[i\].it)) \>= 0 || t.indexOf(norm(ROLES\[i\].en)) \>= 0) {  
 return \["atlas-creatures", ROLES\[i\].sprite, 14\];  
 }  
 }  
 for (i = 0; i \< CLIMES.length; i++) {  
 if (CLIMES\[i\].re.test(t)) return \["atlas-ui", CLIMES\[i\].sprite, 14\];  
 }  
 for (i = 0; i \< PACTS.length; i++) {  
 if (PACTS\[i\].re.test(t)) return \["atlas-ui", PACTS\[i\].sprite, 14\];  
 }  
 for (i = 0; i \< LIFE\_PHASES.length; i++) {  
 if (t.indexOf(norm(LIFE\_PHASES\[i\].it)) \>= 0 || t.indexOf(norm(LIFE\_PHASES\[i\].en)) \>= 0) {  
 return \["atlas-ui", LIFE\_PHASES\[i\].sprite, 14\];  
 }  
 }  
 hit = t.match(/\\bera\\s\*(\[0-4\])\\b/);  
 if (hit) return \["atlas-world", "era\_" + hit\[1\], 16\];  
 return null;  
}  
  
function injectTextSprites(main) {  
 var zones = main.querySelectorAll(  
 ".biome-strip, .cands-grid, .chips-wrap, .map-row, .pact-row, .upg-row, " +  
 ".cycle-card, .cyc-card, .cycle-box, \[class\*=\\"cycle\\"\], \[class\*=\\"cyc-\\"\]"  
 );  
 zones.forEach(function (zone) {  
 var els = zone.querySelectorAll("span, div, p, h3, h4, h5, li, strong, b, em");  
 for (var i = els.length - 1; i \>= 0; i--) {  
 var el = els\[i\];  
 if (el.hasAttribute("data-skin-txt") || el.querySelector("\[data-skin-txt\]")) continue;  
 var t = (el.textContent || "").trim();  
 if (\!t || t.length \> 48) continue;  
 var hit = textSpriteFor(t);  
 if (hit) {  
 el.setAttribute("data-skin-txt", "1");  
 var s = spriteEl(hit\[0\], hit\[1\], hit\[2\]);  
 s.classList.add("skin-txt-sprite");  
 el.insertBefore(s, el.firstChild);  
 }  
 }  
 });  
}  
  
function skinNav() {  
 var map = {  
 "tab-kaos": "tab\_kaos",  
 "tab-bioma": "tab\_bioma",  
 "tab-mappa": "tab\_mappa",  
 "tab-sviluppo": "tab\_sviluppo",  
 "tab-opzioni": "tab\_opzioni"  
 };  
 Object.keys(map).forEach(function (id) {  
 var tab = document.getElementById(id);  
 if (\!tab || tab.getAttribute(FLAG)) return;  
 tab.setAttribute(FLAG, "1");  
 var ico = spriteEl("atlas-ui", map\[id\], 20);  
 ico.classList.add("skin-tab-ico");  
 tab.insertBefore(ico, tab.firstChild);  
 });  
}  
  
function safe(fn, arg) {  
 try { fn(arg); } catch (e) {}  
}  
  
function process() {  
 var hdr = document.querySelector("header.app-hdr");  
 if (hdr) {  
 safe(skinGauges, hdr);  
 safe(skinPills, hdr);  
 }  
 var main = document.getElementById("app-main");  
 if (main) {  
 safe(ensureDioramaHost, main);  
 safe(skinKaos, main);  
 safe(skinTools, main);  
 safe(skinDice, main);  
 safe(bindDiceVfx, main);  
 safe(skinJournal, main);  
 safe(skinBanners, main);  
 safe(skinSecondary, main);  
 safe(injectTextSprites, main);  
 }  
 safe(skinNav, null);  
}  
  
var processTimer = null;  
function scheduleProcess() {  
 if (processTimer) return;  
 processTimer = setTimeout(function () {  
 processTimer = null;  
 process();  
 }, 120);  
}  
  
var gaugePending = false;  
function scheduleGaugeUpdate() {  
 if (gaugePending) return;  
 gaugePending = true;  
 requestAnimationFrame(function () {  
 gaugePending = false;  
 document.querySelectorAll(".gauge-arc").forEach(function (arc) {  
 if (arc.\_skinTicks) safe(updateGauge, arc);  
 });  
 });  
}  
  
function boot() {  
 injectCss();  
 process();  
  
 var hdr = document.querySelector("header.app-hdr");  
 var main = document.getElementById("app-main");  
 var nav = document.querySelector("nav.bottom-nav");  
  
 var mo = new MutationObserver(scheduleProcess);  
 var opts = { childList: true, subtree: true };  
 if (hdr) mo.observe(hdr, opts);  
 if (main) mo.observe(main, opts);  
 if (nav) mo.observe(nav, opts);  
  
 if (hdr) {  
 var ao = new MutationObserver(function (muts) {  
 for (var i = 0; i \< muts.length; i++) {  
 var tg = muts\[i\].target;  
 if (tg && tg.id && tg.id.indexOf("needle-") === 0) {  
 scheduleGaugeUpdate();  
 break;  
 }  
 }  
 });  
 ao.observe(hdr, { attributes: true, attributeFilter: \["style"\], subtree: true });  
 }  
  
 watchArt();  
}  
  
if (document.readyState === "loading") {  
 document.addEventListener("DOMContentLoaded", boot);  
} else {  
 boot();  
}  
  
window.NHW\_DIORAMA\_SKIN = {  
 version: "1.0.1",  
 refresh: process,  
 refreshSprites: refreshSprites  
};  
})();Ò˜»
”»»(function () { "use strict";

if (window.NHW_DIORAMA_SKIN) { return; }

var FLAG = "data-skinned";
var LANG = ((document.documentElement && document.documentElement.lang) || "it")
 .toLowerCase().indexOf("en") === 0 ? "en" : "it";

var SPECIES = [
 [["Ghiro", "Dormouse"], ["Lepre", "Hare"], ["Cervo", "Deer"], ["Lupo", "Wolf"], ["Gufo", "Owl"]],
 [["Suricato", "Meerkat"], ["Gazzella", "Gazelle"], ["Zebra", "Zebra"], ["Iena", "Hyena"], ["Leone", "Lion"]],
 [["Cavalluccio", "Seahorse"], ["Tartaruga", "Turtle"], ["Delfino", "Dolphin"], ["Squalo", "Shark"], ["Orca", "Orca"]],
 [["Marmotta", "Marmot"], ["Stambecco", "Ibex"], ["Aquila", "Eagle"], ["Lince", "Lynx"], ["Orso", "Bear"]],
 [["Talpa", "Mole"], ["Allodola", "Lark"], ["Volpe", "Fox"], ["Falco", "Hawk"], ["Bisonte", "Bison"]]
];

var LIFE_PHASES = [
 { it: "Cucciolo", en: "Cub", sprite: "stage_0" },
 { it: "Giovane", en: "Young", sprite: "stage_1" },
 { it: "Adulto", en: "Adult", sprite: "stage_2" },
 { it: "Anziano", en: "Elder", sprite: "stage_3" },
 { it: "Morente", en: "Dying", sprite: "stage_4" }
];

var CLIMES = [
 { it: "Sereno", en: "Serene", re: /seren|calm/, sprite: "clim_serene" },
 { it: "Inquieto", en: "Restless", re: /inquiet|restless/, sprite: "clim_unrest" },
 { it: "In fermento", en: "In turmoil", re: /ferment|turmoil/, sprite: "clim_turmoil" }
];

var PACTS = [
 { it: "Patto fragile", en: "Fragile pact", re: /fragile/, sprite: "pact_fragile" },
 { it: "Tregua e scambio", en: "Truce & trade", re: /tregua|truce|scambio|trade/, sprite: "pact_truce" },
 { it: "Patto di sostegno", en: "Support pact", re: /sosten|support/, sprite: "pact_support" }
];

var ROLES = [
 { it: "Monarca", en: "Monarch", sprite: "role_monarch" },
 { it: "Profeta", en: "Prophet", sprite: "role_prophet" },
 { it: "Dissidente", en: "Dissident", sprite: "role_dissident" },
 { it: "Campione", en: "Champion", sprite: "role_champion" }
];

function norm(s) {
 return String(s == null ? "" : s)
 .toLowerCase()
 .normalize("NFD")
 .replace(/[\u0300-\u036f]/g, "");
}

var SPECIES_INDEX = (function () {
 var arr = [];
 for (var b = 0; b < SPECIES.length; b++) {
 for (var g = 0; g < SPECIES[b].length; g++) {
 arr.push({ n: norm(SPECIES[b][g][0]), b: b, g: g + 1 });
 if (norm(SPECIES[b][g][1]) !== norm(SPECIES[b][g][0])) {
 arr.push({ n: norm(SPECIES[b][g][1]), b: b, g: g + 1 });
 }
 }
 }
 arr.sort(function (a, c) { return c.n.length - a.n.length; });
 return arr;
})();

function hash(s) {
 var h = 2166136261;
 for (var i = 0; i < s.length; i++) {
 h ^= s.charCodeAt(i);
 h = Math.imul(h, 16777619);
 }
 return h >>> 0;
}

function eraIndexFromText(t) {
 var m = String(t || "").match(/[0-5]/);
 var n = m ? parseInt(m[0], 10) : 0;
 if (isNaN(n)) n = 0;
 return Math.max(0, Math.min(4, n));
}

function matchSpecies(text) {
 var t = norm(text);
 if (!t) return null;
 for (var i = 0; i < SPECIES_INDEX.length; i++) {
 if (t.indexOf(SPECIES_INDEX[i].n) >= 0) return SPECIES_INDEX[i];
 }
 return null;
}

function vfx(name, payload) {
 var art = window.NHW_ART;
 if (art && typeof art.triggerVfx === "function") {
 try { art.triggerVfx(name, payload || {}); } catch (e) {}
 }
}

function detectMoodFromDom(main) {
 var titleEl = main && main.querySelector(".kaos-title");
 var subEl = main && main.querySelector(".kaos-sub");
 var txt = norm(((titleEl && titleEl.textContent) || "") + " " + ((subEl && subEl.textContent) || ""));
 if (/dorm|sonn|sleep|nap/.test(txt)) return "sleeping";
 if (/content|soddisfatt|felic|calm|happy/.test(txt)) return "content";
 if (/vivac|energ|giocos|play/.test(txt)) return "lively";
 if (/curios/.test(txt)) return "curious";
 return "bored";
}

function detectSelectedBiome(main) {
 if (!main) return 0;
 var active = main.querySelector(".biome-chip.active");
 if (active) {
 var idxAttr = active.getAttribute("data-biome-idx");
 if (idxAttr != null && !isNaN(parseInt(idxAttr, 10))) {
 return Math.max(0, Math.min(4, parseInt(idxAttr, 10)));
 }
 var t = norm(active.textContent || "");
 if (/sbaria|savann/.test(t)) return 1;
 if (/baccania|ocean/.test(t)) return 2;
 if (/roccara|montagn|mountain/.test(t)) return 3;
 if (/arcontia|prateri|meadow/.test(t)) return 4;
 if (/verdal|bosc|forest/.test(t)) return 0;
 }
 return 0;
}

function detectClimates(main) {
 var out = ["", "", "", "", ""];
 if (!main) return out;
 var names = ["bosco", "savana", "oceano", "montagna", "prateria"];
 var rows = main.querySelectorAll(".map-row");
 for (var i = 0; i < rows.length; i++) {
 var t = norm(rows[i].textContent || "");
 for (var b = 0; b < names.length; b++) {
 if (t.indexOf(names[b]) >= 0) {
 out[b] = t;
 }
 }
 }
 return out;
}

function ensureDioramaHost(main) {
 var stage = main.querySelector(".home-stage");
 if (!stage) return null;

 var host = main.querySelector("#box-scene-host");
 if (!host) {
 host = document.createElement("div");
 host.id = "box-scene-host";
 host.setAttribute(FLAG, "1");
 var card = stage.querySelector(".kaos-card");
 if (card && card.parentNode === stage) {
 stage.insertBefore(host, card);
 } else {
 stage.insertBefore(host, stage.firstChild);
 }
 }

 var art = window.NHW_ART;
 if (art && typeof art.syncSceneHost === "function") {
 try {
 art.syncSceneHost(host, {
 mood: detectMoodFromDom(main),
 selectedBiome: detectSelectedBiome(main),
 climates: detectClimates(main),
 war: [],
 pacts: [],
 caprice: false
 });
 } catch (e) {}
 }
 return host;
}

function fallbackSprite(spriteId) {
 var h = hash(spriteId);
 var hue = h % 360;
 var fg = "hsl(" + hue + ",60%,62%)";
 var bg = "hsl(" + ((h >> 7) % 360) + ",45%,40%)";
 var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="2" y="2" width="12" height="12" fill="' + bg + '"/><rect x="5" y="5" width="6" height="6" fill="' + fg + '"/></svg>';
 return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function paintSprite(el, targetPx) {
 var atlas = el.dataset.spriteAtlas;
 var id = el.dataset.spriteId;
 if (!id) return;
 var boxPx = targetPx || parseInt(el.dataset.spritePx || "16", 10) || 16;
 el.dataset.spritePx = String(boxPx);
 el.style.width = boxPx + "px";
 el.style.height = boxPx + "px";
 el.style.display = "inline-block";
 el.style.verticalAlign = "middle";
 el.style.imageRendering = "pixelated";
 el.style.overflow = "hidden";

 var ok = false;
 var art = window.NHW_ART;
 if (art && typeof art.getSpriteStyle === "function") {
 try {
 var st = art.getSpriteStyle(atlas, id);
 if (st && typeof st === "object" && st.backgroundImage && st.backgroundImage !== "none" && st.width && st.height) {
 var scale = boxPx / Math.max(st.width, st.height);
 var posMatch = String(st.backgroundPosition || "0px 0px").match(/(-?[\d.]+)px\s+(-?[\d.]+)px/);
 var sizeMatch = String(st.backgroundSize || "256px 256px").match(/([\d.]+)px\s+([\d.]+)px/);
 var ox = posMatch ? parseFloat(posMatch[1]) : 0;
 var oy = posMatch ? parseFloat(posMatch[2]) : 0;
 var sw = sizeMatch ? parseFloat(sizeMatch[1]) : 256;
 var sh = sizeMatch ? parseFloat(sizeMatch[2]) : 256;
 el.style.backgroundImage = st.backgroundImage;
 el.style.backgroundRepeat = "no-repeat";
 el.style.backgroundSize = (sw * scale).toFixed(2) + "px " + (sh * scale).toFixed(2) + "px";
 el.style.backgroundPosition = (ox * scale).toFixed(2) + "px " + (oy * scale).toFixed(2) + "px";
 ok = true;
 }
 } catch (e) {
 ok = false;
 }
 }
 if (!ok) {
 el.style.backgroundImage = 'url("' + fallbackSprite(id) + '")';
 el.style.backgroundRepeat = "no-repeat";
 el.style.backgroundSize = "100% 100%";
 el.style.backgroundPosition = "center";
 }
}

function applySprite(el, atlas, spriteId, px) {
 el.dataset.spriteAtlas = atlas;
 el.dataset.spriteId = spriteId;
 paintSprite(el, px);
}

function spriteEl(atlas, spriteId, px) {
 var s = document.createElement("span");
 s.className = "nhw-sprite";
 s.setAttribute("aria-hidden", "true");
 applySprite(s, atlas, spriteId, px);
 return s;
}

function refreshSprites() {
 var els = document.querySelectorAll("[data-sprite-id]");
 for (var i = 0; i < els.length; i++) paintSprite(els[i]);
}

var artPollCount = 0;
function watchArt() {
 if (window.NHW_ART && typeof window.NHW_ART.getSpriteStyle === "function") {
 process();
 refreshSprites();
 setTimeout(function () { process(); refreshSprites(); }, 600);
 setTimeout(function () { process(); refreshSprites(); }, 2000);
 return;
 }
 if (artPollCount++ > 200) return;
 setTimeout(watchArt, 100);
}

var CSS = [
 ".nhw-hidden{display:none!important}",
 ".nhw-sprite{flex:0 0 auto;border-radius:0!important}",
 ".nhw-needle-hidden{display:none!important}",
 ".skin-gauge-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}",
 ".skin-tick{stroke:#4a4f42;stroke-width:3.4;stroke-linecap:round;transition:stroke .2s ease}",
 ".skin-tick.on{stroke:#e8c15a}",
 ".skin-gauge-ico{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);width:14px;height:14px;color:#e8c15a;pointer-events:none}",
 ".skin-gauge-ico svg{width:100%;height:100%;display:block;fill:currentColor}",
 ".skin-pill-lbl{font-size:9px;opacity:.85;white-space:nowrap}",
 ".skin-pill-val{font-size:10px;font-weight:900;color:#F3EAD8;font-variant-numeric:tabular-nums;white-space:nowrap}",
 ".skin-era-line{display:flex;align-items:center;gap:6px;font-size:10px;color:#B5A995;margin:2px 0 4px}",
 ".skin-news-glyph{margin-top:1px;flex:0 0 auto}",
 ".skin-txt-sprite{margin-right:4px;flex:0 0 auto}",
 "nav.bottom-nav .nav-tab[aria-selected=\"true\"] .nhw-sprite{filter:drop-shadow(0 0 3px rgba(232,193,90,.75))}"
].join("\n");

function injectCss() {
 if (document.getElementById("nhw-diorama-skin-css")) return;
 var st = document.createElement("style");
 st.id = "nhw-diorama-skin-css";
 st.textContent = CSS;
 document.head.appendChild(st);
}

var NEEDLES = [
 { id: "needle-kaos", ico: "cat" },
 { id: "needle-serenity", ico: "leaf" },
 { id: "needle-freedom", ico: "door" },
 { id: "needle-memory", ico: "star" }
];

var PICTOS = {
 cat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10 L5.5 3 L10 7.5 L14 7.5 L18.5 3 L20 10 A8 7.5 0 1 1 4 10 Z"/></svg>',
 leaf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21 C6 16.5 6 8 12 3 C18 8 18 16.5 12 21 Z"/></svg>',
 door: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="3.4" height="18"/><path d="M9.5 21 L9.5 4.5 L20 3 L20 21 Z"/></svg>',
 star: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,2 14.9,8.6 22,9.2 16.6,13.9 18.2,21 12,17.3 5.8,21 7.4,13.9 2,9.2 9.1,8.6"/></svg>'
};

function needlePct(needle) {
 var t = (needle && needle.style && needle.style.transform) || "";
 var m = t.match(/rotate\(\s*(-?[\d.]+)\s*deg\s*\)/);
 var deg = m ? parseFloat(m[1]) : -90;
 var pct = Math.round(((deg + 90) / 180) * 100);
 return Math.max(0, Math.min(100, pct));
}

function gaugeSvgMarkup() {
 var ticks = "";
 for (var i = 0; i < 12; i++) {
 var a = Math.PI * (1 - i / 11);
 var cx = 50, cy = 54;
 var x1 = cx + Math.cos(a) * 34, y1 = cy - Math.sin(a) * 34;
 var x2 = cx + Math.cos(a) * 46, y2 = cy - Math.sin(a) * 46;
 ticks += '<line class="skin-tick" data-tick="' + i + '" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/>';
 }
 return '<svg class="skin-gauge-svg" viewBox="0 0 100 64" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + ticks + '</svg>';
}

function updateGauge(arc) {
 var ticks = arc._skinTicks;
 var needle = arc._skinNeedle;
 if (!ticks || !needle || !needle.isConnected) return;
 var pct = needlePct(needle);
 for (var i = 0; i < ticks.length; i++) {
 ticks[i].classList.toggle("on", pct >= Math.round(i * 100 / (ticks.length - 1)));
 }
 var val = arc.querySelector(".gauge-val");
 if (val) val.textContent = String(pct);
}

function skinGauges(header) {
 NEEDLES.forEach(function (meta) {
 var needle = header.querySelector("#" + meta.id);
 if (!needle) return;
 var arc = needle.closest(".gauge-arc");
 if (!arc || arc.getAttribute(FLAG)) return;
 arc.setAttribute(FLAG, "1");
 needle.classList.add("nhw-needle-hidden");
 arc.insertAdjacentHTML("afterbegin", gaugeSvgMarkup());
 var ico = document.createElement("span");
 ico.className = "skin-gauge-ico";
 ico.innerHTML = PICTOS[meta.ico] || "";
 arc.appendChild(ico);
 var val = document.createElement("div");
 val.className = "gauge-val";
 val.textContent = "0";
 arc.appendChild(val);
 arc._skinNeedle = needle;
 arc._skinTicks = Array.prototype.slice.call(arc.querySelectorAll(".skin-tick"));
 updateGauge(arc);
 });
}

var PILLS = [
 { id: "pill-att", sprite: "res_att" },
 { id: "pill-sap", sprite: "res_sap" },
 { id: "pill-echo", sprite: "res_echo" },
 { id: "pill-ash", sprite: "res_ash" }
];

function skinPills(header) {
 PILLS.forEach(function (meta) {
 var pill = header.querySelector("#" + meta.id);
 if (!pill) return;
 if (pill.getAttribute(FLAG) && pill.querySelector(".skin-pill-val")) return;
 var m = (pill.textContent || "").match(/^\s*([^\d]+?)\s*[:\s-]*\s*(-?[\d.,]+)\s*$/);
 if (!m) return;
 var label = m[1].trim();
 var value = m[2];
 pill.setAttribute(FLAG, "1");
 pill.textContent = "";
 pill.appendChild(spriteEl("atlas-ui", meta.sprite, 16));
 var l = document.createElement("span");
 l.className = "skin-pill-lbl";
 l.textContent = label;
 var v = document.createElement("span");
 v.className = "skin-pill-val";
 v.textContent = value;
 pill.appendChild(l);
 pill.appendChild(v);
 });
}

function skinKaos(main) {
 var card = main.querySelector(".kaos-card");
 if (!card) return;
 var av = card.querySelector(".kaos-avatar");
 if (av) av.classList.add("nhw-hidden");
 if (!card.getAttribute(FLAG)) {
 card.setAttribute(FLAG, "1");
 card.classList.add("frame-stone");
 var hdrEra = document.getElementById("hdr-era");
 if (hdrEra) {
 var line = document.createElement("div");
 line.className = "skin-era-line";
 line.appendChild(spriteEl("atlas-world", "era_" + eraIndexFromText(hdrEra.textContent), 18));
 var span = document.createElement("span");
 span.textContent = hdrEra.textContent.trim();
 line.appendChild(span);
 var title = card.querySelector(".kaos-title");
 if (title && title.parentNode === card) title.parentNode.insertBefore(line, title.nextSibling);
 else card.insertBefore(line, card.firstChild);
 }
 }
 var vfxNames = ["pet_kaos", "play_kaos", "treat_kaos"];
 var acts = card.querySelectorAll(".kaos-act-btn");
 for (var i = 0; i < acts.length; i++) {
 (function (btn, idx) {
 if (btn.dataset.skinVfx) return;
 btn.dataset.skinVfx = vfxNames[idx] || "pet_kaos";
 btn.addEventListener("click", function () { vfx(btn.dataset.skinVfx); });
 })(acts[i], i);
 }
}

function skinTools(main) {
 var stage = main.querySelector(".home-stage");
 if (!stage) return;
 var grid = stage.querySelector(".tools-grid");
 if (!grid) return;
 var drawer = stage.querySelector(":scope > .hand-drawer") || stage.querySelector(".hand-drawer");
 if (!drawer) {
 drawer = document.createElement("div");
 drawer.className = "hand-drawer";
 drawer.setAttribute(FLAG, "1");
 var tab = document.createElement("button");
 tab.type = "button";
 tab.className = "hand-drawer-tab";
 tab.innerHTML = '<span aria-hidden="true">âœ‹</span><span class="hand-drawer-txt"></span><span class="hand-drawer-chev" aria-hidden="true">â–¾</span>';
 tab.querySelector(".hand-drawer-txt").textContent = LANG === "en" ? "Hand Gestures" : "Gesti della Mano";
 var scrim = document.createElement("div");
 scrim.className = "hand-drawer-scrim";
 var sheet = document.createElement("div");
 sheet.className = "hand-drawer-sheet";
 var inner = document.createElement("div");
 inner.className = "hand-drawer-inner frame-cardboard";
 sheet.appendChild(inner);
 drawer.appendChild(tab);
 drawer.appendChild(scrim);
 drawer.appendChild(sheet);
 tab.addEventListener("click", function () { drawer.classList.toggle("open"); });
 scrim.addEventListener("click", function () { drawer.classList.remove("open"); });
 var card = stage.querySelector(".kaos-card");
 if (card && card.parentNode === stage) card.parentNode.insertBefore(drawer, card.nextSibling);
 else stage.appendChild(drawer);
 }
 var inner2 = drawer.querySelector(".hand-drawer-inner");
 if (inner2 && grid.parentNode !== inner2) inner2.appendChild(grid);
}

function skinDice(main) {
 var stage = main.querySelector(".home-stage");
 if (!stage) return;
 var grid = stage.querySelector(".dice-grid");
 if (!grid) return;
 var tray = grid.closest(".dice-tray");
 if (!tray) {
 tray = document.createElement("div");
 tray.className = "dice-tray frame-brass";
 tray.setAttribute(FLAG, "1");
 grid.parentNode.insertBefore(tray, grid);
 tray.appendChild(grid);
 }
 var dies = grid.querySelectorAll(".die-btn, .die-cell");
 for (var i = 0; i < dies.length; i++) {
 var die = dies[i];
 if (die.getAttribute(FLAG)) continue;
 die.setAttribute(FLAG, "1");
 var spEl = die.querySelector(".die-sp");
 var match = matchSpecies(spEl ? spEl.textContent : "");
 var spriteId = match ? ("sp16_" + match.b + "_" + match.g) : "sp16_0_1";
 var art = spriteEl("atlas-creatures", spriteId, 24);
 art.classList.add("skin-die-sp");
 die.insertBefore(art, die.firstChild);
 var lock = spriteEl("atlas-ui", "die_lock", 12);
 lock.classList.add("skin-die-lock");
 die.appendChild(lock);
 }
}

function bindDiceVfx(main) {
 var stage = main.querySelector(".home-stage");
 if (!stage) return;
 var grid = stage.querySelector(".dice-grid");
 if (grid && !grid.dataset.skinVfxBound) {
 grid.dataset.skinVfxBound = "1";
 grid.addEventListener("click", function (e) {
 var die = e.target.closest ? e.target.closest(".die-btn, .die-cell") : null;
 if (die) vfx(die.classList.contains("held") ? "dice_lock" : "dice_roll");
 });
 }
 var bars = stage.querySelectorAll(".dice-actions, .dice-bar");
 for (var i = 0; i < bars.length; i++) {
 (function (bar) {
 if (bar.dataset.skinVfxBound) return;
 bar.dataset.skinVfxBound = "1";
 bar.addEventListener("click", function (e) {
 var btn = e.target.closest ? e.target.closest("button, [role=\"button\"]") : null;
 if (!btn) return;
 var t = norm(btn.textContent || "");
 if (/nasc|birth|cucc|spark/.test(t)) vfx("birth_spark");
 else if (/blocc|lock|tieni|hold/.test(t)) vfx("dice_lock");
 else vfx("dice_roll");
 });
 })(bars[i]);
 }
}

function skinJournal(main) {
 var box = main.querySelector(".journal-box");
 if (!box) return;
 if (!box.getAttribute(FLAG)) {
 box.setAttribute(FLAG, "1");
 box.classList.add("frame-cardboard");
 }
 var items = box.querySelectorAll(".news-item");
 for (var i = 0; i < items.length; i++) {
 var item = items[i];
 if (item.getAttribute(FLAG)) continue;
 item.setAttribute(FLAG, "1");
 var t = norm(item.textContent || "") + " " + norm(item.className || "");
 var spriteId = /guerra|war|battagl|battl/.test(t) ? "evt_war" : "evt_caprice";
 var g = spriteEl("atlas-ui", spriteId, 14);
 g.classList.add("skin-news-glyph");
 item.insertBefore(g, item.firstChild);
 }
}

function skinBanners(main) {
 [
 { sel: ".war-banner", sprite: "evt_war" },
 { sel: ".caprice-banner", sprite: "evt_caprice" }
 ].forEach(function (p) {
 var el = main.querySelector(p.sel);
 if (!el || el.getAttribute(FLAG)) return;
 el.setAttribute(FLAG, "1");
 el.classList.add("frame-brass");
 var g = spriteEl("atlas-ui", p.sprite, 16);
 g.classList.add("skin-news-glyph");
 el.insertBefore(g, el.firstChild);
 });
}

function skinSecondary(main) {
 main.querySelectorAll(".biome-chip").forEach(function (chip, idx) {
 if (!chip.hasAttribute("data-biome-idx")) chip.setAttribute("data-biome-idx", String(idx));
 if (!chip.getAttribute(FLAG)) {
 chip.setAttribute(FLAG, "1");
 chip.classList.add("frame-stone");
 }
 });
 main.querySelectorAll(".cand-card, .ind-chip, .cycle-card, .cyc-card, .cycle-box").forEach(function (el) {
 if (el.getAttribute(FLAG)) return;
 el.setAttribute(FLAG, "1");
 el.classList.add("frame-stone");
 });
 main.querySelectorAll(".map-row > *, .pact-row > *, .upg-row > *").forEach(function (el) {
 if (el.nodeType !== 1 || el.getAttribute(FLAG)) return;
 el.setAttribute(FLAG, "1");
 el.classList.add("frame-brass");
 });
}

function textSpriteFor(text) {
 var t = norm(text);
 if (!t) return null;
 var i, hit;
 for (i = 0; i < ROLES.length; i++) {
 if (t.indexOf(norm(ROLES[i].it)) >= 0 || t.indexOf(norm(ROLES[i].en)) >= 0) {
 return ["atlas-creatures", ROLES[i].sprite, 14];
 }
 }
 for (i = 0; i < CLIMES.length; i++) {
 if (CLIMES[i].re.test(t)) return ["atlas-ui", CLIMES[i].sprite, 14];
 }
 for (i = 0; i < PACTS.length; i++) {
 if (PACTS[i].re.test(t)) return ["atlas-ui", PACTS[i].sprite, 14];
 }
 for (i = 0; i < LIFE_PHASES.length; i++) {
 if (t.indexOf(norm(LIFE_PHASES[i].it)) >= 0 || t.indexOf(norm(LIFE_PHASES[i].en)) >= 0) {
 return ["atlas-ui", LIFE_PHASES[i].sprite, 14];
 }
 }
 hit = t.match(/\bera\s*([0-4])\b/);
 if (hit) return ["atlas-world", "era_" + hit[1], 16];
 return null;
}

function injectTextSprites(main) {
 var zones = main.querySelectorAll(
 ".biome-strip, .cands-grid, .chips-wrap, .map-row, .pact-row, .upg-row, " +
 ".cycle-card, .cyc-card, .cycle-box, [class*=\"cycle\"], [class*=\"cyc-\"]"
 );
 zones.forEach(function (zone) {
 var els = zone.querySelectorAll("span, div, p, h3, h4, h5, li, strong, b, em");
 for (var i = els.length - 1; i >= 0; i--) {
 var el = els[i];
 if (el.hasAttribute("data-skin-txt") || el.querySelector("[data-skin-txt]")) continue;
 var t = (el.textContent || "").trim();
 if (!t || t.length > 48) continue;
 var hit = textSpriteFor(t);
 if (hit) {
 el.setAttribute("data-skin-txt", "1");
 var s = spriteEl(hit[0], hit[1], hit[2]);
 s.classList.add("skin-txt-sprite");
 el.insertBefore(s, el.firstChild);
 }
 }
 });
}

function skinNav() {
 var map = {
 "tab-kaos": "tab_kaos",
 "tab-bioma": "tab_bioma",
 "tab-mappa": "tab_mappa",
 "tab-sviluppo": "tab_sviluppo",
 "tab-opzioni": "tab_opzioni"
 };
 Object.keys(map).forEach(function (id) {
 var tab = document.getElementById(id);
 if (!tab || tab.getAttribute(FLAG)) return;
 tab.setAttribute(FLAG, "1");
 var ico = spriteEl("atlas-ui", map[id], 20);
 ico.classList.add("skin-tab-ico");
 tab.insertBefore(ico, tab.firstChild);
 });
}

function safe(fn, arg) {
 try { fn(arg); } catch (e) {}
}

function process() {
 var hdr = document.querySelector("header.app-hdr");
 if (hdr) {
 safe(skinGauges, hdr);
 safe(skinPills, hdr);
 }
 var main = document.getElementById("app-main");
 if (main) {
 safe(ensureDioramaHost, main);
 safe(skinKaos, main);
 safe(skinTools, main);
 safe(skinDice, main);
 safe(bindDiceVfx, main);
 safe(skinJournal, main);
 safe(skinBanners, main);
 safe(skinSecondary, main);
 safe(injectTextSprites, main);
 }
 safe(skinNav, null);
}

var processTimer = null;
function scheduleProcess() {
 if (processTimer) return;
 processTimer = setTimeout(function () {
 processTimer = null;
 process();
 }, 120);
}

var gaugePending = false;
function scheduleGaugeUpdate() {
 if (gaugePending) return;
 gaugePending = true;
 requestAnimationFrame(function () {
 gaugePending = false;
 document.querySelectorAll(".gauge-arc").forEach(function (arc) {
 if (arc._skinTicks) safe(updateGauge, arc);
 });
 });
}

function boot() {
 injectCss();
 process();

 var hdr = document.querySelector("header.app-hdr");
 var main = document.getElementById("app-main");
 var nav = document.querySelector("nav.bottom-nav");

 var mo = new MutationObserver(scheduleProcess);
 var opts = { childList: true, subtree: true };
 if (hdr) mo.observe(hdr, opts);
 if (main) mo.observe(main, opts);
 if (nav) mo.observe(nav, opts);

 if (hdr) {
 var ao = new MutationObserver(function (muts) {
 for (var i = 0; i < muts.length; i++) {
 var tg = muts[i].target;
 if (tg && tg.id && tg.id.indexOf("needle-") === 0) {
 scheduleGaugeUpdate();
 break;
 }
 }
 });
 ao.observe(hdr, { attributes: true, attributeFilter: ["style"], subtree: true });
 }

 watchArt();
}

if (document.readyState === "loading") {
 document.addEventListener("DOMContentLoaded", boot);
} else {
 boot();
}

window.NHW_DIORAMA_SKIN = {
 version: "1.0.1",
 refresh: process,
 refreshSprites: refreshSprites
};
})();¸ÂoŠñk
!1oTDhYTkAlV_RAo6p2aEihqJABcSqzZuf "DEgsIoInI2AYQwNK6IhohMW9URGhZVGtBbFZfUkFvNnAyYUVpaHFKQUJjU3F6WnVmIAE=ò":
8"4
!1oTDhYTkAlV_RAo6p2aEihqJABcSqzZuftext/javascript0