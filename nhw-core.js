"use strict";
var NAMES_500 = [
  "Aeloria", "Aetheria", "Agorath", "Albaflora", "Alberion", "Alcedon", "Alcyora", "Alderoth", "Alembris", "Alenora",
  "Alfarion", "Algaroth", "Algonis", "Alianora", "Aligorn", "Alimbris", "Alinora", "Aliorath", "Alisora", "Alithia",
  "Alkarion", "Alkora", "Allurion", "Almarion", "Almelia", "Almeroth", "Almirion", "Almorath", "Almyra", "Alnarion",
  "Alnorath", "Alorion", "Alovaris", "Alpenis", "Altarion", "Alteris", "Althaea", "Altimor", "Altorath", "Aluvera",
  "Alvakor", "Alvalon", "Alvarion", "Alvelia", "Alveroth", "Alvinor", "Alvorath", "Alyndor", "Alyssor", "Amadris",
  "Amalith", "Amalor", "Amaranth", "Amarion", "Amaryllis", "Amathea", "Ambrisia", "Ambror", "Ambrosia", "Amelior",
  "Amenoris", "Amerion", "Amethor", "Amforis", "Amiloria", "Amioris", "Amirath", "Amlorion", "Ammonis", "Amorath",
  "Amphion", "Amphoron", "Amritha", "Amuloris", "Amygdala", "Anadris", "Anaktoria", "Anambris", "Anarion", "Anathor",
  "Andalor", "Andarion", "Andeloria", "Andorath", "Androsia", "Anembris", "Anemonis", "Anemora", "Anethor", "Angarion",
  "Angelica", "Angloris", "Anicora", "Anielis", "Anikora", "Animora", "Anioris", "Anirath", "Anisora", "Anithor",
  "Ankora", "Annora", "Anorion", "Anorath", "Antheris", "Anthoria", "Antimor", "Antioris", "Antirath", "Aonoris",
  "Aphoris", "Apioris", "Aploris", "Apollinis", "Aponoris", "Aporion", "Aquaria", "Aquilora", "Aradris", "Aragornis",
  "Arakora", "Arambris", "Aranor", "Arathor", "Arbelon", "Arboria", "Arcanor", "Arcturis", "Ardelia", "Ardenor",
  "Ardoris", "Arelion", "Arenoris", "Arethusa", "Argalon", "Arganor", "Argelion", "Argendor", "Argenis", "Argentor",
  "Arghoris", "Argolis", "Argonath", "Argonis", "Argorath", "Ariadon", "Arialis", "Aricora", "Arielis", "Arienor",
  "Arigorn", "Arilona", "Arimbris", "Arinor", "Arionis", "Arisora", "Aristora", "Arithor", "Arkadia", "Arkanor",
  "Arkelon", "Arkenor", "Arkoris", "Arlenor", "Arloris", "Armadia", "Armanor", "Armelis", "Armenis", "Armoris",
  "Arnoris", "Arnorath", "Aroloris", "Aronis", "Arorath", "Arpelis", "Arpenor", "Arpioris", "Arpolon", "Arquelis",
  "Arranor", "Arsenis", "Arsilia", "Artanor", "Artelis", "Artemor", "Artenor", "Arthoria", "Artioris", "Arturis",
  "Arvelon", "Arvenis", "Arveris", "Arvinor", "Arvoris", "Asaloris", "Asarion", "Ascelion", "Asenoris", "Ashari",
  "Ashloris", "Ashtor", "Asiloria", "Asioris", "Askalon", "Askanor", "Askelon", "Askoris", "Aslanor", "Asmelis",
  "Asmoris", "Asperis", "Aspioris", "Assarion", "Astador", "Astalon", "Astamor", "Astaria", "Astaroth", "Astelis",
  "Asterion", "Asthelis", "Asthoris", "Astioris", "Astorath", "Astralis", "Astridion", "Astrophel", "Ataloris", "Atarion",
  "Atelis", "Atenoris", "Athanor", "Athelor", "Athenor", "Athioris", "Athosar", "Atlanor", "Atlaris", "Atloris",
  "Atmoris", "Atorion", "Atralis", "Atreoris", "Atrioris", "Attalor", "Attelis", "Attioris", "Auberon", "Audoris",
  "Auelis", "Auenor", "Aueris", "Aufioris", "Augoris", "Aulbris", "Aulenis", "Aulioris", "Auloris", "Aumaris",
  "Aumoris", "Aunbris", "Aunoris", "Aurador", "Auralis", "Auramor", "Auranor", "Aurantis", "Aurbris", "Aurelis",
  "Aurelior", "Aurielis", "Aurioris", "Auroris", "Ausbris", "Auselis", "Ausioris", "Ausoris", "Austoris", "Autbris",
  "Autelis", "Autioris", "Autonis", "Autoris", "Avalonor", "Avaloris", "Avanor", "Avantis", "Avaris", "Avbris",
  "Aveloris", "Avenoris", "Averion", "Avioris", "Avoris", "Axaloris", "Axelis", "Axioris", "Axoris", "Azaloris",
  "Azanor", "Azarion", "Azbris", "Azeloris", "Azembris", "Azioris", "Azloris", "Azmoris", "Azoris", "Azurael",
  "Azuralis", "Baeloris", "Baenor", "Baerion", "Bafioris", "Bagoris", "Bahioris", "Baikora", "Bailoris", "Bainor",
  "Bairion", "Balbris", "Baldoris", "Balenoris", "Balerion", "Balioris", "Balloris", "Balmoris", "Balnoris", "Baloris",
  "Balsamis", "Baltoris", "Balvoris", "Bamboris", "Banbris", "Bandelis", "Banioris", "Banoris", "Barador", "Baralis",
  "Barambris", "Baranor", "Barbris", "Bardelis", "Bardoris", "Barelis", "Barenoris", "Bareris", "Bargoris", "Barioris",
  "Barkoris", "Barnbris", "Barnoris", "Baroris", "Barrion", "Barsoris", "Bartoris", "Barvalis", "Barvoris", "Basalis",
  "Basbris", "Baselis", "Basioris", "Basoris", "Bastianor", "Bathoris", "Batioris", "Batoris", "Bavbris", "Bavelis",
  "Bavioris", "Baybris", "Bayelis", "Bayoris", "Bazaris", "Bazbris", "Bazelis", "Bazioris", "Bazoris", "Bealoris",
  "Beanor", "Bearion", "Bebris", "Becelis", "Becoris", "Bedalis", "Bedbris", "Bedelis", "Bedioris", "Bedonis",
  "Bedoria", "Beelbris", "Beelis", "Beeloris", "Befioris", "Beforis", "Begalis", "Begbris", "Begelis", "Begioris",
  "Begonis", "Begoris", "Beioris", "Bejbris", "Bejelis", "Bejoris", "Belador", "Belalis", "Belambris", "Belanor",
  "Belbris", "Beldalis", "Beldbris", "Beldelis", "Beldis", "Beldoris", "Belelor", "Belembris", "Belenis", "Beleris",
  "Belforis", "Belgalis", "Belgoris", "Belialor", "Belioris", "Bellador", "Bellalis", "Bellambris", "Bellanor", "Bellbris",
  "Bellelis", "Bellioris", "Belloris", "Belmbris", "Belmelis", "Belmoris", "Belnbris", "Belnelis", "Belnoris", "Belonis",
  "Beloris", "Belphoris", "Belsalis", "Belseris", "Belsoris", "Beltalis", "Belteris", "Beltoris", "Belvalis", "Belvenis",
  "Belveris", "Belvoris", "Bembris", "Bemelis", "Bemoris", "Benbris", "Bendalis", "Bendbris", "Bendelis", "Bendoris",
  "Benelis", "Beneris", "Bengoris", "Benioris", "Benoris", "Beoris", "Bepioris", "Beporis", "Berador", "Beralis",
  "Berambris", "Beranor", "Berbris", "Berdalis", "Berdbris", "Berdelis", "Berdoris", "Berebris", "Beregalis", "Beregoris",
  "Bereioris", "Berelis", "Berenoris", "Bereris", "Bergalis", "Bergbris", "Bergelis", "Bergoris", "Berioris", "Corvathis",
  "Dravenor", "Eldrinis", "Faeloris", "Glimmeris", "Halveris", "Ilyanor", "Kaeloris", "Lirathis", "Myrabel", "Nymorion"
];

var CONFIG = {
  GAME_VERSION: "NHW_5Biomi_v156",
  SCHEMA_VERSION: 156,
  SAVE_KEY: "nhw_5biomi_state",
  LEGACY_SAVE_KEYS: [
    "nhw_5biomi_state_v20",
    "nhw_5biomi_state_v19",
    "nhw_5biomi_state_v18",
    "nhw_5biomi_state_v16_home",
    "nhw_5biomi_state_v17"
  ],
  BIOMES: [
    {
      id: "bosco",
      capital: "Verdal",
      itName: "Bosco",
      enName: "Wood",
      species: [
        { id: "ghiro", value: 1, it: "Ghiro", itPlural: "Ghiri", itGen: "dei Ghiri", en: "Dormouse", enPlural: "Dormice", enGen: "of Dormice" },
        { id: "lepre", value: 2, it: "Lepre", itPlural: "Lepri", itGen: "delle Lepri", en: "Hare", enPlural: "Hares", enGen: "of Hares" },
        { id: "cervo", value: 3, it: "Cervo", itPlural: "Cervi", itGen: "dei Cervi", en: "Deer", enPlural: "Deer", enGen: "of Deer" },
        { id: "lupo", value: 4, it: "Lupo", itPlural: "Lupi", itGen: "dei Lupi", en: "Wolf", enPlural: "Wolves", enGen: "of Wolves" },
        { id: "gufo", value: 5, it: "Gufo", itPlural: "Gufi", itGen: "dei Gufi", en: "Owl", enPlural: "Owls", enGen: "of Owls" }
      ]
    },
    {
      id: "savana",
      capital: "Sbaria",
      itName: "Savana",
      enName: "Savanna",
      species: [
        { id: "suricato", value: 1, it: "Suricato", itPlural: "Suricati", itGen: "dei Suricati", en: "Meerkat", enPlural: "Meerkats", enGen: "of Meerkats" },
        { id: "gazzella", value: 2, it: "Gazzella", itPlural: "Gazzelle", itGen: "delle Gazzelle", en: "Gazelle", enPlural: "Gazelles", enGen: "of Gazelles" },
        { id: "zebra", value: 3, it: "Zebra", itPlural: "Zebre", itGen: "delle Zebre", en: "Zebra", enPlural: "Zebras", enGen: "of Zebras" },
        { id: "iena", value: 4, it: "Iena", itPlural: "Iene", itGen: "delle Iene", en: "Hyena", enPlural: "Hyenas", enGen: "of Hyenas" },
        { id: "leone", value: 5, it: "Leone", itPlural: "Leoni", itGen: "dei Leoni", en: "Lion", enPlural: "Lions", enGen: "of Lions" }
      ]
    },
    {
      id: "oceano",
      capital: "Baccania",
      itName: "Oceano",
      enName: "Ocean",
      species: [
        { id: "cavalluccio", value: 1, it: "Cavalluccio", itPlural: "Cavallucci", itGen: "dei Cavallucci", en: "Seahorse", enPlural: "Seahorses", enGen: "of Seahorses" },
        { id: "tartaruga", value: 2, it: "Tartaruga", itPlural: "Tartarughe", itGen: "delle Tartarughe", en: "Turtle", enPlural: "Turtles", enGen: "of Turtles" },
        { id: "delfino", value: 3, it: "Delfino", itPlural: "Delfini", itGen: "dei Delfini", en: "Dolphin", enPlural: "Dolphins", enGen: "of Dolphins" },
        { id: "squalo", value: 4, it: "Squalo", itPlural: "Squali", itGen: "degli Squali", en: "Shark", enPlural: "Sharks", enGen: "of Sharks" },
        { id: "orca", value: 5, it: "Orca", itPlural: "Orche", itGen: "delle Orche", en: "Orca", enPlural: "Orcas", enGen: "of Orcas" }
      ]
    },
    {
      id: "montagna",
      capital: "Roccara",
      itName: "Montagna",
      enName: "Mountain",
      species: [
        { id: "marmotta", value: 1, it: "Marmotta", itPlural: "Marmotte", itGen: "delle Marmotte", en: "Marmot", enPlural: "Marmots", enGen: "of Marmots" },
        { id: "stambecco", value: 2, it: "Stambecco", itPlural: "Stambecchi", itGen: "degli Stambecchi", en: "Ibex", enPlural: "Ibexes", enGen: "of Ibexes" },
        { id: "aquila", value: 3, it: "Aquila", itPlural: "Aquile", itGen: "delle Aquile", en: "Eagle", enPlural: "Eagles", enGen: "of Eagles" },
        { id: "lince", value: 4, it: "Lince", itPlural: "Linci", itGen: "delle Linci", en: "Lynx", enPlural: "Lynxes", enGen: "of Lynxes" },
        { id: "orso", value: 5, it: "Orso", itPlural: "Orsi", itGen: "degli Orsi", en: "Bear", enPlural: "Bears", enGen: "of Bears" }
      ]
    },
    {
      id: "prateria",
      capital: "Arcontia",
      itName: "Prateria",
      enName: "Prairie",
      species: [
        { id: "talpa", value: 1, it: "Talpa", itPlural: "Talpe", itGen: "delle Talpe", en: "Mole", enPlural: "Moles", enGen: "of Moles" },
        { id: "allodola", value: 2, it: "Allodola", itPlural: "Allodole", itGen: "delle Allodole", en: "Lark", enPlural: "Larks", enGen: "of Larks" },
        { id: "volpe", value: 3, it: "Volpe", itPlural: "Volpi", itGen: "delle Volpi", en: "Fox", enPlural: "Foxes", enGen: "of Foxes" },
        { id: "falco", value: 4, it: "Falco", itPlural: "Falchi", itGen: "dei Falchi", en: "Falcon", enPlural: "Falcons", enGen: "of Falcons" },
        { id: "bisonte", value: 5, it: "Bisonte", itPlural: "Bisonti", itGen: "dei Bisonti", en: "Bison", enPlural: "Bisons", enGen: "of Bisons" }
      ]
    }
  ],
  VIRTUES: [
    { id: "fertile", itN: "Fertile", enN: "Fertile", itD: "Riduce il costo di nascita nel bioma", enD: "Reduces biome birth cost" },
    { id: "fiero", itN: "Fiero", enN: "Fierce", itD: "Aumenta la forza in difesa/guerra", enD: "Increases defense/war force" },
    { id: "vitale", itN: "Vitale", enN: "Vital", itD: "Aumenta salute e resistenza", enD: "Increases health and resilience" },
    { id: "saggio", itN: "Saggio", enN: "Wise", itD: "Genera piu' Eco a fine ciclo", enD: "Generates more Echo at cycle end" },
    { id: "devoto", itN: "Devoto", enN: "Devout", itD: "Ricettivo ai sussurri e calma l'inquietudine", enD: "Receptive to whispers, calms unrest" },
    { id: "diplomatico", itN: "Diplomatico", enN: "Diplomatic", itD: "Migliora la simpatia tra biomi", enD: "Improves sympathy between biomes" }
  ],
  VICES: [
    { id: "collerico", itN: "Collerico", enN: "Hot-tempered", itD: "Alza l'inquietudine e la voglia di scontro", enD: "Raises unrest and desire for clash" },
    { id: "rancoroso", itN: "Rancoroso", enN: "Resentful", itD: "Peggiora i rapporti dopo crisi o guerre", enD: "Worsens ties after crises or wars" },
    { id: "corruttibile", itN: "Corruttibile", enN: "Corruptible", itD: "Accelera gli abusi quando ottiene una carica", enD: "Accelerates abuses when in office" },
    { id: "pavido", itN: "Pavido", enN: "Timid", itD: "Fa calare morale e difesa del bioma", enD: "Lowers biome morale and defense" },
    { id: "pigro", itN: "Pigro", enN: "Lazy", itD: "Rallenta raccolta ed efficienza del bioma", enD: "Slows biome gathering and efficiency" },
    { id: "ambizioso", itN: "Ambizioso", enN: "Ambitious", itD: "Innocuo nei cittadini, moltiplica la corruzione in carica", enD: "Harmless in citizens, multiplies corruption in office" }
  ],
  KAOS_MOODS: [
    { id: "annoiato", it: "Annoiato / Irrequieto", en: "Bored / Restless", min: 0, max: 20, weights: [0.40, 0.30, 0.16, 0.08, 0.06], mischief: 0.55 },
    { id: "curioso", it: "Curioso", en: "Curious", min: 20, max: 42, weights: [0.20, 0.24, 0.26, 0.18, 0.12], mischief: 0.28 },
    { id: "vivace", it: "Vivace", en: "Lively", min: 42, max: 65, weights: [0.12, 0.18, 0.25, 0.25, 0.20], mischief: 0.16 },
    { id: "contento", it: "Contento", en: "Content", min: 65, max: 85, weights: [0.06, 0.12, 0.22, 0.30, 0.30], mischief: 0.05 },
    { id: "dormiente", it: "Dormiente / Sonnecchiante", en: "Sleepy / Dozing", min: 85, max: 100, weights: [0.05, 0.10, 0.20, 0.32, 0.33], mischief: 0.01 }
  ],
  DOMESTIC_TOOLS: [
    { id: "croccantino", target: "kaos", attCost: 14, ecoCost: 0, ashCost: 0, freedomDelta: 0, kaosDelta: 15, itN: "Croccantino", enN: "Cat Treat", itD: "Calma Kaos e ne addolcisce l'umore.", enD: "Calms Kaos and softens his mood." },
    { id: "laser", target: "kaos", attCost: 16, ecoCost: 1, ashCost: 0, freedomDelta: 0, kaosDelta: 11, itN: "Puntatore Laser", enN: "Laser Pointer", itD: "Attira e distrae Kaos dalla scatola.", enD: "Attracts and distracts Kaos from the box." },
    { id: "coperta", target: "biome", attCost: 18, ecoCost: 2, ashCost: 0, freedomDelta: -2, kaosDelta: 0, itN: "Coperta", enN: "Blanket", itD: "Avvolge il bioma calmando l'inquietudine.", enD: "Wraps the biome, calming unrest." },
    { id: "nastro", target: "biome", attCost: 22, ecoCost: 0, ashCost: 2, freedomDelta: -5, kaosDelta: 0, itN: "Nastro Adesivo", enN: "Adhesive Tape", itD: "Rinforza i confini del bioma contro le crepe.", enD: "Reinforces biome borders against cracks." },
    { id: "spruzzino", target: "both", attCost: 25, ecoCost: 2, ashCost: 1, freedomDelta: -9, kaosDelta: 8, itN: "Spruzzino", enN: "Spray Bottle", itD: "Ferma un dispetto o sbolle un fronte caldo.", enD: "Stops mischief or cools a hot front." }
  ],
  ERAS: [
    { id: 1, key: "prime_fusa", endYear: 100, minPop: 14, minCycles: 4, itN: "Era I · L'Età delle Prime Fusa", enN: "Era I · Age of First Purrs" },
    { id: 2, key: "sonnellino", endYear: 220, minPop: 28, minCycles: 14, itN: "Era II · I Secoli del Sonnellino", enN: "Era II · Centuries of the Nap" },
    { id: 3, key: "zampate", endYear: 360, minPop: 45, minCycles: 32, itN: "Era III · L'Epoca delle Zampate", enN: "Era III · Epoch of Paw Swipes" },
    { id: 4, key: "code_ritte", endYear: 520, minPop: 65, minCycles: 55, itN: "Era IV · Il Tempo delle Code Ritte", enN: "Era IV · Time of Raised Tails" },
    { id: 5, key: "pretese", endYear: 700, minPop: 85, minCycles: 85, itN: "Era V · L'Età delle Pretese", enN: "Era V · Age of Pretensions" }
  ],
  FINALES: [
    { id: "kaos_dorme", itN: "Finale Segreto · Kaos dorme", enN: "Secret Ending · Kaos Sleeps", itD: "Kaos si è addormentato sereno e il mondo respira senza più scosse.", enD: "Kaos fell asleep serenely and the world breathes without tremors." },
    { id: "pace_sorvegliata", itN: "Pace sorvegliata", enN: "Guarded Peace", itD: "L'ordine regna nella scatola, ma l'impronta della Mano si sente ovunque.", enD: "Order reigns in the box, though the Hand's imprint is felt everywhere." },
    { id: "liberta_rissosa", itN: "Libertà rissosa", enN: "Rowdy Freedom", itD: "Nessun impero ha soffocato i biomi: gli animali litigano e decidono da soli.", enD: "No empire smothered the biomes: animals quarrel and choose for themselves." },
    { id: "rovina", itN: "Rovina", enN: "Ruin", itD: "Cupidigia, abusi e rancori hanno logorato i biomi dall'interno.", enD: "Greed, abuses, and grudges wore the biomes down from within." },
    { id: "equilibrio_fragile", itN: "Equilibrio fragile", enN: "Fragile Balance", itD: "Tra fusa, patti e piccoli dispetti il mondo resta in piedi su un filo.", enD: "Amid purrs, pacts, and small pranks, the world stands on a thread." }
  ],
  ERA: {
    electionCooldownYears: 80,
    upgrades: [
      { id: "pre_istinto", currency: "echo", max: 12, baseCost: 18, mult: 1.45, itN: "Istinto del Branco", enN: "Pack Instinct", itD: "Aumenta la probabilità di lanci ricchi di dadi.", enD: "Increases the chance of rich dice rolls." },
      { id: "pre_battito", currency: "echo", max: 12, baseCost: 18, mult: 1.45, itN: "Battito della Scatola", enN: "Box Heartbeat", itD: "Accelera leggermente il ritmo dei lanci e recupera Attenzione.", enD: "Slightly speeds up roll rhythm and recovers Attention." },
      { id: "pre_radice", currency: "echo", max: 12, baseCost: 24, mult: 1.50, itN: "Radice d'Eco", enN: "Echo Root", itD: "+1 Eco garantito a fine ciclo per livello.", enD: "+1 guaranteed Echo per completed cycle per level." },
      { id: "pre_fiamma", currency: "ash", max: 12, baseCost: 12, mult: 1.45, itN: "Fiamma Fertile", enN: "Fertile Flame", itD: "Riduce del 5% il costo in Linfa per ogni nascita.", enD: "Reduces Sap birth cost by 5% per level." }
    ],
    rituals: [
      { id: "ritual_kaos_echo", currency: "echo", cost: 10, itN: "Sussurro di Serenità", enN: "Whisper of Serenity", itD: "Rasserena Kaos e smorza l'inquietudine nei biomi.", enD: "Soothes Kaos and dampens unrest across biomes." },
      { id: "ritual_ash_sap", currency: "ash", cost: 8, itN: "Cenere Fertile", enN: "Fertile Ash", itD: "Dona +260 Linfa dorata e cura i biomi.", enD: "Grants +260 Golden Sap and heals biomes." }
    ]
  },
  COMBO_SCORES: { pokerissimo: 320, poker: 160, full: 110, tris: 55, doppia_coppia: 24, coppia: 12, nessuna: 4 },
  RULES: {
    secPerYear: 4,
    baseRollSec: 11,
    diceChoiceSec: 5,
    minOfflineSec: 120,
    maxOfflineSec: 14400,
    petCooldownSec: 25,
    playCooldownSec: 30,
    maxPerBiome: 50,
    maxPerSpecies: 49,
    maxWorldPop: 250,
    baseBiomeSlots: 4,
    minBiomeSlots: 1,
    maxBiomeSlots: 8,
    birthBaseSap: 38,
    birthSpeciesScale: 0.11,
    birthMinSap: 14,
    rollSapMult: 1.2,
    warAttackerMinPop: 14,
    warAttackerMinAdults: 6,
    warDefenderMinAdults: 3,
    warDeterrenceRatio: 0.90,
    warStartChancePerSec: 0.0014,
    warCooldownSec: 300,
    warAdultLossEndRatio: 0.38,
    warMaxRounds: 80,
    warWinSap: 220,
    warWinAsh: 3,
    peaceCostSap: 85,
    peaceTruceSec: 360
  },
  NAMES: NAMES_500
};

var SIM = {
  clamp: function(v, a, b) {
    return v < a ? a : (v > b ? b : v);
  },
  nextRnd: function(st) {
    st.rng = (st.rng + 0x6D2B79F5) | 0;
    var t = Math.imul(st.rng ^ (st.rng >>> 15), 1 | st.rng);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  },
  toRoman: function(num) {
    var n = Math.max(1, Math.floor(num || 1));
    var map = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
    var out = "";
    for (var i = 0; i < map.length; i++) {
      while (n >= map[i][0]) { out += map[i][1]; n -= map[i][0]; }
    }
    return out;
  },
  pickUniqueLineageName: function(st) {
    if (!st.nameCycle) st.nameCycle = { round: 1, remaining: CONFIG.NAMES.slice() };
    var nc = st.nameCycle;
    if (!Array.isArray(nc.remaining) || nc.remaining.length === 0) {
      nc.round = (nc.round || 1) + 1;
      nc.remaining = CONFIG.NAMES.slice();
    }
    var rIdx = Math.floor(this.nextRnd(st) * nc.remaining.length);
    var chosenBase = nc.remaining.splice(rIdx, 1)[0];
    var roundNum = nc.round || 1;
    return { name: roundNum >= 2 ? (chosenBase + " " + this.toRoman(roundNum)) : chosenBase };
  },
  getYears: function(st) {
    if (!st || typeof st.t !== "number" || !isFinite(st.t) || st.t <= 0) return 0;
    return Math.max(0, Math.floor(st.t / CONFIG.RULES.secPerYear));
  },
  getSpeedMultiplier: function(st) {
    if (!st || !st.purchases) return 1;
    var m = 1;
    if (st.purchases.speedX2) m *= 2;
    if (st.purchases.speedX5) m *= 5;
    return m;
  },
  buySpeedPack: function(st, packId) {
    if (!st) return false;
    if (!st.purchases) st.purchases = { speedX2: false, speedX5: false, specialChampionCredits: 0 };
    if (packId === "x2") st.purchases.speedX2 = true;
    if (packId === "x5") st.purchases.speedX5 = true;
    return true;
  },
  buySpecialChampionPack: function(st) {
    if (!st) return false;
    if (!st.purchases) st.purchases = { speedX2: false, speedX5: false, specialChampionCredits: 0 };
    st.purchases.specialChampionCredits = (st.purchases.specialChampionCredits || 0) + 1;
    this.pushJournal(st, 1, "Patto del Campione", "Kaos osserva incuriosito un segno dorato sul bordo della scatola.", "Kaos curiously eyes a golden mark on the box edge.", "Champion Pact");
    if (st.kaosSerenity < 45) this.trySpawnChampionFromKaos(st, true);
    return true;
  },
  getKaosMoodMeta: function(st) {
    var s = this.clamp(st && typeof st.kaosSerenity === "number" ? st.kaosSerenity : 72, 0, 100);
    for (var i = 0; i < CONFIG.KAOS_MOODS.length; i++) {
      var m = CONFIG.KAOS_MOODS[i];
      var last = i === CONFIG.KAOS_MOODS.length - 1;
      if ((s >= m.min && s < m.max) || (last && s <= m.max)) {
        return { id: m.id, it: m.it, en: m.en, index: i, normalized: s / 100, weights: m.weights, mischief: m.mischief };
      }
    }
    return { id: "vivace", it: "Vivace", en: "Lively", index: 2, normalized: 0.5, weights: [0.12, 0.18, 0.25, 0.25, 0.20], mischief: 0.16 };
  },
  getVirtueMeta: function(id) {
    for (var i = 0; i < CONFIG.VIRTUES.length; i++) if (CONFIG.VIRTUES[i].id === id) return CONFIG.VIRTUES[i];
    return CONFIG.VIRTUES[0];
  },
  getViceMeta: function(id) {
    for (var i = 0; i < CONFIG.VICES.length; i++) if (CONFIG.VICES[i].id === id) return CONFIG.VICES[i];
    return CONFIG.VICES[0];
  },
  rollAnimalTraits: function(st, bState) {
    var king = this.findKing(bState);
    var houseVirtue = king && king.ind ? king.ind.virtue : null;
    var houseVice = king && king.ind ? king.ind.vice : null;
    var vPick = this.weightedPick(st, CONFIG.VIRTUES, houseVirtue, 1.35);
    var xPick = this.weightedPick(st, CONFIG.VICES, houseVice, 1.35);
    return { virtue: vPick.id, vice: xPick.id };
  },
  weightedPick: function(st, list, favoredId, boost) {
    var total = 0;
    var weights = [];
    for (var i = 0; i < list.length; i++) {
      var w = list[i].id === favoredId ? boost : 1;
      weights.push(w);
      total += w;
    }
    var r = this.nextRnd(st) * total;
    for (var j = 0; j < list.length; j++) {
      r -= weights[j];
      if (r <= 0) return list[j];
    }
    return list[0];
  },
  pushJournal: function(st, priority, culpritIt, headIt, headEn, culpritEn) {
    if (!st) return;
    if (!Array.isArray(st.journal)) st.journal = [];
    var yr = this.getYears(st);
    var avgUnrest = 0;
    if (Array.isArray(st.biomes) && st.biomes.length > 0) {
      for (var i = 0; i < st.biomes.length; i++) avgUnrest += (st.biomes[i].unrest || 0);
      avgUnrest /= st.biomes.length;
    }
    var drift = st.powerDrift || 0;
    var tension = Math.max(avgUnrest, drift);
    var tone = tension >= 65 ? "tense" : (tension >= 35 ? "guarded" : "ironic");
    st.journal.unshift({
      id: yr + "_" + Math.floor(this.nextRnd(st) * 1e6),
      yr: yr,
      priority: priority || 3,
      tone: tone,
      culpritIt: culpritIt || "Kaos",
      culpritEn: culpritEn || culpritIt || "Kaos",
      it: headIt || "",
      en: headEn || headIt || ""
    });
    if (st.journal.length > 80) st.journal.length = 80;
  },
  findKing: function(bState) {
    if (!bState || !Array.isArray(bState.species)) return null;
    for (var k = 0; k < bState.species.length; k++) {
      var inds = bState.species[k].individuals || [];
      for (var i = 0; i < inds.length; i++) {
        if (inds[i] && inds[i].isKing) return { ind: inds[i], k: k };
      }
    }
    return null;
  },
  getBiomeImperialPenalty: function(bState) {
    if (!bState) return 0;
    var baseSlots = CONFIG.RULES.baseBiomeSlots;
    var slots = typeof bState.slots === "number" ? bState.slots : baseSlots;
    var extra = Math.max(0, slots - baseSlots);
    return extra * 14;
  },
  evaluateBiomeClimate: function(st, bState, bIdx) {
    if (!bState || !Array.isArray(bState.species)) return { status: "sereno", unrest: 20 };
    var count = 0, harmony = 0, friction = 0, greed = 0;
    for (var k = 0; k < bState.species.length; k++) {
      var inds = bState.species[k].individuals || [];
      for (var i = 0; i < inds.length; i++) {
        var ind = inds[i];
        count++;
        if (ind.virtue === "devoto" || ind.virtue === "diplomatico" || ind.virtue === "saggio") harmony += 1;
        if (ind.vice === "collerico" || ind.vice === "rancoroso") friction += 1.25;
        if (ind.vice === "corruttibile" || ind.vice === "ambizioso") greed += 0.7;
      }
    }
    var denom = Math.max(1, count);
    var king = this.findKing(bState);
    var monarchAmp = 1.0;
    var imperialDrain = this.getBiomeImperialPenalty(bState);
    if (king && king.ind) {
      if (king.ind.vice === "collerico" || king.ind.vice === "rancoroso") monarchAmp += 0.25;
      if (king.ind.vice === "ambizioso" || king.ind.vice === "corruttibile") greed += 2.5;
      if (king.ind.virtue === "devoto" || king.ind.virtue === "diplomatico") harmony += 2.0;
      var abuseRate = 0.08 * (king.ind.vice === "ambizioso" ? 1.8 : 1) * (king.ind.vice === "corruttibile" ? 1.5 : 1) * (1 + imperialDrain / 40);
      bState.monarchIntegrity = this.clamp((typeof bState.monarchIntegrity === "number" ? bState.monarchIntegrity : 85) - abuseRate, 5, 100);
      bState.homeInfluence = this.clamp(100 - imperialDrain - (100 - bState.monarchIntegrity) * 0.35, 15, 100);
    } else {
      bState.monarchIntegrity = 80;
      bState.homeInfluence = this.clamp(100 - imperialDrain, 20, 100);
    }

    var rawUnrest = (typeof bState.unrest === "number" ? bState.unrest : 22)
      + ((friction * monarchAmp - harmony) / denom) * 1.4
      + (greed / denom) * 0.6
      + imperialDrain * 0.03;
    bState.unrest = this.clamp(rawUnrest, 0, 100);

    var prev = bState.climateStatus || "sereno";
    var next = bState.unrest >= 66 ? "fermento" : (bState.unrest >= 38 ? "inquieto" : "sereno");
    bState.climateStatus = next;

    if (prev !== next && st) {
      var bDef = CONFIG.BIOMES[bIdx] || CONFIG.BIOMES[0];
      var culpritIt = king && king.ind ? (bDef.itName + " e Monarca " + king.ind.name) : ("Clima collettivo di " + bDef.itName);
      var culpritEn = king && king.ind ? (bDef.enName + " & Monarch " + king.ind.name) : ("Collective climate of " + bDef.enName);
      if (next === "fermento") {
        this.pushJournal(st, 2, culpritIt, bDef.itName + " entra in fermento: il malcontento ribolle tra le tane.", bDef.enName + " enters turmoil: discontent boils among the dens.", culpritEn);
      } else if (next === "inquieto") {
        this.pushJournal(st, 3, culpritIt, "Un mormorio inquieto attraversa " + bDef.itName + ".", "A restless murmur sweeps across " + bDef.enName + ".", culpritEn);
      } else {
        this.pushJournal(st, 3, culpritIt, bDef.itName + " ritrova un clima più sereno.", bDef.enName + " regains a calmer climate.", culpritEn);
      }
    }
    return { status: next, unrest: bState.unrest };
  },
  stepDissentAndRoles: function(st, bState, bIdx) {
    var bDef = CONFIG.BIOMES[bIdx] || CONFIG.BIOMES[0];
    var allInds = [];
    for (var k = 0; k < bState.species.length; k++) {
      var inds = bState.species[k].individuals || [];
      for (var i = 0; i < inds.length; i++) if (!inds[i].isKing) allInds.push(inds[i]);
    }
    if (allInds.length === 0) return;

    if (!bState.prophetId && (bState.unrest >= 45 || (st.powerDrift || 0) >= 45) && this.nextRnd(st) < 0.015) {
      var candP = allInds[Math.floor(this.nextRnd(st) * allInds.length)];
      candP.specialRole = "prophet";
      bState.prophetId = candP.id;
      this.pushJournal(st, 3, "Profeta " + candP.name + " (" + bDef.itName + ")", candP.name + " ha visto l'ombra della Mano e avverte: «Troppa cupidigia logora la scatola».", candP.name + " saw the Hand's shadow and warns: 'Too much greed wears down the box.'", "Prophet " + candP.name + " (" + bDef.enName + ")");
    }

    var integrity = typeof bState.monarchIntegrity === "number" ? bState.monarchIntegrity : 85;
    if (!bState.dissidentId && (bState.unrest >= 64 || integrity <= 35) && this.nextRnd(st) < 0.025) {
      var candD = null;
      for (var d = 0; d < allInds.length; d++) {
        if (allInds[d].specialRole !== "prophet") { candD = allInds[d]; break; }
      }
      if (!candD) candD = allInds[0];
      candD.specialRole = "dissident";
      bState.dissidentId = candD.id;
      this.pushJournal(st, 2, "Dissidente " + candD.name + " (" + bDef.itName + ")", "Dal basso emerge il dissidente " + candD.name + ": chiede limiti agli abusi in " + bDef.itName + ".", "From below rises dissident " + candD.name + ", demanding limits to abuses in " + bDef.enName + ".", "Dissident " + candD.name + " (" + bDef.enName + ")");
    }

    if (bState.dissidentId && (bState.unrest >= 76 || integrity <= 22) && this.nextRnd(st) < 0.04) {
      var king = this.findKing(bState);
      var reformFavored = king && king.ind && (king.ind.virtue === "devoto" || king.ind.virtue === "diplomatico" || king.ind.virtue === "saggio");
      if (reformFavored && bState.unrest < 86) {
        bState.unrest = Math.max(25, bState.unrest - 32);
        bState.monarchIntegrity = Math.min(95, integrity + 25);
        this.pushJournal(st, 1, "Riforma in " + bDef.itName, "Il Monarca ascolta il dissidente: una riforma pacifica placa " + bDef.itName + ".", "The Monarch heeds the dissident: a peaceful reform calms " + bDef.enName + ".", "Reform in " + bDef.enName);
      } else {
        bState.unrest = 32;
        if (king && king.ind) {
          king.ind.isKing = false;
          this.markMonarchsDeadInBiome(st, bIdx);
        }
        bState.monarchIntegrity = 80;
        bState.electionCdSec = 0;
        if ((bState.slots || CONFIG.RULES.baseBiomeSlots) > CONFIG.RULES.baseBiomeSlots) {
          bState.slots -= 1;
        }
        this.pushJournal(st, 1, "Rivolta in " + bDef.itName, "Rivolta dal basso in " + bDef.itName + "! Il trono vacilla e i confini lontani si allentano.", "Uprising from below in " + bDef.enName + "! The throne shakes and distant borders loosen.", "Uprising in " + bDef.enName);
      }
      bState.dissidentId = null;
    }
  },
  applyDomesticTool: function(st, toolId, biomeIdx) {
    if (!st) return { ok: false };
    var tool = null;
    for (var i = 0; i < CONFIG.DOMESTIC_TOOLS.length; i++) {
      if (CONFIG.DOMESTIC_TOOLS[i].id === toolId) { tool = CONFIG.DOMESTIC_TOOLS[i]; break; }
    }
    if (!tool) return { ok: false };
    if ((st.attention || 0) < tool.attCost || (st.echo || 0) < tool.ecoCost || (st.ash || 0) < tool.ashCost) {
      return { ok: false, reason: "insufficient" };
    }
    st.attention = Math.max(0, st.attention - tool.attCost);
    st.echo = Math.max(0, st.echo - tool.ecoCost);
    st.ash = Math.max(0, st.ash - tool.ashCost);

    var bIdx = this.clamp(biomeIdx || 0, 0, st.biomes.length - 1);
    var bState = st.biomes[bIdx];
    var bDef = CONFIG.BIOMES[bIdx] || CONFIG.BIOMES[0];

    if (tool.kaosDelta) {
      st.kaosSerenity = this.clamp((st.kaosSerenity || 70) + tool.kaosDelta, 0, 100);
    }
    if (tool.freedomDelta) {
      st.worldFreedom = this.clamp((st.worldFreedom || 85) + tool.freedomDelta, 0, 100);
      st.powerDrift = this.clamp((st.powerDrift || 15) + Math.abs(tool.freedomDelta), 0, 100);
    }
    if (tool.id === "coperta" && bState) {
      bState.unrest = this.clamp((bState.unrest || 25) - 18, 0, 100);
    } else if (tool.id === "nastro" && bState) {
      bState.unrest = this.clamp((bState.unrest || 25) - 12, 0, 100);
      bState.homeInfluence = Math.min(100, (bState.homeInfluence || 80) + 12);
    } else if (tool.id === "spruzzino") {
      if (st.activeWar) {
        this.endActiveWar(st, "Uno spruzzo d'acqua dal cielo raffredda di colpo gli animi sul fronte!", "A sudden spray from above cools tempers on the front!");
      } else if (bState) {
        bState.unrest = this.clamp((bState.unrest || 25) - 24, 0, 100);
      }
    }
    this.pushJournal(st, 3, "Gesto della Mano (" + tool.itN + ")", "Un intervento con " + tool.itN + " lascia la sua impronta tra Kaos e " + bDef.itName + ".", "An intervention with " + tool.enN + " leaves its mark between Kaos and " + bDef.enName + ".", "Hand Gesture (" + tool.enN + ")");
    return { ok: true, tool: tool, biomeName: bDef.itName, biomeEn: bDef.enName };
  },
  performRitual: function(st, ritualId) {
    if (!st || !CONFIG.ERA || !Array.isArray(CONFIG.ERA.rituals)) return false;
    var rDef = null;
    for (var i = 0; i < CONFIG.ERA.rituals.length; i++) {
      if (CONFIG.ERA.rituals[i].id === ritualId) { rDef = CONFIG.ERA.rituals[i]; break; }
    }
    if (!rDef) return false;
    var pool = rDef.currency === "ash" ? (st.ash || 0) : (st.echo || 0);
    if (pool < rDef.cost) return false;
    if (rDef.currency === "ash") st.ash -= rDef.cost;
    else st.echo -= rDef.cost;

    if (rDef.id === "ritual_kaos_echo") {
      st.kaosSerenity = this.clamp((st.kaosSerenity || 65) + 18, 0, 100);
      for (var b = 0; b < st.biomes.length; b++) {
        st.biomes[b].unrest = this.clamp((st.biomes[b].unrest || 25) - 14, 0, 100);
      }
      this.pushJournal(st, 3, "Rituale (" + rDef.itN + ")", "Un sussurro d'Eco calma Kaos e rasserena i biomi.", "An Echo whisper calms Kaos and soothes the biomes.", "Ritual (" + rDef.enN + ")");
    } else if (rDef.id === "ritual_ash_sap") {
      st.sap = (st.sap || 0) + 260;
      for (var b2 = 0; b2 < st.biomes.length; b2++) {
        for (var k = 0; k < st.biomes[b2].species.length; k++) {
          var inds = st.biomes[b2].species[k].individuals || [];
          for (var j = 0; j < inds.length; j++) inds[j].hp = inds[j].maxHp || inds[j].hp;
        }
      }
      this.pushJournal(st, 3, "Rituale (" + rDef.itN + ")", "La Cenere fertile nutre la Linfa e rinfranca gli animali.", "Fertile Ash nourishes Sap and revives the animals.", "Ritual (" + rDef.enN + ")");
    }
    return true;
  },
  buyPeace: function(st) {
    if (!st || !st.activeWar) return false;
    var cost = CONFIG.RULES.peaceCostSap || 85;
    if ((st.sap || 0) < cost) return false;
    st.sap -= cost;
    st.peaceUntilSec = (st.t || 0) + (CONFIG.RULES.peaceTruceSec || 360);
    this.endActiveWar(st, "Una tregua porta il silenzio sui fronti.", "A truce brings silence across the fronts.");
    return true;
  },
  stepSpontaneousPactsAndLove: function(st, dtSec) {
    if (!st || !Array.isArray(st.biomes) || st.biomes.length < 2) return;
    var step = typeof dtSec === "number" && dtSec > 0 ? dtSec : 1;
    if (!Array.isArray(st.pacts)) st.pacts = [];
    for (var p = st.pacts.length - 1; p >= 0; p--) {
      st.pacts[p].remSec -= step;
      if (st.pacts[p].remSec <= 0) st.pacts.splice(p, 1);
    }
    if (this.nextRnd(st) < 0.008 * step && st.pacts.length < 4) {
      var a = Math.floor(this.nextRnd(st) * st.biomes.length);
      var b = (a + 1 + Math.floor(this.nextRnd(st) * (st.biomes.length - 1))) % st.biomes.length;
      var exists = false;
      for (var e = 0; e < st.pacts.length; e++) {
        if ((st.pacts[e].a === a && st.pacts[e].b === b) || (st.pacts[e].a === b && st.pacts[e].b === a)) {
          exists = true;
          break;
        }
      }
      if (!exists) {
        var bA = CONFIG.BIOMES[a], bB = CONFIG.BIOMES[b];
        var tense = (st.biomes[a].unrest > 55 || st.biomes[b].unrest > 55);
        var kind = tense ? "pact_fragile" : "pact_truce";
        var kindIt = tense ? "Patto fragile" : "Tregua e scambio";
        var kindEn = tense ? "Fragile pact" : "Truce & trade";
        st.pacts.push({ a: a, b: b, kind: kind, remSec: 240 });
        this.pushJournal(st, 3, bA.itName + " e " + bB.itName, kindIt + " stretto spontaneamente tra " + bA.itName + " e " + bB.itName + ".", kindEn + " spontaneously formed between " + bA.enName + " and " + bB.enName + ".", bA.enName + " & " + bB.enName);
      }
    }
    if (this.nextRnd(st) < 0.004 * step) {
      st.worldSerenity = this.clamp((st.worldSerenity || 72) + 1.5, 0, 100);
    }
  },
  trySpawnChampionFromKaos: function(st, forceSpecial) {
    if (!st || !Array.isArray(st.biomes)) return false;
    var hasActiveChamp = false;
    for (var b = 0; b < st.biomes.length; b++) {
      for (var k = 0; k < st.biomes[b].species.length; k++) {
        var inds = st.biomes[b].species[k].individuals || [];
        for (var i = 0; i < inds.length; i++) if (inds[i] && inds[i].isChampion) hasActiveChamp = true;
      }
    }
    if (hasActiveChamp) return false;
    var credits = (st.purchases && st.purchases.specialChampionCredits) || 0;
    var isSpecial = forceSpecial || credits > 0;
    if (!isSpecial && (st.prestige || 0) <= 0 && !forceSpecial) return false;
    if (credits > 0 && st.purchases) st.purchases.specialChampionCredits = credits - 1;

    var bIdx = Math.floor(this.nextRnd(st) * st.biomes.length);
    var bState = st.biomes[bIdx];
    var bDef = CONFIG.BIOMES[bIdx];
    var spIdx = 4;
    var sp = bState.species[spIdx];
    var nameInfo = this.pickUniqueLineageName(st);
    var maxLifespan = isSpecial ? 500 : Math.min(360, 180 + (st.prestige || 1) * 35);
    var startAge = Math.round(maxLifespan * 0.25);
    var maxHp = isSpecial ? 160 : 120;
    sp.individuals.push({
      id: "champ_" + Date.now() + "_" + Math.floor(this.nextRnd(st) * 999),
      name: nameInfo.name,
      virtue: "fiero",
      vice: "ambizioso",
      age: startAge,
      maxAge: maxLifespan,
      stage: "adulto",
      hp: maxHp,
      maxHp: maxHp,
      isKing: false,
      isChampion: true,
      isSpecialChampion: isSpecial,
      kills: 0
    });
    this.pushJournal(st, 1, "Zampata di Kaos (" + bDef.itName + ")", "Con una zampata improvvisa Kaos fa entrare il Campione " + nameInfo.name + " in " + bDef.itName + "!", "With a sudden paw swipe, Kaos brings Champion " + nameInfo.name + " into " + bDef.enName + "!", "Kaos Paw Swipe (" + bDef.enName + ")");
    return true;
  },
  getCurrentEraMeta: function(st) {
    var idx = this.clamp(st && typeof st.eraIdx === "number" ? st.eraIdx : 0, 0, CONFIG.ERAS.length - 1);
    return CONFIG.ERAS[idx];
  },
  areCurrentEraMilestonesMet: function(st) {
    var era = this.getCurrentEraMeta(st);
    var cyc = (st.telemetry && st.telemetry.cyclesCompleted) || 0;
    return this.getWorldPop(st) >= era.minPop && cyc >= era.minCycles;
  },
  evaluateFinalesAndPrestige: function(st) {
    var freedom = typeof st.worldFreedom === "number" ? st.worldFreedom : 80;
    var serenity = typeof st.worldSerenity === "number" ? st.worldSerenity : 70;
    var kaos = typeof st.kaosSerenity === "number" ? st.kaosSerenity : 70;
    var chosen = CONFIG.FINALES[4];
    if (kaos >= 86 && serenity >= 72) chosen = CONFIG.FINALES[0];
    else if (serenity >= 68 && freedom < 48) chosen = CONFIG.FINALES[1];
    else if (freedom >= 74 && serenity < 55) chosen = CONFIG.FINALES[2];
    else if (serenity < 35) chosen = CONFIG.FINALES[3];

    st.completedCycleFinale = chosen;
    st.postFinaleMode = true;
    var prestigeGain = Math.max(1, Math.round((serenity + freedom) / 45));
    st.prestige = (st.prestige || 0) + prestigeGain;
    st.pendingEraFinaleModal = true;
    this.pushJournal(st, 1, "Bilancio delle 5 Ere", "Il mondo conclude le 5 Ere: «" + chosen.itN + "». Ricordato con affetto!", "The world completes the 5 Eras: '" + chosen.enN + "'. Remembered with affection!", "5 Eras Balance");
  },
  markMonarchsDeadInBiome: function(st, biomeIdx) {
    if (!st || !Array.isArray(st.monarchHistory)) return;
    for (var i = 0; i < st.monarchHistory.length; i++) {
      if (st.monarchHistory[i].biomeIdx === biomeIdx) st.monarchHistory[i].alive = false;
    }
  },
  recordMonarch: function(st, biomeIdx, ind, spIdx) {
    if (!st || !ind) return;
    if (!Array.isArray(st.monarchHistory)) st.monarchHistory = [];
    this.markMonarchsDeadInBiome(st, biomeIdx);
    st.monarchHistory.unshift({
      name: ind.name,
      biomeIdx: biomeIdx,
      spIdx: spIdx,
      virtue: ind.virtue || "fertile",
      vice: ind.vice || "pigro",
      year: this.getYears(st),
      alive: true
    });
    if (st.monarchHistory.length > 60) st.monarchHistory.length = 60;
  },
  getWorldPop: function(st) {
    if (!st || !Array.isArray(st.biomes)) return 0;
    var total = 0;
    for (var b = 0; b < st.biomes.length; b++) {
      for (var k = 0; k < st.biomes[b].species.length; k++) {
        total += (st.biomes[b].species[k].individuals || []).length;
      }
    }
    return total;
  },
  getSpeciesMaxCap: function(st, bState, sp) {
    var worldRoom = Math.max(0, CONFIG.RULES.maxWorldPop - this.getWorldPop(st));
    var biomeCount = 0;
    for (var k = 0; k < bState.species.length; k++) biomeCount += (bState.species[k].individuals || []).length;
    var biomeRoom = Math.max(0, CONFIG.RULES.maxPerBiome - biomeCount);
    var spNow = (sp && Array.isArray(sp.individuals)) ? sp.individuals.length : 0;
    var spRoom = Math.max(0, CONFIG.RULES.maxPerSpecies - spNow);
    return spNow + Math.min(worldRoom, biomeRoom, spRoom);
  },
  getUpgLvl: function(st, id) {
    return (st && st.upgrades && typeof st.upgrades[id] === "number") ? Math.floor(st.upgrades[id]) : 0;
  },
  getUpgCost: function(def, lvl) {
    return Math.max(1, Math.round(def.baseCost * Math.pow(def.mult, lvl || 0)));
  },
  getRollIntervalSec: function(st) {
    var beatLvl = this.getUpgLvl(st, "pre_battito");
    return Math.max(4, Math.round((CONFIG.RULES.baseRollSec - 0.5 * beatLvl) * 10) / 10);
  },
  getPetCooldownRemSec: function(st) {
    var rem = (st.petNextAt || 0) - (st.t || 0);
    return rem > 0 ? Math.ceil(rem) : 0;
  },
  getPlayCooldownRemSec: function(st) {
    var rem = (st.playNextAt || 0) - (st.t || 0);
    return rem > 0 ? Math.ceil(rem) : 0;
  },
  petKaos: function(st) {
    if (!st || this.getPetCooldownRemSec(st) > 0) return false;
    st.kaosSerenity = this.clamp((st.kaosSerenity || 60) + 12, 0, 100);
    st.petNextAt = (st.t || 0) + CONFIG.RULES.petCooldownSec;
    this.pushJournal(st, 3, "Carezza della Mano", "Una carezza lenta fa fare le fusa a Kaos.", "A slow pet makes Kaos purr.", "Hand's Pet");
    return true;
  },
  playWithKaos: function(st) {
    if (!st || this.getPlayCooldownRemSec(st) > 0) return false;
    st.kaosSerenity = this.clamp((st.kaosSerenity || 60) + 10, 0, 100);
    st.playNextAt = (st.t || 0) + CONFIG.RULES.playCooldownSec;
    if (!st.pendingDice) st.nextRollAt = Math.max(st.t || 0, (st.nextRollAt || 0) - 4);
    this.pushJournal(st, 3, "Gioco con Kaos", "Kaos insegue un filo d'ombra e scarica la noia.", "Kaos chases a thread of shadow and sheds boredom.", "Playing with Kaos");
    return true;
  },
  getBirthCost: function(st, speciesVal, sameSpeciesCount, bState) {
    var flameLvl = this.getUpgLvl(st, "pre_fiamma");
    var disc = this.clamp(1 - 0.05 * flameLvl, 0.40, 1);
    var king = this.findKing(bState);
    var traitMult = (king && king.ind && king.ind.virtue === "fertile") ? 0.85 : 1;
    var base = CONFIG.RULES.birthBaseSap * (speciesVal || 1) * (1 + CONFIG.RULES.birthSpeciesScale * (sameSpeciesCount || 0));
    return Math.max(CONFIG.RULES.birthMinSap, Math.round(base * disc * traitMult));
  },
  getStageFromAge: function(age, maxAge) {
    var cap = maxAge || 100;
    var ratio = (age || 0) / cap;
    if (ratio >= 0.90) return "morente";
    if (ratio >= 0.60) return "anziano";
    if (ratio >= 0.20) return "adulto";
    if (ratio >= 0.10) return "giovane";
    return "cucciolo";
  },
  getIndMaxHp: function(stage, spVal, bState, isChampion, isSpecial) {
    if (isChampion) return isSpecial ? 160 : 120;
    var mult = stage === "adulto" ? 20 : (stage === "anziano" ? 16 : (stage === "giovane" ? 14 : 10));
    var base = this.clamp((spVal || 1) * mult, 10, 100);
    var king = this.findKing(bState);
    return (king && king.ind && king.ind.virtue === "vitale") ? Math.round(base * 1.25) : base;
  },
  getIndForce: function(stage, spVal, isChampion, isSpecial) {
    if (isChampion) return isSpecial ? 38 : 26;
    var mult = stage === "adulto" ? 4 : (stage === "giovane" ? 2 : (stage === "anziano" ? 1.5 : 1));
    return Math.max(1, Math.round((spVal || 1) * mult));
  },
  getBiomeStats: function(bState) {
    if (!bState || !Array.isArray(bState.species)) {
      return { count: 0, adults: 0, cycles: 0, totalAdultForce: 0 };
    }
    var count = 0, adults = 0, cycles = 0, force = 0;
    for (var k = 0; k < bState.species.length; k++) {
      var sp = bState.species[k];
      cycles += sp.cycles || 0;
      var inds = sp.individuals || [];
      for (var i = 0; i < inds.length; i++) {
        var ind = inds[i];
        count++;
        if (ind.stage === "adulto") {
          adults++;
          force += this.getIndForce("adulto", sp.value, ind.isChampion, ind.isSpecialChampion);
        }
      }
    }
    var king = this.findKing(bState);
    if (king && king.ind && king.ind.virtue === "fiero") force = Math.round(force * 1.25);
    var infMult = this.clamp((bState.homeInfluence || 100) / 100, 0.55, 1.0);
    force = Math.round(force * infMult);
    return { count: count, adults: adults, cycles: cycles, totalAdultForce: Math.max(0, force) };
  },
  getEligibleAdults: function(bState) {
    var out = [];
    if (!bState || !Array.isArray(bState.species)) return out;
    for (var k = 0; k < bState.species.length; k++) {
      var inds = bState.species[k].individuals || [];
      for (var i = 0; i < inds.length; i++) {
        var ind = inds[i];
        if (ind && ind.stage === "adulto") {
          out.push({ id: ind.id, name: ind.name, age: ind.age, virtue: ind.virtue, vice: ind.vice, k: k, idx: i });
        }
      }
    }
    out.sort(function(a, b) { return a.age - b.age; });
    return out.slice(0, 3);
  },
  electKing: function(bState, targetId, st) {
    if (!bState || (bState.electionCdSec || 0) > 0) return false;
    if (this.findKing(bState)) return false;
    var cands = this.getEligibleAdults(bState);
    var pick = null;
    for (var i = 0; i < cands.length; i++) if (cands[i].id === targetId) { pick = cands[i]; break; }
    if (!pick) return false;
    for (var k = 0; k < bState.species.length; k++) {
      var inds = bState.species[k].individuals || [];
      for (var j = 0; j < inds.length; j++) inds[j].isKing = false;
    }
    var ind = bState.species[pick.k].individuals[pick.idx];
    ind.isKing = true;
    bState.monarchIntegrity = 88;
    bState.electionCdSec = CONFIG.ERA.electionCooldownYears * CONFIG.RULES.secPerYear;
    if (st) {
      var bIdx = bState.idx || 0;
      this.recordMonarch(st, bIdx, ind, pick.k);
      var bDef = CONFIG.BIOMES[bIdx];
      this.pushJournal(st, 1, "Trono di " + bDef.itName, ind.name + " sale al trono in " + bDef.itName + " (" + this.getVirtueMeta(ind.virtue).itN + " / " + this.getViceMeta(ind.vice).itN + ").", ind.name + " ascends the throne in " + bDef.enName + ".", "Throne of " + bDef.enName);
    }
    return true;
  },
  getPeaceRemSec: function(st) {
    var rem = (st && st.peaceUntilSec ? st.peaceUntilSec : 0) - (st && st.t ? st.t : 0);
    return rem > 0 ? Math.ceil(rem) : 0;
  },
  canDeclareWar: function(st, atkIdx, defIdx) {
    if (!st || st.activeWar || this.getPeaceRemSec(st) > 0 || atkIdx === defIdx) return false;
    var atk = st.biomes[atkIdx], def = st.biomes[defIdx];
    if (!atk || !def || (atk.warCdSec || 0) > 0) return false;
    var hasPact = Array.isArray(st.pacts) && st.pacts.some(function(p) {
      return (p.a === atkIdx && p.b === defIdx) || (p.a === defIdx && p.b === atkIdx);
    });
    if (hasPact) return false;
    var aSt = this.getBiomeStats(atk), dSt = this.getBiomeStats(def);
    if (aSt.count < CONFIG.RULES.warAttackerMinPop || aSt.adults < CONFIG.RULES.warAttackerMinAdults) return false;
    if (dSt.adults < CONFIG.RULES.warDefenderMinAdults) return false;
    return aSt.totalAdultForce >= dSt.totalAdultForce * CONFIG.RULES.warDeterrenceRatio;
  },
  startWar: function(st, atkIdx, defIdx) {
    if (!this.canDeclareWar(st, atkIdx, defIdx)) return false;
    var aSt = this.getBiomeStats(st.biomes[atkIdx]);
    var dSt = this.getBiomeStats(st.biomes[defIdx]);
    st.activeWar = { atkIdx: atkIdx, defIdx: defIdx, turn: "atk", rounds: 0, atkStartAdults: Math.max(1, aSt.adults), defStartAdults: Math.max(1, dSt.adults) };
    var bA = CONFIG.BIOMES[atkIdx], bD = CONFIG.BIOMES[defIdx];
    this.pushJournal(st, 1, "Guerra tra biomi", bA.itName + " muove guerra contro " + bD.itName + "!", bA.enName + " wages war against " + bD.enName + "!", "War between biomes");
    return true;
  },
  endActiveWar: function(st, msgIt, msgEn) {
    if (!st || !st.activeWar) return;
    var w = st.activeWar;
    if (st.biomes[w.atkIdx]) st.biomes[w.atkIdx].warCdSec = CONFIG.RULES.warCooldownSec;
    if (st.biomes[w.defIdx]) st.biomes[w.defIdx].warCdSec = CONFIG.RULES.warCooldownSec;
    st.activeWar = null;
    if (msgIt) this.pushJournal(st, 1, "Esito del fronte", msgIt, msgEn, "Front outcome");
  },
  evaluateSlotConquestOnWarWin: function(st, atkIdx, defIdx, aStats, dStats) {
    var atkB = st.biomes[atkIdx], defB = st.biomes[defIdx];
    var bA = CONFIG.BIOMES[atkIdx], bD = CONFIG.BIOMES[defIdx];
    var defSlots = typeof defB.slots === "number" ? defB.slots : CONFIG.RULES.baseBiomeSlots;
    var atkSlots = typeof atkB.slots === "number" ? atkB.slots : CONFIG.RULES.baseBiomeSlots;
    if (defSlots <= CONFIG.RULES.minBiomeSlots || atkSlots >= CONFIG.RULES.maxBiomeSlots) return;

    var clearVictory = aStats.totalAdultForce >= dStats.totalAdultForce * 1.22;
    var strongDrive = atkB.climateStatus === "inquieto" || atkB.climateStatus === "fermento";
    if (!clearVictory && !strongDrive) return;

    defB.slots = defSlots - 1;
    atkB.slots = atkSlots + 1;
    atkB.unrest = this.clamp((atkB.unrest || 25) + 12, 0, 100);
    atkB.homeInfluence = this.clamp((atkB.homeInfluence || 90) - 14, 15, 100);
    this.pushJournal(
      st,
      1,
      "Espansione imperiale (" + bA.itName + ")",
      bA.itName + " annette uno slot da " + bD.itName + ", ma la cupidigia allenta il controllo del re anche sulle terre d'origine!",
      bA.enName + " annexes a slot from " + bD.enName + ", yet greed loosens the king's grip even on home lands!",
      "Imperial expansion (" + bA.enName + ")"
    );
  },
  stepWarTick: function(st) {
    if (!st || !Array.isArray(st.biomes)) return false;
    if (!st.activeWar) {
      if (this.getPeaceRemSec(st) > 0) return false;
      for (var a = 0; a < st.biomes.length; a++) {
        for (var d = 0; d < st.biomes.length; d++) {
          if (a !== d && this.canDeclareWar(st, a, d) && this.nextRnd(st) < CONFIG.RULES.warStartChancePerSec) {
            return this.startWar(st, a, d);
          }
        }
      }
      return false;
    }
    var w = st.activeWar;
    var atkB = st.biomes[w.atkIdx], defB = st.biomes[w.defIdx];
    var bA = CONFIG.BIOMES[w.atkIdx], bD = CONFIG.BIOMES[w.defIdx];
    var aStats = this.getBiomeStats(atkB), dStats = this.getBiomeStats(defB);
    var atkLost = (w.atkStartAdults - aStats.adults) / w.atkStartAdults;
    var defLost = (w.defStartAdults - dStats.adults) / w.defStartAdults;
    var atkCollapsed = aStats.adults <= 0 || atkLost >= CONFIG.RULES.warAdultLossEndRatio;
    var defCollapsed = dStats.adults <= 0 || defLost >= CONFIG.RULES.warAdultLossEndRatio;

    if (atkCollapsed || defCollapsed || w.rounds >= CONFIG.RULES.warMaxRounds) {
      var atkWon;
      if (defCollapsed && !atkCollapsed) atkWon = true;
      else if (atkCollapsed && !defCollapsed) atkWon = false;
      else atkWon = aStats.totalAdultForce >= dStats.totalAdultForce;

      if (atkWon) {
        st.sap += CONFIG.RULES.warWinSap;
        st.ash += CONFIG.RULES.warWinAsh;
        this.endActiveWar(st, "Vittoria di " + bA.itName + " su " + bD.itName + "!", bA.enName + " defeats " + bD.enName + "!");
        this.evaluateSlotConquestOnWarWin(st, w.atkIdx, w.defIdx, aStats, dStats);
      } else {
        st.sap += Math.round(CONFIG.RULES.warWinSap * 0.45);
        st.ash += 1;
        this.endActiveWar(st, bD.itName + " respinge l'assalto di " + bA.itName + ".", bD.enName + " repels " + bA.enName + "'s assault.");
      }
      return true;
    }

    var sideB = w.turn === "atk" ? atkB : defB;
    var targB = w.turn === "atk" ? defB : atkB;
    var fighters = [], targets = [];
    for (var k = 0; k < sideB.species.length; k++) {
      var inds = sideB.species[k].individuals || [];
      for (var i = 0; i < inds.length; i++) if (inds[i].stage === "adulto") fighters.push({ ind: inds[i], val: sideB.species[k].value });
    }
    for (var tk = 0; tk < targB.species.length; tk++) {
      var tInds = targB.species[tk].individuals || [];
      for (var j = 0; j < tInds.length; j++) if (tInds[j].stage === "adulto") targets.push({ ind: tInds[j], k: tk, idx: j });
    }
    if (fighters.length > 0 && targets.length > 0) {
      var fPick = fighters[Math.floor(this.nextRnd(st) * fighters.length)];
      var tPick = targets[Math.floor(this.nextRnd(st) * targets.length)];
      var dmg = Math.max(4, this.getIndForce("adulto", fPick.val, fPick.ind.isChampion, fPick.ind.isSpecialChampion));
      tPick.ind.hp -= dmg;
      if (tPick.ind.hp <= 0) {
        fPick.ind.kills = (fPick.ind.kills || 0) + 1;
        var wasKing = !!tPick.ind.isKing;
        var deadId = tPick.ind.id;
        targB.species[tPick.k].individuals.splice(tPick.idx, 1);
        if (deadId === targB.prophetId) targB.prophetId = null;
        if (deadId === targB.dissidentId) targB.dissidentId = null;
        targB.warDeaths = (targB.warDeaths || 0) + 1;
        st.telemetry.warDeaths = (st.telemetry.warDeaths || 0) + 1;
        st.ash += 2;
        if (wasKing) {
          this.markMonarchsDeadInBiome(st, targB.idx);
          targB.electionCdSec = 0;
        }
      }
    }
    w.rounds += 1;
    w.turn = w.turn === "atk" ? "def" : "atk";
    return false;
  },
  evaluateCombo: function(dice) {
    if (!Array.isArray(dice) || dice.length === 0) return { key: "nessuna", score: 4 };
    var counts = {};
    for (var i = 0; i < dice.length; i++) {
      var v = dice[i].spIdx;
      counts[v] = (counts[v] || 0) + 1;
    }
    var arr = Object.keys(counts).map(function(k) { return counts[k]; }).sort(function(a, b) { return b - a; });
    if (arr[0] >= 5) return { key: "pokerissimo", score: CONFIG.COMBO_SCORES.pokerissimo };
    if (arr[0] === 4) return { key: "poker", score: CONFIG.COMBO_SCORES.poker };
    if (arr[0] === 3 && arr[1] === 2) return { key: "full", score: CONFIG.COMBO_SCORES.full };
    if (arr[0] === 3) return { key: "tris", score: CONFIG.COMBO_SCORES.tris };
    if (arr[0] === 2 && arr[1] === 2) return { key: "doppia_coppia", score: CONFIG.COMBO_SCORES.doppia_coppia };
    if (arr[0] === 2) return { key: "coppia", score: CONFIG.COMBO_SCORES.coppia };
    return { key: "nessuna", score: CONFIG.COMBO_SCORES.nessuna };
  },
  chooseDiceCount: function(st) {
    var mood = this.getKaosMoodMeta(st);
    var instLvl = this.getUpgLvl(st, "pre_istinto");
    var boost = this.clamp(0.03 * instLvl, 0, 0.36);
    var w = mood.weights.slice();
    w[0] = Math.max(0.03, w[0] - boost * 0.5);
    w[3] += boost * 0.5;
    w[4] += boost * 0.5;
    var sum = w.reduce(function(a, b) { return a + b; }, 0);
    var r = this.nextRnd(st) * sum, acc = 0;
    for (var i = 0; i < w.length; i++) { acc += w[i]; if (r <= acc) return i + 1; }
    return 3;
  },
  rollKaosDice: function(st) {
    if (!st) return;
    if (st.pendingDice) this.resolvePendingDice(st);
    var mood = this.getKaosMoodMeta(st);
    var nDice = this.chooseDiceCount(st);
    st.rolls = (st.rolls || 0) + 1;
    st.telemetry.totalRolls = (st.telemetry.totalRolls || 0) + 1;

    var dice = [], valSum = 0;
    for (var i = 0; i < nDice; i++) {
      var spIdx = Math.floor(this.nextRnd(st) * 5);
      var bIdx = Math.floor(this.nextRnd(st) * st.biomes.length);
      valSum += spIdx + 1;
      dice.push({ spIdx: spIdx, biomeIdx: bIdx, touched: false });
    }
    var combo = this.evaluateCombo(dice);
    var sapGain = Math.max(4, Math.round(combo.score * (valSum + (5 - nDice)) * CONFIG.RULES.rollSapMult));
    st.sap = (st.sap || 0) + sapGain;
    st.lastRoll = dice;
    st.pendingDice = {
      expiresAt: (st.t || 0) + CONFIG.RULES.diceChoiceSec,
      expiresAtMs: Date.now() + CONFIG.RULES.diceChoiceSec * 1000,
      dice: dice
    };

    if (mood.id === "annoiato" && this.nextRnd(st) < mood.mischief) {
      var targetB = Math.floor(this.nextRnd(st) * st.biomes.length);
      var bDef = CONFIG.BIOMES[targetB];
      st.biomes[targetB].unrest = this.clamp((st.biomes[targetB].unrest || 20) + 10, 0, 100);
      this.pushJournal(st, 2, "Kaos (annoiato e irrequieto)", "Per noia Kaos dà una zampata vicino a " + bDef.itName + ", agitando gli animali.", "Out of boredom, Kaos swipes near " + bDef.enName + ", stirring up the animals.", "Kaos (bored & restless)");
      this.trySpawnChampionFromKaos(st, false);
    }
  },
  cyclePendingDieBiome: function(st, dieIdx) {
    if (!st || !st.pendingDice || !st.pendingDice.dice[dieIdx]) return false;
    var d = st.pendingDice.dice[dieIdx];
    d.biomeIdx = (d.biomeIdx + 1) % st.biomes.length;
    d.touched = true;
    st.pendingDice.expiresAt = (st.t || 0) + CONFIG.RULES.diceChoiceSec;
    st.pendingDice.expiresAtMs = Date.now() + CONFIG.RULES.diceChoiceSec * 1000;
    return true;
  },
  resolvePendingDice: function(st) {
    if (!st || !st.pendingDice || !Array.isArray(st.pendingDice.dice)) return 0;
    var born = 0;
    var list = st.pendingDice.dice.slice();
    for (var i = 0; i < list.length; i++) {
      if (this.getWorldPop(st) >= CONFIG.RULES.maxWorldPop) break;
      var d = list[i];
      var bState = st.biomes[d.biomeIdx];
      var sp = bState && bState.species[d.spIdx];
      if (!sp || sp.individuals.length >= this.getSpeciesMaxCap(st, bState, sp)) continue;
      var cost = this.getBirthCost(st, sp.value, sp.individuals.length, bState);
      if ((st.sap || 0) < cost) continue;
      st.sap -= cost;
      st.births = (st.births || 0) + 1;
      st.telemetry.births = (st.telemetry.births || 0) + 1;
      born++;
      var nameInfo = this.pickUniqueLineageName(st);
      var traits = this.rollAnimalTraits(st, bState);
      var maxHp = this.getIndMaxHp("cucciolo", sp.value, bState, false, false);
      sp.individuals.push({
        id: bState.id + "_" + sp.id + "_" + st.births,
        name: nameInfo.name,
        virtue: traits.virtue,
        vice: traits.vice,
        age: 0,
        maxAge: 100,
        stage: "cucciolo",
        hp: maxHp,
        maxHp: maxHp,
        isKing: false,
        kills: 0
      });
    }
    st.pendingDice = null;
    st.nextRollAt = Math.max(st.nextRollAt || 0, (st.t || 0) + this.getRollIntervalSec(st));
    return born;
  },
  advanceLife: function(st, dtSec) {
    var dAge = dtSec / CONFIG.RULES.secPerYear;
    var rootLvl = this.getUpgLvl(st, "pre_radice");
    for (var b = 0; b < st.biomes.length; b++) {
      var bState = st.biomes[b];
      if ((bState.electionCdSec || 0) > 0) bState.electionCdSec = Math.max(0, bState.electionCdSec - dtSec);
      if ((bState.warCdSec || 0) > 0) bState.warCdSec = Math.max(0, bState.warCdSec - dtSec);
      var king = this.findKing(bState);
      var echoGain = 1 + rootLvl + (king && king.ind && king.ind.virtue === "saggio" ? 1 : 0);
      var kingDied = false;
      for (var k = 0; k < bState.species.length; k++) {
        var sp = bState.species[k];
        var alive = [];
        for (var i = 0; i < sp.individuals.length; i++) {
          var ind = sp.individuals[i];
          var cap = ind.maxAge || 100;
          ind.age = Math.min(cap, (ind.age || 0) + dAge);
          if (ind.age >= cap) {
            sp.cycles = (sp.cycles || 0) + 1;
            st.echo = (st.echo || 0) + echoGain;
            st.ash = (st.ash || 0) + 1;
            st.telemetry.cyclesCompleted = (st.telemetry.cyclesCompleted || 0) + 1;
            if (ind.isKing) kingDied = true;
            if (ind.id === bState.prophetId) bState.prophetId = null;
            if (ind.id === bState.dissidentId) bState.dissidentId = null;
            continue;
          }
          var nextStg = this.getStageFromAge(ind.age, cap);
          if (ind.isChampion && (nextStg === "cucciolo" || nextStg === "giovane")) nextStg = "adulto";
          if (nextStg !== ind.stage) {
            ind.stage = nextStg;
            ind.maxHp = this.getIndMaxHp(nextStg, sp.value, bState, ind.isChampion, ind.isSpecialChampion);
            ind.hp = ind.maxHp;
          }
          alive.push(ind);
        }
        sp.individuals = alive;
      }
      if (kingDied) {
        this.markMonarchsDeadInBiome(st, b);
        bState.electionCdSec = 0;
      }
    }
  },
  stepTime: function(st, dtSec, isOffline) {
    if (!st || dtSec <= 0) return false;
    var prevYr = this.getYears(st);
    st.t = (st.t || 0) + dtSec;
    var curYr = this.getYears(st);
    var yrDelta = Math.max(0, curYr - prevYr);
    var changed = false;

    st.kaosSerenity = this.clamp((st.kaosSerenity || 70) - 0.30 * dtSec, 0, 100);
    var beatLvl = this.getUpgLvl(st, "pre_battito");
    st.attention = this.clamp((st.attention || 60) + (0.45 + 0.08 * beatLvl) * dtSec, 0, 100);

    var curCentury = Math.floor(curYr / 100);
    if (curCentury > (st.lastCenturyAnnounced || 0)) {
      st.lastCenturyAnnounced = curCentury;
      this.pushJournal(st, 1, "Il tempo nella scatola", "Inizia il Secolo " + curCentury + ": i biomi si osservano e custodiscono le loro memorie.", "Century " + curCentury + " begins: the biomes watch each other and keep their memories.", "Time in the box");
      changed = true;
    }

    this.advanceLife(st, dtSec);
    if (this.stepWarTick(st)) changed = true;
    this.stepSpontaneousPactsAndLove(st, dtSec);

    if (yrDelta > 0) {
      st.worldFreedom = this.clamp((st.worldFreedom || 85) + 0.30 * yrDelta, 0, 100);
      st.powerDrift = this.clamp((st.powerDrift || 15) - 0.30 * yrDelta, 0, 100);
      var sumUnrest = 0;
      for (var b = 0; b < st.biomes.length; b++) {
        var clim = this.evaluateBiomeClimate(st, st.biomes[b], b);
        sumUnrest += clim.unrest;
        this.stepDissentAndRoles(st, st.biomes[b], b);
      }
      st.worldSerenity = this.clamp(100 - (sumUnrest / st.biomes.length), 0, 100);
    }

    if (!st.postFinaleMode) {
      var era = this.getCurrentEraMeta(st);
      if (curYr >= era.endYear && this.areCurrentEraMilestonesMet(st)) {
        if (st.eraIdx < CONFIG.ERAS.length - 1) {
          st.eraIdx += 1;
          var nextEra = this.getCurrentEraMeta(st);
          this.pushJournal(st, 1, "Passaggio d'Era", "Traguardi raggiunti! Si apre " + nextEra.itN + ".", "Milestones achieved! " + nextEra.enN + " begins.", "Era Transition");
          changed = true;
        } else {
          this.evaluateFinalesAndPrestige(st);
          changed = true;
        }
      }
    } else if (yrDelta > 0) {
      var osc = (this.nextRnd(st) - 0.5) * 1.4;
      st.worldSerenity = this.clamp((st.worldSerenity || 65) + osc, 5, 98);
    }

    var diceExpired = false;
    if (st.pendingDice) {
      if (!isOffline && typeof st.pendingDice.expiresAtMs === "number") {
        diceExpired = Date.now() >= st.pendingDice.expiresAtMs;
      } else {
        diceExpired = st.t >= st.pendingDice.expiresAt;
      }
    }
    if (diceExpired) {
      this.resolvePendingDice(st);
      changed = true;
    }
    var interval = this.getRollIntervalSec(st);
    if (!st.pendingDice && st.t >= (st.nextRollAt || 0)) {
      this.rollKaosDice(st);
      st.nextRollAt = st.t + interval;
      changed = true;
    }
    return changed;
  },
  applyOfflineElapsed: function(st, rawElapsedSec) {
    if (!st || rawElapsedSec < CONFIG.RULES.minOfflineSec) return null;
    var simSec = Math.min(Math.floor(rawElapsedSec), CONFIG.RULES.maxOfflineSec);
    var beforeYr = this.getYears(st);
    var rem = simSec;
    while (rem > 0) {
      this.stepTime(st, 1, true);
      rem -= 1;
    }
    if (st.pendingDice) this.resolvePendingDice(st);
    var gainedYr = Math.max(1, this.getYears(st) - beforeYr);
    var problems = [
      { id: "p_kaos", itT: "Kaos ha graffiato il cartone", enT: "Kaos scratched the cardboard", itD: "Rasserena Kaos e calma l'agitazione.", enD: "Soothes Kaos and calms agitation." },
      { id: "p_unrest", itT: "Mormorii nei biomi", enT: "Murmurs across the biomes", itD: "Smorza l'inquietudine nei territori.", enD: "Dampens unrest across territories." },
      { id: "p_echo", itT: "Polvere di Cenere ed Eco", enT: "Dust of Ash and Echo", itD: "Raccoglie linfa fresca per nuove nascite.", enD: "Gathers fresh sap for new births." }
    ];
    st.pendingAbsence = { yearsGained: gainedYr, problems: problems, resolvedIds: [], maxChoices: 2 };
    return st.pendingAbsence;
  },
  resolveAbsenceChoice: function(st, problemId) {
    if (!st || !st.pendingAbsence) return false;
    var ab = st.pendingAbsence;
    if (ab.resolvedIds.length >= ab.maxChoices || ab.resolvedIds.indexOf(problemId) !== -1) return false;
    ab.resolvedIds.push(problemId);
    if (problemId === "p_kaos") st.kaosSerenity = this.clamp((st.kaosSerenity || 50) + 22, 0, 100);
    if (problemId === "p_unrest") {
      for (var b = 0; b < st.biomes.length; b++) st.biomes[b].unrest = this.clamp((st.biomes[b].unrest || 40) - 20, 0, 100);
    }
    if (problemId === "p_echo") st.sap = (st.sap || 0) + 180;
    this.pushJournal(st, 3, "Rientro della Mano", "Mentre eri distratto il mondo è andato avanti; sistemi uno dei nodi aperti.", "While you were away the world moved on; you mend one of the open knots.", "Return of the Hand");
    if (ab.resolvedIds.length >= ab.maxChoices) st.pendingAbsence = null;
    return true;
  },
  migrateState: function(raw) {
    var fresh = this.createFreshState();
    if (!raw || typeof raw !== "object") return fresh;
    var st = Object.assign({}, fresh, raw);
    st.purchases = Object.assign({}, fresh.purchases, raw.purchases || {});
    st.telemetry = Object.assign({}, fresh.telemetry, raw.telemetry || {});
    st.upgrades = Object.assign({}, raw.upgrades || {});
    st.pacts = Array.isArray(raw.pacts) ? raw.pacts : [];
    st.journal = Array.isArray(raw.journal) ? raw.journal : [];
    st.monarchHistory = Array.isArray(raw.monarchHistory) ? raw.monarchHistory : [];
    if (!Array.isArray(raw.biomes) || raw.biomes.length !== CONFIG.BIOMES.length) {
      st.biomes = fresh.biomes;
    } else {
      for (var b = 0; b < st.biomes.length; b++) {
        st.biomes[b] = Object.assign({}, fresh.biomes[b], st.biomes[b]);
        st.biomes[b].idx = b;
        if (!Array.isArray(st.biomes[b].species)) st.biomes[b].species = fresh.biomes[b].species;
      }
    }
    if (st.pendingDice && typeof st.pendingDice.expiresAtMs !== "number") {
      var remSec = Math.max(0, (st.pendingDice.expiresAt || 0) - (st.t || 0));
      st.pendingDice.expiresAtMs = Date.now() + Math.min(CONFIG.RULES.diceChoiceSec, remSec) * 1000;
    }
    st.schemaVersion = CONFIG.SCHEMA_VERSION;
    st.gameVersion = CONFIG.GAME_VERSION;
    return st;
  },
  createFreshState: function(seed) {
    var s0 = (seed && isFinite(Number(seed)) && Number(seed) !== 0) ? (Number(seed) | 0) : ((Math.floor(Math.random() * 2147483645) + 1) | 0);
    var biomes = [];
    for (var b = 0; b < CONFIG.BIOMES.length; b++) {
      var bDef = CONFIG.BIOMES[b];
      var species = [];
      for (var k = 0; k < bDef.species.length; k++) {
        species.push({ id: bDef.species[k].id, value: bDef.species[k].value, individuals: [], cycles: 0 });
      }
      biomes.push({
        idx: b,
        id: bDef.id,
        capital: bDef.capital,
        slots: CONFIG.RULES.baseBiomeSlots,
        unrest: 22,
        climateStatus: "sereno",
        monarchIntegrity: 88,
        homeInfluence: 100,
        prophetId: null,
        dissidentId: null,
        electionCdSec: 0,
        warCdSec: 0,
        warDeaths: 0,
        species: species
      });
    }
    var st = {
      schemaVersion: CONFIG.SCHEMA_VERSION,
      gameVersion: CONFIG.GAME_VERSION,
      seed: s0,
      rng: s0,
      t: 0,
      eraIdx: 0,
      lastCenturyAnnounced: 0,
      kaosSerenity: 74,
      worldSerenity: 78,
      worldFreedom: 86,
      powerDrift: 12,
      attention: 80,
      sap: 140,
      echo: 4,
      ash: 2,
      prestige: 0,
      postFinaleMode: false,
      completedCycleFinale: null,
      pendingEraFinaleModal: false,
      pendingAbsence: null,
      purchases: { speedX2: false, speedX5: false, specialChampionCredits: 0 },
      pacts: [],
      journal: [],
      monarchHistory: [],
      rolls: 0,
      births: 0,
      nameCycle: null,
      nextRollAt: CONFIG.RULES.diceChoiceSec + CONFIG.RULES.baseRollSec,
      lastRoll: [],
      pendingDice: null,
      upgrades: {},
      activeWar: null,
      peaceUntilSec: 0,
      petNextAt: 0,
      playNextAt: 0,
      biomes: biomes,
      telemetry: { totalRolls: 0, births: 0, cyclesCompleted: 0, warDeaths: 0 }
    };
    this.rollKaosDice(st);
    st.nextRollAt = CONFIG.RULES.diceChoiceSec + this.getRollIntervalSec(st);
    this.pushJournal(st, 1, "Kaos nella scatola", "Kaos infila il muso nella scatola dei cinque biomi: inizia L'Età delle Prime Fusa.", "Kaos pokes his nose into the five-biome box: The Age of First Purrs begins.", "Kaos in the box");
    return st;
  }
};