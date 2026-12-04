
��

��
	nhw-ui.js��"use strict"; var I18N = { it: { yearShort: "Anno", navHome: "Scatola", navBiomes: "Biomi", navMap: "Mappa", navUpgrade: "Sviluppo", navOptions: "Ciclo", gaugeKaos: "Kaos", gaugeSerenity: "Serenità", gaugeFreedom: "Libertà", gaugeMemory: "Memoria", attLabel: "Sguardo", sapLabel: "Linfa", echoLabel: "Eco", ashLabel: "Cenere", petBtn: "Accarezza", playBtn: "Gioca", treatBtn: "Croccantino", journalTitle: "Giornale della Scatola", culpritPrefix: "Motivo", confirmBirths: "Accogli nascite", rerollDiceBtn: "Rilancia altri", summonSelectedBiomeBtn: "Chiama nel bioma", holdBadge: "Tenuto", tapDieHint: "Tocca per tenere · Rilancia gli altri", capriceBannerTitle: "Un capriccio agita la scatola", letCapriceRunBtn: "Lascia fare", distractCapriceBtn: "Distrai", sprayCapriceBtn: "Spruzzino", eraGoalPrefix: "Obiettivo d'Era", eraGoalReady: "Obiettivo compiuto", eraGoalPending: "Obiettivo in corso", openNextEraBtn: "Apri la nuova Era", openFinaleBtn: "Concludi le 5 Ere", eraPactTitle: "Patto d'Era", eraPactHint: "Scegli 1 Patto d'Era attivo fino a fine ciclo:", memoriesTitle: "Ricordi di Prestigio", noMemoriesYet: "Nessun Ricordo sbloccato ancora.", mapTitle: "Mappa dei Confini e Patti", slotsLabel: "Territori", pactsTitle: "Patti spontanei", noPacts: "Nessun patto attivo tra i biomi.", pactFragile: "Patto fragile", pactTruce: "Tregua e scambio", pactSupport: "Patto di sostegno", peaceBtn: "Stringi tregua", peaceBoughtToast: "Tregua stretta sui fronti.", monarchTitle: "Monarca del Bioma", noMonarch: "Trono vacante · Sussurra a un candidato", monarchRole: "Monarca", inhabitantRole: "Abitante", virtueLabel: "Virtù", viceLabel: "Vizio", stageLabel: "Fase", originLabel: "Bioma", vitalityGauge: "Vigore", prophetTag: "Profeta", dissidentTag: "Dissidente", championTag: "Campione", inhabitantsTitle: "Abitanti (tocca per osservare)", freedomNote: "Il libero arbitrio guida gli animali: puoi solo osservare.", climateSerene: "Sereno", climateUnrest: "Inquieto", climateTurmoil: "In fermento", ritualsTitle: "Rituali del Custode", ritualDoneToast: "Rituale compiuto.", readyUpgradeBadge: "Pronto", monetizationTitle: "Ritmo e Campioni Speciali", monetizationDesc: "Zero pubblicità e zero cosmetici puri: puoi accelerare il tempo per scoprire più mondi o chiamare un Campione speciale.", buyX2: "Velocità x2 (5 €)", buyX5: "Velocità x5 (10 €)", activeTag: "Attivo", speedUpdatedToast: "Velocità aggiornata", buyChampion: "Campione Speciale 500 anni (1 €)", championReadyToast: "Campione speciale pronto per entrare con Kaos.", languageLabel: "Lingua", newCycleBtn: "Ciclo prestigioso", newCycleConfirm: "Sei a metà del ciclo prima del finale: vuoi davvero avviare un nuovo ciclo?", newCycleToast: "Nuovo ciclo avviato.", continuePostFinale: "Oltre il finale", absenceTitle: "Mentre non guardavi...", absenceHint: "Scegli fino a 2 nodi da sciogliere; il resto evolve da solo.", mendBtn: "Sciogli", mendedBtn: "Sciolto", closeBtn: "Chiudi", petBubble: "Kaos socchiude gli occhi viola e fa le fusa.", playBubble: "Kaos scatta dietro l'ombra e si carica di energia.", usedToolBubble: "Usato", birthsDoneToast: "Nuovi abitanti nella scatola.", noBirthsToast: "Nessuna nascita possibile ora", stageCub: "Cucciolo", stageYoung: "Giovane", stageAdult: "Adulto", stageElder: "Anziano", stageDying: "Morente", quirkGeneric: "Annusa l'aria della scatola cercando un angolo tranquillo.", quirkFierce: "Tiene il muso alto come chi non arretra davanti a nessuno.", quirkWise: "Osserva i movimenti delle zampe prima di muoversi.", quirkHot: "Ha la coda inquieta e poca pazienza con i vicini.", quirkLazy: "Si allunga al caldo come se il tempo non avesse fretta.", storyFighter: "Ha affrontato gli scontri tra biomi lasciando il segno nella cronaca.", storyObserver: "Segue il suo istinto nella scatola senza mai ricevere ordini dalla Mano." }, en: { yearShort: "Year", navHome: "Box", navBiomes: "Biomes", navMap: "Map", navUpgrade: "Growth", navOptions: "Cycle", gaugeKaos: "Kaos", gaugeSerenity: "Serenity", gaugeFreedom: "Freedom", gaugeMemory: "Memory", attLabel: "Gaze", sapLabel: "Sap", echoLabel: "Echo", ashLabel: "Ash", petBtn: "Pet", playBtn: "Play", treatBtn: "Treat", journalTitle: "Box Gazette", culpritPrefix: "Cause", confirmBirths: "Welcome births", rerollDiceBtn: "Reroll rest", summonSelectedBiomeBtn: "Call into biome", holdBadge: "Held", tapDieHint: "Tap to hold · Reroll the rest", capriceBannerTitle: "A whim stirs the box", letCapriceRunBtn: "Let it be", distractCapriceBtn: "Distract", sprayCapriceBtn: "Spray", eraGoalPrefix: "Era Goal", eraGoalReady: "Goal complete", eraGoalPending: "Goal in progress", openNextEraBtn: "Open next Era", openFinaleBtn: "Conclude the 5 Eras", eraPactTitle: "Era Pact", eraPactHint: "Choose 1 Era Pact active through cycle end:", memoriesTitle: "Prestige Memories", noMemoriesYet: "No Memories unlocked yet.", mapTitle: "Borders & Pacts Map", slotsLabel: "Territories", pactsTitle: "Spontaneous pacts", noPacts: "No active pacts between biomes.", pactFragile: "Fragile pact", pactTruce: "Truce & trade", pactSupport: "Support pact", peaceBtn: "Call a truce", peaceBoughtToast: "Truce struck across fronts.", monarchTitle: "Biome Monarch", noMonarch: "Vacant throne · Whisper to a candidate", monarchRole: "Monarch", inhabitantRole: "Inhabitant", virtueLabel: "Virtue", viceLabel: "Vice", stageLabel: "Stage", originLabel: "Biome", vitalityGauge: "Vigor", prophetTag: "Prophet", dissidentTag: "Dissident", championTag: "Champion", inhabitantsTitle: "Inhabitants (tap to observe)", freedomNote: "Free will guides animals: you can only observe.", climateSerene: "Serene", climateUnrest: "Restless", climateTurmoil: "In turmoil", ritualsTitle: "Keeper Rituals", ritualDoneToast: "Ritual complete.", readyUpgradeBadge: "Ready", monetizationTitle: "Pace & Special Champions", monetizationDesc: "Zero ads and zero pure cosmetics: speed up time to explore more worlds or summon a Special Champion.", buyX2: "Speed x2 (€5)", buyX5: "Speed x5 (€10)", activeTag: "Active", speedUpdatedToast: "Speed updated", buyChampion: "Special Champion 500y (€1)", championReadyToast: "Special Champion ready to enter with Kaos.", languageLabel: "Language", newCycleBtn: "Prestige cycle", newCycleConfirm: "You are mid-cycle before the ending: start a new cycle anyway?", newCycleToast: "New cycle started.", continuePostFinale: "Past the ending", absenceTitle: "While you looked away...", absenceHint: "Pick up to 2 knots to mend; the rest evolves on its own.", mendBtn: "Mend", mendedBtn: "Mended", closeBtn: "Close", petBubble: "Kaos half-closes his purple eyes and purrs.", playBubble: "Kaos darts after the shadow and charges with energy.", usedToolBubble: "Used", birthsDoneToast: "New inhabitants in the box.", noBirthsToast: "No births possible right now", stageCub: "Cub", stageYoung: "Young", stageAdult: "Adult", stageElder: "Elder", stageDying: "Dying", quirkGeneric: "Sniffs the air of the box looking for a quiet corner.", quirkFierce: "Holds its chin high like one who backs down from no one.", quirkWise: "Watches the movement of paws before taking a step.", quirkHot: "Has a restless tail and little patience with neighbors.", quirkLazy: "Stretches in the warmth as if time had no rush.", storyFighter: "Faced clashes across biomes, leaving a mark in the chronicle.", storyObserver: "Follows his instinct in the box without ever taking orders from the Hand." } };  
  
var BIOME\_BORDER\_HEX = \["\#22c55e", "\#f59e0b", "\#38bdf8", "\#cbd5e1", "\#a3e635"\];  
var VALID\_TABS = { kaos: true, bioma: true, mappa: true, sviluppo: true, opzioni: true };  
  
var ICONS = { svgWrap: function(inner, size) { var sz = size || 20; return '\<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\>' + inner + '\</svg\>'; }, paw: function(sz) { return this.svgWrap('\<circle cx="12" cy="14" r="4"/\>\<circle cx="7" cy="9" r="1.5"/\>\<circle cx="10.5" cy="7" r="1.5"/\>\<circle cx="14" cy="7" r="1.5"/\>\<circle cx="17" cy="9" r="1.5"/\>', sz); }, biomesIcon: function(sz) { return this.svgWrap('\<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/\>\<path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/\>', sz); }, mapIcon: function(sz) { return this.svgWrap('\<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/\>\<line x1="9" y1="3" x2="9" y2="18"/\>\<line x1="15" y1="6" x2="15" y2="21"/\>', sz); }, arrowUp: function(sz) { return this.svgWrap('\<polyline points="18 15 12 9 6 15"/\>\<line x1="12" y1="9" x2="12" y2="20"/\>', sz); }, crown: function(sz) { return this.svgWrap('\<path d="M3 18h18l-2-11-5 5-2-7-2 7-5-5-2 11z"/\>', sz); }, heart: function(sz) { return this.svgWrap('\<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/\>', sz); }, echo: function(sz) { return this.svgWrap('\<circle cx="12" cy="12" r="3"/\>\<circle cx="12" cy="12" r="7"/\>\<circle cx="12" cy="12" r="10"/\>', sz); }, catFaceActive: function(sz) { return this.svgWrap('\<polygon points="6,9 5,4 10,7"/\>\<polygon points="18,9 19,4 14,7"/\>\<circle cx="12" cy="13" r="6"/\>\<circle cx="10" cy="12" r="1"/\>\<circle cx="14" cy="12" r="1"/\>', sz); }, parchmentSvg: function() { return this.mapIcon(22); }, animalArt: function(speciesIdx, sz) { var s = sz || 24; var r = 4 + (speciesIdx || 0); return '\<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"\>\<circle cx="12" cy="13" r="' + r + '"/\>\<circle cx="10" cy="12" r="1"/\>\<circle cx="14" cy="12" r="1"/\>\</svg\>'; } };  
  
var S = null;  
var U = { tab: "kaos", selectedBiomeIdx: 0, lang: "it", inspectedAnimal: null, inspectedBiomeIdx: 0, bubbleMsg: "", lastModalKey: "", \_lastTabLang: "", \_saveDirty: false };  
  
function playSound(soundId, opts) {  
 if (typeof window \!== "undefined" && window.NHW\_AUDIO && typeof window.NHW\_AUDIO.play === "function") {  
 try { window.NHW\_AUDIO.play(soundId, opts || {}); } catch (e) {}  
 }  
}  
  
function isInspectedAnimalAlive() {  
 if (\!U.inspectedAnimal || \!S || \!Array.isArray(S.biomes)) return false;  
 var bIdx = SIM.clamp(U.inspectedBiomeIdx || 0, 0, S.biomes.length - 1);  
 var bObj = S.biomes\[bIdx\];  
 if (\!bObj || \!Array.isArray(bObj.species)) return false;  
 var targetId = U.inspectedAnimal.id;  
 for (var k = 0; k \< bObj.species.length; k++) {  
 var inds = bObj.species\[k\].individuals || \[\];  
 for (var i = 0; i \< inds.length; i++) if (inds\[i\] && inds\[i\].id === targetId) return true;  
 }  
 return false;  
}  
  
var READ\_STATE = {  
 getEraGoalProgress: function(st) {  
 if (\!st) return { done: false, current: 0, target: 1 };  
 var idx = SIM.clamp(st.eraIdx || 0, 0, CONFIG.ERAS.length - 1);  
 var ep = st.eraProgress || {};  
 if (idx === 0) return { done: SIM.isCurrentEraObjectiveComplete(st), current: SIM.countActiveBiomes(st), target: 3 };  
 if (idx === 1) return { done: SIM.isCurrentEraObjectiveComplete(st), current: SIM.countOccupiedThrones(st), target: 3 };  
 if (idx === 2) return { done: SIM.isCurrentEraObjectiveComplete(st), current: ep.cleanWarWin ? 1 : ((st.pacts && st.pacts.length) || 0), target: ep.cleanWarWin ? 1 : 2 };  
 if (idx === 3) return { done: (ep.calmYears || 0) \>= 15, current: Math.floor(ep.calmYears || 0), target: 15 };  
 return { done: (ep.kaosWishesDone || 0) \>= 3, current: ep.kaosWishesDone || 0, target: 3 };  
 },  
 getSceneAttrs: function(st, selBiomeIdx) {  
 var mood = SIM.getKaosMoodMeta(st);  
 var climates = Array.isArray(st && st.biomes) ? st.biomes.map(function(b) { return b.climateStatus || "sereno"; }).join(",") : "sereno,sereno,sereno,sereno,sereno";  
 var war = st && st.activeWar ? (st.activeWar.atkIdx + "-" + st.activeWar.defIdx) : "none";  
 var caprice = st && st.pendingCaprice ? String(st.pendingCaprice.biomeIdx || 0) : "none";  
 return { mood: mood.id, selectedBiome: String(SIM.clamp(selBiomeIdx || 0, 0, CONFIG.BIOMES.length - 1)), climates: climates, war: war, caprice: caprice };  
 }  
};  
  
var UI = {  
 t: function(k) { var d = I18N\[U.lang\] || I18N.it; return d\[k\] \!== undefined ? d\[k\] : k; },  
 esc: function(str) { return String(str == null ? "" : str).replace(/\[&\<\>"'\]/g, function(c) { return { "&": "\&amp;", "\<": "\&lt;", "\>": "\&gt;", '"': "\&quot;", "'": "&\#39;" }\[c\]; }); },  
 toast: function(msg) { var el = document.getElementById("toast"); if (\!el) return; el.textContent = String(msg || ""); el.className = "on"; clearTimeout(U.\_toastT); U.\_toastT = setTimeout(function() { el.className = ""; }, 2200); },  
 climateText: function(status) { if (status === "fermento") return this.t("climateTurmoil"); if (status === "inquieto") return this.t("climateUnrest"); return this.t("climateSerene"); },  
 pactText: function(kind) { if (kind === "pact\_fragile") return this.t("pactFragile"); if (kind === "pact\_support") return this.t("pactSupport"); return this.t("pactTruce"); },  
 stageText: function(stage) { if (stage === "morente") return this.t("stageDying"); if (stage === "anziano") return this.t("stageElder"); if (stage === "adulto") return this.t("stageAdult"); if (stage === "giovane") return this.t("stageYoung"); return this.t("stageCub"); },  
 quirkText: function(ind) { if (\!ind) return this.t("quirkGeneric"); if (ind.virtue === "fiero") return this.t("quirkFierce"); if (ind.virtue === "saggio") return this.t("quirkWise"); if (ind.vice === "collerico") return this.t("quirkHot"); if (ind.vice === "pigro") return this.t("quirkLazy"); return this.t("quirkGeneric"); },  
 roleTag: function(ind, bState) { if (\!ind) return ""; if (ind.isChampion) return " ★ " + this.t("championTag"); if (ind.id === bState.dissidentId || ind.specialRole === "dissident") return " · " + this.t("dissidentTag"); if (ind.id === bState.prophetId || ind.specialRole === "prophet") return " · " + this.t("prophetTag"); return ""; }  
};  
  
var SAVE = {  
 write: function() {  
 try {  
 if (\!S) return;  
 localStorage.setItem(CONFIG.SAVE\_KEY, JSON.stringify({ schemaVersion: CONFIG.SCHEMA\_VERSION, savedAtMs: Date.now(), S: S, prefs: { lang: U.lang, biomeIdx: U.selectedBiomeIdx } }));  
 U.\_saveDirty = false;  
 } catch (e) {}  
 },  
 read: function() {  
 try {  
 var raw = localStorage.getItem(CONFIG.SAVE\_KEY);  
 var savedAtMs = 0;  
 if (\!raw && Array.isArray(CONFIG.LEGACY\_SAVE\_KEYS)) {  
 for (var i = 0; i \< CONFIG.LEGACY\_SAVE\_KEYS.length; i++) {  
 raw = localStorage.getItem(CONFIG.LEGACY\_SAVE\_KEYS\[i\]);  
 if (raw) break;  
 }  
 }  
 if (\!raw) return null;  
 var parsed = JSON.parse(raw);  
 var rawState = parsed && parsed.S ? parsed.S : parsed;  
 if (\!rawState || typeof rawState \!== "object") return null;  
 savedAtMs = parsed && parsed.savedAtMs ? parsed.savedAtMs : 0;  
 if (parsed && parsed.prefs && (parsed.prefs.lang === "en" || parsed.prefs.lang === "it")) U.lang = parsed.prefs.lang;  
 if (parsed && parsed.prefs && typeof parsed.prefs.biomeIdx === "number" && isFinite(parsed.prefs.biomeIdx)) {  
 U.selectedBiomeIdx = SIM.clamp(parsed.prefs.biomeIdx, 0, CONFIG.BIOMES.length - 1);  
 }  
 var migrated = SIM.migrateState(rawState);  
 if (migrated && migrated.activeTab && VALID\_TABS\[migrated.activeTab\]) U.tab = migrated.activeTab;  
 migrated.\_loadedSavedAtMs = savedAtMs;  
 return migrated;  
 } catch (e) { return null; }  
 }  
};  
  
var RENDER = {  
 setNeedle: function(id, val0to100) {  
 var el = document.getElementById(id);  
 if (\!el) return;  
 var norm = SIM.clamp((val0to100 || 0) / 100, 0, 1);  
 var deg = -72 + norm \* 144;  
 var nextTr = "rotate(" + deg.toFixed(1) + "deg)";  
 if (el.style.transform \!== nextTr) el.style.transform = nextTr;  
 },  
 fillPill: function(elId, label, val0to100, displayVal) {  
 var el = document.getElementById(elId);  
 if (\!el) return;  
 var pct = SIM.clamp(Math.round(val0to100 || 0), 0, 100);  
 var pctStr = pct + "%";  
 if (el.\_lastPct \!== pctStr) {  
 el.\_lastPct = pctStr;  
 el.style.setProperty("--fill", pctStr);  
 }  
 var valStr = String(displayVal \!== undefined ? displayVal : pct);  
 var lblNode = el.querySelector(".skin-pill-lbl");  
 var valNode = el.querySelector(".skin-pill-val");  
 if (lblNode && valNode) {  
 if (lblNode.textContent \!== label) lblNode.textContent = label;  
 if (valNode.textContent \!== valStr) valNode.textContent = valStr;  
 } else {  
 var fullTxt = label + ": " + valStr;  
 if (el.\_lastTxt \!== fullTxt || el.textContent \!== fullTxt) {  
 el.\_lastTxt = fullTxt;  
 el.textContent = fullTxt;  
 }  
 }  
 },  
 syncScene: function() {  
 if (\!S) return;  
 var host = document.getElementById("box-scene-host");  
 if (host && typeof NHW\_ART \!== "undefined") {  
 if (NHW\_ART.syncSceneHost) NHW\_ART.syncSceneHost(host, READ\_STATE.getSceneAttrs(S, U.selectedBiomeIdx));  
 if (NHW\_ART.proofStageHtml && host.getAttribute("data-rendered-biome") \!== String(U.selectedBiomeIdx)) {  
 host.setAttribute("data-rendered-biome", String(U.selectedBiomeIdx));  
 host.innerHTML = NHW\_ART.proofStageHtml(U.selectedBiomeIdx);  
 }  
 }  
 },  
 lightTick: function() {  
 if (\!S) return;  
 var era = SIM.getCurrentEraMeta(S);  
 var eraEl = document.getElementById("hdr-era");  
 if (eraEl) {  
 var eraTxt = U.lang === "en" ? era.enN : era.itN;  
 var nextEraLine = eraTxt + " · " + UI.t("yearShort") + " " + SIM.getYears(S);  
 if (eraEl.textContent \!== nextEraLine) eraEl.textContent = nextEraLine;  
 }  
 if (U.\_lastGaugeLang \!== U.lang) {  
 U.\_lastGaugeLang = U.lang;  
 var gk = document.getElementById("lbl-gauge-kaos"); if (gk) gk.textContent = UI.t("gaugeKaos");  
 var gs = document.getElementById("lbl-gauge-serenity"); if (gs) gs.textContent = UI.t("gaugeSerenity");  
 var gf = document.getElementById("lbl-gauge-freedom"); if (gf) gf.textContent = UI.t("gaugeFreedom");  
 var gm = document.getElementById("lbl-gauge-memory"); if (gm) gm.textContent = UI.t("gaugeMemory");  
 }  
 this.setNeedle("needle-kaos", S.kaosSerenity);  
 this.setNeedle("needle-serenity", S.worldSerenity);  
 this.setNeedle("needle-freedom", S.worldFreedom);  
 var trend = SIM.getProjectedFinaleTrend(S);  
 this.setNeedle("needle-memory", trend.needleVal);  
 this.fillPill("pill-att", UI.t("attLabel"), S.attention, Math.round(S.attention || 0));  
 this.fillPill("pill-sap", UI.t("sapLabel"), SIM.clamp((S.sap || 0) / 5, 0, 100), Math.round(S.sap || 0));  
 this.fillPill("pill-echo", UI.t("echoLabel"), SIM.clamp((S.echo || 0) \* 3, 0, 100), Math.round(S.echo || 0));  
 this.fillPill("pill-ash", UI.t("ashLabel"), SIM.clamp((S.ash || 0) \* 4, 0, 100), Math.round(S.ash || 0));  
 if (S.pendingDice) {  
 var dtFill = document.getElementById("dice-timer-fill");  
 if (dtFill) {  
 var rMs = Math.max(0, (S.pendingDice.expiresAtMs || 0) - Date.now());  
 var tMs = Math.max(1000, (CONFIG.RULES.diceChoiceSec || 8) \* 1000);  
 var ratio = SIM.clamp(rMs / tMs, 0, 1);  
 dtFill.style.transform = "scaleX(" + ratio.toFixed(3) + ")";  
 }  
 }  
 this.syncScene();  
 },  
 renderBlocks: function(container, blocks) {  
 if (\!container) return;  
 var activeKeys = {};  
 for (var i = 0; i \< blocks.length; i++) {  
 var b = blocks\[i\];  
 activeKeys\[b.id\] = true;  
 var el = container.querySelector('\[data-block-id="' + b.id + '"\]');  
 if (\!el) {  
 el = document.createElement("div");  
 el.className = "ui-block";  
 el.setAttribute("data-block-id", b.id);  
 el.setAttribute("data-block-key", b.key);  
 el.innerHTML = b.html;  
 container.appendChild(el);  
 } else if (el.getAttribute("data-block-key") \!== b.key) {  
 el.setAttribute("data-block-key", b.key);  
 el.innerHTML = b.html;  
 }  
 if (el.parentNode \!== container || container.children\[i\] \!== el) {  
 container.insertBefore(el, container.children\[i\] || null);  
 }  
 }  
 var children = Array.prototype.slice.call(container.children);  
 for (var j = 0; j \< children.length; j++) {  
 var chId = children\[j\].getAttribute && children\[j\].getAttribute("data-block-id");  
 if (chId && \!activeKeys\[chId\]) container.removeChild(children\[j\]);  
 }  
 },  
 homeBlocks: function() {  
 var mood = SIM.getKaosMoodMeta(S);  
 var moodTitle = U.lang === "en" ? mood.en : mood.it;  
 var catCls = mood.id === "annoiato" ? "agitated" : (mood.id === "contento" || mood.id === "dormiente" ? "serene" : "");  
 var petCd = SIM.getPetCooldownRemSec(S);  
 var playCd = SIM.getPlayCooldownRemSec(S);  
 var eraIdx = S.eraIdx || 0;  
 var era = SIM.getCurrentEraMeta(S);  
 var eraTitle = U.lang === "en" ? era.enN : era.itN;  
 var goalTxt = U.lang === "en" ? era.enGoal : era.itGoal;  
 var goalDone = SIM.isCurrentEraObjectiveComplete(S);  
 var curYr = SIM.getYears(S);  
 var bIdx = SIM.clamp(U.selectedBiomeIdx || 0, 0, CONFIG.BIOMES.length - 1);  
  
 var kaosHtml = '\<div class="kaos-card"\>' + (U.bubbleMsg ? '\<div class="bubble"\>' + UI.esc(U.bubbleMsg) + '\</div\>' : '') + '\<div class="kaos-head"\>' + '\<div class="kaos-avatar ' + catCls + '"\>' + ICONS.catFaceActive(24) + '\</div\>' + '\<div\>\<div class="kaos-title"\>Kaos · ' + UI.esc(moodTitle) + '\</div\>' + '\<div class="kaos-sub"\>' + UI.esc(UI.t("eraGoalPrefix") + ": " + goalTxt + " · " + (goalDone ? UI.t("eraGoalReady") : UI.t("eraGoalPending"))) + '\</div\>\</div\>' + '\</div\>' + ((\!S.postFinaleMode && goalDone) ? '\<button class="btn btn-primary" style="width:100%;margin-bottom:8px" data-a="openNextEra"\>' + UI.esc(eraIdx \< CONFIG.ERAS.length - 1 ? UI.t("openNextEraBtn") : UI.t("openFinaleBtn")) + '\</button\>' : '') + '\<div class="act-row"\>' + '\<button class="kaos-act-btn" data-a="petKaos"' + (petCd \> 0 ? ' disabled' : '') + '\>' + ICONS.heart(16) + '\<span\>' + UI.esc(UI.t("petBtn")) + '\</span\>\</button\>' + '\<button class="kaos-act-btn" data-a="playKaos"' + (playCd \> 0 ? ' disabled' : '') + '\>' + ICONS.echo(16) + '\<span\>' + UI.esc(UI.t("playBtn")) + '\</span\>\</button\>' + '\<button class="kaos-act-btn" data-a="useTool" data-tid="croccantino"' + ((S.attention || 0) \< 14 ? ' disabled' : '') + '\>' + ICONS.paw(16) + '\<span\>' + UI.esc(UI.t("treatBtn")) + '\</span\>\</button\>' + '\</div\>\</div\>';  
  
 var capriceHtml = "";  
 if (S.pendingCaprice) {  
 var cBiome = CONFIG.BIOMES\[S.pendingCaprice.biomeIdx\] || CONFIG.BIOMES\[0\];  
 var cBiomeLbl = U.lang === "en" ? cBiome.enName : cBiome.itName;  
 var canTreat = (S.attention || 0) \>= 14;  
 var canSpray = (S.attention || 0) \>= 25 && (S.echo || 0) \>= 2 && (S.ash || 0) \>= 1;  
 capriceHtml = '\<div class="caprice-banner"\>' + '\<div style="font-weight:800;margin-bottom:6px"\>' + UI.esc(UI.t("capriceBannerTitle")) + ' · ' + UI.esc(cBiomeLbl) + '\</div\>' + '\<div class="act-row"\>' + '\<button class="btn" data-a="letCapriceRun"\>' + UI.esc(UI.t("letCapriceRunBtn")) + '\</button\>' + '\<button class="btn" data-a="useTool" data-tid="croccantino"' + (\!canTreat ? ' disabled' : '') + '\>' + UI.esc(UI.t("distractCapriceBtn")) + '\</button\>' + '\<button class="btn" data-a="useTool" data-tid="spruzzino"' + (\!canSpray ? ' disabled' : '') + '\>' + UI.esc(UI.t("sprayCapriceBtn")) + '\</button\>' + '\</div\>\</div\>';  
 }  
  
 var picker = '\<div class="biome-strip"\>';  
 for (var p = 0; p \< CONFIG.BIOMES.length; p++) {  
 var lbl = U.lang === "en" ? CONFIG.BIOMES\[p\].enName : CONFIG.BIOMES\[p\].itName;  
 var cTxt = UI.climateText(S.biomes\[p\] ? S.biomes\[p\].climateStatus : "sereno");  
 picker += '\<button class="biome-chip' + (p === bIdx ? ' active' : '') + '" data-a="selectBiome" data-bidx="' + p + '"\>' + UI.esc(lbl) + ' · ' + UI.esc(cTxt) + '\</button\>';  
 }  
 picker += '\</div\>';  
  
 var toolsHtml = '\<div class="tools-grid"\>';  
 for (var t = 0; t \< CONFIG.DOMESTIC\_TOOLS.length; t++) {  
 var tl = CONFIG.DOMESTIC\_TOOLS\[t\];  
 if (tl.id === "croccantino") continue;  
 if (tl.id === "coperta" && eraIdx \< 1) continue;  
 if (tl.id === "spruzzino" && eraIdx \< 2) continue;  
 var canUse = (S.attention || 0) \>= tl.attCost && (S.echo || 0) \>= tl.ecoCost && (S.ash || 0) \>= tl.ashCost;  
 var tName = U.lang === "en" ? tl.enN : tl.itN;  
 var costs = \[UI.t("attLabel").slice(0, 3) + " " + tl.attCost\];  
 if (tl.ecoCost \> 0) costs.push(UI.t("echoLabel").slice(0, 3) + " " + tl.ecoCost);  
 if (tl.ashCost \> 0) costs.push(UI.t("ashLabel").slice(0, 3) + " " + tl.ashCost);  
 toolsHtml += '\<button class="tool-btn" data-a="useTool" data-tid="' + tl.id + '"' + (\!canUse ? ' disabled' : '') + '\>' + '\<span\>' + UI.esc(tName) + '\</span\>\<span class="tool-cost"\>' + UI.esc(costs.join(" · ")) + '\</span\>\</button\>';  
 }  
 toolsHtml += '\</div\>';  
  
 var warHtml = "";  
 if (S.activeWar) {  
 var wA = CONFIG.BIOMES\[S.activeWar.atkIdx\] || CONFIG.BIOMES\[0\];  
 var wD = CONFIG.BIOMES\[S.activeWar.defIdx\] || CONFIG.BIOMES\[1\];  
 var nameWA = U.lang === "en" ? wA.enName : wA.itName;  
 var nameWD = U.lang === "en" ? wD.enName : wD.itName;  
 var pCost = CONFIG.RULES.peaceCostSap || 65;  
 warHtml = '\<div class="war-banner" style="margin-top:6px;display:flex;align-items:center;justify-content:space-between;gap:8px"\>' + '\<strong\>' + UI.esc(nameWA) + ' vs ' + UI.esc(nameWD) + '\</strong\>' + '\<button class="btn btn-danger" data-a="buyPeace"' + ((S.sap || 0) \< pCost ? ' disabled' : '') + '\>' + UI.esc(UI.t("peaceBtn")) + ' (' + pCost + ' ' + UI.esc(UI.t("sapLabel")) + ')\</button\>\</div\>';  
 }  
  
 var hasPending = \!\!(S.pendingDice && Array.isArray(S.pendingDice.dice));  
 var rolled = Array.isArray(S.lastRoll) ? S.lastRoll : \[\];  
 function dieCell(idx) {  
 var d = rolled\[idx\];  
 if (\!d) return '\<div class="die-cell"\>D' + (idx + 1) + '\</div\>';  
 var bDef = CONFIG.BIOMES\[d.biomeIdx\] || CONFIG.BIOMES\[0\];  
 var spDef = bDef.species\[d.spIdx\] || bDef.species\[0\];  
 var spName = U.lang === "en" ? spDef.en : spDef.it;  
 var bName = U.lang === "en" ? bDef.enName : bDef.itName;  
 var hex = BIOME\_BORDER\_HEX\[d.biomeIdx\] || "\#22c55e";  
 var holdTag = d.held ? (' · ' + UI.t("holdBadge")) : '';  
 var inner = ICONS.animalArt(d.spIdx, 22) + '\<div class="die-sp"\>' + UI.esc(spName) + holdTag + '\</div\>\<div class="die-bm"\>' + UI.esc(bName) + '\</div\>';  
 if (hasPending) {  
 return '\<button class="die-btn' + (d.held ? ' held' : '') + '" style="border-color:' + hex + '" data-a="toggleHoldDie" data-idx="' + idx + '"\>' + inner + '\</button\>';  
 }  
 return '\<div class="die-cell" style="border-color:' + hex + '"\>' + inner + '\</div\>';  
 }  
  
 var mapBtn = '\<button class="die-btn" data-tab="mappa"\>' + ICONS.parchmentSvg() + '\<span class="die-sp"\>' + UI.esc(UI.t("navMap")) + '\</span\>\</button\>';  
 var diceHtml = '\<div class="panel-box"\>\<div class="dice-grid"\>' + dieCell(0) + dieCell(1) + dieCell(2) + dieCell(3) + mapBtn + dieCell(4) + '\</div\>';  
 if (hasPending) {  
 var rerollCost = SIM.getRerollCost(S, S.pendingDice);  
 var canReroll = SIM.canRerollPendingDice(S);  
 var canSummon = (S.attention || 0) \>= (CONFIG.RULES.summonSelectedBiomeAttCost || 6);  
 var remMs = Math.max(0, (S.pendingDice.expiresAtMs || 0) - Date.now());  
 var totalMs = Math.max(1000, (CONFIG.RULES.diceChoiceSec || 8) \* 1000);  
 var ratio = SIM.clamp(remMs / totalMs, 0, 1);  
 diceHtml += '\<div class="dice-bar"\>' + '\<div class="dice-timer"\>\<div id="dice-timer-fill" class="dice-timer-fill" style="transform:scaleX(' + ratio.toFixed(3) + ')"\>\</div\>\</div\>' + '\<div style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(UI.t("tapDieHint")) + '\</div\>' + '\<div class="dice-actions"\>' + '\<button class="btn" data-a="rerollDice"' + (\!canReroll ? ' disabled' : '') + '\>' + UI.esc(UI.t("rerollDiceBtn")) + ' (' + rerollCost + ')\</button\>' + '\<button class="btn" data-a="summonSelectedBiome"' + (\!canSummon ? ' disabled' : '') + '\>' + UI.esc(UI.t("summonSelectedBiomeBtn")) + ' (' + (CONFIG.RULES.summonSelectedBiomeAttCost || 6) + ')\</button\>' + '\</div\>' + '\<button class="btn btn-primary" data-a="confirmDice"\>' + UI.esc(UI.t("confirmBirths")) + '\</button\>' + '\</div\>';  
 }  
 diceHtml += '\</div\>';  
  
 var visNews = SIM.getVisibleJournalEntries(S, 6);  
 var newsItems = visNews.map(function(j) {  
 var head = U.lang === "en" ? j.en : j.it;  
 var culp = U.lang === "en" ? (j.culpritEn || j.culpritIt) : j.culpritIt;  
 return '\<div class="news-item"\>\<div class="news-meta"\>' + UI.t("yearShort") + ' ' + j.yr + ' · ' + UI.t("culpritPrefix") + ': ' + UI.esc(culp) + '\</div\>\<div class="news-head"\>' + UI.esc(head) + '\</div\>\</div\>';  
 }).join("");  
 var journalHtml = '\<div class="journal-box"\>\<div style="font-weight:800;margin-bottom:4px"\>' + UI.esc(UI.t("journalTitle")) + '\</div\>' + newsItems + '\</div\>';  
 var footerHtml = '\<div class="era-footer" style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-secondary)"\>\<span\>' + UI.esc(eraTitle) + '\</span\>\<span\>' + UI.t("yearShort") + ' ' + curYr + '\</span\>\</div\>';  
  
 var climSig = S.biomes.map(function(b) { return b.climateStatus || "sereno"; }).join(",");  
 return \[  
 { id: "hb-kaos", key: \[U.lang, mood.id, petCd \> 0 ? 1 : 0, playCd \> 0 ? 1 : 0, (S.attention || 0) \>= 14 ? 1 : 0, goalDone ? 1 : 0, U.bubbleMsg\].join("|"), html: kaosHtml },  
 { id: "hb-caprice", key: \[U.lang, S.pendingCaprice ? S.pendingCaprice.biomeIdx : -1, (S.attention || 0) \>= 14 ? 1 : 0, ((S.attention || 0) \>= 25 && (S.echo || 0) \>= 2 && (S.ash || 0) \>= 1) ? 1 : 0\].join("|"), html: capriceHtml },  
 { id: "hb-biomes-tools", key: \[U.lang, bIdx, climSig, eraIdx, (S.attention || 0) \>= 16 ? 1 : 0, (S.echo || 0) \>= 2 ? 1 : 0, (S.ash || 0) \>= 2 ? 1 : 0, S.activeWar ? S.activeWar.atkIdx + "-" + S.activeWar.defIdx : "none", (S.sap || 0) \>= 65 ? 1 : 0\].join("|"), html: '\<div class="panel-box"\>' + picker + toolsHtml + warHtml + '\</div\>' },  
 { id: "hb-dice", key: \[U.lang, hasPending ? 1 : 0, hasPending ? S.pendingDice.rerollsUsed : 0, bIdx, rolled.map(function(d) { return d.spIdx + ":" + d.biomeIdx + ":" + (d.held ? 1 : 0); }).join(",")\].join("|"), html: diceHtml },  
 { id: "hb-journal", key: \[U.lang, visNews.length \> 0 ? visNews\[0\].id : "none", S.journal.length\].join("|"), html: journalHtml },  
 { id: "hb-footer", key: \[U.lang, era.id, curYr\].join("|"), html: footerHtml }  
 \];  
 },  
 biomaBlocks: function() {  
 var bIdx = SIM.clamp(U.selectedBiomeIdx || 0, 0, CONFIG.BIOMES.length - 1);  
 var bDef = CONFIG.BIOMES\[bIdx\];  
 var bState = S.biomes\[bIdx\];  
 var eraIdx = S.eraIdx || 0;  
 var picker = '\<div class="biome-strip"\>';  
 for (var p = 0; p \< CONFIG.BIOMES.length; p++) {  
 var lbl = U.lang === "en" ? CONFIG.BIOMES\[p\].enName : CONFIG.BIOMES\[p\].itName;  
 picker += '\<button class="biome-chip' + (p === bIdx ? ' active' : '') + '" data-a="selectBiome" data-bidx="' + p + '"\>' + UI.esc(lbl) + '\</button\>';  
 }  
 picker += '\</div\>';  
 var climStatus = bState.climateStatus || "sereno";  
 var climLabel = UI.climateText(climStatus);  
 var slots = bState.slots || CONFIG.RULES.baseBiomeSlots;  
 var dots = '\<div class="slots-dots"\>';  
 for (var s = 0; s \< slots; s++) dots += '\<span class="slot-dot"\>\</span\>';  
 dots += '\</div\>';  
  
 var kingHtml = "";  
 var cands = SIM.getEligibleAdults(bState);  
 if (eraIdx \>= 1) {  
 var king = SIM.findKing(bState);  
 if (king && king.ind) {  
 var vM = SIM.getVirtueMeta(king.ind.virtue);  
 var xM = SIM.getViceMeta(king.ind.vice);  
 kingHtml = '\<div class="panel-box"\>\<div class="sec-hdr"\>\<span\>' + ICONS.crown(16) + ' ' + UI.esc(king.ind.name) + '\</span\>\<span\>' + UI.esc(UI.t("monarchRole")) + '\</span\>\</div\>' + '\<div style="font-size:12px;color:var(--text-secondary);margin-top:4px"\>' + UI.esc(U.lang === "en" ? vM.enN : vM.itN) + ' · ' + UI.esc(U.lang === "en" ? xM.enN : xM.itN) + '\</div\>\</div\>';  
 } else if (cands.length === 0) {  
 kingHtml = '\<div class="panel-box" style="font-size:12px;color:var(--text-secondary)"\>' + UI.esc(UI.t("noMonarch")) + '\</div\>';  
 } else {  
 var cols = '\<div class="cands-grid"\>';  
 for (var c = 0; c \< cands.length; c++) {  
 var cd = cands\[c\];  
 var cv = SIM.getVirtueMeta(cd.virtue);  
 var cx = SIM.getViceMeta(cd.vice);  
 cols += '\<button class="cand-card" data-a="electKing" data-id="' + UI.esc(cd.id) + '"\>\<strong\>' + UI.esc(cd.name) + '\</strong\>\<span\>' + UI.esc(U.lang === "en" ? cv.enN : cv.itN) + '\</span\>\<span style="color:var(--text-secondary);font-size:10px"\>' + UI.esc(U.lang === "en" ? cx.enN : cx.itN) + '\</span\>\</button\>';  
 }  
 cols += '\</div\>';  
 kingHtml = '\<div class="panel-box"\>\<div style="font-size:12px;font-weight:700"\>' + UI.esc(UI.t("noMonarch")) + '\</div\>' + cols + '\</div\>';  
 }  
 }  
  
 var chips = '\<div class="chips-wrap"\>';  
 var popSig = \[\];  
 for (var k = 0; k \< bState.species.length; k++) {  
 var spDef = bDef.species\[k\];  
 var inds = bState.species\[k\].individuals || \[\];  
 for (var i = 0; i \< inds.length; i++) {  
 var ind = inds\[i\];  
 popSig.push(ind.id + ":" + (ind.isKing ? 1 : 0) + ":" + (ind.isChampion ? 1 : 0) + ":" + (ind.specialRole || ""));  
 var badge = UI.roleTag(ind, bState);  
 chips += '\<button class="ind-chip" data-a="inspectAnimal" data-bidx="' + bIdx + '" data-sp="' + k + '" data-id="' + UI.esc(ind.id) + '"\>' + UI.esc(ind.name) + ' (' + UI.esc(U.lang === "en" ? spDef.en : spDef.it) + ')' + UI.esc(badge) + '\</button\>';  
 }  
 }  
 chips += '\</div\>';  
 var bTitle = U.lang === "en" ? bDef.enName : bDef.itName;  
 var headHtml = '\<div class="panel-box"\>' + picker + '\<div class="sec-hdr" style="margin-top:8px"\>\<span\>' + UI.esc(bTitle) + ' · ' + UI.esc(bDef.capital) + '\</span\>\<span style="font-size:12px;color:var(--clr-amber-hi)"\>' + UI.esc(climLabel) + '\</span\>\</div\>' + (eraIdx \>= 3 ? ('\<div style="margin-top:6px;font-size:11px;color:var(--text-secondary)"\>' + UI.esc(UI.t("slotsLabel")) + dots + '\</div\>') : '') + '\</div\>';  
 var popHtml = '\<div class="panel-box"\>\<div style="font-weight:800"\>' + UI.esc(UI.t("inhabitantsTitle")) + '\</div\>' + chips + '\<div style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(UI.t("freedomNote")) + '\</div\>\</div\>';  
 return \[  
 { id: "bb-head", key: \[U.lang, bIdx, climStatus, slots, eraIdx\].join("|"), html: headHtml },  
 { id: "bb-king", key: \[U.lang, bIdx, eraIdx, cands.map(function(x) { return x.id; }).join(",")\].join("|"), html: kingHtml },  
 { id: "bb-pop", key: \[U.lang, bIdx, popSig.join(",")\].join("|"), html: popHtml }  
 \];  
 },  
 mappaBlocks: function() {  
 var rows = "";  
 var mapSig = \[\];  
 for (var b = 0; b \< CONFIG.BIOMES.length; b++) {  
 var bDef = CONFIG.BIOMES\[b\];  
 var bSt = S.biomes\[b\];  
 var slots = bSt.slots || CONFIG.RULES.baseBiomeSlots;  
 mapSig.push(b + ":" + slots + ":" + (bSt.climateStatus || "sereno"));  
 var dots = '\<div class="slots-dots"\>';  
 for (var s = 0; s \< slots; s++) dots += '\<span class="slot-dot"\>\</span\>';  
 dots += '\</div\>';  
 var climTxt = UI.climateText(bSt.climateStatus || "sereno");  
 rows += '\<button type="button" class="map-row" data-a="openBiome" data-bidx="' + b + '" style="width:100%;min-height:44px;text-align:left;cursor:pointer"\>\<div\>\<strong\>' + UI.esc(U.lang === "en" ? bDef.enName : bDef.itName) + '\</strong\> · ' + UI.esc(climTxt) + '\</div\>' + dots + '\</button\>';  
 }  
 var pacts = (S.pacts && S.pacts.length \> 0) ? S.pacts.map(function(p) {  
 var a = CONFIG.BIOMES\[p.a\], b = CONFIG.BIOMES\[p.b\];  
 return '\<div class="pact-row"\>\<span\>' + UI.esc(U.lang === "en" ? a.enName : a.itName) + ' ⇄ ' + UI.esc(U.lang === "en" ? b.enName : b.itName) + '\</span\>\<strong\>' + UI.esc(UI.pactText(p.kind)) + '\</strong\>\</div\>';  
 }).join("") : '\<div style="font-size:12px;color:var(--text-secondary);margin-top:4px"\>' + UI.esc(UI.t("noPacts")) + '\</div\>';  
 var pactSig = (S.pacts || \[\]).map(function(p) { return p.a + "-" + p.b + ":" + p.kind; }).join(",");  
 return \[  
 { id: "mb-title", key: U.lang, html: '\<div class="panel-box"\>\<div class="sec-hdr"\>\<span\>' + UI.esc(UI.t("mapTitle")) + '\</span\>\</div\>\</div\>' },  
 { id: "mb-biomes", key: U.lang + "|" + mapSig.join(","), html: '\<div class="panel-box"\>' + rows + '\</div\>' },  
 { id: "mb-pacts", key: U.lang + "|" + pactSig, html: '\<div class="panel-box"\>\<div style="font-weight:800"\>' + UI.esc(UI.t("pactsTitle")) + '\</div\>' + pacts + '\</div\>' }  
 \];  
 },  
 sviluppoBlocks: function() {  
 var hasReady = SIM.hasAnyAffordableUpgrade(S);  
 var readyBadge = hasReady ? '\<span style="font-size:11px;color:var(--clr-amber-hi)"\>' + UI.esc(UI.t("readyUpgradeBadge")) + '\</span\>' : '';  
 var upgHtml = '\<div class="panel-box"\>\<div class="sec-hdr"\>\<span\>' + UI.esc(UI.t("navUpgrade")) + '\</span\>' + readyBadge + '\</div\>';  
 var upgSig = \[\];  
 var upgs = CONFIG.ERA.upgrades;  
 for (var i = 0; i \< upgs.length; i++) {  
 var u = upgs\[i\];  
 var lvl = SIM.getUpgLvl(S, u.id);  
 var cost = SIM.getUpgCost(u, lvl);  
 var pool = u.currency === "ash" ? (S.ash || 0) : (S.echo || 0);  
 var can = lvl \< u.max && pool \>= cost;  
 upgSig.push(u.id + ":" + lvl + ":" + (can ? 1 : 0));  
 var curLabel = u.currency === "ash" ? UI.t("ashLabel") : UI.t("echoLabel");  
 upgHtml += '\<div class="upg-row"\>\<div\>\<strong\>' + UI.esc(U.lang === "en" ? u.enN : u.itN) + '\</strong\> \<span style="font-size:11px;color:var(--text-secondary)"\>Lv.' + lvl + '/' + u.max + '\</span\>\<div style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(U.lang === "en" ? u.enD : u.itD) + '\</div\>\</div\>' + '\<button class="btn" data-a="buyUpg" data-id="' + u.id + '"' + (\!can ? ' disabled' : '') + '\>' + UI.esc(curLabel) + ' · ' + cost + '\</button\>\</div\>';  
 }  
 upgHtml += '\</div\>';  
  
 var ritHtml = '\<div class="panel-box"\>\<div style="font-weight:800"\>' + UI.esc(UI.t("ritualsTitle")) + '\</div\>';  
 var ritSig = \[\];  
 var rituals = CONFIG.ERA.rituals || \[\];  
 for (var r = 0; r \< rituals.length; r++) {  
 var rd = rituals\[r\];  
 var rPool = rd.currency === "ash" ? (S.ash || 0) : (S.echo || 0);  
 var rCan = rPool \>= rd.cost;  
 ritSig.push(rd.id + ":" + (rCan ? 1 : 0));  
 var rCurLabel = rd.currency === "ash" ? UI.t("ashLabel") : UI.t("echoLabel");  
 ritHtml += '\<div class="upg-row"\>\<div\>\<strong\>' + UI.esc(U.lang === "en" ? rd.enN : rd.itN) + '\</strong\>\<div style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(U.lang === "en" ? rd.enD : rd.itD) + '\</div\>\</div\>' + '\<button class="btn" data-a="performRitual" data-id="' + rd.id + '"' + (\!rCan ? ' disabled' : '') + '\>' + UI.esc(rCurLabel) + ' · ' + rd.cost + '\</button\>\</div\>';  
 }  
 ritHtml += '\</div\>';  
 return \[  
 { id: "sb-upgs", key: U.lang + "|" + upgSig.join(","), html: upgHtml },  
 { id: "sb-rituals", key: U.lang + "|" + ritSig.join(","), html: ritHtml }  
 \];  
 },  
 opzioniBlocks: function() {  
 var p = S.purchases || {};  
 var finaleBox = S.completedCycleFinale ? '\<div class="upg-row" style="flex-direction:column;align-items:flex-start"\>\<strong\>' + UI.esc(U.lang === "en" ? S.completedCycleFinale.enN : S.completedCycleFinale.itN) + '\</strong\>\<span style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(U.lang === "en" ? S.completedCycleFinale.enD : S.completedCycleFinale.itD) + '\</span\>\</div\>' : '';  
 var memIds = Array.isArray(S.unlockedMemories) ? S.unlockedMemories : \[\];  
 var memHtml = '\<div style="margin-top:8px"\>\<strong\>' + UI.esc(UI.t("memoriesTitle")) + '\</strong\>';  
 if (memIds.length === 0) {  
 memHtml += '\<div style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(UI.t("noMemoriesYet")) + '\</div\>';  
 } else {  
 for (var m = 0; m \< memIds.length; m++) {  
 var fDef = CONFIG.FINALES.find(function(x) { return x.id === memIds\[m\]; });  
 if (fDef) memHtml += '\<div class="upg-row" style="flex-direction:column;align-items:flex-start"\>\<strong\>' + UI.esc(U.lang === "en" ? fDef.enN : fDef.itN) + '\</strong\>\<span style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(U.lang === "en" ? fDef.enMemory : fDef.itMemory) + '\</span\>\</div\>';  
 }  
 }  
 memHtml += '\</div\>';  
  
 var shopHtml = '\<div class="panel-box"\>' + '\<div class="sec-hdr"\>\<span\>' + UI.esc(UI.t("monetizationTitle")) + '\</span\>\<span style="font-size:10px;color:var(--text-secondary)"\>' + UI.esc(CONFIG.GAME\_VERSION) + '\</span\>\</div\>' + finaleBox + memHtml + '\<p style="font-size:12px;color:var(--text-secondary);margin:8px 0"\>' + UI.esc(UI.t("monetizationDesc")) + '\</p\>' + '\<div class="dice-actions"\>' + '\<button class="btn" data-a="buySpeed" data-pack="x2"\>' + UI.esc(p.speedX2 ? (UI.t("buyX2") + " · " + UI.t("activeTag")) : UI.t("buyX2")) + '\</button\>' + '\<button class="btn" data-a="buySpeed" data-pack="x5"\>' + UI.esc(p.speedX5 ? (UI.t("buyX5") + " · " + UI.t("activeTag")) : UI.t("buyX5")) + '\</button\>' + '\</div\>' + '\<button class="btn" style="width:100%;margin-top:6px" data-a="buyChampion"\>' + UI.esc(UI.t("buyChampion")) + '\</button\>' + '\<div class="dice-actions" style="margin-top:8px"\>' + '\<button class="btn" data-a="toggleLang"\>' + UI.esc(UI.t("languageLabel")) + ': ' + U.lang.toUpperCase() + '\</button\>' + '\<button class="btn btn-primary" data-a="newCycle"\>' + UI.esc(UI.t("newCycleBtn")) + '\</button\>' + '\</div\>\</div\>';  
 return \[{ id: "ob-main", key: \[U.lang, S.completedCycleFinale ? S.completedCycleFinale.id : "", memIds.join(","), p.speedX2 ? 1 : 0, p.speedX5 ? 1 : 0\].join("|"), html: shopHtml }\];  
 },  
 getModalStateKey: function() {  
 if (S.pendingAbsence) return "abs\_" + S.pendingAbsence.resolvedIds.join(",") + "\_" + U.lang;  
 if (S.pendingEraFinaleModal && S.completedCycleFinale) return "fin\_" + S.completedCycleFinale.id + "\_" + U.lang;  
 if (Array.isArray(S.pendingEraPactChoices) && S.pendingEraPactChoices.length \> 0) return "pact\_" + S.eraIdx + "\_" + U.lang;  
 if (U.inspectedAnimal) return "anim\_" + U.inspectedAnimal.id + "\_" + U.lang;  
 return "none";  
 },  
 modalHtml: function() {  
 if (S.pendingAbsence) {  
 var ab = S.pendingAbsence;  
 var cards = ab.problems.map(function(pr) {  
 var done = ab.resolvedIds.indexOf(pr.id) \!== -1;  
 return '\<div class="upg-row"\>\<div\>\<strong\>' + UI.esc(U.lang === "en" ? pr.enT : pr.itT) + '\</strong\>\<div style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(U.lang === "en" ? pr.enD : pr.itD) + '\</div\>\</div\>' + '\<button class="btn" data-a="resolveAbsence" data-pid="' + pr.id + '"' + (done ? ' disabled' : '') + '\>' + UI.esc(done ? UI.t("mendedBtn") : UI.t("mendBtn")) + '\</button\>\</div\>';  
 }).join("");  
 return '\<div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title-abs"\>\<div class="modal-card"\>\<div id="modal-title-abs" style="font-weight:800"\>' + UI.esc(UI.t("absenceTitle")) + '\</div\>\<div style="font-size:12px;color:var(--text-secondary)"\>' + UI.esc(UI.t("absenceHint")) + '\</div\>' + cards + '\<button class="btn" data-a="closeAbsence"\>' + UI.esc(UI.t("closeBtn")) + '\</button\>\</div\>\</div\>';  
 }  
 if (S.pendingEraFinaleModal && S.completedCycleFinale) {  
 var f = S.completedCycleFinale;  
 return '\<div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title-fin"\>\<div class="modal-card"\>\<div id="modal-title-fin" style="font-weight:800"\>' + UI.esc(U.lang === "en" ? f.enN : f.itN) + '\</div\>\<div style="font-size:12px"\>' + UI.esc(U.lang === "en" ? f.enD : f.itD) + '\</div\>\<strong\>' + UI.esc(U.lang === "en" ? f.enMemory : f.itMemory) + '\</strong\>\<button class="btn" data-a="closeFinaleModal"\>' + UI.esc(UI.t("continuePostFinale")) + '\</button\>\<button class="btn btn-primary" data-a="newCycle"\>' + UI.esc(UI.t("newCycleBtn")) + '\</button\>\</div\>\</div\>';  
 }  
 if (Array.isArray(S.pendingEraPactChoices) && S.pendingEraPactChoices.length \> 0) {  
 var pCards = S.pendingEraPactChoices.map(function(pc) {  
 return '\<div class="upg-row"\>\<div\>\<strong\>' + UI.esc(U.lang === "en" ? pc.enN : pc.itN) + '\</strong\>\<div style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(U.lang === "en" ? pc.enD : pc.itD) + '\</div\>\</div\>\<button class="btn btn-primary" data-a="chooseEraPact" data-pid="' + pc.id + '"\>' + UI.esc(UI.t("eraPactTitle")) + '\</button\>\</div\>';  
 }).join("");  
 return '\<div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title-pact"\>\<div class="modal-card"\>\<div id="modal-title-pact" style="font-weight:800"\>' + UI.esc(UI.t("eraPactTitle")) + '\</div\>\<div style="font-size:12px;color:var(--text-secondary)"\>' + UI.esc(UI.t("eraPactHint")) + '\</div\>' + pCards + '\</div\>\</div\>';  
 }  
 if (U.inspectedAnimal) {  
 var ia = U.inspectedAnimal;  
 var vMeta = SIM.getVirtueMeta(ia.virtue);  
 var xMeta = SIM.getViceMeta(ia.vice);  
 var bInspIdx = SIM.clamp(U.inspectedBiomeIdx || 0, 0, CONFIG.BIOMES.length - 1);  
 var bInsp = (S.biomes && S.biomes\[bInspIdx\]) || {};  
 var bDefInsp = CONFIG.BIOMES\[bInspIdx\] || CONFIG.BIOMES\[0\];  
 var roleTxt = ia.isChampion ? UI.t("championTag") : (ia.isKing ? UI.t("monarchRole") : (ia.id === bInsp.dissidentId || ia.specialRole === "dissident" ? UI.t("dissidentTag") : (ia.id === bInsp.prophetId || ia.specialRole === "prophet" ? UI.t("prophetTag") : UI.t("inhabitantRole"))));  
 var story = (Array.isArray(ia.history) && ia.history.length \> 0) ? (U.lang === "en" ? ia.history\[0\].en : ia.history\[0\].it) : (ia.kills \> 0 ? UI.t("storyFighter") : UI.t("storyObserver"));  
 return '\<div class="modal-backdrop" data-backdrop="1" role="dialog" aria-modal="true" aria-labelledby="modal-title-anim"\>\<div class="modal-card"\>' + '\<div class="sec-hdr"\>\<span id="modal-title-anim"\>' + UI.esc(ia.name) + '\</span\>\<span style="font-size:12px;color:var(--clr-amber-hi)"\>' + UI.esc(roleTxt) + '\</span\>\</div\>' + '\<div class="kv-row"\>\<span\>' + UI.esc(UI.t("originLabel")) + '\</span\>\<strong\>' + UI.esc(U.lang === "en" ? bDefInsp.enName : bDefInsp.itName) + '\</strong\>\</div\>' + '\<div class="kv-row"\>\<span\>' + UI.esc(UI.t("stageLabel")) + '\</span\>\<strong\>' + UI.esc(UI.stageText(ia.stage)) + '\</strong\>\</div\>' + '\<div class="kv-row"\>\<span\>' + UI.esc(UI.t("virtueLabel")) + '\</span\>\<strong\>' + UI.esc(U.lang === "en" ? vMeta.enN : vMeta.itN) + '\</strong\>\</div\>' + '\<div class="kv-row"\>\<span\>' + UI.esc(UI.t("viceLabel")) + '\</span\>\<strong\>' + UI.esc(U.lang === "en" ? xMeta.enN : xMeta.itN) + '\</strong\>\</div\>' + '\<div style="font-size:12px;color:var(--text-secondary)"\>' + UI.esc(UI.quirkText(ia)) + '\</div\>' + '\<div style="font-size:12px"\>' + UI.esc(story) + '\</div\>' + '\<button class="btn" data-a="closeInspect"\>' + UI.esc(UI.t("closeBtn")) + '\</button\>' + '\</div\>\</div\>';  
 }  
 return "";  
 },  
 full: function(opts) {  
 if (\!S) return;  
 var isAutoTick = \!\!(opts && opts.autoTick);  
 if (U.inspectedAnimal && \!isInspectedAnimalAlive()) U.inspectedAnimal = null;  
 var prevScroll = isAutoTick ? (window.scrollY || 0) : 0;  
 var tabs = \[  
 { id: "tab-kaos", ico: ICONS.paw(18), v: "kaos", lbl: UI.t("navHome") },  
 { id: "tab-bioma", ico: ICONS.biomesIcon(18), v: "bioma", lbl: UI.t("navBiomes") },  
 { id: "tab-mappa", ico: ICONS.mapIcon(18), v: "mappa", lbl: UI.t("navMap") },  
 { id: "tab-sviluppo", ico: ICONS.arrowUp(18), v: "sviluppo", lbl: UI.t("navUpgrade") },  
 { id: "tab-opzioni", ico: ICONS.crown(18), v: "opzioni", lbl: UI.t("navOptions") }  
 \];  
 var langChanged = U.\_lastTabLang \!== U.lang;  
 for (var i = 0; i \< tabs.length; i++) {  
 var el = document.getElementById(tabs\[i\].id);  
 if (el) {  
 if (langChanged || \!el.querySelector("span")) {  
 el.innerHTML = tabs\[i\].ico + '\<span\>' + UI.esc(tabs\[i\].lbl) + '\</span\>';  
 }  
 var selStr = String(U.tab === tabs\[i\].v);  
 if (el.getAttribute("aria-selected") \!== selStr) el.setAttribute("aria-selected", selStr);  
 }  
 }  
 if (langChanged) {  
 U.\_lastTabLang = U.lang;  
 if (document.documentElement) document.documentElement.lang = U.lang;  
 }  
 var main = document.getElementById("app-main");  
 if (main) {  
 var mode = U.tab || "kaos";  
 var shell = main.querySelector('\[data-tab-shell="' + mode + '"\]');  
 if (\!shell) {  
 main.innerHTML = "";  
 shell = document.createElement("div");  
 shell.setAttribute("data-tab-shell", mode);  
 if (mode === "kaos") {  
 shell.className = "home-stage";  
 var sceneHost = document.createElement("div");  
 sceneHost.id = "box-scene-host";  
 shell.appendChild(sceneHost);  
 var blocksHost = document.createElement("div");  
 blocksHost.setAttribute("data-blocks-host", "kaos");  
 blocksHost.style.display = "flex";  
 blocksHost.style.flexDirection = "column";  
 blocksHost.style.gap = "8px";  
 shell.appendChild(blocksHost);  
 } else {  
 shell.className = "card";  
 }  
 main.appendChild(shell);  
 }  
 if (mode === "kaos") {  
 var bHost = shell.querySelector('\[data-blocks-host="kaos"\]') || shell;  
 this.renderBlocks(bHost, this.homeBlocks());  
 } else if (mode === "bioma") {  
 this.renderBlocks(shell, this.biomaBlocks());  
 } else if (mode === "mappa") {  
 this.renderBlocks(shell, this.mappaBlocks());  
 } else if (mode === "sviluppo") {  
 this.renderBlocks(shell, this.sviluppoBlocks());  
 } else {  
 this.renderBlocks(shell, this.opzioniBlocks());  
 }  
 }  
 var modalRoot = document.getElementById("modal-root");  
 var nextModalKey = this.getModalStateKey();  
 if (modalRoot && (\!isAutoTick || nextModalKey \!== U.lastModalKey)) {  
 if (nextModalKey \!== "none" || U.lastModalKey \!== "none" || modalRoot.innerHTML \!== "") {  
 modalRoot.innerHTML = this.modalHtml();  
 }  
 U.lastModalKey = nextModalKey;  
 }  
 this.lightTick();  
 if (isAutoTick && prevScroll \> 0 && (window.scrollY || 0) \!== prevScroll) {  
 window.scrollTo(0, prevScroll);  
 }  
 if (window.NHW\_DIORAMA\_SKIN && typeof window.NHW\_DIORAMA\_SKIN.refresh === "function") {  
 try { window.NHW\_DIORAMA\_SKIN.refresh(); } catch (e) {}  
 }  
 }  
};  
  
function handleAction(act, el) {  
 var shouldSave = true;  
 if (act === "goTab") {  
 var rawTab = el.getAttribute("data-tab") || "kaos";  
 U.tab = VALID\_TABS\[rawTab\] ? rawTab : "kaos";  
 U.inspectedAnimal = null;  
 if (S) S.activeTab = U.tab;  
 shouldSave = false;  
 } else if (act === "selectBiome" || act === "openBiome") {  
 var rawBiome = Number(el.getAttribute("data-bidx"));  
 U.selectedBiomeIdx = SIM.clamp(isFinite(rawBiome) ? rawBiome : 0, 0, CONFIG.BIOMES.length - 1);  
 if (act === "openBiome") {  
 U.tab = "bioma";  
 U.inspectedAnimal = null;  
 if (S) S.activeTab = "bioma";  
 }  
 shouldSave = false;  
 } else if (act === "openNextEra") {  
 if (SIM.openNextEra(S).ok) playSound("era\_open");  
 } else if (act === "chooseEraPact") {  
 SIM.chooseEraPact(S, el.getAttribute("data-pid"));  
 } else if (act === "petKaos") {  
 if (SIM.petKaos(S)) { U.bubbleMsg = UI.t("petBubble"); playSound("pet\_purr"); }  
 } else if (act === "playKaos") {  
 if (SIM.playWithKaos(S)) { U.bubbleMsg = UI.t("playBubble"); playSound("pet\_purr", { pitchMult: 1.08 }); }  
 } else if (act === "letCapriceRun") {  
 SIM.letCapriceRunCourse(S);  
 } else if (act === "useTool") {  
 var bIdx = U.selectedBiomeIdx || 0;  
 var bDef = CONFIG.BIOMES\[bIdx\] || CONFIG.BIOMES\[0\];  
 var res = SIM.applyDomesticTool(S, el.getAttribute("data-tid"), bIdx);  
 if (res.ok) {  
 var tLabel = U.lang === "en" ? res.tool.enN : res.tool.itN;  
 var bLabel = U.lang === "en" ? bDef.enName : bDef.itName;  
 U.bubbleMsg = res.tool.target === "kaos" ? (UI.t("usedToolBubble") + " " + tLabel + ".") : (UI.t("usedToolBubble") + " " + tLabel + " (" + bLabel + ").");  
 playSound("peace\_ritual");  
 }  
 } else if (act === "buyPeace") {  
 if (SIM.buyPeace(S)) { UI.toast(UI.t("peaceBoughtToast")); playSound("peace\_ritual"); }  
 } else if (act === "toggleHoldDie") {  
 if (SIM.toggleHoldDie(S, Number(el.getAttribute("data-idx") || 0))) playSound("dice\_tap", { soft: true });  
 } else if (act === "rerollDice") {  
 if (SIM.rerollUnlockedDice(S)) playSound("dice\_tap");  
 } else if (act === "summonSelectedBiome") {  
 if (SIM.summonAllToBiome(S, U.selectedBiomeIdx || 0)) playSound("soft\_summon");  
 } else if (act === "confirmDice") {  
 var born = SIM.resolvePendingDice(S);  
 UI.toast(born \> 0 ? UI.t("birthsDoneToast") : UI.t("noBirthsToast"));  
 playSound("dice\_tap", { pitchMult: 1.15 });  
 } else if (act === "electKing") {  
 SIM.electKing(S.biomes\[U.selectedBiomeIdx || 0\], el.getAttribute("data-id"), S);  
 } else if (act === "inspectAnimal") {  
 var bI = Number(el.getAttribute("data-bidx") || 0);  
 var spI = Number(el.getAttribute("data-sp") || 0);  
 var idA = el.getAttribute("data-id");  
 U.inspectedBiomeIdx = isFinite(bI) ? bI : 0;  
 var bObj = S.biomes && S.biomes\[U.inspectedBiomeIdx\];  
 var spObj = bObj && bObj.species && bObj.species\[spI\];  
 var inds = (spObj && spObj.individuals) ? spObj.individuals : \[\];  
 for (var i = 0; i \< inds.length; i++) if (inds\[i\].id === idA) { U.inspectedAnimal = inds\[i\]; break; }  
 shouldSave = false;  
 } else if (act === "closeInspect") {  
 U.inspectedAnimal = null;  
 shouldSave = false;  
 } else if (act === "buyUpg") {  
 var uid = el.getAttribute("data-id");  
 var upg = null;  
 for (var u = 0; u \< CONFIG.ERA.upgrades.length; u++) {  
 if (CONFIG.ERA.upgrades\[u\].id === uid) { upg = CONFIG.ERA.upgrades\[u\]; break; }  
 }  
 if (upg) {  
 var lvl = SIM.getUpgLvl(S, uid);  
 var cost = SIM.getUpgCost(upg, lvl);  
 var pool = upg.currency === "ash" ? S.ash : S.echo;  
 if (lvl \< upg.max && pool \>= cost) {  
 if (upg.currency === "ash") S.ash -= cost; else S.echo -= cost;  
 S.upgrades\[uid\] = lvl + 1;  
 }  
 }  
 } else if (act === "performRitual") {  
 if (SIM.performRitual(S, el.getAttribute("data-id"))) { UI.toast(UI.t("ritualDoneToast")); playSound("peace\_ritual"); }  
 } else if (act === "buySpeed") {  
 SIM.buySpeedPack(S, el.getAttribute("data-pack"));  
 UI.toast(UI.t("speedUpdatedToast") + " (x" + SIM.getSpeedMultiplier(S) + ")");  
 } else if (act === "buyChampion") {  
 SIM.buySpecialChampionPack(S);  
 UI.toast(UI.t("championReadyToast"));  
 } else if (act === "resolveAbsence") {  
 SIM.resolveAbsenceChoice(S, el.getAttribute("data-pid"));  
 } else if (act === "closeAbsence") {  
 S.pendingAbsence = null;  
 } else if (act === "closeFinaleModal") {  
 S.pendingEraFinaleModal = false;  
 } else if (act === "toggleLang") {  
 U.lang = U.lang === "it" ? "en" : "it";  
 } else if (act === "newCycle") {  
 if (S && \!S.postFinaleMode && typeof window.confirm === "function") {  
 if (\!window.confirm(UI.t("newCycleConfirm"))) return;  
 }  
 var keptPrestige = (S && S.prestige) || 0;  
 var keptMemories = Array.isArray(S && S.unlockedMemories) ? S.unlockedMemories.slice() : \[\];  
 var keptPurchases = Object.assign({ speedX2: false, speedX5: false, specialChampionCredits: 0 }, (S && S.purchases) || {});  
 S = SIM.createFreshState();  
 S.prestige = keptPrestige;  
 S.unlockedMemories = keptMemories;  
 S.purchases = keptPurchases;  
 U.tab = "kaos";  
 U.bubbleMsg = "";  
 U.inspectedAnimal = null;  
 U.lastModalKey = "";  
 UI.toast(UI.t("newCycleToast"));  
 }  
 if (shouldSave) SAVE.write();  
 RENDER.full({ autoTick: false });  
}  
  
function bootstrap() {  
 var brandIco = document.getElementById("brand-ico");  
 if (brandIco) brandIco.innerHTML = ICONS.paw(18);  
 var loaded = SAVE.read();  
 S = loaded || SIM.createFreshState();  
 if (S) S.activeTab = U.tab;  
 if (loaded && loaded.\_loadedSavedAtMs) {  
 var elSec = Math.floor((Date.now() - loaded.\_loadedSavedAtMs) / 1000);  
 delete loaded.\_loadedSavedAtMs;  
 SIM.applyOfflineElapsed(S, elSec);  
 }  
 function getUiStateSig() {  
 if (\!S) return "";  
 var petR = SIM.getPetCooldownRemSec(S) === 0 ? 1 : 0;  
 var playR = SIM.getPlayCooldownRemSec(S) === 0 ? 1 : 0;  
 var treatR = (S.attention || 0) \>= 14 ? 1 : 0;  
 var laserR = ((S.attention || 0) \>= 16 && (S.echo || 0) \>= 1) ? 1 : 0;  
 var copertaR = ((S.attention || 0) \>= 18 && (S.echo || 0) \>= 2) ? 1 : 0;  
 var nastroR = ((S.attention || 0) \>= 22 && (S.ash || 0) \>= 2) ? 1 : 0;  
 var spruzR = ((S.attention || 0) \>= 25 && (S.echo || 0) \>= 2 && (S.ash || 0) \>= 1) ? 1 : 0;  
 var goalR = SIM.isCurrentEraObjectiveComplete(S) ? 1 : 0;  
 var capR = S.pendingCaprice ? 1 : 0;  
 var warR = S.activeWar ? 1 : 0;  
 var diceR = S.pendingDice ? 1 : 0;  
 var upgR = SIM.hasAnyAffordableUpgrade(S) ? 1 : 0;  
 return \[U.tab, S.eraIdx, petR, playR, treatR, laserR, copertaR, nastroR, spruzR, goalR, capR, warR, diceR, upgR\].join("");  
 }  
 U.\_lastUiSig = getUiStateSig();  
 U.\_saveDirty = true;  
 RENDER.full({ autoTick: false });  
 setInterval(function() {  
 if (\!S || document.hidden) return;  
 var mult = SIM.getSpeedMultiplier(S);  
 var needFull = false;  
 for (var s = 0; s \< mult; s++) {  
 if (SIM.stepTime(S, 1, false)) needFull = true;  
 }  
 U.\_saveDirty = true;  
 var nextSig = getUiStateSig();  
 if (nextSig \!== U.\_lastUiSig) {  
 U.\_lastUiSig = nextSig;  
 needFull = true;  
 }  
 if (needFull) {  
 RENDER.full({ autoTick: true });  
 } else {  
 RENDER.lightTick();  
 }  
 }, 1000);  
 setInterval(function() {  
 if (S && U.\_saveDirty && \!document.hidden) SAVE.write();  
 }, 10000);  
}  
  
document.addEventListener("click", function(ev) {  
 var node = ev.target && ev.target.nodeType === 3 ? ev.target.parentNode : ev.target;  
 if (node && node.getAttribute && node.getAttribute("data-backdrop") === "1") {  
 if (U.inspectedAnimal) { U.inspectedAnimal = null; RENDER.full({ autoTick: false }); }  
 return;  
 }  
 var btn = node && node.closest ? node.closest("\[data-a\], \[data-tab\]") : null;  
 if (\!btn || btn.disabled) return;  
 ev.preventDefault();  
 var act = btn.getAttribute("data-a") || (btn.hasAttribute("data-tab") ? "goTab" : "");  
 if (act) handleAction(act, btn);  
});  
  
document.addEventListener("keydown", function(ev) {  
 if (ev.key === "Escape") {  
 if (U.inspectedAnimal) { U.inspectedAnimal = null; RENDER.full({ autoTick: false }); }  
 else if (S && S.pendingAbsence) { S.pendingAbsence = null; SAVE.write(); RENDER.full({ autoTick: false }); }  
 else if (S && S.pendingEraFinaleModal) { S.pendingEraFinaleModal = false; SAVE.write(); RENDER.full({ autoTick: false }); }  
 }  
});  
  
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootstrap); else bootstrap();"Bhttps://drive.google.com/open?id=13RucXcaTyMuL0jKXAEeFNvgslN49yV3A*#
!13RucXcaTyMuL0jKXAEeFNvgslN49yV3A2text/javascriptr � �����"use strict"; var I18N = { it: { yearShort: "Anno", navHome: "Scatola", navBiomes: "Biomi", navMap: "Mappa", navUpgrade: "Sviluppo", navOptions: "Ciclo", gaugeKaos: "Kaos", gaugeSerenity: "Serenità", gaugeFreedom: "Libertà", gaugeMemory: "Memoria", attLabel: "Sguardo", sapLabel: "Linfa", echoLabel: "Eco", ashLabel: "Cenere", petBtn: "Accarezza", playBtn: "Gioca", treatBtn: "Croccantino", journalTitle: "Giornale della Scatola", culpritPrefix: "Motivo", confirmBirths: "Accogli nascite", rerollDiceBtn: "Rilancia altri", summonSelectedBiomeBtn: "Chiama nel bioma", holdBadge: "Tenuto", tapDieHint: "Tocca per tenere · Rilancia gli altri", capriceBannerTitle: "Un capriccio agita la scatola", letCapriceRunBtn: "Lascia fare", distractCapriceBtn: "Distrai", sprayCapriceBtn: "Spruzzino", eraGoalPrefix: "Obiettivo d'Era", eraGoalReady: "Obiettivo compiuto", eraGoalPending: "Obiettivo in corso", openNextEraBtn: "Apri la nuova Era", openFinaleBtn: "Concludi le 5 Ere", eraPactTitle: "Patto d'Era", eraPactHint: "Scegli 1 Patto d'Era attivo fino a fine ciclo:", memoriesTitle: "Ricordi di Prestigio", noMemoriesYet: "Nessun Ricordo sbloccato ancora.", mapTitle: "Mappa dei Confini e Patti", slotsLabel: "Territori", pactsTitle: "Patti spontanei", noPacts: "Nessun patto attivo tra i biomi.", pactFragile: "Patto fragile", pactTruce: "Tregua e scambio", pactSupport: "Patto di sostegno", peaceBtn: "Stringi tregua", peaceBoughtToast: "Tregua stretta sui fronti.", monarchTitle: "Monarca del Bioma", noMonarch: "Trono vacante · Sussurra a un candidato", monarchRole: "Monarca", inhabitantRole: "Abitante", virtueLabel: "Virtù", viceLabel: "Vizio", stageLabel: "Fase", originLabel: "Bioma", vitalityGauge: "Vigore", prophetTag: "Profeta", dissidentTag: "Dissidente", championTag: "Campione", inhabitantsTitle: "Abitanti (tocca per osservare)", freedomNote: "Il libero arbitrio guida gli animali: puoi solo osservare.", climateSerene: "Sereno", climateUnrest: "Inquieto", climateTurmoil: "In fermento", ritualsTitle: "Rituali del Custode", ritualDoneToast: "Rituale compiuto.", readyUpgradeBadge: "Pronto", monetizationTitle: "Ritmo e Campioni Speciali", monetizationDesc: "Zero pubblicità e zero cosmetici puri: puoi accelerare il tempo per scoprire più mondi o chiamare un Campione speciale.", buyX2: "Velocità x2 (5 €)", buyX5: "Velocità x5 (10 €)", activeTag: "Attivo", speedUpdatedToast: "Velocità aggiornata", buyChampion: "Campione Speciale 500 anni (1 €)", championReadyToast: "Campione speciale pronto per entrare con Kaos.", languageLabel: "Lingua", newCycleBtn: "Ciclo prestigioso", newCycleConfirm: "Sei a metà del ciclo prima del finale: vuoi davvero avviare un nuovo ciclo?", newCycleToast: "Nuovo ciclo avviato.", continuePostFinale: "Oltre il finale", absenceTitle: "Mentre non guardavi...", absenceHint: "Scegli fino a 2 nodi da sciogliere; il resto evolve da solo.", mendBtn: "Sciogli", mendedBtn: "Sciolto", closeBtn: "Chiudi", petBubble: "Kaos socchiude gli occhi viola e fa le fusa.", playBubble: "Kaos scatta dietro l'ombra e si carica di energia.", usedToolBubble: "Usato", birthsDoneToast: "Nuovi abitanti nella scatola.", noBirthsToast: "Nessuna nascita possibile ora", stageCub: "Cucciolo", stageYoung: "Giovane", stageAdult: "Adulto", stageElder: "Anziano", stageDying: "Morente", quirkGeneric: "Annusa l'aria della scatola cercando un angolo tranquillo.", quirkFierce: "Tiene il muso alto come chi non arretra davanti a nessuno.", quirkWise: "Osserva i movimenti delle zampe prima di muoversi.", quirkHot: "Ha la coda inquieta e poca pazienza con i vicini.", quirkLazy: "Si allunga al caldo come se il tempo non avesse fretta.", storyFighter: "Ha affrontato gli scontri tra biomi lasciando il segno nella cronaca.", storyObserver: "Segue il suo istinto nella scatola senza mai ricevere ordini dalla Mano." }, en: { yearShort: "Year", navHome: "Box", navBiomes: "Biomes", navMap: "Map", navUpgrade: "Growth", navOptions: "Cycle", gaugeKaos: "Kaos", gaugeSerenity: "Serenity", gaugeFreedom: "Freedom", gaugeMemory: "Memory", attLabel: "Gaze", sapLabel: "Sap", echoLabel: "Echo", ashLabel: "Ash", petBtn: "Pet", playBtn: "Play", treatBtn: "Treat", journalTitle: "Box Gazette", culpritPrefix: "Cause", confirmBirths: "Welcome births", rerollDiceBtn: "Reroll rest", summonSelectedBiomeBtn: "Call into biome", holdBadge: "Held", tapDieHint: "Tap to hold · Reroll the rest", capriceBannerTitle: "A whim stirs the box", letCapriceRunBtn: "Let it be", distractCapriceBtn: "Distract", sprayCapriceBtn: "Spray", eraGoalPrefix: "Era Goal", eraGoalReady: "Goal complete", eraGoalPending: "Goal in progress", openNextEraBtn: "Open next Era", openFinaleBtn: "Conclude the 5 Eras", eraPactTitle: "Era Pact", eraPactHint: "Choose 1 Era Pact active through cycle end:", memoriesTitle: "Prestige Memories", noMemoriesYet: "No Memories unlocked yet.", mapTitle: "Borders & Pacts Map", slotsLabel: "Territories", pactsTitle: "Spontaneous pacts", noPacts: "No active pacts between biomes.", pactFragile: "Fragile pact", pactTruce: "Truce & trade", pactSupport: "Support pact", peaceBtn: "Call a truce", peaceBoughtToast: "Truce struck across fronts.", monarchTitle: "Biome Monarch", noMonarch: "Vacant throne · Whisper to a candidate", monarchRole: "Monarch", inhabitantRole: "Inhabitant", virtueLabel: "Virtue", viceLabel: "Vice", stageLabel: "Stage", originLabel: "Biome", vitalityGauge: "Vigor", prophetTag: "Prophet", dissidentTag: "Dissident", championTag: "Champion", inhabitantsTitle: "Inhabitants (tap to observe)", freedomNote: "Free will guides animals: you can only observe.", climateSerene: "Serene", climateUnrest: "Restless", climateTurmoil: "In turmoil", ritualsTitle: "Keeper Rituals", ritualDoneToast: "Ritual complete.", readyUpgradeBadge: "Ready", monetizationTitle: "Pace & Special Champions", monetizationDesc: "Zero ads and zero pure cosmetics: speed up time to explore more worlds or summon a Special Champion.", buyX2: "Speed x2 (€5)", buyX5: "Speed x5 (€10)", activeTag: "Active", speedUpdatedToast: "Speed updated", buyChampion: "Special Champion 500y (€1)", championReadyToast: "Special Champion ready to enter with Kaos.", languageLabel: "Language", newCycleBtn: "Prestige cycle", newCycleConfirm: "You are mid-cycle before the ending: start a new cycle anyway?", newCycleToast: "New cycle started.", continuePostFinale: "Past the ending", absenceTitle: "While you looked away...", absenceHint: "Pick up to 2 knots to mend; the rest evolves on its own.", mendBtn: "Mend", mendedBtn: "Mended", closeBtn: "Close", petBubble: "Kaos half-closes his purple eyes and purrs.", playBubble: "Kaos darts after the shadow and charges with energy.", usedToolBubble: "Used", birthsDoneToast: "New inhabitants in the box.", noBirthsToast: "No births possible right now", stageCub: "Cub", stageYoung: "Young", stageAdult: "Adult", stageElder: "Elder", stageDying: "Dying", quirkGeneric: "Sniffs the air of the box looking for a quiet corner.", quirkFierce: "Holds its chin high like one who backs down from no one.", quirkWise: "Watches the movement of paws before taking a step.", quirkHot: "Has a restless tail and little patience with neighbors.", quirkLazy: "Stretches in the warmth as if time had no rush.", storyFighter: "Faced clashes across biomes, leaving a mark in the chronicle.", storyObserver: "Follows his instinct in the box without ever taking orders from the Hand." } };  
  
var BIOME\_BORDER\_HEX = \["\#22c55e", "\#f59e0b", "\#38bdf8", "\#cbd5e1", "\#a3e635"\];  
var VALID\_TABS = { kaos: true, bioma: true, mappa: true, sviluppo: true, opzioni: true };  
  
var ICONS = { svgWrap: function(inner, size) { var sz = size || 20; return '\<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\>' + inner + '\</svg\>'; }, paw: function(sz) { return this.svgWrap('\<circle cx="12" cy="14" r="4"/\>\<circle cx="7" cy="9" r="1.5"/\>\<circle cx="10.5" cy="7" r="1.5"/\>\<circle cx="14" cy="7" r="1.5"/\>\<circle cx="17" cy="9" r="1.5"/\>', sz); }, biomesIcon: function(sz) { return this.svgWrap('\<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/\>\<path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/\>', sz); }, mapIcon: function(sz) { return this.svgWrap('\<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/\>\<line x1="9" y1="3" x2="9" y2="18"/\>\<line x1="15" y1="6" x2="15" y2="21"/\>', sz); }, arrowUp: function(sz) { return this.svgWrap('\<polyline points="18 15 12 9 6 15"/\>\<line x1="12" y1="9" x2="12" y2="20"/\>', sz); }, crown: function(sz) { return this.svgWrap('\<path d="M3 18h18l-2-11-5 5-2-7-2 7-5-5-2 11z"/\>', sz); }, heart: function(sz) { return this.svgWrap('\<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/\>', sz); }, echo: function(sz) { return this.svgWrap('\<circle cx="12" cy="12" r="3"/\>\<circle cx="12" cy="12" r="7"/\>\<circle cx="12" cy="12" r="10"/\>', sz); }, catFaceActive: function(sz) { return this.svgWrap('\<polygon points="6,9 5,4 10,7"/\>\<polygon points="18,9 19,4 14,7"/\>\<circle cx="12" cy="13" r="6"/\>\<circle cx="10" cy="12" r="1"/\>\<circle cx="14" cy="12" r="1"/\>', sz); }, parchmentSvg: function() { return this.mapIcon(22); }, animalArt: function(speciesIdx, sz) { var s = sz || 24; var r = 4 + (speciesIdx || 0); return '\<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"\>\<circle cx="12" cy="13" r="' + r + '"/\>\<circle cx="10" cy="12" r="1"/\>\<circle cx="14" cy="12" r="1"/\>\</svg\>'; } };  
  
var S = null;  
var U = { tab: "kaos", selectedBiomeIdx: 0, lang: "it", inspectedAnimal: null, inspectedBiomeIdx: 0, bubbleMsg: "", lastModalKey: "", \_lastTabLang: "", \_saveDirty: false };  
  
function playSound(soundId, opts) {  
 if (typeof window \!== "undefined" && window.NHW\_AUDIO && typeof window.NHW\_AUDIO.play === "function") {  
 try { window.NHW\_AUDIO.play(soundId, opts || {}); } catch (e) {}  
 }  
}  
  
function isInspectedAnimalAlive() {  
 if (\!U.inspectedAnimal || \!S || \!Array.isArray(S.biomes)) return false;  
 var bIdx = SIM.clamp(U.inspectedBiomeIdx || 0, 0, S.biomes.length - 1);  
 var bObj = S.biomes\[bIdx\];  
 if (\!bObj || \!Array.isArray(bObj.species)) return false;  
 var targetId = U.inspectedAnimal.id;  
 for (var k = 0; k \< bObj.species.length; k++) {  
 var inds = bObj.species\[k\].individuals || \[\];  
 for (var i = 0; i \< inds.length; i++) if (inds\[i\] && inds\[i\].id === targetId) return true;  
 }  
 return false;  
}  
  
var READ\_STATE = {  
 getEraGoalProgress: function(st) {  
 if (\!st) return { done: false, current: 0, target: 1 };  
 var idx = SIM.clamp(st.eraIdx || 0, 0, CONFIG.ERAS.length - 1);  
 var ep = st.eraProgress || {};  
 if (idx === 0) return { done: SIM.isCurrentEraObjectiveComplete(st), current: SIM.countActiveBiomes(st), target: 3 };  
 if (idx === 1) return { done: SIM.isCurrentEraObjectiveComplete(st), current: SIM.countOccupiedThrones(st), target: 3 };  
 if (idx === 2) return { done: SIM.isCurrentEraObjectiveComplete(st), current: ep.cleanWarWin ? 1 : ((st.pacts && st.pacts.length) || 0), target: ep.cleanWarWin ? 1 : 2 };  
 if (idx === 3) return { done: (ep.calmYears || 0) \>= 15, current: Math.floor(ep.calmYears || 0), target: 15 };  
 return { done: (ep.kaosWishesDone || 0) \>= 3, current: ep.kaosWishesDone || 0, target: 3 };  
 },  
 getSceneAttrs: function(st, selBiomeIdx) {  
 var mood = SIM.getKaosMoodMeta(st);  
 var climates = Array.isArray(st && st.biomes) ? st.biomes.map(function(b) { return b.climateStatus || "sereno"; }).join(",") : "sereno,sereno,sereno,sereno,sereno";  
 var war = st && st.activeWar ? (st.activeWar.atkIdx + "-" + st.activeWar.defIdx) : "none";  
 var caprice = st && st.pendingCaprice ? String(st.pendingCaprice.biomeIdx || 0) : "none";  
 return { mood: mood.id, selectedBiome: String(SIM.clamp(selBiomeIdx || 0, 0, CONFIG.BIOMES.length - 1)), climates: climates, war: war, caprice: caprice };  
 }  
};  
  
var UI = {  
 t: function(k) { var d = I18N\[U.lang\] || I18N.it; return d\[k\] \!== undefined ? d\[k\] : k; },  
 esc: function(str) { return String(str == null ? "" : str).replace(/\[&\<\>"'\]/g, function(c) { return { "&": "\&amp;", "\<": "\&lt;", "\>": "\&gt;", '"': "\&quot;", "'": "&\#39;" }\[c\]; }); },  
 toast: function(msg) { var el = document.getElementById("toast"); if (\!el) return; el.textContent = String(msg || ""); el.className = "on"; clearTimeout(U.\_toastT); U.\_toastT = setTimeout(function() { el.className = ""; }, 2200); },  
 climateText: function(status) { if (status === "fermento") return this.t("climateTurmoil"); if (status === "inquieto") return this.t("climateUnrest"); return this.t("climateSerene"); },  
 pactText: function(kind) { if (kind === "pact\_fragile") return this.t("pactFragile"); if (kind === "pact\_support") return this.t("pactSupport"); return this.t("pactTruce"); },  
 stageText: function(stage) { if (stage === "morente") return this.t("stageDying"); if (stage === "anziano") return this.t("stageElder"); if (stage === "adulto") return this.t("stageAdult"); if (stage === "giovane") return this.t("stageYoung"); return this.t("stageCub"); },  
 quirkText: function(ind) { if (\!ind) return this.t("quirkGeneric"); if (ind.virtue === "fiero") return this.t("quirkFierce"); if (ind.virtue === "saggio") return this.t("quirkWise"); if (ind.vice === "collerico") return this.t("quirkHot"); if (ind.vice === "pigro") return this.t("quirkLazy"); return this.t("quirkGeneric"); },  
 roleTag: function(ind, bState) { if (\!ind) return ""; if (ind.isChampion) return " ★ " + this.t("championTag"); if (ind.id === bState.dissidentId || ind.specialRole === "dissident") return " · " + this.t("dissidentTag"); if (ind.id === bState.prophetId || ind.specialRole === "prophet") return " · " + this.t("prophetTag"); return ""; }  
};  
  
var SAVE = {  
 write: function() {  
 try {  
 if (\!S) return;  
 localStorage.setItem(CONFIG.SAVE\_KEY, JSON.stringify({ schemaVersion: CONFIG.SCHEMA\_VERSION, savedAtMs: Date.now(), S: S, prefs: { lang: U.lang, biomeIdx: U.selectedBiomeIdx } }));  
 U.\_saveDirty = false;  
 } catch (e) {}  
 },  
 read: function() {  
 try {  
 var raw = localStorage.getItem(CONFIG.SAVE\_KEY);  
 var savedAtMs = 0;  
 if (\!raw && Array.isArray(CONFIG.LEGACY\_SAVE\_KEYS)) {  
 for (var i = 0; i \< CONFIG.LEGACY\_SAVE\_KEYS.length; i++) {  
 raw = localStorage.getItem(CONFIG.LEGACY\_SAVE\_KEYS\[i\]);  
 if (raw) break;  
 }  
 }  
 if (\!raw) return null;  
 var parsed = JSON.parse(raw);  
 var rawState = parsed && parsed.S ? parsed.S : parsed;  
 if (\!rawState || typeof rawState \!== "object") return null;  
 savedAtMs = parsed && parsed.savedAtMs ? parsed.savedAtMs : 0;  
 if (parsed && parsed.prefs && (parsed.prefs.lang === "en" || parsed.prefs.lang === "it")) U.lang = parsed.prefs.lang;  
 if (parsed && parsed.prefs && typeof parsed.prefs.biomeIdx === "number" && isFinite(parsed.prefs.biomeIdx)) {  
 U.selectedBiomeIdx = SIM.clamp(parsed.prefs.biomeIdx, 0, CONFIG.BIOMES.length - 1);  
 }  
 var migrated = SIM.migrateState(rawState);  
 if (migrated && migrated.activeTab && VALID\_TABS\[migrated.activeTab\]) U.tab = migrated.activeTab;  
 migrated.\_loadedSavedAtMs = savedAtMs;  
 return migrated;  
 } catch (e) { return null; }  
 }  
};  
  
var RENDER = {  
 setNeedle: function(id, val0to100) {  
 var el = document.getElementById(id);  
 if (\!el) return;  
 var norm = SIM.clamp((val0to100 || 0) / 100, 0, 1);  
 var deg = -72 + norm \* 144;  
 var nextTr = "rotate(" + deg.toFixed(1) + "deg)";  
 if (el.style.transform \!== nextTr) el.style.transform = nextTr;  
 },  
 fillPill: function(elId, label, val0to100, displayVal) {  
 var el = document.getElementById(elId);  
 if (\!el) return;  
 var pct = SIM.clamp(Math.round(val0to100 || 0), 0, 100);  
 var pctStr = pct + "%";  
 if (el.\_lastPct \!== pctStr) {  
 el.\_lastPct = pctStr;  
 el.style.setProperty("--fill", pctStr);  
 }  
 var valStr = String(displayVal \!== undefined ? displayVal : pct);  
 var lblNode = el.querySelector(".skin-pill-lbl");  
 var valNode = el.querySelector(".skin-pill-val");  
 if (lblNode && valNode) {  
 if (lblNode.textContent \!== label) lblNode.textContent = label;  
 if (valNode.textContent \!== valStr) valNode.textContent = valStr;  
 } else {  
 var fullTxt = label + ": " + valStr;  
 if (el.\_lastTxt \!== fullTxt || el.textContent \!== fullTxt) {  
 el.\_lastTxt = fullTxt;  
 el.textContent = fullTxt;  
 }  
 }  
 },  
 syncScene: function() {  
 if (\!S) return;  
 var host = document.getElementById("box-scene-host");  
 if (host && typeof NHW\_ART \!== "undefined") {  
 if (NHW\_ART.syncSceneHost) NHW\_ART.syncSceneHost(host, READ\_STATE.getSceneAttrs(S, U.selectedBiomeIdx));  
 if (NHW\_ART.proofStageHtml && host.getAttribute("data-rendered-biome") \!== String(U.selectedBiomeIdx)) {  
 host.setAttribute("data-rendered-biome", String(U.selectedBiomeIdx));  
 host.innerHTML = NHW\_ART.proofStageHtml(U.selectedBiomeIdx);  
 }  
 }  
 },  
 lightTick: function() {  
 if (\!S) return;  
 var era = SIM.getCurrentEraMeta(S);  
 var eraEl = document.getElementById("hdr-era");  
 if (eraEl) {  
 var eraTxt = U.lang === "en" ? era.enN : era.itN;  
 var nextEraLine = eraTxt + " · " + UI.t("yearShort") + " " + SIM.getYears(S);  
 if (eraEl.textContent \!== nextEraLine) eraEl.textContent = nextEraLine;  
 }  
 if (U.\_lastGaugeLang \!== U.lang) {  
 U.\_lastGaugeLang = U.lang;  
 var gk = document.getElementById("lbl-gauge-kaos"); if (gk) gk.textContent = UI.t("gaugeKaos");  
 var gs = document.getElementById("lbl-gauge-serenity"); if (gs) gs.textContent = UI.t("gaugeSerenity");  
 var gf = document.getElementById("lbl-gauge-freedom"); if (gf) gf.textContent = UI.t("gaugeFreedom");  
 var gm = document.getElementById("lbl-gauge-memory"); if (gm) gm.textContent = UI.t("gaugeMemory");  
 }  
 this.setNeedle("needle-kaos", S.kaosSerenity);  
 this.setNeedle("needle-serenity", S.worldSerenity);  
 this.setNeedle("needle-freedom", S.worldFreedom);  
 var trend = SIM.getProjectedFinaleTrend(S);  
 this.setNeedle("needle-memory", trend.needleVal);  
 this.fillPill("pill-att", UI.t("attLabel"), S.attention, Math.round(S.attention || 0));  
 this.fillPill("pill-sap", UI.t("sapLabel"), SIM.clamp((S.sap || 0) / 5, 0, 100), Math.round(S.sap || 0));  
 this.fillPill("pill-echo", UI.t("echoLabel"), SIM.clamp((S.echo || 0) \* 3, 0, 100), Math.round(S.echo || 0));  
 this.fillPill("pill-ash", UI.t("ashLabel"), SIM.clamp((S.ash || 0) \* 4, 0, 100), Math.round(S.ash || 0));  
 if (S.pendingDice) {  
 var dtFill = document.getElementById("dice-timer-fill");  
 if (dtFill) {  
 var rMs = Math.max(0, (S.pendingDice.expiresAtMs || 0) - Date.now());  
 var tMs = Math.max(1000, (CONFIG.RULES.diceChoiceSec || 8) \* 1000);  
 var ratio = SIM.clamp(rMs / tMs, 0, 1);  
 dtFill.style.transform = "scaleX(" + ratio.toFixed(3) + ")";  
 }  
 }  
 this.syncScene();  
 },  
 renderBlocks: function(container, blocks) {  
 if (\!container) return;  
 var activeKeys = {};  
 for (var i = 0; i \< blocks.length; i++) {  
 var b = blocks\[i\];  
 activeKeys\[b.id\] = true;  
 var el = container.querySelector('\[data-block-id="' + b.id + '"\]');  
 if (\!el) {  
 el = document.createElement("div");  
 el.className = "ui-block";  
 el.setAttribute("data-block-id", b.id);  
 el.setAttribute("data-block-key", b.key);  
 el.innerHTML = b.html;  
 container.appendChild(el);  
 } else if (el.getAttribute("data-block-key") \!== b.key) {  
 el.setAttribute("data-block-key", b.key);  
 el.innerHTML = b.html;  
 }  
 if (el.parentNode \!== container || container.children\[i\] \!== el) {  
 container.insertBefore(el, container.children\[i\] || null);  
 }  
 }  
 var children = Array.prototype.slice.call(container.children);  
 for (var j = 0; j \< children.length; j++) {  
 var chId = children\[j\].getAttribute && children\[j\].getAttribute("data-block-id");  
 if (chId && \!activeKeys\[chId\]) container.removeChild(children\[j\]);  
 }  
 },  
 homeBlocks: function() {  
 var mood = SIM.getKaosMoodMeta(S);  
 var moodTitle = U.lang === "en" ? mood.en : mood.it;  
 var catCls = mood.id === "annoiato" ? "agitated" : (mood.id === "contento" || mood.id === "dormiente" ? "serene" : "");  
 var petCd = SIM.getPetCooldownRemSec(S);  
 var playCd = SIM.getPlayCooldownRemSec(S);  
 var eraIdx = S.eraIdx || 0;  
 var era = SIM.getCurrentEraMeta(S);  
 var eraTitle = U.lang === "en" ? era.enN : era.itN;  
 var goalTxt = U.lang === "en" ? era.enGoal : era.itGoal;  
 var goalDone = SIM.isCurrentEraObjectiveComplete(S);  
 var curYr = SIM.getYears(S);  
 var bIdx = SIM.clamp(U.selectedBiomeIdx || 0, 0, CONFIG.BIOMES.length - 1);  
  
 var kaosHtml = '\<div class="kaos-card"\>' + (U.bubbleMsg ? '\<div class="bubble"\>' + UI.esc(U.bubbleMsg) + '\</div\>' : '') + '\<div class="kaos-head"\>' + '\<div class="kaos-avatar ' + catCls + '"\>' + ICONS.catFaceActive(24) + '\</div\>' + '\<div\>\<div class="kaos-title"\>Kaos · ' + UI.esc(moodTitle) + '\</div\>' + '\<div class="kaos-sub"\>' + UI.esc(UI.t("eraGoalPrefix") + ": " + goalTxt + " · " + (goalDone ? UI.t("eraGoalReady") : UI.t("eraGoalPending"))) + '\</div\>\</div\>' + '\</div\>' + ((\!S.postFinaleMode && goalDone) ? '\<button class="btn btn-primary" style="width:100%;margin-bottom:8px" data-a="openNextEra"\>' + UI.esc(eraIdx \< CONFIG.ERAS.length - 1 ? UI.t("openNextEraBtn") : UI.t("openFinaleBtn")) + '\</button\>' : '') + '\<div class="act-row"\>' + '\<button class="kaos-act-btn" data-a="petKaos"' + (petCd \> 0 ? ' disabled' : '') + '\>' + ICONS.heart(16) + '\<span\>' + UI.esc(UI.t("petBtn")) + '\</span\>\</button\>' + '\<button class="kaos-act-btn" data-a="playKaos"' + (playCd \> 0 ? ' disabled' : '') + '\>' + ICONS.echo(16) + '\<span\>' + UI.esc(UI.t("playBtn")) + '\</span\>\</button\>' + '\<button class="kaos-act-btn" data-a="useTool" data-tid="croccantino"' + ((S.attention || 0) \< 14 ? ' disabled' : '') + '\>' + ICONS.paw(16) + '\<span\>' + UI.esc(UI.t("treatBtn")) + '\</span\>\</button\>' + '\</div\>\</div\>';  
  
 var capriceHtml = "";  
 if (S.pendingCaprice) {  
 var cBiome = CONFIG.BIOMES\[S.pendingCaprice.biomeIdx\] || CONFIG.BIOMES\[0\];  
 var cBiomeLbl = U.lang === "en" ? cBiome.enName : cBiome.itName;  
 var canTreat = (S.attention || 0) \>= 14;  
 var canSpray = (S.attention || 0) \>= 25 && (S.echo || 0) \>= 2 && (S.ash || 0) \>= 1;  
 capriceHtml = '\<div class="caprice-banner"\>' + '\<div style="font-weight:800;margin-bottom:6px"\>' + UI.esc(UI.t("capriceBannerTitle")) + ' · ' + UI.esc(cBiomeLbl) + '\</div\>' + '\<div class="act-row"\>' + '\<button class="btn" data-a="letCapriceRun"\>' + UI.esc(UI.t("letCapriceRunBtn")) + '\</button\>' + '\<button class="btn" data-a="useTool" data-tid="croccantino"' + (\!canTreat ? ' disabled' : '') + '\>' + UI.esc(UI.t("distractCapriceBtn")) + '\</button\>' + '\<button class="btn" data-a="useTool" data-tid="spruzzino"' + (\!canSpray ? ' disabled' : '') + '\>' + UI.esc(UI.t("sprayCapriceBtn")) + '\</button\>' + '\</div\>\</div\>';  
 }  
  
 var picker = '\<div class="biome-strip"\>';  
 for (var p = 0; p \< CONFIG.BIOMES.length; p++) {  
 var lbl = U.lang === "en" ? CONFIG.BIOMES\[p\].enName : CONFIG.BIOMES\[p\].itName;  
 var cTxt = UI.climateText(S.biomes\[p\] ? S.biomes\[p\].climateStatus : "sereno");  
 picker += '\<button class="biome-chip' + (p === bIdx ? ' active' : '') + '" data-a="selectBiome" data-bidx="' + p + '"\>' + UI.esc(lbl) + ' · ' + UI.esc(cTxt) + '\</button\>';  
 }  
 picker += '\</div\>';  
  
 var toolsHtml = '\<div class="tools-grid"\>';  
 for (var t = 0; t \< CONFIG.DOMESTIC\_TOOLS.length; t++) {  
 var tl = CONFIG.DOMESTIC\_TOOLS\[t\];  
 if (tl.id === "croccantino") continue;  
 if (tl.id === "coperta" && eraIdx \< 1) continue;  
 if (tl.id === "spruzzino" && eraIdx \< 2) continue;  
 var canUse = (S.attention || 0) \>= tl.attCost && (S.echo || 0) \>= tl.ecoCost && (S.ash || 0) \>= tl.ashCost;  
 var tName = U.lang === "en" ? tl.enN : tl.itN;  
 var costs = \[UI.t("attLabel").slice(0, 3) + " " + tl.attCost\];  
 if (tl.ecoCost \> 0) costs.push(UI.t("echoLabel").slice(0, 3) + " " + tl.ecoCost);  
 if (tl.ashCost \> 0) costs.push(UI.t("ashLabel").slice(0, 3) + " " + tl.ashCost);  
 toolsHtml += '\<button class="tool-btn" data-a="useTool" data-tid="' + tl.id + '"' + (\!canUse ? ' disabled' : '') + '\>' + '\<span\>' + UI.esc(tName) + '\</span\>\<span class="tool-cost"\>' + UI.esc(costs.join(" · ")) + '\</span\>\</button\>';  
 }  
 toolsHtml += '\</div\>';  
  
 var warHtml = "";  
 if (S.activeWar) {  
 var wA = CONFIG.BIOMES\[S.activeWar.atkIdx\] || CONFIG.BIOMES\[0\];  
 var wD = CONFIG.BIOMES\[S.activeWar.defIdx\] || CONFIG.BIOMES\[1\];  
 var nameWA = U.lang === "en" ? wA.enName : wA.itName;  
 var nameWD = U.lang === "en" ? wD.enName : wD.itName;  
 var pCost = CONFIG.RULES.peaceCostSap || 65;  
 warHtml = '\<div class="war-banner" style="margin-top:6px;display:flex;align-items:center;justify-content:space-between;gap:8px"\>' + '\<strong\>' + UI.esc(nameWA) + ' vs ' + UI.esc(nameWD) + '\</strong\>' + '\<button class="btn btn-danger" data-a="buyPeace"' + ((S.sap || 0) \< pCost ? ' disabled' : '') + '\>' + UI.esc(UI.t("peaceBtn")) + ' (' + pCost + ' ' + UI.esc(UI.t("sapLabel")) + ')\</button\>\</div\>';  
 }  
  
 var hasPending = \!\!(S.pendingDice && Array.isArray(S.pendingDice.dice));  
 var rolled = Array.isArray(S.lastRoll) ? S.lastRoll : \[\];  
 function dieCell(idx) {  
 var d = rolled\[idx\];  
 if (\!d) return '\<div class="die-cell"\>D' + (idx + 1) + '\</div\>';  
 var bDef = CONFIG.BIOMES\[d.biomeIdx\] || CONFIG.BIOMES\[0\];  
 var spDef = bDef.species\[d.spIdx\] || bDef.species\[0\];  
 var spName = U.lang === "en" ? spDef.en : spDef.it;  
 var bName = U.lang === "en" ? bDef.enName : bDef.itName;  
 var hex = BIOME\_BORDER\_HEX\[d.biomeIdx\] || "\#22c55e";  
 var holdTag = d.held ? (' · ' + UI.t("holdBadge")) : '';  
 var inner = ICONS.animalArt(d.spIdx, 22) + '\<div class="die-sp"\>' + UI.esc(spName) + holdTag + '\</div\>\<div class="die-bm"\>' + UI.esc(bName) + '\</div\>';  
 if (hasPending) {  
 return '\<button class="die-btn' + (d.held ? ' held' : '') + '" style="border-color:' + hex + '" data-a="toggleHoldDie" data-idx="' + idx + '"\>' + inner + '\</button\>';  
 }  
 return '\<div class="die-cell" style="border-color:' + hex + '"\>' + inner + '\</div\>';  
 }  
  
 var mapBtn = '\<button class="die-btn" data-tab="mappa"\>' + ICONS.parchmentSvg() + '\<span class="die-sp"\>' + UI.esc(UI.t("navMap")) + '\</span\>\</button\>';  
 var diceHtml = '\<div class="panel-box"\>\<div class="dice-grid"\>' + dieCell(0) + dieCell(1) + dieCell(2) + dieCell(3) + mapBtn + dieCell(4) + '\</div\>';  
 if (hasPending) {  
 var rerollCost = SIM.getRerollCost(S, S.pendingDice);  
 var canReroll = SIM.canRerollPendingDice(S);  
 var canSummon = (S.attention || 0) \>= (CONFIG.RULES.summonSelectedBiomeAttCost || 6);  
 var remMs = Math.max(0, (S.pendingDice.expiresAtMs || 0) - Date.now());  
 var totalMs = Math.max(1000, (CONFIG.RULES.diceChoiceSec || 8) \* 1000);  
 var ratio = SIM.clamp(remMs / totalMs, 0, 1);  
 diceHtml += '\<div class="dice-bar"\>' + '\<div class="dice-timer"\>\<div id="dice-timer-fill" class="dice-timer-fill" style="transform:scaleX(' + ratio.toFixed(3) + ')"\>\</div\>\</div\>' + '\<div style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(UI.t("tapDieHint")) + '\</div\>' + '\<div class="dice-actions"\>' + '\<button class="btn" data-a="rerollDice"' + (\!canReroll ? ' disabled' : '') + '\>' + UI.esc(UI.t("rerollDiceBtn")) + ' (' + rerollCost + ')\</button\>' + '\<button class="btn" data-a="summonSelectedBiome"' + (\!canSummon ? ' disabled' : '') + '\>' + UI.esc(UI.t("summonSelectedBiomeBtn")) + ' (' + (CONFIG.RULES.summonSelectedBiomeAttCost || 6) + ')\</button\>' + '\</div\>' + '\<button class="btn btn-primary" data-a="confirmDice"\>' + UI.esc(UI.t("confirmBirths")) + '\</button\>' + '\</div\>';  
 }  
 diceHtml += '\</div\>';  
  
 var visNews = SIM.getVisibleJournalEntries(S, 6);  
 var newsItems = visNews.map(function(j) {  
 var head = U.lang === "en" ? j.en : j.it;  
 var culp = U.lang === "en" ? (j.culpritEn || j.culpritIt) : j.culpritIt;  
 return '\<div class="news-item"\>\<div class="news-meta"\>' + UI.t("yearShort") + ' ' + j.yr + ' · ' + UI.t("culpritPrefix") + ': ' + UI.esc(culp) + '\</div\>\<div class="news-head"\>' + UI.esc(head) + '\</div\>\</div\>';  
 }).join("");  
 var journalHtml = '\<div class="journal-box"\>\<div style="font-weight:800;margin-bottom:4px"\>' + UI.esc(UI.t("journalTitle")) + '\</div\>' + newsItems + '\</div\>';  
 var footerHtml = '\<div class="era-footer" style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-secondary)"\>\<span\>' + UI.esc(eraTitle) + '\</span\>\<span\>' + UI.t("yearShort") + ' ' + curYr + '\</span\>\</div\>';  
  
 var climSig = S.biomes.map(function(b) { return b.climateStatus || "sereno"; }).join(",");  
 return \[  
 { id: "hb-kaos", key: \[U.lang, mood.id, petCd \> 0 ? 1 : 0, playCd \> 0 ? 1 : 0, (S.attention || 0) \>= 14 ? 1 : 0, goalDone ? 1 : 0, U.bubbleMsg\].join("|"), html: kaosHtml },  
 { id: "hb-caprice", key: \[U.lang, S.pendingCaprice ? S.pendingCaprice.biomeIdx : -1, (S.attention || 0) \>= 14 ? 1 : 0, ((S.attention || 0) \>= 25 && (S.echo || 0) \>= 2 && (S.ash || 0) \>= 1) ? 1 : 0\].join("|"), html: capriceHtml },  
 { id: "hb-biomes-tools", key: \[U.lang, bIdx, climSig, eraIdx, (S.attention || 0) \>= 16 ? 1 : 0, (S.echo || 0) \>= 2 ? 1 : 0, (S.ash || 0) \>= 2 ? 1 : 0, S.activeWar ? S.activeWar.atkIdx + "-" + S.activeWar.defIdx : "none", (S.sap || 0) \>= 65 ? 1 : 0\].join("|"), html: '\<div class="panel-box"\>' + picker + toolsHtml + warHtml + '\</div\>' },  
 { id: "hb-dice", key: \[U.lang, hasPending ? 1 : 0, hasPending ? S.pendingDice.rerollsUsed : 0, bIdx, rolled.map(function(d) { return d.spIdx + ":" + d.biomeIdx + ":" + (d.held ? 1 : 0); }).join(",")\].join("|"), html: diceHtml },  
 { id: "hb-journal", key: \[U.lang, visNews.length \> 0 ? visNews\[0\].id : "none", S.journal.length\].join("|"), html: journalHtml },  
 { id: "hb-footer", key: \[U.lang, era.id, curYr\].join("|"), html: footerHtml }  
 \];  
 },  
 biomaBlocks: function() {  
 var bIdx = SIM.clamp(U.selectedBiomeIdx || 0, 0, CONFIG.BIOMES.length - 1);  
 var bDef = CONFIG.BIOMES\[bIdx\];  
 var bState = S.biomes\[bIdx\];  
 var eraIdx = S.eraIdx || 0;  
 var picker = '\<div class="biome-strip"\>';  
 for (var p = 0; p \< CONFIG.BIOMES.length; p++) {  
 var lbl = U.lang === "en" ? CONFIG.BIOMES\[p\].enName : CONFIG.BIOMES\[p\].itName;  
 picker += '\<button class="biome-chip' + (p === bIdx ? ' active' : '') + '" data-a="selectBiome" data-bidx="' + p + '"\>' + UI.esc(lbl) + '\</button\>';  
 }  
 picker += '\</div\>';  
 var climStatus = bState.climateStatus || "sereno";  
 var climLabel = UI.climateText(climStatus);  
 var slots = bState.slots || CONFIG.RULES.baseBiomeSlots;  
 var dots = '\<div class="slots-dots"\>';  
 for (var s = 0; s \< slots; s++) dots += '\<span class="slot-dot"\>\</span\>';  
 dots += '\</div\>';  
  
 var kingHtml = "";  
 var cands = SIM.getEligibleAdults(bState);  
 if (eraIdx \>= 1) {  
 var king = SIM.findKing(bState);  
 if (king && king.ind) {  
 var vM = SIM.getVirtueMeta(king.ind.virtue);  
 var xM = SIM.getViceMeta(king.ind.vice);  
 kingHtml = '\<div class="panel-box"\>\<div class="sec-hdr"\>\<span\>' + ICONS.crown(16) + ' ' + UI.esc(king.ind.name) + '\</span\>\<span\>' + UI.esc(UI.t("monarchRole")) + '\</span\>\</div\>' + '\<div style="font-size:12px;color:var(--text-secondary);margin-top:4px"\>' + UI.esc(U.lang === "en" ? vM.enN : vM.itN) + ' · ' + UI.esc(U.lang === "en" ? xM.enN : xM.itN) + '\</div\>\</div\>';  
 } else if (cands.length === 0) {  
 kingHtml = '\<div class="panel-box" style="font-size:12px;color:var(--text-secondary)"\>' + UI.esc(UI.t("noMonarch")) + '\</div\>';  
 } else {  
 var cols = '\<div class="cands-grid"\>';  
 for (var c = 0; c \< cands.length; c++) {  
 var cd = cands\[c\];  
 var cv = SIM.getVirtueMeta(cd.virtue);  
 var cx = SIM.getViceMeta(cd.vice);  
 cols += '\<button class="cand-card" data-a="electKing" data-id="' + UI.esc(cd.id) + '"\>\<strong\>' + UI.esc(cd.name) + '\</strong\>\<span\>' + UI.esc(U.lang === "en" ? cv.enN : cv.itN) + '\</span\>\<span style="color:var(--text-secondary);font-size:10px"\>' + UI.esc(U.lang === "en" ? cx.enN : cx.itN) + '\</span\>\</button\>';  
 }  
 cols += '\</div\>';  
 kingHtml = '\<div class="panel-box"\>\<div style="font-size:12px;font-weight:700"\>' + UI.esc(UI.t("noMonarch")) + '\</div\>' + cols + '\</div\>';  
 }  
 }  
  
 var chips = '\<div class="chips-wrap"\>';  
 var popSig = \[\];  
 for (var k = 0; k \< bState.species.length; k++) {  
 var spDef = bDef.species\[k\];  
 var inds = bState.species\[k\].individuals || \[\];  
 for (var i = 0; i \< inds.length; i++) {  
 var ind = inds\[i\];  
 popSig.push(ind.id + ":" + (ind.isKing ? 1 : 0) + ":" + (ind.isChampion ? 1 : 0) + ":" + (ind.specialRole || ""));  
 var badge = UI.roleTag(ind, bState);  
 chips += '\<button class="ind-chip" data-a="inspectAnimal" data-bidx="' + bIdx + '" data-sp="' + k + '" data-id="' + UI.esc(ind.id) + '"\>' + UI.esc(ind.name) + ' (' + UI.esc(U.lang === "en" ? spDef.en : spDef.it) + ')' + UI.esc(badge) + '\</button\>';  
 }  
 }  
 chips += '\</div\>';  
 var bTitle = U.lang === "en" ? bDef.enName : bDef.itName;  
 var headHtml = '\<div class="panel-box"\>' + picker + '\<div class="sec-hdr" style="margin-top:8px"\>\<span\>' + UI.esc(bTitle) + ' · ' + UI.esc(bDef.capital) + '\</span\>\<span style="font-size:12px;color:var(--clr-amber-hi)"\>' + UI.esc(climLabel) + '\</span\>\</div\>' + (eraIdx \>= 3 ? ('\<div style="margin-top:6px;font-size:11px;color:var(--text-secondary)"\>' + UI.esc(UI.t("slotsLabel")) + dots + '\</div\>') : '') + '\</div\>';  
 var popHtml = '\<div class="panel-box"\>\<div style="font-weight:800"\>' + UI.esc(UI.t("inhabitantsTitle")) + '\</div\>' + chips + '\<div style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(UI.t("freedomNote")) + '\</div\>\</div\>';  
 return \[  
 { id: "bb-head", key: \[U.lang, bIdx, climStatus, slots, eraIdx\].join("|"), html: headHtml },  
 { id: "bb-king", key: \[U.lang, bIdx, eraIdx, cands.map(function(x) { return x.id; }).join(",")\].join("|"), html: kingHtml },  
 { id: "bb-pop", key: \[U.lang, bIdx, popSig.join(",")\].join("|"), html: popHtml }  
 \];  
 },  
 mappaBlocks: function() {  
 var rows = "";  
 var mapSig = \[\];  
 for (var b = 0; b \< CONFIG.BIOMES.length; b++) {  
 var bDef = CONFIG.BIOMES\[b\];  
 var bSt = S.biomes\[b\];  
 var slots = bSt.slots || CONFIG.RULES.baseBiomeSlots;  
 mapSig.push(b + ":" + slots + ":" + (bSt.climateStatus || "sereno"));  
 var dots = '\<div class="slots-dots"\>';  
 for (var s = 0; s \< slots; s++) dots += '\<span class="slot-dot"\>\</span\>';  
 dots += '\</div\>';  
 var climTxt = UI.climateText(bSt.climateStatus || "sereno");  
 rows += '\<button type="button" class="map-row" data-a="openBiome" data-bidx="' + b + '" style="width:100%;min-height:44px;text-align:left;cursor:pointer"\>\<div\>\<strong\>' + UI.esc(U.lang === "en" ? bDef.enName : bDef.itName) + '\</strong\> · ' + UI.esc(climTxt) + '\</div\>' + dots + '\</button\>';  
 }  
 var pacts = (S.pacts && S.pacts.length \> 0) ? S.pacts.map(function(p) {  
 var a = CONFIG.BIOMES\[p.a\], b = CONFIG.BIOMES\[p.b\];  
 return '\<div class="pact-row"\>\<span\>' + UI.esc(U.lang === "en" ? a.enName : a.itName) + ' ⇄ ' + UI.esc(U.lang === "en" ? b.enName : b.itName) + '\</span\>\<strong\>' + UI.esc(UI.pactText(p.kind)) + '\</strong\>\</div\>';  
 }).join("") : '\<div style="font-size:12px;color:var(--text-secondary);margin-top:4px"\>' + UI.esc(UI.t("noPacts")) + '\</div\>';  
 var pactSig = (S.pacts || \[\]).map(function(p) { return p.a + "-" + p.b + ":" + p.kind; }).join(",");  
 return \[  
 { id: "mb-title", key: U.lang, html: '\<div class="panel-box"\>\<div class="sec-hdr"\>\<span\>' + UI.esc(UI.t("mapTitle")) + '\</span\>\</div\>\</div\>' },  
 { id: "mb-biomes", key: U.lang + "|" + mapSig.join(","), html: '\<div class="panel-box"\>' + rows + '\</div\>' },  
 { id: "mb-pacts", key: U.lang + "|" + pactSig, html: '\<div class="panel-box"\>\<div style="font-weight:800"\>' + UI.esc(UI.t("pactsTitle")) + '\</div\>' + pacts + '\</div\>' }  
 \];  
 },  
 sviluppoBlocks: function() {  
 var hasReady = SIM.hasAnyAffordableUpgrade(S);  
 var readyBadge = hasReady ? '\<span style="font-size:11px;color:var(--clr-amber-hi)"\>' + UI.esc(UI.t("readyUpgradeBadge")) + '\</span\>' : '';  
 var upgHtml = '\<div class="panel-box"\>\<div class="sec-hdr"\>\<span\>' + UI.esc(UI.t("navUpgrade")) + '\</span\>' + readyBadge + '\</div\>';  
 var upgSig = \[\];  
 var upgs = CONFIG.ERA.upgrades;  
 for (var i = 0; i \< upgs.length; i++) {  
 var u = upgs\[i\];  
 var lvl = SIM.getUpgLvl(S, u.id);  
 var cost = SIM.getUpgCost(u, lvl);  
 var pool = u.currency === "ash" ? (S.ash || 0) : (S.echo || 0);  
 var can = lvl \< u.max && pool \>= cost;  
 upgSig.push(u.id + ":" + lvl + ":" + (can ? 1 : 0));  
 var curLabel = u.currency === "ash" ? UI.t("ashLabel") : UI.t("echoLabel");  
 upgHtml += '\<div class="upg-row"\>\<div\>\<strong\>' + UI.esc(U.lang === "en" ? u.enN : u.itN) + '\</strong\> \<span style="font-size:11px;color:var(--text-secondary)"\>Lv.' + lvl + '/' + u.max + '\</span\>\<div style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(U.lang === "en" ? u.enD : u.itD) + '\</div\>\</div\>' + '\<button class="btn" data-a="buyUpg" data-id="' + u.id + '"' + (\!can ? ' disabled' : '') + '\>' + UI.esc(curLabel) + ' · ' + cost + '\</button\>\</div\>';  
 }  
 upgHtml += '\</div\>';  
  
 var ritHtml = '\<div class="panel-box"\>\<div style="font-weight:800"\>' + UI.esc(UI.t("ritualsTitle")) + '\</div\>';  
 var ritSig = \[\];  
 var rituals = CONFIG.ERA.rituals || \[\];  
 for (var r = 0; r \< rituals.length; r++) {  
 var rd = rituals\[r\];  
 var rPool = rd.currency === "ash" ? (S.ash || 0) : (S.echo || 0);  
 var rCan = rPool \>= rd.cost;  
 ritSig.push(rd.id + ":" + (rCan ? 1 : 0));  
 var rCurLabel = rd.currency === "ash" ? UI.t("ashLabel") : UI.t("echoLabel");  
 ritHtml += '\<div class="upg-row"\>\<div\>\<strong\>' + UI.esc(U.lang === "en" ? rd.enN : rd.itN) + '\</strong\>\<div style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(U.lang === "en" ? rd.enD : rd.itD) + '\</div\>\</div\>' + '\<button class="btn" data-a="performRitual" data-id="' + rd.id + '"' + (\!rCan ? ' disabled' : '') + '\>' + UI.esc(rCurLabel) + ' · ' + rd.cost + '\</button\>\</div\>';  
 }  
 ritHtml += '\</div\>';  
 return \[  
 { id: "sb-upgs", key: U.lang + "|" + upgSig.join(","), html: upgHtml },  
 { id: "sb-rituals", key: U.lang + "|" + ritSig.join(","), html: ritHtml }  
 \];  
 },  
 opzioniBlocks: function() {  
 var p = S.purchases || {};  
 var finaleBox = S.completedCycleFinale ? '\<div class="upg-row" style="flex-direction:column;align-items:flex-start"\>\<strong\>' + UI.esc(U.lang === "en" ? S.completedCycleFinale.enN : S.completedCycleFinale.itN) + '\</strong\>\<span style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(U.lang === "en" ? S.completedCycleFinale.enD : S.completedCycleFinale.itD) + '\</span\>\</div\>' : '';  
 var memIds = Array.isArray(S.unlockedMemories) ? S.unlockedMemories : \[\];  
 var memHtml = '\<div style="margin-top:8px"\>\<strong\>' + UI.esc(UI.t("memoriesTitle")) + '\</strong\>';  
 if (memIds.length === 0) {  
 memHtml += '\<div style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(UI.t("noMemoriesYet")) + '\</div\>';  
 } else {  
 for (var m = 0; m \< memIds.length; m++) {  
 var fDef = CONFIG.FINALES.find(function(x) { return x.id === memIds\[m\]; });  
 if (fDef) memHtml += '\<div class="upg-row" style="flex-direction:column;align-items:flex-start"\>\<strong\>' + UI.esc(U.lang === "en" ? fDef.enN : fDef.itN) + '\</strong\>\<span style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(U.lang === "en" ? fDef.enMemory : fDef.itMemory) + '\</span\>\</div\>';  
 }  
 }  
 memHtml += '\</div\>';  
  
 var shopHtml = '\<div class="panel-box"\>' + '\<div class="sec-hdr"\>\<span\>' + UI.esc(UI.t("monetizationTitle")) + '\</span\>\<span style="font-size:10px;color:var(--text-secondary)"\>' + UI.esc(CONFIG.GAME\_VERSION) + '\</span\>\</div\>' + finaleBox + memHtml + '\<p style="font-size:12px;color:var(--text-secondary);margin:8px 0"\>' + UI.esc(UI.t("monetizationDesc")) + '\</p\>' + '\<div class="dice-actions"\>' + '\<button class="btn" data-a="buySpeed" data-pack="x2"\>' + UI.esc(p.speedX2 ? (UI.t("buyX2") + " · " + UI.t("activeTag")) : UI.t("buyX2")) + '\</button\>' + '\<button class="btn" data-a="buySpeed" data-pack="x5"\>' + UI.esc(p.speedX5 ? (UI.t("buyX5") + " · " + UI.t("activeTag")) : UI.t("buyX5")) + '\</button\>' + '\</div\>' + '\<button class="btn" style="width:100%;margin-top:6px" data-a="buyChampion"\>' + UI.esc(UI.t("buyChampion")) + '\</button\>' + '\<div class="dice-actions" style="margin-top:8px"\>' + '\<button class="btn" data-a="toggleLang"\>' + UI.esc(UI.t("languageLabel")) + ': ' + U.lang.toUpperCase() + '\</button\>' + '\<button class="btn btn-primary" data-a="newCycle"\>' + UI.esc(UI.t("newCycleBtn")) + '\</button\>' + '\</div\>\</div\>';  
 return \[{ id: "ob-main", key: \[U.lang, S.completedCycleFinale ? S.completedCycleFinale.id : "", memIds.join(","), p.speedX2 ? 1 : 0, p.speedX5 ? 1 : 0\].join("|"), html: shopHtml }\];  
 },  
 getModalStateKey: function() {  
 if (S.pendingAbsence) return "abs\_" + S.pendingAbsence.resolvedIds.join(",") + "\_" + U.lang;  
 if (S.pendingEraFinaleModal && S.completedCycleFinale) return "fin\_" + S.completedCycleFinale.id + "\_" + U.lang;  
 if (Array.isArray(S.pendingEraPactChoices) && S.pendingEraPactChoices.length \> 0) return "pact\_" + S.eraIdx + "\_" + U.lang;  
 if (U.inspectedAnimal) return "anim\_" + U.inspectedAnimal.id + "\_" + U.lang;  
 return "none";  
 },  
 modalHtml: function() {  
 if (S.pendingAbsence) {  
 var ab = S.pendingAbsence;  
 var cards = ab.problems.map(function(pr) {  
 var done = ab.resolvedIds.indexOf(pr.id) \!== -1;  
 return '\<div class="upg-row"\>\<div\>\<strong\>' + UI.esc(U.lang === "en" ? pr.enT : pr.itT) + '\</strong\>\<div style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(U.lang === "en" ? pr.enD : pr.itD) + '\</div\>\</div\>' + '\<button class="btn" data-a="resolveAbsence" data-pid="' + pr.id + '"' + (done ? ' disabled' : '') + '\>' + UI.esc(done ? UI.t("mendedBtn") : UI.t("mendBtn")) + '\</button\>\</div\>';  
 }).join("");  
 return '\<div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title-abs"\>\<div class="modal-card"\>\<div id="modal-title-abs" style="font-weight:800"\>' + UI.esc(UI.t("absenceTitle")) + '\</div\>\<div style="font-size:12px;color:var(--text-secondary)"\>' + UI.esc(UI.t("absenceHint")) + '\</div\>' + cards + '\<button class="btn" data-a="closeAbsence"\>' + UI.esc(UI.t("closeBtn")) + '\</button\>\</div\>\</div\>';  
 }  
 if (S.pendingEraFinaleModal && S.completedCycleFinale) {  
 var f = S.completedCycleFinale;  
 return '\<div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title-fin"\>\<div class="modal-card"\>\<div id="modal-title-fin" style="font-weight:800"\>' + UI.esc(U.lang === "en" ? f.enN : f.itN) + '\</div\>\<div style="font-size:12px"\>' + UI.esc(U.lang === "en" ? f.enD : f.itD) + '\</div\>\<strong\>' + UI.esc(U.lang === "en" ? f.enMemory : f.itMemory) + '\</strong\>\<button class="btn" data-a="closeFinaleModal"\>' + UI.esc(UI.t("continuePostFinale")) + '\</button\>\<button class="btn btn-primary" data-a="newCycle"\>' + UI.esc(UI.t("newCycleBtn")) + '\</button\>\</div\>\</div\>';  
 }  
 if (Array.isArray(S.pendingEraPactChoices) && S.pendingEraPactChoices.length \> 0) {  
 var pCards = S.pendingEraPactChoices.map(function(pc) {  
 return '\<div class="upg-row"\>\<div\>\<strong\>' + UI.esc(U.lang === "en" ? pc.enN : pc.itN) + '\</strong\>\<div style="font-size:11px;color:var(--text-secondary)"\>' + UI.esc(U.lang === "en" ? pc.enD : pc.itD) + '\</div\>\</div\>\<button class="btn btn-primary" data-a="chooseEraPact" data-pid="' + pc.id + '"\>' + UI.esc(UI.t("eraPactTitle")) + '\</button\>\</div\>';  
 }).join("");  
 return '\<div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title-pact"\>\<div class="modal-card"\>\<div id="modal-title-pact" style="font-weight:800"\>' + UI.esc(UI.t("eraPactTitle")) + '\</div\>\<div style="font-size:12px;color:var(--text-secondary)"\>' + UI.esc(UI.t("eraPactHint")) + '\</div\>' + pCards + '\</div\>\</div\>';  
 }  
 if (U.inspectedAnimal) {  
 var ia = U.inspectedAnimal;  
 var vMeta = SIM.getVirtueMeta(ia.virtue);  
 var xMeta = SIM.getViceMeta(ia.vice);  
 var bInspIdx = SIM.clamp(U.inspectedBiomeIdx || 0, 0, CONFIG.BIOMES.length - 1);  
 var bInsp = (S.biomes && S.biomes\[bInspIdx\]) || {};  
 var bDefInsp = CONFIG.BIOMES\[bInspIdx\] || CONFIG.BIOMES\[0\];  
 var roleTxt = ia.isChampion ? UI.t("championTag") : (ia.isKing ? UI.t("monarchRole") : (ia.id === bInsp.dissidentId || ia.specialRole === "dissident" ? UI.t("dissidentTag") : (ia.id === bInsp.prophetId || ia.specialRole === "prophet" ? UI.t("prophetTag") : UI.t("inhabitantRole"))));  
 var story = (Array.isArray(ia.history) && ia.history.length \> 0) ? (U.lang === "en" ? ia.history\[0\].en : ia.history\[0\].it) : (ia.kills \> 0 ? UI.t("storyFighter") : UI.t("storyObserver"));  
 return '\<div class="modal-backdrop" data-backdrop="1" role="dialog" aria-modal="true" aria-labelledby="modal-title-anim"\>\<div class="modal-card"\>' + '\<div class="sec-hdr"\>\<span id="modal-title-anim"\>' + UI.esc(ia.name) + '\</span\>\<span style="font-size:12px;color:var(--clr-amber-hi)"\>' + UI.esc(roleTxt) + '\</span\>\</div\>' + '\<div class="kv-row"\>\<span\>' + UI.esc(UI.t("originLabel")) + '\</span\>\<strong\>' + UI.esc(U.lang === "en" ? bDefInsp.enName : bDefInsp.itName) + '\</strong\>\</div\>' + '\<div class="kv-row"\>\<span\>' + UI.esc(UI.t("stageLabel")) + '\</span\>\<strong\>' + UI.esc(UI.stageText(ia.stage)) + '\</strong\>\</div\>' + '\<div class="kv-row"\>\<span\>' + UI.esc(UI.t("virtueLabel")) + '\</span\>\<strong\>' + UI.esc(U.lang === "en" ? vMeta.enN : vMeta.itN) + '\</strong\>\</div\>' + '\<div class="kv-row"\>\<span\>' + UI.esc(UI.t("viceLabel")) + '\</span\>\<strong\>' + UI.esc(U.lang === "en" ? xMeta.enN : xMeta.itN) + '\</strong\>\</div\>' + '\<div style="font-size:12px;color:var(--text-secondary)"\>' + UI.esc(UI.quirkText(ia)) + '\</div\>' + '\<div style="font-size:12px"\>' + UI.esc(story) + '\</div\>' + '\<button class="btn" data-a="closeInspect"\>' + UI.esc(UI.t("closeBtn")) + '\</button\>' + '\</div\>\</div\>';  
 }  
 return "";  
 },  
 full: function(opts) {  
 if (\!S) return;  
 var isAutoTick = \!\!(opts && opts.autoTick);  
 if (U.inspectedAnimal && \!isInspectedAnimalAlive()) U.inspectedAnimal = null;  
 var prevScroll = isAutoTick ? (window.scrollY || 0) : 0;  
 var tabs = \[  
 { id: "tab-kaos", ico: ICONS.paw(18), v: "kaos", lbl: UI.t("navHome") },  
 { id: "tab-bioma", ico: ICONS.biomesIcon(18), v: "bioma", lbl: UI.t("navBiomes") },  
 { id: "tab-mappa", ico: ICONS.mapIcon(18), v: "mappa", lbl: UI.t("navMap") },  
 { id: "tab-sviluppo", ico: ICONS.arrowUp(18), v: "sviluppo", lbl: UI.t("navUpgrade") },  
 { id: "tab-opzioni", ico: ICONS.crown(18), v: "opzioni", lbl: UI.t("navOptions") }  
 \];  
 var langChanged = U.\_lastTabLang \!== U.lang;  
 for (var i = 0; i \< tabs.length; i++) {  
 var el = document.getElementById(tabs\[i\].id);  
 if (el) {  
 if (langChanged || \!el.querySelector("span")) {  
 el.innerHTML = tabs\[i\].ico + '\<span\>' + UI.esc(tabs\[i\].lbl) + '\</span\>';  
 }  
 var selStr = String(U.tab === tabs\[i\].v);  
 if (el.getAttribute("aria-selected") \!== selStr) el.setAttribute("aria-selected", selStr);  
 }  
 }  
 if (langChanged) {  
 U.\_lastTabLang = U.lang;  
 if (document.documentElement) document.documentElement.lang = U.lang;  
 }  
 var main = document.getElementById("app-main");  
 if (main) {  
 var mode = U.tab || "kaos";  
 var shell = main.querySelector('\[data-tab-shell="' + mode + '"\]');  
 if (\!shell) {  
 main.innerHTML = "";  
 shell = document.createElement("div");  
 shell.setAttribute("data-tab-shell", mode);  
 if (mode === "kaos") {  
 shell.className = "home-stage";  
 var sceneHost = document.createElement("div");  
 sceneHost.id = "box-scene-host";  
 shell.appendChild(sceneHost);  
 var blocksHost = document.createElement("div");  
 blocksHost.setAttribute("data-blocks-host", "kaos");  
 blocksHost.style.display = "flex";  
 blocksHost.style.flexDirection = "column";  
 blocksHost.style.gap = "8px";  
 shell.appendChild(blocksHost);  
 } else {  
 shell.className = "card";  
 }  
 main.appendChild(shell);  
 }  
 if (mode === "kaos") {  
 var bHost = shell.querySelector('\[data-blocks-host="kaos"\]') || shell;  
 this.renderBlocks(bHost, this.homeBlocks());  
 } else if (mode === "bioma") {  
 this.renderBlocks(shell, this.biomaBlocks());  
 } else if (mode === "mappa") {  
 this.renderBlocks(shell, this.mappaBlocks());  
 } else if (mode === "sviluppo") {  
 this.renderBlocks(shell, this.sviluppoBlocks());  
 } else {  
 this.renderBlocks(shell, this.opzioniBlocks());  
 }  
 }  
 var modalRoot = document.getElementById("modal-root");  
 var nextModalKey = this.getModalStateKey();  
 if (modalRoot && (\!isAutoTick || nextModalKey \!== U.lastModalKey)) {  
 if (nextModalKey \!== "none" || U.lastModalKey \!== "none" || modalRoot.innerHTML \!== "") {  
 modalRoot.innerHTML = this.modalHtml();  
 }  
 U.lastModalKey = nextModalKey;  
 }  
 this.lightTick();  
 if (isAutoTick && prevScroll \> 0 && (window.scrollY || 0) \!== prevScroll) {  
 window.scrollTo(0, prevScroll);  
 }  
 if (window.NHW\_DIORAMA\_SKIN && typeof window.NHW\_DIORAMA\_SKIN.refresh === "function") {  
 try { window.NHW\_DIORAMA\_SKIN.refresh(); } catch (e) {}  
 }  
 }  
};  
  
function handleAction(act, el) {  
 var shouldSave = true;  
 if (act === "goTab") {  
 var rawTab = el.getAttribute("data-tab") || "kaos";  
 U.tab = VALID\_TABS\[rawTab\] ? rawTab : "kaos";  
 U.inspectedAnimal = null;  
 if (S) S.activeTab = U.tab;  
 shouldSave = false;  
 } else if (act === "selectBiome" || act === "openBiome") {  
 var rawBiome = Number(el.getAttribute("data-bidx"));  
 U.selectedBiomeIdx = SIM.clamp(isFinite(rawBiome) ? rawBiome : 0, 0, CONFIG.BIOMES.length - 1);  
 if (act === "openBiome") {  
 U.tab = "bioma";  
 U.inspectedAnimal = null;  
 if (S) S.activeTab = "bioma";  
 }  
 shouldSave = false;  
 } else if (act === "openNextEra") {  
 if (SIM.openNextEra(S).ok) playSound("era\_open");  
 } else if (act === "chooseEraPact") {  
 SIM.chooseEraPact(S, el.getAttribute("data-pid"));  
 } else if (act === "petKaos") {  
 if (SIM.petKaos(S)) { U.bubbleMsg = UI.t("petBubble"); playSound("pet\_purr"); }  
 } else if (act === "playKaos") {  
 if (SIM.playWithKaos(S)) { U.bubbleMsg = UI.t("playBubble"); playSound("pet\_purr", { pitchMult: 1.08 }); }  
 } else if (act === "letCapriceRun") {  
 SIM.letCapriceRunCourse(S);  
 } else if (act === "useTool") {  
 var bIdx = U.selectedBiomeIdx || 0;  
 var bDef = CONFIG.BIOMES\[bIdx\] || CONFIG.BIOMES\[0\];  
 var res = SIM.applyDomesticTool(S, el.getAttribute("data-tid"), bIdx);  
 if (res.ok) {  
 var tLabel = U.lang === "en" ? res.tool.enN : res.tool.itN;  
 var bLabel = U.lang === "en" ? bDef.enName : bDef.itName;  
 U.bubbleMsg = res.tool.target === "kaos" ? (UI.t("usedToolBubble") + " " + tLabel + ".") : (UI.t("usedToolBubble") + " " + tLabel + " (" + bLabel + ").");  
 playSound("peace\_ritual");  
 }  
 } else if (act === "buyPeace") {  
 if (SIM.buyPeace(S)) { UI.toast(UI.t("peaceBoughtToast")); playSound("peace\_ritual"); }  
 } else if (act === "toggleHoldDie") {  
 if (SIM.toggleHoldDie(S, Number(el.getAttribute("data-idx") || 0))) playSound("dice\_tap", { soft: true });  
 } else if (act === "rerollDice") {  
 if (SIM.rerollUnlockedDice(S)) playSound("dice\_tap");  
 } else if (act === "summonSelectedBiome") {  
 if (SIM.summonAllToBiome(S, U.selectedBiomeIdx || 0)) playSound("soft\_summon");  
 } else if (act === "confirmDice") {  
 var born = SIM.resolvePendingDice(S);  
 UI.toast(born \> 0 ? UI.t("birthsDoneToast") : UI.t("noBirthsToast"));  
 playSound("dice\_tap", { pitchMult: 1.15 });  
 } else if (act === "electKing") {  
 SIM.electKing(S.biomes\[U.selectedBiomeIdx || 0\], el.getAttribute("data-id"), S);  
 } else if (act === "inspectAnimal") {  
 var bI = Number(el.getAttribute("data-bidx") || 0);  
 var spI = Number(el.getAttribute("data-sp") || 0);  
 var idA = el.getAttribute("data-id");  
 U.inspectedBiomeIdx = isFinite(bI) ? bI : 0;  
 var bObj = S.biomes && S.biomes\[U.inspectedBiomeIdx\];  
 var spObj = bObj && bObj.species && bObj.species\[spI\];  
 var inds = (spObj && spObj.individuals) ? spObj.individuals : \[\];  
 for (var i = 0; i \< inds.length; i++) if (inds\[i\].id === idA) { U.inspectedAnimal = inds\[i\]; break; }  
 shouldSave = false;  
 } else if (act === "closeInspect") {  
 U.inspectedAnimal = null;  
 shouldSave = false;  
 } else if (act === "buyUpg") {  
 var uid = el.getAttribute("data-id");  
 var upg = null;  
 for (var u = 0; u \< CONFIG.ERA.upgrades.length; u++) {  
 if (CONFIG.ERA.upgrades\[u\].id === uid) { upg = CONFIG.ERA.upgrades\[u\]; break; }  
 }  
 if (upg) {  
 var lvl = SIM.getUpgLvl(S, uid);  
 var cost = SIM.getUpgCost(upg, lvl);  
 var pool = upg.currency === "ash" ? S.ash : S.echo;  
 if (lvl \< upg.max && pool \>= cost) {  
 if (upg.currency === "ash") S.ash -= cost; else S.echo -= cost;  
 S.upgrades\[uid\] = lvl + 1;  
 }  
 }  
 } else if (act === "performRitual") {  
 if (SIM.performRitual(S, el.getAttribute("data-id"))) { UI.toast(UI.t("ritualDoneToast")); playSound("peace\_ritual"); }  
 } else if (act === "buySpeed") {  
 SIM.buySpeedPack(S, el.getAttribute("data-pack"));  
 UI.toast(UI.t("speedUpdatedToast") + " (x" + SIM.getSpeedMultiplier(S) + ")");  
 } else if (act === "buyChampion") {  
 SIM.buySpecialChampionPack(S);  
 UI.toast(UI.t("championReadyToast"));  
 } else if (act === "resolveAbsence") {  
 SIM.resolveAbsenceChoice(S, el.getAttribute("data-pid"));  
 } else if (act === "closeAbsence") {  
 S.pendingAbsence = null;  
 } else if (act === "closeFinaleModal") {  
 S.pendingEraFinaleModal = false;  
 } else if (act === "toggleLang") {  
 U.lang = U.lang === "it" ? "en" : "it";  
 } else if (act === "newCycle") {  
 if (S && \!S.postFinaleMode && typeof window.confirm === "function") {  
 if (\!window.confirm(UI.t("newCycleConfirm"))) return;  
 }  
 var keptPrestige = (S && S.prestige) || 0;  
 var keptMemories = Array.isArray(S && S.unlockedMemories) ? S.unlockedMemories.slice() : \[\];  
 var keptPurchases = Object.assign({ speedX2: false, speedX5: false, specialChampionCredits: 0 }, (S && S.purchases) || {});  
 S = SIM.createFreshState();  
 S.prestige = keptPrestige;  
 S.unlockedMemories = keptMemories;  
 S.purchases = keptPurchases;  
 U.tab = "kaos";  
 U.bubbleMsg = "";  
 U.inspectedAnimal = null;  
 U.lastModalKey = "";  
 UI.toast(UI.t("newCycleToast"));  
 }  
 if (shouldSave) SAVE.write();  
 RENDER.full({ autoTick: false });  
}  
  
function bootstrap() {  
 var brandIco = document.getElementById("brand-ico");  
 if (brandIco) brandIco.innerHTML = ICONS.paw(18);  
 var loaded = SAVE.read();  
 S = loaded || SIM.createFreshState();  
 if (S) S.activeTab = U.tab;  
 if (loaded && loaded.\_loadedSavedAtMs) {  
 var elSec = Math.floor((Date.now() - loaded.\_loadedSavedAtMs) / 1000);  
 delete loaded.\_loadedSavedAtMs;  
 SIM.applyOfflineElapsed(S, elSec);  
 }  
 function getUiStateSig() {  
 if (\!S) return "";  
 var petR = SIM.getPetCooldownRemSec(S) === 0 ? 1 : 0;  
 var playR = SIM.getPlayCooldownRemSec(S) === 0 ? 1 : 0;  
 var treatR = (S.attention || 0) \>= 14 ? 1 : 0;  
 var laserR = ((S.attention || 0) \>= 16 && (S.echo || 0) \>= 1) ? 1 : 0;  
 var copertaR = ((S.attention || 0) \>= 18 && (S.echo || 0) \>= 2) ? 1 : 0;  
 var nastroR = ((S.attention || 0) \>= 22 && (S.ash || 0) \>= 2) ? 1 : 0;  
 var spruzR = ((S.attention || 0) \>= 25 && (S.echo || 0) \>= 2 && (S.ash || 0) \>= 1) ? 1 : 0;  
 var goalR = SIM.isCurrentEraObjectiveComplete(S) ? 1 : 0;  
 var capR = S.pendingCaprice ? 1 : 0;  
 var warR = S.activeWar ? 1 : 0;  
 var diceR = S.pendingDice ? 1 : 0;  
 var upgR = SIM.hasAnyAffordableUpgrade(S) ? 1 : 0;  
 return \[U.tab, S.eraIdx, petR, playR, treatR, laserR, copertaR, nastroR, spruzR, goalR, capR, warR, diceR, upgR\].join("");  
 }  
 U.\_lastUiSig = getUiStateSig();  
 U.\_saveDirty = true;  
 RENDER.full({ autoTick: false });  
 setInterval(function() {  
 if (\!S || document.hidden) return;  
 var mult = SIM.getSpeedMultiplier(S);  
 var needFull = false;  
 for (var s = 0; s \< mult; s++) {  
 if (SIM.stepTime(S, 1, false)) needFull = true;  
 }  
 U.\_saveDirty = true;  
 var nextSig = getUiStateSig();  
 if (nextSig \!== U.\_lastUiSig) {  
 U.\_lastUiSig = nextSig;  
 needFull = true;  
 }  
 if (needFull) {  
 RENDER.full({ autoTick: true });  
 } else {  
 RENDER.lightTick();  
 }  
 }, 1000);  
 setInterval(function() {  
 if (S && U.\_saveDirty && \!document.hidden) SAVE.write();  
 }, 10000);  
}  
  
document.addEventListener("click", function(ev) {  
 var node = ev.target && ev.target.nodeType === 3 ? ev.target.parentNode : ev.target;  
 if (node && node.getAttribute && node.getAttribute("data-backdrop") === "1") {  
 if (U.inspectedAnimal) { U.inspectedAnimal = null; RENDER.full({ autoTick: false }); }  
 return;  
 }  
 var btn = node && node.closest ? node.closest("\[data-a\], \[data-tab\]") : null;  
 if (\!btn || btn.disabled) return;  
 ev.preventDefault();  
 var act = btn.getAttribute("data-a") || (btn.hasAttribute("data-tab") ? "goTab" : "");  
 if (act) handleAction(act, btn);  
});  
  
document.addEventListener("keydown", function(ev) {  
 if (ev.key === "Escape") {  
 if (U.inspectedAnimal) { U.inspectedAnimal = null; RENDER.full({ autoTick: false }); }  
 else if (S && S.pendingAbsence) { S.pendingAbsence = null; SAVE.write(); RENDER.full({ autoTick: false }); }  
 else if (S && S.pendingEraFinaleModal) { S.pendingEraFinaleModal = false; SAVE.write(); RENDER.full({ autoTick: false }); }  
 }  
});  
  
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootstrap); else bootstrap();���
����"use strict"; var I18N = { it: { yearShort: "Anno", navHome: "Scatola", navBiomes: "Biomi", navMap: "Mappa", navUpgrade: "Sviluppo", navOptions: "Ciclo", gaugeKaos: "Kaos", gaugeSerenity: "Serenità", gaugeFreedom: "Libertà", gaugeMemory: "Memoria", attLabel: "Sguardo", sapLabel: "Linfa", echoLabel: "Eco", ashLabel: "Cenere", petBtn: "Accarezza", playBtn: "Gioca", treatBtn: "Croccantino", journalTitle: "Giornale della Scatola", culpritPrefix: "Motivo", confirmBirths: "Accogli nascite", rerollDiceBtn: "Rilancia altri", summonSelectedBiomeBtn: "Chiama nel bioma", holdBadge: "Tenuto", tapDieHint: "Tocca per tenere · Rilancia gli altri", capriceBannerTitle: "Un capriccio agita la scatola", letCapriceRunBtn: "Lascia fare", distractCapriceBtn: "Distrai", sprayCapriceBtn: "Spruzzino", eraGoalPrefix: "Obiettivo d'Era", eraGoalReady: "Obiettivo compiuto", eraGoalPending: "Obiettivo in corso", openNextEraBtn: "Apri la nuova Era", openFinaleBtn: "Concludi le 5 Ere", eraPactTitle: "Patto d'Era", eraPactHint: "Scegli 1 Patto d'Era attivo fino a fine ciclo:", memoriesTitle: "Ricordi di Prestigio", noMemoriesYet: "Nessun Ricordo sbloccato ancora.", mapTitle: "Mappa dei Confini e Patti", slotsLabel: "Territori", pactsTitle: "Patti spontanei", noPacts: "Nessun patto attivo tra i biomi.", pactFragile: "Patto fragile", pactTruce: "Tregua e scambio", pactSupport: "Patto di sostegno", peaceBtn: "Stringi tregua", peaceBoughtToast: "Tregua stretta sui fronti.", monarchTitle: "Monarca del Bioma", noMonarch: "Trono vacante · Sussurra a un candidato", monarchRole: "Monarca", inhabitantRole: "Abitante", virtueLabel: "Virtù", viceLabel: "Vizio", stageLabel: "Fase", originLabel: "Bioma", vitalityGauge: "Vigore", prophetTag: "Profeta", dissidentTag: "Dissidente", championTag: "Campione", inhabitantsTitle: "Abitanti (tocca per osservare)", freedomNote: "Il libero arbitrio guida gli animali: puoi solo osservare.", climateSerene: "Sereno", climateUnrest: "Inquieto", climateTurmoil: "In fermento", ritualsTitle: "Rituali del Custode", ritualDoneToast: "Rituale compiuto.", readyUpgradeBadge: "Pronto", monetizationTitle: "Ritmo e Campioni Speciali", monetizationDesc: "Zero pubblicità e zero cosmetici puri: puoi accelerare il tempo per scoprire più mondi o chiamare un Campione speciale.", buyX2: "Velocità x2 (5 €)", buyX5: "Velocità x5 (10 €)", activeTag: "Attivo", speedUpdatedToast: "Velocità aggiornata", buyChampion: "Campione Speciale 500 anni (1 €)", championReadyToast: "Campione speciale pronto per entrare con Kaos.", languageLabel: "Lingua", newCycleBtn: "Ciclo prestigioso", newCycleConfirm: "Sei a metà del ciclo prima del finale: vuoi davvero avviare un nuovo ciclo?", newCycleToast: "Nuovo ciclo avviato.", continuePostFinale: "Oltre il finale", absenceTitle: "Mentre non guardavi...", absenceHint: "Scegli fino a 2 nodi da sciogliere; il resto evolve da solo.", mendBtn: "Sciogli", mendedBtn: "Sciolto", closeBtn: "Chiudi", petBubble: "Kaos socchiude gli occhi viola e fa le fusa.", playBubble: "Kaos scatta dietro l'ombra e si carica di energia.", usedToolBubble: "Usato", birthsDoneToast: "Nuovi abitanti nella scatola.", noBirthsToast: "Nessuna nascita possibile ora", stageCub: "Cucciolo", stageYoung: "Giovane", stageAdult: "Adulto", stageElder: "Anziano", stageDying: "Morente", quirkGeneric: "Annusa l'aria della scatola cercando un angolo tranquillo.", quirkFierce: "Tiene il muso alto come chi non arretra davanti a nessuno.", quirkWise: "Osserva i movimenti delle zampe prima di muoversi.", quirkHot: "Ha la coda inquieta e poca pazienza con i vicini.", quirkLazy: "Si allunga al caldo come se il tempo non avesse fretta.", storyFighter: "Ha affrontato gli scontri tra biomi lasciando il segno nella cronaca.", storyObserver: "Segue il suo istinto nella scatola senza mai ricevere ordini dalla Mano." }, en: { yearShort: "Year", navHome: "Box", navBiomes: "Biomes", navMap: "Map", navUpgrade: "Growth", navOptions: "Cycle", gaugeKaos: "Kaos", gaugeSerenity: "Serenity", gaugeFreedom: "Freedom", gaugeMemory: "Memory", attLabel: "Gaze", sapLabel: "Sap", echoLabel: "Echo", ashLabel: "Ash", petBtn: "Pet", playBtn: "Play", treatBtn: "Treat", journalTitle: "Box Gazette", culpritPrefix: "Cause", confirmBirths: "Welcome births", rerollDiceBtn: "Reroll rest", summonSelectedBiomeBtn: "Call into biome", holdBadge: "Held", tapDieHint: "Tap to hold · Reroll the rest", capriceBannerTitle: "A whim stirs the box", letCapriceRunBtn: "Let it be", distractCapriceBtn: "Distract", sprayCapriceBtn: "Spray", eraGoalPrefix: "Era Goal", eraGoalReady: "Goal complete", eraGoalPending: "Goal in progress", openNextEraBtn: "Open next Era", openFinaleBtn: "Conclude the 5 Eras", eraPactTitle: "Era Pact", eraPactHint: "Choose 1 Era Pact active through cycle end:", memoriesTitle: "Prestige Memories", noMemoriesYet: "No Memories unlocked yet.", mapTitle: "Borders & Pacts Map", slotsLabel: "Territories", pactsTitle: "Spontaneous pacts", noPacts: "No active pacts between biomes.", pactFragile: "Fragile pact", pactTruce: "Truce & trade", pactSupport: "Support pact", peaceBtn: "Call a truce", peaceBoughtToast: "Truce struck across fronts.", monarchTitle: "Biome Monarch", noMonarch: "Vacant throne · Whisper to a candidate", monarchRole: "Monarch", inhabitantRole: "Inhabitant", virtueLabel: "Virtue", viceLabel: "Vice", stageLabel: "Stage", originLabel: "Biome", vitalityGauge: "Vigor", prophetTag: "Prophet", dissidentTag: "Dissident", championTag: "Champion", inhabitantsTitle: "Inhabitants (tap to observe)", freedomNote: "Free will guides animals: you can only observe.", climateSerene: "Serene", climateUnrest: "Restless", climateTurmoil: "In turmoil", ritualsTitle: "Keeper Rituals", ritualDoneToast: "Ritual complete.", readyUpgradeBadge: "Ready", monetizationTitle: "Pace & Special Champions", monetizationDesc: "Zero ads and zero pure cosmetics: speed up time to explore more worlds or summon a Special Champion.", buyX2: "Speed x2 (€5)", buyX5: "Speed x5 (€10)", activeTag: "Active", speedUpdatedToast: "Speed updated", buyChampion: "Special Champion 500y (€1)", championReadyToast: "Special Champion ready to enter with Kaos.", languageLabel: "Language", newCycleBtn: "Prestige cycle", newCycleConfirm: "You are mid-cycle before the ending: start a new cycle anyway?", newCycleToast: "New cycle started.", continuePostFinale: "Past the ending", absenceTitle: "While you looked away...", absenceHint: "Pick up to 2 knots to mend; the rest evolves on its own.", mendBtn: "Mend", mendedBtn: "Mended", closeBtn: "Close", petBubble: "Kaos half-closes his purple eyes and purrs.", playBubble: "Kaos darts after the shadow and charges with energy.", usedToolBubble: "Used", birthsDoneToast: "New inhabitants in the box.", noBirthsToast: "No births possible right now", stageCub: "Cub", stageYoung: "Young", stageAdult: "Adult", stageElder: "Elder", stageDying: "Dying", quirkGeneric: "Sniffs the air of the box looking for a quiet corner.", quirkFierce: "Holds its chin high like one who backs down from no one.", quirkWise: "Watches the movement of paws before taking a step.", quirkHot: "Has a restless tail and little patience with neighbors.", quirkLazy: "Stretches in the warmth as if time had no rush.", storyFighter: "Faced clashes across biomes, leaving a mark in the chronicle.", storyObserver: "Follows his instinct in the box without ever taking orders from the Hand." } };

var BIOME_BORDER_HEX = ["#22c55e", "#f59e0b", "#38bdf8", "#cbd5e1", "#a3e635"];
var VALID_TABS = { kaos: true, bioma: true, mappa: true, sviluppo: true, opzioni: true };

var ICONS = { svgWrap: function(inner, size) { var sz = size || 20; return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>'; }, paw: function(sz) { return this.svgWrap('<circle cx="12" cy="14" r="4"/><circle cx="7" cy="9" r="1.5"/><circle cx="10.5" cy="7" r="1.5"/><circle cx="14" cy="7" r="1.5"/><circle cx="17" cy="9" r="1.5"/>', sz); }, biomesIcon: function(sz) { return this.svgWrap('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>', sz); }, mapIcon: function(sz) { return this.svgWrap('<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>', sz); }, arrowUp: function(sz) { return this.svgWrap('<polyline points="18 15 12 9 6 15"/><line x1="12" y1="9" x2="12" y2="20"/>', sz); }, crown: function(sz) { return this.svgWrap('<path d="M3 18h18l-2-11-5 5-2-7-2 7-5-5-2 11z"/>', sz); }, heart: function(sz) { return this.svgWrap('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>', sz); }, echo: function(sz) { return this.svgWrap('<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="10"/>', sz); }, catFaceActive: function(sz) { return this.svgWrap('<polygon points="6,9 5,4 10,7"/><polygon points="18,9 19,4 14,7"/><circle cx="12" cy="13" r="6"/><circle cx="10" cy="12" r="1"/><circle cx="14" cy="12" r="1"/>', sz); }, parchmentSvg: function() { return this.mapIcon(22); }, animalArt: function(speciesIdx, sz) { var s = sz || 24; var r = 4 + (speciesIdx || 0); return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="13" r="' + r + '"/><circle cx="10" cy="12" r="1"/><circle cx="14" cy="12" r="1"/></svg>'; } };

var S = null;
var U = { tab: "kaos", selectedBiomeIdx: 0, lang: "it", inspectedAnimal: null, inspectedBiomeIdx: 0, bubbleMsg: "", lastModalKey: "", _lastTabLang: "", _saveDirty: false };

function playSound(soundId, opts) {
 if (typeof window !== "undefined" && window.NHW_AUDIO && typeof window.NHW_AUDIO.play === "function") {
 try { window.NHW_AUDIO.play(soundId, opts || {}); } catch (e) {}
 }
}

function isInspectedAnimalAlive() {
 if (!U.inspectedAnimal || !S || !Array.isArray(S.biomes)) return false;
 var bIdx = SIM.clamp(U.inspectedBiomeIdx || 0, 0, S.biomes.length - 1);
 var bObj = S.biomes[bIdx];
 if (!bObj || !Array.isArray(bObj.species)) return false;
 var targetId = U.inspectedAnimal.id;
 for (var k = 0; k < bObj.species.length; k++) {
 var inds = bObj.species[k].individuals || [];
 for (var i = 0; i < inds.length; i++) if (inds[i] && inds[i].id === targetId) return true;
 }
 return false;
}

var READ_STATE = {
 getEraGoalProgress: function(st) {
 if (!st) return { done: false, current: 0, target: 1 };
 var idx = SIM.clamp(st.eraIdx || 0, 0, CONFIG.ERAS.length - 1);
 var ep = st.eraProgress || {};
 if (idx === 0) return { done: SIM.isCurrentEraObjectiveComplete(st), current: SIM.countActiveBiomes(st), target: 3 };
 if (idx === 1) return { done: SIM.isCurrentEraObjectiveComplete(st), current: SIM.countOccupiedThrones(st), target: 3 };
 if (idx === 2) return { done: SIM.isCurrentEraObjectiveComplete(st), current: ep.cleanWarWin ? 1 : ((st.pacts && st.pacts.length) || 0), target: ep.cleanWarWin ? 1 : 2 };
 if (idx === 3) return { done: (ep.calmYears || 0) >= 15, current: Math.floor(ep.calmYears || 0), target: 15 };
 return { done: (ep.kaosWishesDone || 0) >= 3, current: ep.kaosWishesDone || 0, target: 3 };
 },
 getSceneAttrs: function(st, selBiomeIdx) {
 var mood = SIM.getKaosMoodMeta(st);
 var climates = Array.isArray(st && st.biomes) ? st.biomes.map(function(b) { return b.climateStatus || "sereno"; }).join(",") : "sereno,sereno,sereno,sereno,sereno";
 var war = st && st.activeWar ? (st.activeWar.atkIdx + "-" + st.activeWar.defIdx) : "none";
 var caprice = st && st.pendingCaprice ? String(st.pendingCaprice.biomeIdx || 0) : "none";
 return { mood: mood.id, selectedBiome: String(SIM.clamp(selBiomeIdx || 0, 0, CONFIG.BIOMES.length - 1)), climates: climates, war: war, caprice: caprice };
 }
};

var UI = {
 t: function(k) { var d = I18N[U.lang] || I18N.it; return d[k] !== undefined ? d[k] : k; },
 esc: function(str) { return String(str == null ? "" : str).replace(/[&<>"']/g, function(c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); },
 toast: function(msg) { var el = document.getElementById("toast"); if (!el) return; el.textContent = String(msg || ""); el.className = "on"; clearTimeout(U._toastT); U._toastT = setTimeout(function() { el.className = ""; }, 2200); },
 climateText: function(status) { if (status === "fermento") return this.t("climateTurmoil"); if (status === "inquieto") return this.t("climateUnrest"); return this.t("climateSerene"); },
 pactText: function(kind) { if (kind === "pact_fragile") return this.t("pactFragile"); if (kind === "pact_support") return this.t("pactSupport"); return this.t("pactTruce"); },
 stageText: function(stage) { if (stage === "morente") return this.t("stageDying"); if (stage === "anziano") return this.t("stageElder"); if (stage === "adulto") return this.t("stageAdult"); if (stage === "giovane") return this.t("stageYoung"); return this.t("stageCub"); },
 quirkText: function(ind) { if (!ind) return this.t("quirkGeneric"); if (ind.virtue === "fiero") return this.t("quirkFierce"); if (ind.virtue === "saggio") return this.t("quirkWise"); if (ind.vice === "collerico") return this.t("quirkHot"); if (ind.vice === "pigro") return this.t("quirkLazy"); return this.t("quirkGeneric"); },
 roleTag: function(ind, bState) { if (!ind) return ""; if (ind.isChampion) return " ★ " + this.t("championTag"); if (ind.id === bState.dissidentId || ind.specialRole === "dissident") return " · " + this.t("dissidentTag"); if (ind.id === bState.prophetId || ind.specialRole === "prophet") return " · " + this.t("prophetTag"); return ""; }
};

var SAVE = {
 write: function() {
 try {
 if (!S) return;
 localStorage.setItem(CONFIG.SAVE_KEY, JSON.stringify({ schemaVersion: CONFIG.SCHEMA_VERSION, savedAtMs: Date.now(), S: S, prefs: { lang: U.lang, biomeIdx: U.selectedBiomeIdx } }));
 U._saveDirty = false;
 } catch (e) {}
 },
 read: function() {
 try {
 var raw = localStorage.getItem(CONFIG.SAVE_KEY);
 var savedAtMs = 0;
 if (!raw && Array.isArray(CONFIG.LEGACY_SAVE_KEYS)) {
 for (var i = 0; i < CONFIG.LEGACY_SAVE_KEYS.length; i++) {
 raw = localStorage.getItem(CONFIG.LEGACY_SAVE_KEYS[i]);
 if (raw) break;
 }
 }
 if (!raw) return null;
 var parsed = JSON.parse(raw);
 var rawState = parsed && parsed.S ? parsed.S : parsed;
 if (!rawState || typeof rawState !== "object") return null;
 savedAtMs = parsed && parsed.savedAtMs ? parsed.savedAtMs : 0;
 if (parsed && parsed.prefs && (parsed.prefs.lang === "en" || parsed.prefs.lang === "it")) U.lang = parsed.prefs.lang;
 if (parsed && parsed.prefs && typeof parsed.prefs.biomeIdx === "number" && isFinite(parsed.prefs.biomeIdx)) {
 U.selectedBiomeIdx = SIM.clamp(parsed.prefs.biomeIdx, 0, CONFIG.BIOMES.length - 1);
 }
 var migrated = SIM.migrateState(rawState);
 if (migrated && migrated.activeTab && VALID_TABS[migrated.activeTab]) U.tab = migrated.activeTab;
 migrated._loadedSavedAtMs = savedAtMs;
 return migrated;
 } catch (e) { return null; }
 }
};

var RENDER = {
 setNeedle: function(id, val0to100) {
 var el = document.getElementById(id);
 if (!el) return;
 var norm = SIM.clamp((val0to100 || 0) / 100, 0, 1);
 var deg = -72 + norm * 144;
 var nextTr = "rotate(" + deg.toFixed(1) + "deg)";
 if (el.style.transform !== nextTr) el.style.transform = nextTr;
 },
 fillPill: function(elId, label, val0to100, displayVal) {
 var el = document.getElementById(elId);
 if (!el) return;
 var pct = SIM.clamp(Math.round(val0to100 || 0), 0, 100);
 var pctStr = pct + "%";
 if (el._lastPct !== pctStr) {
 el._lastPct = pctStr;
 el.style.setProperty("--fill", pctStr);
 }
 var valStr = String(displayVal !== undefined ? displayVal : pct);
 var lblNode = el.querySelector(".skin-pill-lbl");
 var valNode = el.querySelector(".skin-pill-val");
 if (lblNode && valNode) {
 if (lblNode.textContent !== label) lblNode.textContent = label;
 if (valNode.textContent !== valStr) valNode.textContent = valStr;
 } else {
 var fullTxt = label + ": " + valStr;
 if (el._lastTxt !== fullTxt || el.textContent !== fullTxt) {
 el._lastTxt = fullTxt;
 el.textContent = fullTxt;
 }
 }
 },
 syncScene: function() {
 if (!S) return;
 var host = document.getElementById("box-scene-host");
 if (host && typeof NHW_ART !== "undefined") {
 if (NHW_ART.syncSceneHost) NHW_ART.syncSceneHost(host, READ_STATE.getSceneAttrs(S, U.selectedBiomeIdx));
 if (NHW_ART.proofStageHtml && host.getAttribute("data-rendered-biome") !== String(U.selectedBiomeIdx)) {
 host.setAttribute("data-rendered-biome", String(U.selectedBiomeIdx));
 host.innerHTML = NHW_ART.proofStageHtml(U.selectedBiomeIdx);
 }
 }
 },
 lightTick: function() {
 if (!S) return;
 var era = SIM.getCurrentEraMeta(S);
 var eraEl = document.getElementById("hdr-era");
 if (eraEl) {
 var eraTxt = U.lang === "en" ? era.enN : era.itN;
 var nextEraLine = eraTxt + " · " + UI.t("yearShort") + " " + SIM.getYears(S);
 if (eraEl.textContent !== nextEraLine) eraEl.textContent = nextEraLine;
 }
 if (U._lastGaugeLang !== U.lang) {
 U._lastGaugeLang = U.lang;
 var gk = document.getElementById("lbl-gauge-kaos"); if (gk) gk.textContent = UI.t("gaugeKaos");
 var gs = document.getElementById("lbl-gauge-serenity"); if (gs) gs.textContent = UI.t("gaugeSerenity");
 var gf = document.getElementById("lbl-gauge-freedom"); if (gf) gf.textContent = UI.t("gaugeFreedom");
 var gm = document.getElementById("lbl-gauge-memory"); if (gm) gm.textContent = UI.t("gaugeMemory");
 }
 this.setNeedle("needle-kaos", S.kaosSerenity);
 this.setNeedle("needle-serenity", S.worldSerenity);
 this.setNeedle("needle-freedom", S.worldFreedom);
 var trend = SIM.getProjectedFinaleTrend(S);
 this.setNeedle("needle-memory", trend.needleVal);
 this.fillPill("pill-att", UI.t("attLabel"), S.attention, Math.round(S.attention || 0));
 this.fillPill("pill-sap", UI.t("sapLabel"), SIM.clamp((S.sap || 0) / 5, 0, 100), Math.round(S.sap || 0));
 this.fillPill("pill-echo", UI.t("echoLabel"), SIM.clamp((S.echo || 0) * 3, 0, 100), Math.round(S.echo || 0));
 this.fillPill("pill-ash", UI.t("ashLabel"), SIM.clamp((S.ash || 0) * 4, 0, 100), Math.round(S.ash || 0));
 if (S.pendingDice) {
 var dtFill = document.getElementById("dice-timer-fill");
 if (dtFill) {
 var rMs = Math.max(0, (S.pendingDice.expiresAtMs || 0) - Date.now());
 var tMs = Math.max(1000, (CONFIG.RULES.diceChoiceSec || 8) * 1000);
 var ratio = SIM.clamp(rMs / tMs, 0, 1);
 dtFill.style.transform = "scaleX(" + ratio.toFixed(3) + ")";
 }
 }
 this.syncScene();
 },
 renderBlocks: function(container, blocks) {
 if (!container) return;
 var activeKeys = {};
 for (var i = 0; i < blocks.length; i++) {
 var b = blocks[i];
 activeKeys[b.id] = true;
 var el = container.querySelector('[data-block-id="' + b.id + '"]');
 if (!el) {
 el = document.createElement("div");
 el.className = "ui-block";
 el.setAttribute("data-block-id", b.id);
 el.setAttribute("data-block-key", b.key);
 el.innerHTML = b.html;
 container.appendChild(el);
 } else if (el.getAttribute("data-block-key") !== b.key) {
 el.setAttribute("data-block-key", b.key);
 el.innerHTML = b.html;
 }
 if (el.parentNode !== container || container.children[i] !== el) {
 container.insertBefore(el, container.children[i] || null);
 }
 }
 var children = Array.prototype.slice.call(container.children);
 for (var j = 0; j < children.length; j++) {
 var chId = children[j].getAttribute && children[j].getAttribute("data-block-id");
 if (chId && !activeKeys[chId]) container.removeChild(children[j]);
 }
 },
 homeBlocks: function() {
 var mood = SIM.getKaosMoodMeta(S);
 var moodTitle = U.lang === "en" ? mood.en : mood.it;
 var catCls = mood.id === "annoiato" ? "agitated" : (mood.id === "contento" || mood.id === "dormiente" ? "serene" : "");
 var petCd = SIM.getPetCooldownRemSec(S);
 var playCd = SIM.getPlayCooldownRemSec(S);
 var eraIdx = S.eraIdx || 0;
 var era = SIM.getCurrentEraMeta(S);
 var eraTitle = U.lang === "en" ? era.enN : era.itN;
 var goalTxt = U.lang === "en" ? era.enGoal : era.itGoal;
 var goalDone = SIM.isCurrentEraObjectiveComplete(S);
 var curYr = SIM.getYears(S);
 var bIdx = SIM.clamp(U.selectedBiomeIdx || 0, 0, CONFIG.BIOMES.length - 1);

 var kaosHtml = '<div class="kaos-card">' + (U.bubbleMsg ? '<div class="bubble">' + UI.esc(U.bubbleMsg) + '</div>' : '') + '<div class="kaos-head">' + '<div class="kaos-avatar ' + catCls + '">' + ICONS.catFaceActive(24) + '</div>' + '<div><div class="kaos-title">Kaos · ' + UI.esc(moodTitle) + '</div>' + '<div class="kaos-sub">' + UI.esc(UI.t("eraGoalPrefix") + ": " + goalTxt + " · " + (goalDone ? UI.t("eraGoalReady") : UI.t("eraGoalPending"))) + '</div></div>' + '</div>' + ((!S.postFinaleMode && goalDone) ? '<button class="btn btn-primary" style="width:100%;margin-bottom:8px" data-a="openNextEra">' + UI.esc(eraIdx < CONFIG.ERAS.length - 1 ? UI.t("openNextEraBtn") : UI.t("openFinaleBtn")) + '</button>' : '') + '<div class="act-row">' + '<button class="kaos-act-btn" data-a="petKaos"' + (petCd > 0 ? ' disabled' : '') + '>' + ICONS.heart(16) + '<span>' + UI.esc(UI.t("petBtn")) + '</span></button>' + '<button class="kaos-act-btn" data-a="playKaos"' + (playCd > 0 ? ' disabled' : '') + '>' + ICONS.echo(16) + '<span>' + UI.esc(UI.t("playBtn")) + '</span></button>' + '<button class="kaos-act-btn" data-a="useTool" data-tid="croccantino"' + ((S.attention || 0) < 14 ? ' disabled' : '') + '>' + ICONS.paw(16) + '<span>' + UI.esc(UI.t("treatBtn")) + '</span></button>' + '</div></div>';

 var capriceHtml = "";
 if (S.pendingCaprice) {
 var cBiome = CONFIG.BIOMES[S.pendingCaprice.biomeIdx] || CONFIG.BIOMES[0];
 var cBiomeLbl = U.lang === "en" ? cBiome.enName : cBiome.itName;
 var canTreat = (S.attention || 0) >= 14;
 var canSpray = (S.attention || 0) >= 25 && (S.echo || 0) >= 2 && (S.ash || 0) >= 1;
 capriceHtml = '<div class="caprice-banner">' + '<div style="font-weight:800;margin-bottom:6px">' + UI.esc(UI.t("capriceBannerTitle")) + ' · ' + UI.esc(cBiomeLbl) + '</div>' + '<div class="act-row">' + '<button class="btn" data-a="letCapriceRun">' + UI.esc(UI.t("letCapriceRunBtn")) + '</button>' + '<button class="btn" data-a="useTool" data-tid="croccantino"' + (!canTreat ? ' disabled' : '') + '>' + UI.esc(UI.t("distractCapriceBtn")) + '</button>' + '<button class="btn" data-a="useTool" data-tid="spruzzino"' + (!canSpray ? ' disabled' : '') + '>' + UI.esc(UI.t("sprayCapriceBtn")) + '</button>' + '</div></div>';
 }

 var picker = '<div class="biome-strip">';
 for (var p = 0; p < CONFIG.BIOMES.length; p++) {
 var lbl = U.lang === "en" ? CONFIG.BIOMES[p].enName : CONFIG.BIOMES[p].itName;
 var cTxt = UI.climateText(S.biomes[p] ? S.biomes[p].climateStatus : "sereno");
 picker += '<button class="biome-chip' + (p === bIdx ? ' active' : '') + '" data-a="selectBiome" data-bidx="' + p + '">' + UI.esc(lbl) + ' · ' + UI.esc(cTxt) + '</button>';
 }
 picker += '</div>';

 var toolsHtml = '<div class="tools-grid">';
 for (var t = 0; t < CONFIG.DOMESTIC_TOOLS.length; t++) {
 var tl = CONFIG.DOMESTIC_TOOLS[t];
 if (tl.id === "croccantino") continue;
 if (tl.id === "coperta" && eraIdx < 1) continue;
 if (tl.id === "spruzzino" && eraIdx < 2) continue;
 var canUse = (S.attention || 0) >= tl.attCost && (S.echo || 0) >= tl.ecoCost && (S.ash || 0) >= tl.ashCost;
 var tName = U.lang === "en" ? tl.enN : tl.itN;
 var costs = [UI.t("attLabel").slice(0, 3) + " " + tl.attCost];
 if (tl.ecoCost > 0) costs.push(UI.t("echoLabel").slice(0, 3) + " " + tl.ecoCost);
 if (tl.ashCost > 0) costs.push(UI.t("ashLabel").slice(0, 3) + " " + tl.ashCost);
 toolsHtml += '<button class="tool-btn" data-a="useTool" data-tid="' + tl.id + '"' + (!canUse ? ' disabled' : '') + '>' + '<span>' + UI.esc(tName) + '</span><span class="tool-cost">' + UI.esc(costs.join(" · ")) + '</span></button>';
 }
 toolsHtml += '</div>';

 var warHtml = "";
 if (S.activeWar) {
 var wA = CONFIG.BIOMES[S.activeWar.atkIdx] || CONFIG.BIOMES[0];
 var wD = CONFIG.BIOMES[S.activeWar.defIdx] || CONFIG.BIOMES[1];
 var nameWA = U.lang === "en" ? wA.enName : wA.itName;
 var nameWD = U.lang === "en" ? wD.enName : wD.itName;
 var pCost = CONFIG.RULES.peaceCostSap || 65;
 warHtml = '<div class="war-banner" style="margin-top:6px;display:flex;align-items:center;justify-content:space-between;gap:8px">' + '<strong>' + UI.esc(nameWA) + ' vs ' + UI.esc(nameWD) + '</strong>' + '<button class="btn btn-danger" data-a="buyPeace"' + ((S.sap || 0) < pCost ? ' disabled' : '') + '>' + UI.esc(UI.t("peaceBtn")) + ' (' + pCost + ' ' + UI.esc(UI.t("sapLabel")) + ')</button></div>';
 }

 var hasPending = !!(S.pendingDice && Array.isArray(S.pendingDice.dice));
 var rolled = Array.isArray(S.lastRoll) ? S.lastRoll : [];
 function dieCell(idx) {
 var d = rolled[idx];
 if (!d) return '<div class="die-cell">D' + (idx + 1) + '</div>';
 var bDef = CONFIG.BIOMES[d.biomeIdx] || CONFIG.BIOMES[0];
 var spDef = bDef.species[d.spIdx] || bDef.species[0];
 var spName = U.lang === "en" ? spDef.en : spDef.it;
 var bName = U.lang === "en" ? bDef.enName : bDef.itName;
 var hex = BIOME_BORDER_HEX[d.biomeIdx] || "#22c55e";
 var holdTag = d.held ? (' · ' + UI.t("holdBadge")) : '';
 var inner = ICONS.animalArt(d.spIdx, 22) + '<div class="die-sp">' + UI.esc(spName) + holdTag + '</div><div class="die-bm">' + UI.esc(bName) + '</div>';
 if (hasPending) {
 return '<button class="die-btn' + (d.held ? ' held' : '') + '" style="border-color:' + hex + '" data-a="toggleHoldDie" data-idx="' + idx + '">' + inner + '</button>';
 }
 return '<div class="die-cell" style="border-color:' + hex + '">' + inner + '</div>';
 }

 var mapBtn = '<button class="die-btn" data-tab="mappa">' + ICONS.parchmentSvg() + '<span class="die-sp">' + UI.esc(UI.t("navMap")) + '</span></button>';
 var diceHtml = '<div class="panel-box"><div class="dice-grid">' + dieCell(0) + dieCell(1) + dieCell(2) + dieCell(3) + mapBtn + dieCell(4) + '</div>';
 if (hasPending) {
 var rerollCost = SIM.getRerollCost(S, S.pendingDice);
 var canReroll = SIM.canRerollPendingDice(S);
 var canSummon = (S.attention || 0) >= (CONFIG.RULES.summonSelectedBiomeAttCost || 6);
 var remMs = Math.max(0, (S.pendingDice.expiresAtMs || 0) - Date.now());
 var totalMs = Math.max(1000, (CONFIG.RULES.diceChoiceSec || 8) * 1000);
 var ratio = SIM.clamp(remMs / totalMs, 0, 1);
 diceHtml += '<div class="dice-bar">' + '<div class="dice-timer"><div id="dice-timer-fill" class="dice-timer-fill" style="transform:scaleX(' + ratio.toFixed(3) + ')"></div></div>' + '<div style="font-size:11px;color:var(--text-secondary)">' + UI.esc(UI.t("tapDieHint")) + '</div>' + '<div class="dice-actions">' + '<button class="btn" data-a="rerollDice"' + (!canReroll ? ' disabled' : '') + '>' + UI.esc(UI.t("rerollDiceBtn")) + ' (' + rerollCost + ')</button>' + '<button class="btn" data-a="summonSelectedBiome"' + (!canSummon ? ' disabled' : '') + '>' + UI.esc(UI.t("summonSelectedBiomeBtn")) + ' (' + (CONFIG.RULES.summonSelectedBiomeAttCost || 6) + ')</button>' + '</div>' + '<button class="btn btn-primary" data-a="confirmDice">' + UI.esc(UI.t("confirmBirths")) + '</button>' + '</div>';
 }
 diceHtml += '</div>';

 var visNews = SIM.getVisibleJournalEntries(S, 6);
 var newsItems = visNews.map(function(j) {
 var head = U.lang === "en" ? j.en : j.it;
 var culp = U.lang === "en" ? (j.culpritEn || j.culpritIt) : j.culpritIt;
 return '<div class="news-item"><div class="news-meta">' + UI.t("yearShort") + ' ' + j.yr + ' · ' + UI.t("culpritPrefix") + ': ' + UI.esc(culp) + '</div><div class="news-head">' + UI.esc(head) + '</div></div>';
 }).join("");
 var journalHtml = '<div class="journal-box"><div style="font-weight:800;margin-bottom:4px">' + UI.esc(UI.t("journalTitle")) + '</div>' + newsItems + '</div>';
 var footerHtml = '<div class="era-footer" style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-secondary)"><span>' + UI.esc(eraTitle) + '</span><span>' + UI.t("yearShort") + ' ' + curYr + '</span></div>';

 var climSig = S.biomes.map(function(b) { return b.climateStatus || "sereno"; }).join(",");
 return [
 { id: "hb-kaos", key: [U.lang, mood.id, petCd > 0 ? 1 : 0, playCd > 0 ? 1 : 0, (S.attention || 0) >= 14 ? 1 : 0, goalDone ? 1 : 0, U.bubbleMsg].join("|"), html: kaosHtml },
 { id: "hb-caprice", key: [U.lang, S.pendingCaprice ? S.pendingCaprice.biomeIdx : -1, (S.attention || 0) >= 14 ? 1 : 0, ((S.attention || 0) >= 25 && (S.echo || 0) >= 2 && (S.ash || 0) >= 1) ? 1 : 0].join("|"), html: capriceHtml },
 { id: "hb-biomes-tools", key: [U.lang, bIdx, climSig, eraIdx, (S.attention || 0) >= 16 ? 1 : 0, (S.echo || 0) >= 2 ? 1 : 0, (S.ash || 0) >= 2 ? 1 : 0, S.activeWar ? S.activeWar.atkIdx + "-" + S.activeWar.defIdx : "none", (S.sap || 0) >= 65 ? 1 : 0].join("|"), html: '<div class="panel-box">' + picker + toolsHtml + warHtml + '</div>' },
 { id: "hb-dice", key: [U.lang, hasPending ? 1 : 0, hasPending ? S.pendingDice.rerollsUsed : 0, bIdx, rolled.map(function(d) { return d.spIdx + ":" + d.biomeIdx + ":" + (d.held ? 1 : 0); }).join(",")].join("|"), html: diceHtml },
 { id: "hb-journal", key: [U.lang, visNews.length > 0 ? visNews[0].id : "none", S.journal.length].join("|"), html: journalHtml },
 { id: "hb-footer", key: [U.lang, era.id, curYr].join("|"), html: footerHtml }
 ];
 },
 biomaBlocks: function() {
 var bIdx = SIM.clamp(U.selectedBiomeIdx || 0, 0, CONFIG.BIOMES.length - 1);
 var bDef = CONFIG.BIOMES[bIdx];
 var bState = S.biomes[bIdx];
 var eraIdx = S.eraIdx || 0;
 var picker = '<div class="biome-strip">';
 for (var p = 0; p < CONFIG.BIOMES.length; p++) {
 var lbl = U.lang === "en" ? CONFIG.BIOMES[p].enName : CONFIG.BIOMES[p].itName;
 picker += '<button class="biome-chip' + (p === bIdx ? ' active' : '') + '" data-a="selectBiome" data-bidx="' + p + '">' + UI.esc(lbl) + '</button>';
 }
 picker += '</div>';
 var climStatus = bState.climateStatus || "sereno";
 var climLabel = UI.climateText(climStatus);
 var slots = bState.slots || CONFIG.RULES.baseBiomeSlots;
 var dots = '<div class="slots-dots">';
 for (var s = 0; s < slots; s++) dots += '<span class="slot-dot"></span>';
 dots += '</div>';

 var kingHtml = "";
 var cands = SIM.getEligibleAdults(bState);
 if (eraIdx >= 1) {
 var king = SIM.findKing(bState);
 if (king && king.ind) {
 var vM = SIM.getVirtueMeta(king.ind.virtue);
 var xM = SIM.getViceMeta(king.ind.vice);
 kingHtml = '<div class="panel-box"><div class="sec-hdr"><span>' + ICONS.crown(16) + ' ' + UI.esc(king.ind.name) + '</span><span>' + UI.esc(UI.t("monarchRole")) + '</span></div>' + '<div style="font-size:12px;color:var(--text-secondary);margin-top:4px">' + UI.esc(U.lang === "en" ? vM.enN : vM.itN) + ' · ' + UI.esc(U.lang === "en" ? xM.enN : xM.itN) + '</div></div>';
 } else if (cands.length === 0) {
 kingHtml = '<div class="panel-box" style="font-size:12px;color:var(--text-secondary)">' + UI.esc(UI.t("noMonarch")) + '</div>';
 } else {
 var cols = '<div class="cands-grid">';
 for (var c = 0; c < cands.length; c++) {
 var cd = cands[c];
 var cv = SIM.getVirtueMeta(cd.virtue);
 var cx = SIM.getViceMeta(cd.vice);
 cols += '<button class="cand-card" data-a="electKing" data-id="' + UI.esc(cd.id) + '"><strong>' + UI.esc(cd.name) + '</strong><span>' + UI.esc(U.lang === "en" ? cv.enN : cv.itN) + '</span><span style="color:var(--text-secondary);font-size:10px">' + UI.esc(U.lang === "en" ? cx.enN : cx.itN) + '</span></button>';
 }
 cols += '</div>';
 kingHtml = '<div class="panel-box"><div style="font-size:12px;font-weight:700">' + UI.esc(UI.t("noMonarch")) + '</div>' + cols + '</div>';
 }
 }

 var chips = '<div class="chips-wrap">';
 var popSig = [];
 for (var k = 0; k < bState.species.length; k++) {
 var spDef = bDef.species[k];
 var inds = bState.species[k].individuals || [];
 for (var i = 0; i < inds.length; i++) {
 var ind = inds[i];
 popSig.push(ind.id + ":" + (ind.isKing ? 1 : 0) + ":" + (ind.isChampion ? 1 : 0) + ":" + (ind.specialRole || ""));
 var badge = UI.roleTag(ind, bState);
 chips += '<button class="ind-chip" data-a="inspectAnimal" data-bidx="' + bIdx + '" data-sp="' + k + '" data-id="' + UI.esc(ind.id) + '">' + UI.esc(ind.name) + ' (' + UI.esc(U.lang === "en" ? spDef.en : spDef.it) + ')' + UI.esc(badge) + '</button>';
 }
 }
 chips += '</div>';
 var bTitle = U.lang === "en" ? bDef.enName : bDef.itName;
 var headHtml = '<div class="panel-box">' + picker + '<div class="sec-hdr" style="margin-top:8px"><span>' + UI.esc(bTitle) + ' · ' + UI.esc(bDef.capital) + '</span><span style="font-size:12px;color:var(--clr-amber-hi)">' + UI.esc(climLabel) + '</span></div>' + (eraIdx >= 3 ? ('<div style="margin-top:6px;font-size:11px;color:var(--text-secondary)">' + UI.esc(UI.t("slotsLabel")) + dots + '</div>') : '') + '</div>';
 var popHtml = '<div class="panel-box"><div style="font-weight:800">' + UI.esc(UI.t("inhabitantsTitle")) + '</div>' + chips + '<div style="font-size:11px;color:var(--text-secondary)">' + UI.esc(UI.t("freedomNote")) + '</div></div>';
 return [
 { id: "bb-head", key: [U.lang, bIdx, climStatus, slots, eraIdx].join("|"), html: headHtml },
 { id: "bb-king", key: [U.lang, bIdx, eraIdx, cands.map(function(x) { return x.id; }).join(",")].join("|"), html: kingHtml },
 { id: "bb-pop", key: [U.lang, bIdx, popSig.join(",")].join("|"), html: popHtml }
 ];
 },
 mappaBlocks: function() {
 var rows = "";
 var mapSig = [];
 for (var b = 0; b < CONFIG.BIOMES.length; b++) {
 var bDef = CONFIG.BIOMES[b];
 var bSt = S.biomes[b];
 var slots = bSt.slots || CONFIG.RULES.baseBiomeSlots;
 mapSig.push(b + ":" + slots + ":" + (bSt.climateStatus || "sereno"));
 var dots = '<div class="slots-dots">';
 for (var s = 0; s < slots; s++) dots += '<span class="slot-dot"></span>';
 dots += '</div>';
 var climTxt = UI.climateText(bSt.climateStatus || "sereno");
 rows += '<button type="button" class="map-row" data-a="openBiome" data-bidx="' + b + '" style="width:100%;min-height:44px;text-align:left;cursor:pointer"><div><strong>' + UI.esc(U.lang === "en" ? bDef.enName : bDef.itName) + '</strong> · ' + UI.esc(climTxt) + '</div>' + dots + '</button>';
 }
 var pacts = (S.pacts && S.pacts.length > 0) ? S.pacts.map(function(p) {
 var a = CONFIG.BIOMES[p.a], b = CONFIG.BIOMES[p.b];
 return '<div class="pact-row"><span>' + UI.esc(U.lang === "en" ? a.enName : a.itName) + ' ⇄ ' + UI.esc(U.lang === "en" ? b.enName : b.itName) + '</span><strong>' + UI.esc(UI.pactText(p.kind)) + '</strong></div>';
 }).join("") : '<div style="font-size:12px;color:var(--text-secondary);margin-top:4px">' + UI.esc(UI.t("noPacts")) + '</div>';
 var pactSig = (S.pacts || []).map(function(p) { return p.a + "-" + p.b + ":" + p.kind; }).join(",");
 return [
 { id: "mb-title", key: U.lang, html: '<div class="panel-box"><div class="sec-hdr"><span>' + UI.esc(UI.t("mapTitle")) + '</span></div></div>' },
 { id: "mb-biomes", key: U.lang + "|" + mapSig.join(","), html: '<div class="panel-box">' + rows + '</div>' },
 { id: "mb-pacts", key: U.lang + "|" + pactSig, html: '<div class="panel-box"><div style="font-weight:800">' + UI.esc(UI.t("pactsTitle")) + '</div>' + pacts + '</div>' }
 ];
 },
 sviluppoBlocks: function() {
 var hasReady = SIM.hasAnyAffordableUpgrade(S);
 var readyBadge = hasReady ? '<span style="font-size:11px;color:var(--clr-amber-hi)">' + UI.esc(UI.t("readyUpgradeBadge")) + '</span>' : '';
 var upgHtml = '<div class="panel-box"><div class="sec-hdr"><span>' + UI.esc(UI.t("navUpgrade")) + '</span>' + readyBadge + '</div>';
 var upgSig = [];
 var upgs = CONFIG.ERA.upgrades;
 for (var i = 0; i < upgs.length; i++) {
 var u = upgs[i];
 var lvl = SIM.getUpgLvl(S, u.id);
 var cost = SIM.getUpgCost(u, lvl);
 var pool = u.currency === "ash" ? (S.ash || 0) : (S.echo || 0);
 var can = lvl < u.max && pool >= cost;
 upgSig.push(u.id + ":" + lvl + ":" + (can ? 1 : 0));
 var curLabel = u.currency === "ash" ? UI.t("ashLabel") : UI.t("echoLabel");
 upgHtml += '<div class="upg-row"><div><strong>' + UI.esc(U.lang === "en" ? u.enN : u.itN) + '</strong> <span style="font-size:11px;color:var(--text-secondary)">Lv.' + lvl + '/' + u.max + '</span><div style="font-size:11px;color:var(--text-secondary)">' + UI.esc(U.lang === "en" ? u.enD : u.itD) + '</div></div>' + '<button class="btn" data-a="buyUpg" data-id="' + u.id + '"' + (!can ? ' disabled' : '') + '>' + UI.esc(curLabel) + ' · ' + cost + '</button></div>';
 }
 upgHtml += '</div>';

 var ritHtml = '<div class="panel-box"><div style="font-weight:800">' + UI.esc(UI.t("ritualsTitle")) + '</div>';
 var ritSig = [];
 var rituals = CONFIG.ERA.rituals || [];
 for (var r = 0; r < rituals.length; r++) {
 var rd = rituals[r];
 var rPool = rd.currency === "ash" ? (S.ash || 0) : (S.echo || 0);
 var rCan = rPool >= rd.cost;
 ritSig.push(rd.id + ":" + (rCan ? 1 : 0));
 var rCurLabel = rd.currency === "ash" ? UI.t("ashLabel") : UI.t("echoLabel");
 ritHtml += '<div class="upg-row"><div><strong>' + UI.esc(U.lang === "en" ? rd.enN : rd.itN) + '</strong><div style="font-size:11px;color:var(--text-secondary)">' + UI.esc(U.lang === "en" ? rd.enD : rd.itD) + '</div></div>' + '<button class="btn" data-a="performRitual" data-id="' + rd.id + '"' + (!rCan ? ' disabled' : '') + '>' + UI.esc(rCurLabel) + ' · ' + rd.cost + '</button></div>';
 }
 ritHtml += '</div>';
 return [
 { id: "sb-upgs", key: U.lang + "|" + upgSig.join(","), html: upgHtml },
 { id: "sb-rituals", key: U.lang + "|" + ritSig.join(","), html: ritHtml }
 ];
 },
 opzioniBlocks: function() {
 var p = S.purchases || {};
 var finaleBox = S.completedCycleFinale ? '<div class="upg-row" style="flex-direction:column;align-items:flex-start"><strong>' + UI.esc(U.lang === "en" ? S.completedCycleFinale.enN : S.completedCycleFinale.itN) + '</strong><span style="font-size:11px;color:var(--text-secondary)">' + UI.esc(U.lang === "en" ? S.completedCycleFinale.enD : S.completedCycleFinale.itD) + '</span></div>' : '';
 var memIds = Array.isArray(S.unlockedMemories) ? S.unlockedMemories : [];
 var memHtml = '<div style="margin-top:8px"><strong>' + UI.esc(UI.t("memoriesTitle")) + '</strong>';
 if (memIds.length === 0) {
 memHtml += '<div style="font-size:11px;color:var(--text-secondary)">' + UI.esc(UI.t("noMemoriesYet")) + '</div>';
 } else {
 for (var m = 0; m < memIds.length; m++) {
 var fDef = CONFIG.FINALES.find(function(x) { return x.id === memIds[m]; });
 if (fDef) memHtml += '<div class="upg-row" style="flex-direction:column;align-items:flex-start"><strong>' + UI.esc(U.lang === "en" ? fDef.enN : fDef.itN) + '</strong><span style="font-size:11px;color:var(--text-secondary)">' + UI.esc(U.lang === "en" ? fDef.enMemory : fDef.itMemory) + '</span></div>';
 }
 }
 memHtml += '</div>';

 var shopHtml = '<div class="panel-box">' + '<div class="sec-hdr"><span>' + UI.esc(UI.t("monetizationTitle")) + '</span><span style="font-size:10px;color:var(--text-secondary)">' + UI.esc(CONFIG.GAME_VERSION) + '</span></div>' + finaleBox + memHtml + '<p style="font-size:12px;color:var(--text-secondary);margin:8px 0">' + UI.esc(UI.t("monetizationDesc")) + '</p>' + '<div class="dice-actions">' + '<button class="btn" data-a="buySpeed" data-pack="x2">' + UI.esc(p.speedX2 ? (UI.t("buyX2") + " · " + UI.t("activeTag")) : UI.t("buyX2")) + '</button>' + '<button class="btn" data-a="buySpeed" data-pack="x5">' + UI.esc(p.speedX5 ? (UI.t("buyX5") + " · " + UI.t("activeTag")) : UI.t("buyX5")) + '</button>' + '</div>' + '<button class="btn" style="width:100%;margin-top:6px" data-a="buyChampion">' + UI.esc(UI.t("buyChampion")) + '</button>' + '<div class="dice-actions" style="margin-top:8px">' + '<button class="btn" data-a="toggleLang">' + UI.esc(UI.t("languageLabel")) + ': ' + U.lang.toUpperCase() + '</button>' + '<button class="btn btn-primary" data-a="newCycle">' + UI.esc(UI.t("newCycleBtn")) + '</button>' + '</div></div>';
 return [{ id: "ob-main", key: [U.lang, S.completedCycleFinale ? S.completedCycleFinale.id : "", memIds.join(","), p.speedX2 ? 1 : 0, p.speedX5 ? 1 : 0].join("|"), html: shopHtml }];
 },
 getModalStateKey: function() {
 if (S.pendingAbsence) return "abs_" + S.pendingAbsence.resolvedIds.join(",") + "_" + U.lang;
 if (S.pendingEraFinaleModal && S.completedCycleFinale) return "fin_" + S.completedCycleFinale.id + "_" + U.lang;
 if (Array.isArray(S.pendingEraPactChoices) && S.pendingEraPactChoices.length > 0) return "pact_" + S.eraIdx + "_" + U.lang;
 if (U.inspectedAnimal) return "anim_" + U.inspectedAnimal.id + "_" + U.lang;
 return "none";
 },
 modalHtml: function() {
 if (S.pendingAbsence) {
 var ab = S.pendingAbsence;
 var cards = ab.problems.map(function(pr) {
 var done = ab.resolvedIds.indexOf(pr.id) !== -1;
 return '<div class="upg-row"><div><strong>' + UI.esc(U.lang === "en" ? pr.enT : pr.itT) + '</strong><div style="font-size:11px;color:var(--text-secondary)">' + UI.esc(U.lang === "en" ? pr.enD : pr.itD) + '</div></div>' + '<button class="btn" data-a="resolveAbsence" data-pid="' + pr.id + '"' + (done ? ' disabled' : '') + '>' + UI.esc(done ? UI.t("mendedBtn") : UI.t("mendBtn")) + '</button></div>';
 }).join("");
 return '<div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title-abs"><div class="modal-card"><div id="modal-title-abs" style="font-weight:800">' + UI.esc(UI.t("absenceTitle")) + '</div><div style="font-size:12px;color:var(--text-secondary)">' + UI.esc(UI.t("absenceHint")) + '</div>' + cards + '<button class="btn" data-a="closeAbsence">' + UI.esc(UI.t("closeBtn")) + '</button></div></div>';
 }
 if (S.pendingEraFinaleModal && S.completedCycleFinale) {
 var f = S.completedCycleFinale;
 return '<div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title-fin"><div class="modal-card"><div id="modal-title-fin" style="font-weight:800">' + UI.esc(U.lang === "en" ? f.enN : f.itN) + '</div><div style="font-size:12px">' + UI.esc(U.lang === "en" ? f.enD : f.itD) + '</div><strong>' + UI.esc(U.lang === "en" ? f.enMemory : f.itMemory) + '</strong><button class="btn" data-a="closeFinaleModal">' + UI.esc(UI.t("continuePostFinale")) + '</button><button class="btn btn-primary" data-a="newCycle">' + UI.esc(UI.t("newCycleBtn")) + '</button></div></div>';
 }
 if (Array.isArray(S.pendingEraPactChoices) && S.pendingEraPactChoices.length > 0) {
 var pCards = S.pendingEraPactChoices.map(function(pc) {
 return '<div class="upg-row"><div><strong>' + UI.esc(U.lang === "en" ? pc.enN : pc.itN) + '</strong><div style="font-size:11px;color:var(--text-secondary)">' + UI.esc(U.lang === "en" ? pc.enD : pc.itD) + '</div></div><button class="btn btn-primary" data-a="chooseEraPact" data-pid="' + pc.id + '">' + UI.esc(UI.t("eraPactTitle")) + '</button></div>';
 }).join("");
 return '<div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title-pact"><div class="modal-card"><div id="modal-title-pact" style="font-weight:800">' + UI.esc(UI.t("eraPactTitle")) + '</div><div style="font-size:12px;color:var(--text-secondary)">' + UI.esc(UI.t("eraPactHint")) + '</div>' + pCards + '</div></div>';
 }
 if (U.inspectedAnimal) {
 var ia = U.inspectedAnimal;
 var vMeta = SIM.getVirtueMeta(ia.virtue);
 var xMeta = SIM.getViceMeta(ia.vice);
 var bInspIdx = SIM.clamp(U.inspectedBiomeIdx || 0, 0, CONFIG.BIOMES.length - 1);
 var bInsp = (S.biomes && S.biomes[bInspIdx]) || {};
 var bDefInsp = CONFIG.BIOMES[bInspIdx] || CONFIG.BIOMES[0];
 var roleTxt = ia.isChampion ? UI.t("championTag") : (ia.isKing ? UI.t("monarchRole") : (ia.id === bInsp.dissidentId || ia.specialRole === "dissident" ? UI.t("dissidentTag") : (ia.id === bInsp.prophetId || ia.specialRole === "prophet" ? UI.t("prophetTag") : UI.t("inhabitantRole"))));
 var story = (Array.isArray(ia.history) && ia.history.length > 0) ? (U.lang === "en" ? ia.history[0].en : ia.history[0].it) : (ia.kills > 0 ? UI.t("storyFighter") : UI.t("storyObserver"));
 return '<div class="modal-backdrop" data-backdrop="1" role="dialog" aria-modal="true" aria-labelledby="modal-title-anim"><div class="modal-card">' + '<div class="sec-hdr"><span id="modal-title-anim">' + UI.esc(ia.name) + '</span><span style="font-size:12px;color:var(--clr-amber-hi)">' + UI.esc(roleTxt) + '</span></div>' + '<div class="kv-row"><span>' + UI.esc(UI.t("originLabel")) + '</span><strong>' + UI.esc(U.lang === "en" ? bDefInsp.enName : bDefInsp.itName) + '</strong></div>' + '<div class="kv-row"><span>' + UI.esc(UI.t("stageLabel")) + '</span><strong>' + UI.esc(UI.stageText(ia.stage)) + '</strong></div>' + '<div class="kv-row"><span>' + UI.esc(UI.t("virtueLabel")) + '</span><strong>' + UI.esc(U.lang === "en" ? vMeta.enN : vMeta.itN) + '</strong></div>' + '<div class="kv-row"><span>' + UI.esc(UI.t("viceLabel")) + '</span><strong>' + UI.esc(U.lang === "en" ? xMeta.enN : xMeta.itN) + '</strong></div>' + '<div style="font-size:12px;color:var(--text-secondary)">' + UI.esc(UI.quirkText(ia)) + '</div>' + '<div style="font-size:12px">' + UI.esc(story) + '</div>' + '<button class="btn" data-a="closeInspect">' + UI.esc(UI.t("closeBtn")) + '</button>' + '</div></div>';
 }
 return "";
 },
 full: function(opts) {
 if (!S) return;
 var isAutoTick = !!(opts && opts.autoTick);
 if (U.inspectedAnimal && !isInspectedAnimalAlive()) U.inspectedAnimal = null;
 var prevScroll = isAutoTick ? (window.scrollY || 0) : 0;
 var tabs = [
 { id: "tab-kaos", ico: ICONS.paw(18), v: "kaos", lbl: UI.t("navHome") },
 { id: "tab-bioma", ico: ICONS.biomesIcon(18), v: "bioma", lbl: UI.t("navBiomes") },
 { id: "tab-mappa", ico: ICONS.mapIcon(18), v: "mappa", lbl: UI.t("navMap") },
 { id: "tab-sviluppo", ico: ICONS.arrowUp(18), v: "sviluppo", lbl: UI.t("navUpgrade") },
 { id: "tab-opzioni", ico: ICONS.crown(18), v: "opzioni", lbl: UI.t("navOptions") }
 ];
 var langChanged = U._lastTabLang !== U.lang;
 for (var i = 0; i < tabs.length; i++) {
 var el = document.getElementById(tabs[i].id);
 if (el) {
 if (langChanged || !el.querySelector("span")) {
 el.innerHTML = tabs[i].ico + '<span>' + UI.esc(tabs[i].lbl) + '</span>';
 }
 var selStr = String(U.tab === tabs[i].v);
 if (el.getAttribute("aria-selected") !== selStr) el.setAttribute("aria-selected", selStr);
 }
 }
 if (langChanged) {
 U._lastTabLang = U.lang;
 if (document.documentElement) document.documentElement.lang = U.lang;
 }
 var main = document.getElementById("app-main");
 if (main) {
 var mode = U.tab || "kaos";
 var shell = main.querySelector('[data-tab-shell="' + mode + '"]');
 if (!shell) {
 main.innerHTML = "";
 shell = document.createElement("div");
 shell.setAttribute("data-tab-shell", mode);
 if (mode === "kaos") {
 shell.className = "home-stage";
 var sceneHost = document.createElement("div");
 sceneHost.id = "box-scene-host";
 shell.appendChild(sceneHost);
 var blocksHost = document.createElement("div");
 blocksHost.setAttribute("data-blocks-host", "kaos");
 blocksHost.style.display = "flex";
 blocksHost.style.flexDirection = "column";
 blocksHost.style.gap = "8px";
 shell.appendChild(blocksHost);
 } else {
 shell.className = "card";
 }
 main.appendChild(shell);
 }
 if (mode === "kaos") {
 var bHost = shell.querySelector('[data-blocks-host="kaos"]') || shell;
 this.renderBlocks(bHost, this.homeBlocks());
 } else if (mode === "bioma") {
 this.renderBlocks(shell, this.biomaBlocks());
 } else if (mode === "mappa") {
 this.renderBlocks(shell, this.mappaBlocks());
 } else if (mode === "sviluppo") {
 this.renderBlocks(shell, this.sviluppoBlocks());
 } else {
 this.renderBlocks(shell, this.opzioniBlocks());
 }
 }
 var modalRoot = document.getElementById("modal-root");
 var nextModalKey = this.getModalStateKey();
 if (modalRoot && (!isAutoTick || nextModalKey !== U.lastModalKey)) {
 if (nextModalKey !== "none" || U.lastModalKey !== "none" || modalRoot.innerHTML !== "") {
 modalRoot.innerHTML = this.modalHtml();
 }
 U.lastModalKey = nextModalKey;
 }
 this.lightTick();
 if (isAutoTick && prevScroll > 0 && (window.scrollY || 0) !== prevScroll) {
 window.scrollTo(0, prevScroll);
 }
 if (window.NHW_DIORAMA_SKIN && typeof window.NHW_DIORAMA_SKIN.refresh === "function") {
 try { window.NHW_DIORAMA_SKIN.refresh(); } catch (e) {}
 }
 }
};

function handleAction(act, el) {
 var shouldSave = true;
 if (act === "goTab") {
 var rawTab = el.getAttribute("data-tab") || "kaos";
 U.tab = VALID_TABS[rawTab] ? rawTab : "kaos";
 U.inspectedAnimal = null;
 if (S) S.activeTab = U.tab;
 shouldSave = false;
 } else if (act === "selectBiome" || act === "openBiome") {
 var rawBiome = Number(el.getAttribute("data-bidx"));
 U.selectedBiomeIdx = SIM.clamp(isFinite(rawBiome) ? rawBiome : 0, 0, CONFIG.BIOMES.length - 1);
 if (act === "openBiome") {
 U.tab = "bioma";
 U.inspectedAnimal = null;
 if (S) S.activeTab = "bioma";
 }
 shouldSave = false;
 } else if (act === "openNextEra") {
 if (SIM.openNextEra(S).ok) playSound("era_open");
 } else if (act === "chooseEraPact") {
 SIM.chooseEraPact(S, el.getAttribute("data-pid"));
 } else if (act === "petKaos") {
 if (SIM.petKaos(S)) { U.bubbleMsg = UI.t("petBubble"); playSound("pet_purr"); }
 } else if (act === "playKaos") {
 if (SIM.playWithKaos(S)) { U.bubbleMsg = UI.t("playBubble"); playSound("pet_purr", { pitchMult: 1.08 }); }
 } else if (act === "letCapriceRun") {
 SIM.letCapriceRunCourse(S);
 } else if (act === "useTool") {
 var bIdx = U.selectedBiomeIdx || 0;
 var bDef = CONFIG.BIOMES[bIdx] || CONFIG.BIOMES[0];
 var res = SIM.applyDomesticTool(S, el.getAttribute("data-tid"), bIdx);
 if (res.ok) {
 var tLabel = U.lang === "en" ? res.tool.enN : res.tool.itN;
 var bLabel = U.lang === "en" ? bDef.enName : bDef.itName;
 U.bubbleMsg = res.tool.target === "kaos" ? (UI.t("usedToolBubble") + " " + tLabel + ".") : (UI.t("usedToolBubble") + " " + tLabel + " (" + bLabel + ").");
 playSound("peace_ritual");
 }
 } else if (act === "buyPeace") {
 if (SIM.buyPeace(S)) { UI.toast(UI.t("peaceBoughtToast")); playSound("peace_ritual"); }
 } else if (act === "toggleHoldDie") {
 if (SIM.toggleHoldDie(S, Number(el.getAttribute("data-idx") || 0))) playSound("dice_tap", { soft: true });
 } else if (act === "rerollDice") {
 if (SIM.rerollUnlockedDice(S)) playSound("dice_tap");
 } else if (act === "summonSelectedBiome") {
 if (SIM.summonAllToBiome(S, U.selectedBiomeIdx || 0)) playSound("soft_summon");
 } else if (act === "confirmDice") {
 var born = SIM.resolvePendingDice(S);
 UI.toast(born > 0 ? UI.t("birthsDoneToast") : UI.t("noBirthsToast"));
 playSound("dice_tap", { pitchMult: 1.15 });
 } else if (act === "electKing") {
 SIM.electKing(S.biomes[U.selectedBiomeIdx || 0], el.getAttribute("data-id"), S);
 } else if (act === "inspectAnimal") {
 var bI = Number(el.getAttribute("data-bidx") || 0);
 var spI = Number(el.getAttribute("data-sp") || 0);
 var idA = el.getAttribute("data-id");
 U.inspectedBiomeIdx = isFinite(bI) ? bI : 0;
 var bObj = S.biomes && S.biomes[U.inspectedBiomeIdx];
 var spObj = bObj && bObj.species && bObj.species[spI];
 var inds = (spObj && spObj.individuals) ? spObj.individuals : [];
 for (var i = 0; i < inds.length; i++) if (inds[i].id === idA) { U.inspectedAnimal = inds[i]; break; }
 shouldSave = false;
 } else if (act === "closeInspect") {
 U.inspectedAnimal = null;
 shouldSave = false;
 } else if (act === "buyUpg") {
 var uid = el.getAttribute("data-id");
 var upg = null;
 for (var u = 0; u < CONFIG.ERA.upgrades.length; u++) {
 if (CONFIG.ERA.upgrades[u].id === uid) { upg = CONFIG.ERA.upgrades[u]; break; }
 }
 if (upg) {
 var lvl = SIM.getUpgLvl(S, uid);
 var cost = SIM.getUpgCost(upg, lvl);
 var pool = upg.currency === "ash" ? S.ash : S.echo;
 if (lvl < upg.max && pool >= cost) {
 if (upg.currency === "ash") S.ash -= cost; else S.echo -= cost;
 S.upgrades[uid] = lvl + 1;
 }
 }
 } else if (act === "performRitual") {
 if (SIM.performRitual(S, el.getAttribute("data-id"))) { UI.toast(UI.t("ritualDoneToast")); playSound("peace_ritual"); }
 } else if (act === "buySpeed") {
 SIM.buySpeedPack(S, el.getAttribute("data-pack"));
 UI.toast(UI.t("speedUpdatedToast") + " (x" + SIM.getSpeedMultiplier(S) + ")");
 } else if (act === "buyChampion") {
 SIM.buySpecialChampionPack(S);
 UI.toast(UI.t("championReadyToast"));
 } else if (act === "resolveAbsence") {
 SIM.resolveAbsenceChoice(S, el.getAttribute("data-pid"));
 } else if (act === "closeAbsence") {
 S.pendingAbsence = null;
 } else if (act === "closeFinaleModal") {
 S.pendingEraFinaleModal = false;
 } else if (act === "toggleLang") {
 U.lang = U.lang === "it" ? "en" : "it";
 } else if (act === "newCycle") {
 if (S && !S.postFinaleMode && typeof window.confirm === "function") {
 if (!window.confirm(UI.t("newCycleConfirm"))) return;
 }
 var keptPrestige = (S && S.prestige) || 0;
 var keptMemories = Array.isArray(S && S.unlockedMemories) ? S.unlockedMemories.slice() : [];
 var keptPurchases = Object.assign({ speedX2: false, speedX5: false, specialChampionCredits: 0 }, (S && S.purchases) || {});
 S = SIM.createFreshState();
 S.prestige = keptPrestige;
 S.unlockedMemories = keptMemories;
 S.purchases = keptPurchases;
 U.tab = "kaos";
 U.bubbleMsg = "";
 U.inspectedAnimal = null;
 U.lastModalKey = "";
 UI.toast(UI.t("newCycleToast"));
 }
 if (shouldSave) SAVE.write();
 RENDER.full({ autoTick: false });
}

function bootstrap() {
 var brandIco = document.getElementById("brand-ico");
 if (brandIco) brandIco.innerHTML = ICONS.paw(18);
 var loaded = SAVE.read();
 S = loaded || SIM.createFreshState();
 if (S) S.activeTab = U.tab;
 if (loaded && loaded._loadedSavedAtMs) {
 var elSec = Math.floor((Date.now() - loaded._loadedSavedAtMs) / 1000);
 delete loaded._loadedSavedAtMs;
 SIM.applyOfflineElapsed(S, elSec);
 }
 function getUiStateSig() {
 if (!S) return "";
 var petR = SIM.getPetCooldownRemSec(S) === 0 ? 1 : 0;
 var playR = SIM.getPlayCooldownRemSec(S) === 0 ? 1 : 0;
 var treatR = (S.attention || 0) >= 14 ? 1 : 0;
 var laserR = ((S.attention || 0) >= 16 && (S.echo || 0) >= 1) ? 1 : 0;
 var copertaR = ((S.attention || 0) >= 18 && (S.echo || 0) >= 2) ? 1 : 0;
 var nastroR = ((S.attention || 0) >= 22 && (S.ash || 0) >= 2) ? 1 : 0;
 var spruzR = ((S.attention || 0) >= 25 && (S.echo || 0) >= 2 && (S.ash || 0) >= 1) ? 1 : 0;
 var goalR = SIM.isCurrentEraObjectiveComplete(S) ? 1 : 0;
 var capR = S.pendingCaprice ? 1 : 0;
 var warR = S.activeWar ? 1 : 0;
 var diceR = S.pendingDice ? 1 : 0;
 var upgR = SIM.hasAnyAffordableUpgrade(S) ? 1 : 0;
 return [U.tab, S.eraIdx, petR, playR, treatR, laserR, copertaR, nastroR, spruzR, goalR, capR, warR, diceR, upgR].join("");
 }
 U._lastUiSig = getUiStateSig();
 U._saveDirty = true;
 RENDER.full({ autoTick: false });
 setInterval(function() {
 if (!S || document.hidden) return;
 var mult = SIM.getSpeedMultiplier(S);
 var needFull = false;
 for (var s = 0; s < mult; s++) {
 if (SIM.stepTime(S, 1, false)) needFull = true;
 }
 U._saveDirty = true;
 var nextSig = getUiStateSig();
 if (nextSig !== U._lastUiSig) {
 U._lastUiSig = nextSig;
 needFull = true;
 }
 if (needFull) {
 RENDER.full({ autoTick: true });
 } else {
 RENDER.lightTick();
 }
 }, 1000);
 setInterval(function() {
 if (S && U._saveDirty && !document.hidden) SAVE.write();
 }, 10000);
}

document.addEventListener("click", function(ev) {
 var node = ev.target && ev.target.nodeType === 3 ? ev.target.parentNode : ev.target;
 if (node && node.getAttribute && node.getAttribute("data-backdrop") === "1") {
 if (U.inspectedAnimal) { U.inspectedAnimal = null; RENDER.full({ autoTick: false }); }
 return;
 }
 var btn = node && node.closest ? node.closest("[data-a], [data-tab]") : null;
 if (!btn || btn.disabled) return;
 ev.preventDefault();
 var act = btn.getAttribute("data-a") || (btn.hasAttribute("data-tab") ? "goTab" : "");
 if (act) handleAction(act, btn);
});

document.addEventListener("keydown", function(ev) {
 if (ev.key === "Escape") {
 if (U.inspectedAnimal) { U.inspectedAnimal = null; RENDER.full({ autoTick: false }); }
 else if (S && S.pendingAbsence) { S.pendingAbsence = null; SAVE.write(); RENDER.full({ autoTick: false }); }
 else if (S && S.pendingEraFinaleModal) { S.pendingEraFinaleModal = false; SAVE.write(); RENDER.full({ autoTick: false }); }
 }
});

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootstrap); else bootstrap();��o��k
!13RucXcaTyMuL0jKXAEeFNvgslN49yV3A "DEgsIoInI2AYQ2PWuPRohMTNSdWNYY2FUeU11TDBqS1hBRWVGTnZnc2xONDl5VjNBIAE=�":
8"4
!13RucXcaTyMuL0jKXAEeFNvgslN49yV3Atext/javascript0