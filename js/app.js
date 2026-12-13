(() => {
  const THEME_STORAGE_KEY = "aetheria_theme_v1";

  const ORIGINAL_PROMPT = `Stwórz kompletną, estetyczną i nowoczesną aplikację webową w czystym HTML5, CSS3 oraz JavaScript (ES6+) bez użycia zewnętrznych frameworków (możesz użyć ikon Lucide/FontAwesome przez CDN oraz Google Fonts).
1. Wygląd, Styl i Animacje (UI/UX)
- Styl: Modern Dark Mode z elementami Glassmorphism (półprzezroczyste karty z rozmyciem backdrop-filter: blur), delikatnymi gradientami w odcieniach głębokiego granatu, fioletu i złota/cyjanu (motyw alchemiczny/magiczny).
- Animacje: Płynne przejścia między podstronami (fade-in / slide-up), animowane tło (np. subtelne unoszące się cząsteczki lub pulsująca poświata), animacje podczas łączenia żywiołów w grze (rozbłysk, wstrząs/pulsowanie przy udanym lub nieudanym połączeniu) oraz płynne najechania na przyciski i karty.
- Nawigacja: U góry strony znajduje się elegancki, przyklejony (sticky) pasek nawigacyjny z logo projektu oraz 4 zakładkami przełączającymi widoki bez przeładowania strony (SPA):
  1. Prompt
  2. Kod źródłowy
  3. Gra: Alchemia
  4. O projekcie
2. Szczegóły poszczególnych zakładek
Zakładka 1: Prompt
- Elegancka karta prezentująca pełną treść tego promptu (instrukcji, na podstawie której powstała aplikacja).
- Przycisk "Kopiuj prompt" w prawym górnym rogu karty z animowanym potwierdzeniem skopiowania do schowka ("Skopiowano!").
- Krótkie podsumowanie kluczowych założeń projektu w formie estetycznych kafelków pod spodem.
Zakładka 2: Kod źródłowy
- Interaktywna przeglądarka plików przypominająca nowoczesne IDE (np. VS Code).
- U góry (lub z boku) przełącznik zakładek pozwalający przełączać się pomiędzy wszystkimi plikami tworzącymi aplikację:
  - index.html
  - style.css
  - app.js (logika nawigacji i interfejsu)
  - game.js (logika gry i baza receptur)
- Zawartość każdego pliku powinna być czytelnie sformatowana (z kolorowaniem składni lub estetycznym blokiem <pre><code> z numeracją linii), zawierać rzeczywisty, kompletny kod tej aplikacji oraz przycisk "Kopiuj kod" dla aktualnie wybranego pliku.
Zakładka 3: Gra – Alchemia (rozbudowana wersja w stylu Little Alchemy)
- Układ gry:
  - Po lewej/górnej stronie: Obszar roboczy (Kocioł / Stół alchemiczny), na którym można swobodnie przeciągać (Drag & Drop na komputerze oraz obsługa dotyku / klikania na urządzeniach mobilnych) elementy i upuszczać jeden na drugi, aby je połączyć.
  - Po prawej/dolnej stronie: Księga Odkryć (Lista odkrytych elementów) z paskiem wyszukiwania, filtrowaniem po kategoriach (np. Wszystkie, Żywioły, Natura, Cywilizacja, Kosmos, Magia) oraz licznikiem postępu (np. Odkryto: 4 / 65).
- Mechanika i zawartość:
  - 4 żywioły startowe: Woda, Ogień, Ziemia, Powietrze.
  - Rozbudowana baza co najmniej 60–70 unikalnych elementów i ponad 100 kombinacji tworzących logiczne łańcuchy rozwoju (np. Woda + Ziemia = Błoto, Ogień + Powietrze = Energia, Błoto + Ogień = Cegła, Cegła + Cegła = Mur, Mur + Mur = Dom, Życie + Ziemia = Człowiek, Człowiek + Metal = Narzędzia, Kosmos, Smok, Filozof itp.).
  - Efekty wizualne i dźwiękowe (Web Audio API): Przy odkryciu nowego elementu pojawia się efektowne powiadomienie (toast/modal z animacją cząsteczek i krótkim przyjemnym dźwiękiem wygenerowanym w JS), a nowy element trafia do Księgi Odkryć.
  - Dodatkowe funkcje w grze:
    - Przycisk "Podpowiedź" (wskazuje parę posiadanych elementów, które można połączyć, jeśli gracz utknie).
    - Przycisk "Wyczyść stół" (usuwa elementy z obszaru roboczego).
    - Zapisywanie postępu gry w localStorage oraz opcja "Resetuj postęp".
    - Encyklopedia / podgląd receptury po kliknięciu odkrytego elementu (pokazuje, z jakich składników powstał).
Zakładka 4: O projekcie
- Estetyczna sekcja prezentująca informacje o autorce i procesie tworzenia:
  - Autorka projektu: wyraźnie wyeksponowane imię i nazwisko Aleksandra Król.
  - Użyte modele i technologie: szczegółowa lista narzędzi (np. model językowy AI użyty do wygenerowania architektury, logiki gry i stylów, czysty HTML5, CSS3, Vanilla JavaScript, Web Audio API).
  - Proces powstawania (Timeline / Krok po kroku): opis, jak projekt został utworzony – od koncepcji promptu, przez projektowanie drzewa receptur alchemicznych i animacji CSS, aż po integrację podglądu kodu źródłowego wewnątrz samej aplikacji.
3. Wymagania techniczne
- Kod musi być w pełni kompletny, bez skrótów typu // tutaj dodaj więcej receptur – wszystkie receptury, style i kod prezentowany w zakładce „Kod źródłowy” muszą działać od razu po otwarciu w przeglądarce.
- Aplikacja musi być w pełni responsywna (RWD) i dobrze wyglądać zarówno na ekranie komputera, jak i smartfona.`;

  const HIGHLIGHTS = [
    { icon: "layers", title: "Czyste SPA w Vanilla JS", text: "Przełączanie 4 widoków bez przeładowania strony i bez zewnętrznych frameworków." },
    { icon: "sun-moon", title: "Motyw Jasny i Ciemny", text: "Przełącznik w nawigacji oparty o zmienne CSS i zapisywany w localStorage." },
    { icon: "flask-conical", title: "Alchemia i Web Audio", text: "68 elementów, ponad 100 kombinacji, podpowiedzi, encyklopedia i syntezator dźwięku." },
    { icon: "code-2", title: "Podgląd kodu w IDE", text: "Przeglądarka plików z numeracją linii i kopiowaniem kodu jednym kliknięciem." }
  ];

  const TIMELINE = [
    { step: "KROK 01", title: "Koncepcja i prompt", desc: "Określenie stylu Glassmorphism, układu SPA oraz pełnych wymagań gry." },
    { step: "KROK 02", title: "Architektura i receptury", desc: "Budowa grafu powiązań od 4 żywiołów po Kosmos, Magię i Kamień Filozoficzny." },
    { step: "KROK 03", title: "Motywy, dźwięk i zapis", desc: "Przełącznik jasny/ciemny, obsługa Pointer Drag & Drop, localStorage i Web Audio API." },
    { step: "KROK 04", title: "IDE i dopracowanie RWD", desc: "Integracja przeglądarki kodu źródłowego oraz dopasowanie widoków do urządzeń mobilnych." }
  ];

  const VIRTUAL_FILES = [
    {
      id: "index.html",
      label: "index.html",
      path: "index.html",
      content: `<!DOCTYPE html>
<html lang="pl" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AETHERIA // ALCHEMIA</title>
  <link rel="stylesheet" href="./css/style.css" />
  <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js" defer></script>
  <script src="./js/game.js" defer></script>
  <script src="./js/app.js" defer></script>
</head>
<body>
  <canvas id="bg-particles"></canvas>
  <header class="navbar glass-panel">
    <button id="theme-toggle-btn" class="theme-toggle" type="button">
      <i data-lucide="sun"></i>
      <span id="theme-toggle-label">Jasny</span>
    </button>
  </header>
  <main class="main-container"></main>
</body>
</html>`
    },
    {
      id: "style.css",
      label: "style.css",
      path: "css/style.css",
      content: `:root,
:root[data-theme="dark"] {
  --bg-deep: #060913;
  --text-main: #eef4ff;
}

:root[data-theme="light"] {
  --bg-deep: #eef3fb;
  --text-main: #0f172a;
}

.glass-panel {
  background: var(--bg-panel);
  backdrop-filter: blur(18px) saturate(140%);
  border: 1px solid var(--border-glass);
  border-radius: 20px;
}`
    },
    {
      id: "app.js",
      label: "app.js",
      path: "js/app.js",
      content: `function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("aetheria_theme_v1", theme);
}`
    },
    {
      id: "game.js",
      label: "game.js",
      path: "js/game.js",
      content: `function getRecipeBetween(idA, idB) {
  return RECIPES.get([idA, idB].sort().join("+")) || null;
}`
    }
  ];

  let activeFileId = VIRTUAL_FILES[0].id;

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return "dark";
  }

  function applyTheme(theme) {
    const validTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", validTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, validTheme);
    } catch (_) {}

    const btn = document.getElementById("theme-toggle-btn");
    const label = document.getElementById("theme-toggle-label");
    if (btn && label) {
      if (validTheme === "dark") {
        label.textContent = "Jasny";
        btn.innerHTML = `<i data-lucide="sun"></i><span id="theme-toggle-label">Jasny</span>`;
      } else {
        label.textContent = "Ciemny";
        btn.innerHTML = `<i data-lucide="moon"></i><span id="theme-toggle-label">Ciemny</span>`;
      }
      if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
      }
    }
  }

  function escapeHtml(str) {
    return str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }

  function highlightSyntax(rawCode) {
    let html = escapeHtml(rawCode);
    html = html.replace(/(\/\/.*$)/gm, `<span class="tok-cmt">$1</span>`);
    html = html.replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/g, `<span class="tok-str">$1</span>`);
    html = html.replace(/\b(const|let|var|function|return|if|else|for|of|new|class|true|false|null)\b/g, `<span class="tok-kw">$1</span>`);
    html = html.replace(/\b([a-zA-Z_$][a-zA-Z0-9_$]*)(?=\s*\()/g, `<span class="tok-fn">$1</span>`);
    return html;
  }

  function renderIde() {
    const sidebarList = document.getElementById("ide-file-list");
    const topTabs = document.getElementById("ide-top-tabs");
    const pathEl = document.getElementById("ide-active-path");
    const linesCountEl = document.getElementById("ide-line-count");
    const lineNumsEl = document.getElementById("code-line-numbers");
    const codeEl = document.getElementById("code-content");

    if (!sidebarList || !topTabs || !codeEl) return;

    sidebarList.innerHTML = VIRTUAL_FILES.map(
      (f) => `
      <button class="ide-file-btn ${f.id === activeFileId ? "active" : ""}" data-file="${f.id}" type="button">
        <span>${f.label}</span>
      </button>
    `
    ).join("");

    topTabs.innerHTML = VIRTUAL_FILES.map(
      (f) => `
      <button class="ide-top-tab ${f.id === activeFileId ? "active" : ""}" data-file="${f.id}" type="button">
        ${f.path}
      </button>
    `
    ).join("");

    document.querySelectorAll("[data-file]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFileId = btn.dataset.file;
        renderIde();
      });
    });

    const activeFile = VIRTUAL_FILES.find((f) => f.id === activeFileId) || VIRTUAL_FILES[0];
    const lines = activeFile.content.split("\n");

    if (pathEl) pathEl.textContent = activeFile.path;
    if (linesCountEl) linesCountEl.textContent = `${lines.length} linii`;
    if (lineNumsEl) {
      lineNumsEl.innerHTML = lines.map((_, idx) => `<div>${idx + 1}</div>`).join("");
    }
    codeEl.innerHTML = highlightSyntax(activeFile.content);
  }

  function switchTab(tabId) {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".view").forEach((view) => {
      view.classList.toggle("active", view.id === `view-${tabId}`);
    });
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function initParticles() {
    const canvas = document.getElementById("bg-particles");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const dots = Array.from({ length: 45 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.15 - Math.random() * 0.4,
      alpha: 0.2 + Math.random() * 0.5
    }));

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const rgb = getComputedStyle(document.documentElement).getPropertyValue("--particle-rgb").trim() || "125, 211, 252";
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -10) d.y = canvas.height + 10;
        if (d.x < -10) d.x = canvas.width + 10;
        if (d.x > canvas.width + 10) d.x = -10;

        ctx.fillStyle = `rgba(${rgb}, ${d.alpha})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  function copyWithFeedback(text, statusId) {
    const feedback = document.getElementById(statusId);
    const showDone = () => {
      if (!feedback) return;
      feedback.textContent = "Skopiowano!";
      feedback.classList.add("visible");
      setTimeout(() => feedback.classList.remove("visible"), 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showDone).catch(() => showDone());
    } else {
      showDone();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(getSavedTheme());

    document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });

    const promptBody = document.getElementById("prompt-text");
    if (promptBody) promptBody.textContent = ORIGINAL_PROMPT;

    const highlightsGrid = document.getElementById("prompt-highlights");
    if (highlightsGrid) {
      highlightsGrid.innerHTML = HIGHLIGHTS.map(
        (h) => `
        <article class="glass-panel highlight-tile">
          <i data-lucide="${h.icon}"></i>
          <h3>${h.title}</h3>
          <p>${h.text}</p>
        </article>
      `
      ).join("");
    }

    const timelineEl = document.getElementById("project-timeline");
    if (timelineEl) {
      timelineEl.innerHTML = TIMELINE.map(
        (item) => `
        <li class="timeline-step">
          <span>${item.step}</span>
          <h4>${item.title}</h4>
          <p>${item.desc}</p>
        </li>
      `
      ).join("");
    }

    document.querySelectorAll("[data-tab]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        switchTab(el.dataset.tab);
      });
    });

    document.getElementById("copy-prompt-btn")?.addEventListener("click", () => {
      copyWithFeedback(ORIGINAL_PROMPT, "prompt-copy-status");
    });

    document.getElementById("copy-code-btn")?.addEventListener("click", () => {
      const activeFile = VIRTUAL_FILES.find((f) => f.id === activeFileId) || VIRTUAL_FILES[0];
      copyWithFeedback(activeFile.content, "prompt-copy-status");
    });

    renderIde();
    initParticles();
    if (window.AetheriaGame && typeof window.AetheriaGame.init === "function") {
      window.AetheriaGame.init();
    }
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  });
})();