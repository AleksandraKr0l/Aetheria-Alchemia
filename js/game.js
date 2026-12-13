(() => {
  const STORAGE_KEY = "aetheria_alchemia_v1";

  const CATEGORIES = ["Wszystkie", "Żywioły", "Natura", "Cywilizacja", "Kosmos", "Magia"];

  const ELEMENTS = {
    water: { id: "water", name: "Woda", emoji: "💧", category: "Żywioły", desc: "Płynny żywioł życia, chłodzenia i przemian." },
    fire: { id: "fire", name: "Ogień", emoji: "🔥", category: "Żywioły", desc: "Żywioł energii, światła, ciepła i destrukcji." },
    earth: { id: "earth", name: "Ziemia", emoji: "🌍", category: "Żywioły", desc: "Stabilny fundament materii, skał i wzrostu." },
    air: { id: "air", name: "Powietrze", emoji: "💨", category: "Żywioły", desc: "Niewidzialny nośnik wiatru, dźwięku i oddechu." },

    steam: { id: "steam", name: "Para", emoji: "♨️", category: "Żywioły", desc: "Gorąca mgła powstająca ze spotkania wody i ognia." },
    mud: { id: "mud", name: "Błoto", emoji: "🟤", category: "Natura", desc: "Wilgotna mieszanka ziemi i wody." },
    lava: { id: "lava", name: "Lawa", emoji: "🌋", category: "Natura", desc: "Roztopiona skała płynąca z głębi ziemi." },
    energy: { id: "energy", name: "Energia", emoji: "⚡", category: "Żywioły", desc: "Czysta siła napędzająca ruch i przemiany." },
    dust: { id: "dust", name: "Pył", emoji: "🌫️", category: "Żywioły", desc: "Drobinki ziemi uniesione przez wiatr." },
    obsidian: { id: "obsidian", name: "Obsydian", emoji: "🖤", category: "Natura", desc: "Szkliste czarne szkło wulkaniczne." },
    stone: { id: "stone", name: "Kamień", emoji: "🪨", category: "Natura", desc: "Twarda skała ukształtowana przez żywioły." },
    sand: { id: "sand", name: "Piasek", emoji: "🏖️", category: "Natura", desc: "Ziarna minerałów wygładzone przez czas." },
    glass: { id: "glass", name: "Szkło", emoji: "🔮", category: "Cywilizacja", desc: "Przezroczysty materiał powstały ze stopionego piasku." },
    clay: { id: "clay", name: "Glina", emoji: "🏺", category: "Natura", desc: "Plastyczna ziemia podatna na formowanie." },
    brick: { id: "brick", name: "Cegła", emoji: "🧱", category: "Cywilizacja", desc: "Wypalony blok budowlany o dużej trwałości." },
    wall: { id: "wall", name: "Mur", emoji: "🏰", category: "Cywilizacja", desc: "Solidna osłona wzniesiona z cegieł lub kamienia." },
    house: { id: "house", name: "Dom", emoji: "🏠", category: "Cywilizacja", desc: "Schronienie i centrum życia osiadłego." },
    city: { id: "city", name: "Miasto", emoji: "🏙️", category: "Cywilizacja", desc: "Tętniące życiem skupisko domów i rzemiosła." },
    cloud: { id: "cloud", name: "Chmura", emoji: "☁️", category: "Natura", desc: "Zawieszona na niebie para wodna." },
    rain: { id: "rain", name: "Deszcz", emoji: "🌧️", category: "Natura", desc: "Krople wody spadające na spragnioną ziemię." },
    storm: { id: "storm", name: "Burza", emoji: "⛈️", category: "Natura", desc: "Gwałtowne starcie chmur, wiatru i wyładowań." },
    lightning: { id: "lightning", name: "Błyskawica", emoji: "🌩️", category: "Natura", desc: "Nagłe wyładowanie elektryczne podczas burzy." },
    plant: { id: "plant", name: "Roślina", emoji: "🌱", category: "Natura", desc: "Pierwszy zielony organizm czerpiący z ziemi i wody." },
    tree: { id: "tree", name: "Drzewo", emoji: "🌳", category: "Natura", desc: "Wysoka roślina o zdrewniałym pniu i koronie." },
    forest: { id: "forest", name: "Las", emoji: "🌲", category: "Natura", desc: "Gęsty ekosystem pełen drzew i życia." },
    wood: { id: "wood", name: "Drewno", emoji: "🪵", category: "Cywilizacja", desc: "Wszechstronny surowiec z pni drzew." },
    coal: { id: "coal", name: "Węgiel", emoji: "⬛", category: "Natura", desc: "Czarne paliwo o wysokiej kaloryczności." },
    metal: { id: "metal", name: "Metal", emoji: "⚙️", category: "Cywilizacja", desc: "Wytopiony z rudy surowiec o ogromnej wytrzymałości." },
    tools: { id: "tools", name: "Narzędzia", emoji: "🛠️", category: "Cywilizacja", desc: "Przyrządy pozwalające kształtować świat." },
    wheel: { id: "wheel", name: "Koło", emoji: "🛞", category: "Cywilizacja", desc: "Wynalazek, który przyspieszył transport i mechanikę." },
    life: { id: "life", name: "Życie", emoji: "🧬", category: "Magia", desc: "Iskra istnienia zdolna do wzrostu i przemiany." },
    human: { id: "human", name: "Człowiek", emoji: "🧑", category: "Cywilizacja", desc: "Istota rozumna łącząca ciekawość i twórczość." },
    swamp: { id: "swamp", name: "Bagno", emoji: "🪷", category: "Natura", desc: "Wilgotne mokradło sprzyjające narodzinom życia." },
    moss: { id: "moss", name: "Mech", emoji: "🍀", category: "Natura", desc: "Miękki dywan zieleni na kamieniu lub drewnie." },
    flower: { id: "flower", name: "Kwiat", emoji: "🌸", category: "Natura", desc: "Barwny symbol piękna i odrodzenia przyrody." },
    fruit: { id: "fruit", name: "Owoc", emoji: "🍎", category: "Natura", desc: "Słodki plon drzew i krzewów." },
    animal: { id: "animal", name: "Zwierzę", emoji: "🦊", category: "Natura", desc: "Żywa istota poruszająca się instynktem." },
    bird: { id: "bird", name: "Ptak", emoji: "🦅", category: "Natura", desc: "Skrzydlate zwierzę władające przestworzami." },
    fish: { id: "fish", name: "Ryba", emoji: "🐟", category: "Natura", desc: "Zwinny mieszkaniec mórz i rzek." },
    ocean: { id: "ocean", name: "Ocean", emoji: "🌊", category: "Natura", desc: "Bezmiar wód obejmujący większość planety." },
    island: { id: "island", name: "Wyspa", emoji: "🏝️", category: "Natura", desc: "Ląd otoczony ze wszystkich stron wodą." },
    volcano: { id: "volcano", name: "Wulkan", emoji: "🗻", category: "Natura", desc: "Góra ziejąca ogniem i lawą z głębi Ziemi." },
    ash: { id: "ash", name: "Popiół", emoji: "🌫️", category: "Żywioły", desc: "Lekki osad pozostały po spaleniu." },
    smoke: { id: "smoke", name: "Dym", emoji: "💨", category: "Żywioły", desc: "Unoszący się w powietrze ślad ognia." },
    sun: { id: "sun", name: "Słońce", emoji: "☀️", category: "Kosmos", desc: "Gwiazda dająca światło i ciepło." },
    moon: { id: "moon", name: "Księżyc", emoji: "🌙", category: "Kosmos", desc: "Nocny satelita wpływający na pływy i magię." },
    star: { id: "star", name: "Gwiazda", emoji: "⭐", category: "Kosmos", desc: "Płonąca kula plazmy na nocnym niebie." },
    sky: { id: "sky", name: "Niebo", emoji: "🌌", category: "Kosmos", desc: "Rozległe sklepienie nad głową." },
    cosmos: { id: "cosmos", name: "Kosmos", emoji: "🪐", category: "Kosmos", desc: "Nieskończony wszechświat gwiazd i planet." },
    meteor: { id: "meteor", name: "Meteoryt", emoji: "☄️", category: "Kosmos", desc: "Kosmiczna skała spadająca w atmosferę." },
    eclipse: { id: "eclipse", name: "Zaćmienie", emoji: "🌗", category: "Kosmos", desc: "Rzadkie spotkanie Słońca i Księżyca w jednej linii." },
    magic: { id: "magic", name: "Magia", emoji: "✨", category: "Magia", desc: "Tajemna energia naginająca prawa natury." },
    potion: { id: "potion", name: "Mikstura", emoji: "🧪", category: "Magia", desc: "Alchemiczny wywar o niezwykłych właściwościach." },
    elixir: { id: "elixir", name: "Eliksir Życia", emoji: "🍶", category: "Magia", desc: "Legendarny napój odnowy i długowieczności." },
    philosopher: { id: "philosopher", name: "Kamień Filozoficzny", emoji: "💎", category: "Magia", desc: "Najwyższe dzieło Wielkiej Pracy alchemika." },
    gold: { id: "gold", name: "Złoto", emoji: "🪙", category: "Magia", desc: "Szlachetny kruszec blasku i doskonałości." },
    dragon: { id: "dragon", name: "Smok", emoji: "🐉", category: "Magia", desc: "Potężna mityczna bestia ognia i nieba." },
    phoenix: { id: "phoenix", name: "Feniks", emoji: "🔥", category: "Magia", desc: "Ptak odradzający się z własnych popiołów." },
    golem: { id: "golem", name: "Golem", emoji: "🗿", category: "Magia", desc: "Strażnik ożywiony tchnieniem magii." },
    spirit: { id: "spirit", name: "Duch", emoji: "👻", category: "Magia", desc: "Eteryczna istota z pogranicza materii i snu." },
    aether: { id: "aether", name: "Eter", emoji: "💠", category: "Magia", desc: "Piąty żywioł przenikający przestrzeń i magię." },
    time: { id: "time", name: "Czas", emoji: "⏳", category: "Kosmos", desc: "Nieustanny nurt łączący przeszłość z przyszłością." },
    knowledge: { id: "knowledge", name: "Wiedza", emoji: "📜", category: "Cywilizacja", desc: "Zebrane doświadczenie pokoleń i badaczy." },
    alchemy: { id: "alchemy", name: "Alchemia", emoji: "⚗️", category: "Magia", desc: "Sztuka świadomej przemiany materii i ducha." },
    ship: { id: "ship", name: "Statek", emoji: "⛵", category: "Cywilizacja", desc: "Jednostka zdolna pokonywać oceany." },
    electricity: { id: "electricity", name: "Elektryczność", emoji: "🔌", category: "Cywilizacja", desc: "Okiełznana energia błyskawic w służbie cywilizacji." },
    nebula: { id: "nebula", name: "Mgławica", emoji: "🪻", category: "Kosmos", desc: "Kosmiczny obłok pyłu i gazu, z którego rodzą się gwiazdy." },
    infinity: { id: "infinity", name: "Nieskończoność", emoji: "♾️", category: "Kosmos", desc: "Bezgraniczny wymiar czasu i przestrzeni." }
  };

  const RAW_RECIPES = [
    ["water", "fire", "steam"],
    ["water", "earth", "mud"],
    ["fire", "earth", "lava"],
    ["fire", "air", "energy"],
    ["earth", "air", "dust"],
    ["water", "lava", "obsidian"],
    ["lava", "air", "stone"],
    ["earth", "earth", "stone"],
    ["stone", "air", "sand"],
    ["sand", "fire", "glass"],
    ["mud", "earth", "clay"],
    ["clay", "fire", "brick"],
    ["brick", "brick", "wall"],
    ["stone", "stone", "wall"],
    ["wall", "wall", "house"],
    ["house", "house", "city"],
    ["water", "air", "cloud"],
    ["cloud", "water", "rain"],
    ["cloud", "energy", "storm"],
    ["rain", "energy", "lightning"],
    ["storm", "energy", "lightning"],
    ["earth", "rain", "plant"],
    ["mud", "plant", "tree"],
    ["tree", "tree", "forest"],
    ["tree", "tools", "wood"],
    ["wood", "fire", "coal"],
    ["stone", "fire", "metal"],
    ["lava", "tools", "metal"],
    ["human", "metal", "tools"],
    ["human", "stone", "tools"],
    ["metal", "wheel", "tools"],
    ["wood", "wood", "wheel"],
    ["earth", "wheel", "wheel"],
    ["mud", "energy", "life"],
    ["swamp", "energy", "life"],
    ["life", "earth", "human"],
    ["life", "clay", "human"],
    ["mud", "water", "swamp"],
    ["stone", "plant", "moss"],
    ["plant", "air", "flower"],
    ["tree", "plant", "fruit"],
    ["life", "earth", "animal"],
    ["life", "forest", "animal"],
    ["animal", "air", "bird"],
    ["bird", "air", "bird"],
    ["animal", "water", "fish"],
    ["fish", "water", "fish"],
    ["water", "water", "ocean"],
    ["ocean", "ocean", "ocean"],
    ["ocean", "earth", "island"],
    ["earth", "lava", "volcano"],
    ["lava", "earth", "volcano"],
    ["fire", "plant", "ash"],
    ["fire", "wood", "ash"],
    ["fire", "dust", "smoke"],
    ["fire", "sky", "sun"],
    ["energy", "sky", "sun"],
    ["stone", "sky", "moon"],
    ["earth", "moon", "moon"],
    ["fire", "star", "star"],
    ["energy", "star", "star"],
    ["air", "cloud", "sky"],
    ["sky", "sky", "cosmos"],
    ["cosmos", "star", "cosmos"],
    ["stone", "cosmos", "meteor"],
    ["sun", "moon", "eclipse"],
    ["energy", "life", "magic"],
    ["energy", "magic", "magic"],
    ["water", "magic", "potion"],
    ["potion", "life", "elixir"],
    ["magic", "stone", "philosopher"],
    ["philosopher", "metal", "gold"],
    ["metal", "magic", "gold"],
    ["fire", "animal", "dragon"],
    ["dragon", "air", "dragon"],
    ["bird", "fire", "phoenix"],
    ["phoenix", "ash", "phoenix"],
    ["clay", "magic", "golem"],
    ["stone", "magic", "golem"],
    ["air", "magic", "spirit"],
    ["human", "magic", "spirit"],
    ["magic", "cosmos", "aether"],
    ["aether", "air", "aether"],
    ["sand", "glass", "time"],
    ["cosmos", "time", "time"],
    ["human", "earth", "knowledge"],
    ["human", "clay", "knowledge"],
    ["fire", "clay", "knowledge"],
    ["magic", "knowledge", "alchemy"],
    ["tools", "magic", "alchemy"],
    ["wood", "ocean", "ship"],
    ["wood", "water", "ship"],
    ["lightning", "metal", "electricity"],
    ["energy", "metal", "electricity"],
    ["dust", "cosmos", "nebula"],
    ["cloud", "cosmos", "nebula"],
    ["time", "cosmos", "infinity"],
    ["aether", "cosmos", "infinity"],
    ["human", "tools", "house"],
    ["human", "house", "city"],
    ["water", "rain", "ocean"],
    ["fire", "ash", "phoenix"],
    ["gold", "magic", "philosopher"],
    ["elixir", "gold", "philosopher"],
    ["knowledge", "alchemy", "philosopher"],
    ["electricity", "metal", "tools"],
    ["nebula", "star", "cosmos"],
    ["spirit", "time", "infinity"]
  ];

  const RECIPES = new Map();
  const CREATED_BY = new Map();

  RAW_RECIPES.forEach(([a, b, out]) => {
    if (!ELEMENTS[a] || !ELEMENTS[b] || !ELEMENTS[out]) return;
    const key = [a, b].sort().join("+");
    RECIPES.set(key, out);

    if (!CREATED_BY.has(out)) CREATED_BY.set(out, []);
    const pair = [a, b].sort();
    if (!CREATED_BY.get(out).some((p) => p[0] === pair[0] && p[1] === pair[1])) {
      CREATED_BY.get(out).push(pair);
    }
  });

  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    ensureContext() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playTone(freq, duration, type = "sine", gainVal = 0.08, delay = 0) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playCombine() {
      this.playTone(440, 0.14, "triangle", 0.07, 0);
      this.playTone(659.25, 0.18, "sine", 0.07, 0.06);
    }

    playDiscovery() {
      this.playTone(523.25, 0.2, "triangle", 0.09, 0);
      this.playTone(659.25, 0.2, "triangle", 0.09, 0.09);
      this.playTone(783.99, 0.25, "sine", 0.09, 0.18);
      this.playTone(1046.5, 0.42, "sine", 0.1, 0.27);
    }

    playFail() {
      this.playTone(190, 0.16, "sawtooth", 0.05, 0);
      this.playTone(145, 0.2, "sine", 0.05, 0.08);
    }
  }

  const sound = new SoundEngine();

  let state = {
    discovered: ["water", "fire", "earth", "air"],
    selectedCategory: "Wszystkie",
    searchQuery: ""
  };

  let boardItems = [];
  let uidCounter = 1;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.discovered) && parsed.discovered.length >= 4) {
          state.discovered = parsed.discovered.filter((id) => Boolean(ELEMENTS[id]));
        }
      }
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ discovered: state.discovered }));
    } catch (_) {}
  }

  function getRecipeBetween(idA, idB) {
    return RECIPES.get([idA, idB].sort().join("+")) || null;
  }

  function spawnBurst(x, y, color = "#fbbf24") {
    const effects = document.getElementById("board-effects");
    if (!effects) return;
    const ring = document.createElement("div");
    ring.className = "burst-ring";
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    ring.style.borderColor = color;
    effects.appendChild(ring);
    setTimeout(() => ring.remove(), 700);
  }

  function triggerDiscoveryToast(element, ingA, ingB) {
    const toast = document.getElementById("discovery-toast");
    const titleEl = document.getElementById("toast-element-name");
    const subEl = document.getElementById("toast-recipe-line");
    const canvas = document.getElementById("toast-particles");
    if (!toast || !titleEl || !subEl) return;

    titleEl.textContent = `${element.emoji} ${element.name}`;
    subEl.textContent = `${ELEMENTS[ingA].name} + ${ELEMENTS[ingB].name}`;
    toast.classList.remove("hidden");

    if (canvas && canvas.getContext) {
      const ctx = canvas.getContext("2d");
      const sparks = Array.from({ length: 24 }, () => ({
        x: 60 + Math.random() * 110,
        y: 60,
        vx: (Math.random() - 0.5) * 4.2,
        vy: -1 - Math.random() * 3.5,
        r: 2 + Math.random() * 2.5,
        alpha: 1,
        color: Math.random() > 0.5 ? "#fbbf24" : "#22d3ee"
      }));
      let frame = 0;
      const anim = () => {
        frame++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        sparks.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.09;
          p.alpha = Math.max(0, 1 - frame / 34);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
        if (frame < 34) requestAnimationFrame(anim);
      };
      requestAnimationFrame(anim);
    }

    clearTimeout(triggerDiscoveryToast._timer);
    triggerDiscoveryToast._timer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 3200);
  }

  function renderEncyclopedia(id) {
    const body = document.getElementById("enc-body");
    const catEl = document.getElementById("enc-category");
    if (!body || !catEl || !ELEMENTS[id]) return;

    const el = ELEMENTS[id];
    catEl.textContent = el.category;

    const creators = CREATED_BY.get(id) || [];
    const recipeHtml = creators.length
      ? creators
          .map(([a, b]) => `<span class="recipe-pill">${ELEMENTS[a].emoji} ${ELEMENTS[a].name} + ${ELEMENTS[b].emoji} ${ELEMENTS[b].name}</span>`)
          .join("")
      : `<span class="recipe-pill">Żywioł pierwotny (startowy)</span>`;

    body.innerHTML = `
      <div class="enc-title-row">
        <span style="font-size:1.5rem">${el.emoji}</span>
        <strong>${el.name}</strong>
      </div>
      <p class="muted">${el.desc}</p>
      <div class="recipe-pills">${recipeHtml}</div>
    `;
  }

  function renderGrimoire() {
    const listEl = document.getElementById("discovered-list");
    const counterEl = document.getElementById("progress-counter");
    const barEl = document.getElementById("progress-bar-fill");
    const filtersEl = document.getElementById("category-filters");
    if (!listEl || !counterEl || !barEl || !filtersEl) return;

    const total = Object.keys(ELEMENTS).length;
    const found = state.discovered.length;
    counterEl.textContent = `Odkryto: ${found} / ${total}`;
    barEl.style.width = `${Math.round((found / total) * 100)}%`;

    filtersEl.innerHTML = CATEGORIES.map(
      (cat) => `<button class="cat-btn ${state.selectedCategory === cat ? "active" : ""}" data-cat="${cat}" type="button">${cat}</button>`
    ).join("");

    filtersEl.querySelectorAll(".cat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedCategory = btn.dataset.cat;
        renderGrimoire();
      });
    });

    const query = state.searchQuery.trim().toLowerCase();
    const filtered = state.discovered
      .map((id) => ELEMENTS[id])
      .filter((el) => {
        if (!el) return false;
        const catMatch = state.selectedCategory === "Wszystkie" || el.category === state.selectedCategory;
        const searchMatch = !query || el.name.toLowerCase().includes(query);
        return catMatch && searchMatch;
      });

    listEl.innerHTML = filtered
      .map(
        (el) => `
        <button class="element-pill" data-id="${el.id}" draggable="true" type="button">
          <span>${el.emoji}</span>
          <span>${el.name}</span>
        </button>
      `
      )
      .join("");

    listEl.querySelectorAll(".element-pill").forEach((pill) => {
      const id = pill.dataset.id;
      pill.addEventListener("click", (e) => {
        if (e.shiftKey) {
          renderEncyclopedia(id);
          return;
        }
        addElementToBoard(id);
        renderEncyclopedia(id);
      });

      pill.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", id);
      });
    });
  }

  function updateEmptyHint() {
    const hint = document.getElementById("board-empty-hint");
    if (hint) {
      hint.classList.toggle("hidden", boardItems.length > 0);
    }
  }

  function addElementToBoard(elementId, x = null, y = null) {
    const board = document.getElementById("alchemy-board");
    const container = document.getElementById("board-entities");
    if (!board || !container || !ELEMENTS[elementId]) return;

    const rect = board.getBoundingClientRect();
    const posX = x !== null ? x : Math.max(24, Math.min(rect.width - 140, 40 + Math.random() * Math.max(60, rect.width - 180)));
    const posY = y !== null ? y : Math.max(24, Math.min(rect.height - 64, 40 + Math.random() * Math.max(60, rect.height - 110)));

    const item = {
      uid: `chip_${uidCounter++}`,
      elementId,
      x: posX,
      y: posY
    };
    boardItems.push(item);
    updateEmptyHint();

    const el = ELEMENTS[elementId];
    const chip = document.createElement("div");
    chip.className = "board-chip";
    chip.dataset.uid = item.uid;
    chip.style.left = `${item.x}px`;
    chip.style.top = `${item.y}px`;
    chip.innerHTML = `
      <span>${el.emoji}</span>
      <span>${el.name}</span>
      <button class="remove-x" type="button" aria-label="Usuń ze stołu">×</button>
    `;

    chip.querySelector(".remove-x").addEventListener("click", (ev) => {
      ev.stopPropagation();
      boardItems = boardItems.filter((b) => b.uid !== item.uid);
      chip.remove();
      updateEmptyHint();
    });

    attachChipPointerDrag(chip, item);
    container.appendChild(chip);
    return item;
  }

  function attachChipPointerDrag(chip, item) {
    let startX = 0;
    let startY = 0;
    let origX = 0;
    let origY = 0;
    let dragging = false;

    chip.addEventListener("pointerdown", (e) => {
      if (e.target.classList.contains("remove-x")) return;
      dragging = true;
      chip.classList.add("dragging");
      chip.setPointerCapture(e.pointerId);
      startX = e.clientX;
      startY = e.clientY;
      origX = item.x;
      origY = item.y;
    });

    chip.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const board = document.getElementById("alchemy-board");
      if (!board) return;
      const bRect = board.getBoundingClientRect();
      const nextX = Math.max(8, Math.min(bRect.width - chip.offsetWidth - 8, origX + (e.clientX - startX)));
      const nextY = Math.max(8, Math.min(bRect.height - chip.offsetHeight - 8, origY + (e.clientY - startY)));

      item.x = nextX;
      item.y = nextY;
      chip.style.left = `${nextX}px`;
      chip.style.top = `${nextY}px`;

      document.querySelectorAll(".board-chip").forEach((other) => {
        if (other === chip) return;
        other.classList.toggle("target-hover", isOverlapping(chip, other));
      });
    });

    chip.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      chip.classList.remove("dragging");

      let matchedOtherChip = null;
      document.querySelectorAll(".board-chip").forEach((other) => {
        other.classList.remove("target-hover");
        if (!matchedOtherChip && other !== chip && isOverlapping(chip, other)) {
          matchedOtherChip = other;
        }
      });

      if (matchedOtherChip) {
        const otherItem = boardItems.find((b) => b.uid === matchedOtherChip.dataset.uid);
        if (otherItem) {
          attemptCombination(item, otherItem, chip, matchedOtherChip);
        }
      }
    });
  }

  function isOverlapping(elA, elB) {
    const a = elA.getBoundingClientRect();
    const b = elB.getBoundingClientRect();
    return !(a.right < b.left + 12 || a.left > b.right - 12 || a.bottom < b.top + 8 || a.top > b.bottom - 8);
  }

  function attemptCombination(itemA, itemB, chipA, chipB) {
    const board = document.getElementById("alchemy-board");
    const resultId = getRecipeBetween(itemA.elementId, itemB.elementId);
    const midX = (itemA.x + itemB.x) / 2 + 30;
    const midY = (itemA.y + itemB.y) / 2 + 18;

    if (resultId) {
      boardItems = boardItems.filter((b) => b.uid !== itemA.uid && b.uid !== itemB.uid);
      chipA.remove();
      chipB.remove();

      addElementToBoard(resultId, midX, midY);
      spawnBurst(midX, midY, "#34d399");

      if (board) {
        board.classList.remove("flash-success");
        void board.offsetWidth;
        board.classList.add("flash-success");
      }

      const isNew = !state.discovered.includes(resultId);
      if (isNew) {
        state.discovered.push(resultId);
        saveState();
        renderGrimoire();
        sound.playDiscovery();
        triggerDiscoveryToast(ELEMENTS[resultId], itemA.elementId, itemB.elementId);
      } else {
        sound.playCombine();
      }
      renderEncyclopedia(resultId);
      updateEmptyHint();
    } else {
      sound.playFail();
      spawnBurst(midX, midY, "#fb7185");
      if (board) {
        board.classList.remove("shake-fail");
        void board.offsetWidth;
        board.classList.add("shake-fail");
      }
    }
  }

  function showHint() {
    const banner = document.getElementById("hint-banner");
    if (!banner) return;

    const ownedSet = new Set(state.discovered);
    for (const [key, outId] of RECIPES.entries()) {
      if (ownedSet.has(outId)) continue;
      const [a, b] = key.split("+");
      if (ownedSet.has(a) && ownedSet.has(b)) {
        banner.innerHTML = `💡 <strong>Podpowiedź:</strong> Spróbuj połączyć <strong>${ELEMENTS[a].emoji} ${ELEMENTS[a].name}</strong> + <strong>${ELEMENTS[b].emoji} ${ELEMENTS[b].name}</strong>.`;
        banner.classList.remove("hidden");
        return;
      }
    }

    banner.innerHTML = `🏆 <strong>Gratulacje!</strong> Odkryto już wszystkie dostępne elementy w tej księdze.`;
    banner.classList.remove("hidden");
  }

  function initGame() {
    loadState();
    renderGrimoire();
    renderEncyclopedia(state.discovered[0] || "water");

    document.getElementById("element-search")?.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderGrimoire();
    });

    const board = document.getElementById("alchemy-board");
    if (board) {
      board.addEventListener("dragover", (e) => e.preventDefault());
      board.addEventListener("drop", (e) => {
        e.preventDefault();
        const id = e.dataTransfer.getData("text/plain");
        if (!id) return;
        const rect = board.getBoundingClientRect();
        addElementToBoard(id, e.clientX - rect.left - 35, e.clientY - rect.top - 18);
      });
    }

    document.getElementById("clear-board-btn")?.addEventListener("click", () => {
      boardItems = [];
      const container = document.getElementById("board-entities");
      if (container) container.innerHTML = "";
      updateEmptyHint();
    });

    document.getElementById("reset-progress-btn")?.addEventListener("click", () => {
      state.discovered = ["water", "fire", "earth", "air"];
      boardItems = [];
      const container = document.getElementById("board-entities");
      if (container) container.innerHTML = "";
      saveState();
      renderGrimoire();
      renderEncyclopedia("water");
      updateEmptyHint();
      document.getElementById("hint-banner")?.classList.add("hidden");
    });

    document.getElementById("hint-btn")?.addEventListener("click", showHint);

    document.getElementById("sound-toggle-btn")?.addEventListener("click", (e) => {
      sound.enabled = !sound.enabled;
      const label = e.currentTarget.querySelector("span");
      if (label) label.textContent = sound.enabled ? "Dźwięk: ON" : "Dźwięk: OFF";
    });
  }

  window.AetheriaGame = { init: initGame };
})();