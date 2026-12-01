"use strict";
var NHW_ART = {
  version: 2,
  syncSceneHost: function(hostEl, attrs) {
    if (!hostEl || !attrs) return;
    if (hostEl.getAttribute("data-mood") !== attrs.mood) hostEl.setAttribute("data-mood", attrs.mood);
    if (hostEl.getAttribute("data-selected-biome") !== attrs.selectedBiome) hostEl.setAttribute("data-selected-biome", attrs.selectedBiome);
    if (hostEl.getAttribute("data-climates") !== attrs.climates) hostEl.setAttribute("data-climates", attrs.climates);
    if (hostEl.getAttribute("data-war") !== attrs.war) hostEl.setAttribute("data-war", attrs.war);
    if (hostEl.getAttribute("data-caprice") !== attrs.caprice) hostEl.setAttribute("data-caprice", attrs.caprice);
  },
  sampleSpeciesSvg: function(sz) {
    var s = sz || 24;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="13" r="6"/><polygon points="7,9 6,4 10,7"/><polygon points="17,9 18,4 14,7"/></svg>';
  },
  sampleToolSvg: function(sz) {
    var s = sz || 24;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.2 2.2-2-2 2.2-2.2z"/></svg>';
  },
  sampleResourceSvg: function(sz) {
    var s = sz || 24;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3C8 8 6 11 6 14a6 6 0 0 0 12 0c0-3-2-6-6-11z"/></svg>';
  },
  proofStageHtml: function(selBiomeIdx) {
    var active = Number(selBiomeIdx || 0);
    function zoneClass(idx) {
      return "nhw-zone" + (idx === active ? " is-selected" : "");
    }
    var biomes = [
      { idx: 0, label: "Bosco", x: 10, fill: "#14532d" },
      { idx: 1, label: "Savana", x: 78, fill: "#78350f" },
      { idx: 2, label: "Oceano", x: 146, fill: "#0c4a6e" },
      { idx: 3, label: "Montagna", x: 214, fill: "#334155" },
      { idx: 4, label: "Prateria", x: 282, fill: "#365314" }
    ];
    var zonesSvg = biomes.map(function(b) {
      return '<g class="' + zoneClass(b.idx) + '" data-a="selectBiome" data-bidx="' + b.idx + '" style="cursor:pointer">' +
        '<rect x="' + b.x + '" y="12" width="64" height="66" rx="8" fill="' + b.fill + '" stroke="#92683c" stroke-width="1.5"/>' +
        '<text x="' + (b.x + 32) + '" y="49" text-anchor="middle" fill="#f1f5f9" font-size="10" font-weight="700">' + b.label + '</text>' +
      '</g>';
    }).join("");
    return '<div class="nhw-proof-wrap">' +
      '<div class="nhw-proof-box">' +
        '<svg class="nhw-box-svg" viewBox="0 0 356 90" role="img" aria-label="Scatola dei cinque biomi">' + zonesSvg + '</svg>' +
      '</div>' +
      '<div class="nhw-proof-samples">' +
        '<div class="nhw-sample-chip">' + this.sampleSpeciesSvg(20) + '<span>Specie</span></div>' +
        '<div class="nhw-sample-chip">' + this.sampleToolSvg(20) + '<span>Strumento</span></div>' +
        '<div class="nhw-sample-chip">' + this.sampleResourceSvg(20) + '<span>Risorsa</span></div>' +
      '</div>' +
    '</div>';
  }
};