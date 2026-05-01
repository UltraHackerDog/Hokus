// Content script: replace HSK English words with their Chinese counterparts
// (configurable up to HSK 1–6) and show a tooltip on hover.

(() => {
  if (typeof window === "undefined" || !window.HSK1_WORDS) {
    // Safety: if the word lists didn't load for some reason, do nothing.
    return;
  }

  const SKIP_TAGS = new Set([
    "SCRIPT",
    "STYLE",
    "NOSCRIPT",
    "IFRAME",
    "TEXTAREA",
    "INPUT"
  ]);

  const DEFAULT_LEVEL = 1;
  const MAX_LEVEL = 6;

  function getWordsUpToLevel(level) {
    const safeLevel = Math.min(Math.max(level, 1), MAX_LEVEL);
    let words = [];
    for (let l = 1; l <= safeLevel; l++) {
      const key = `HSK${l}_WORDS`;
      if (Array.isArray(window[key])) {
        words = words.concat(window[key]);
      }
    }
    return words;
  }

  function buildMap(words) {
    return words.reduce((map, entry) => {
      if (!entry || typeof entry.english !== "string") return map;
      const key = entry.english.trim().toLowerCase();
      if (!key) return map;
      if (!map[key]) {
        map[key] = entry;
      }
      return map;
    }, {});
  }

  // Inject basic styles for highlighted words and tooltip.
  function injectStyles() {
    if (document.getElementById("hsk1-immersion-styles")) return;
    const style = document.createElement("style");
    style.id = "hsk1-immersion-styles";
    style.textContent = `
      .hsk1-word {
        background-color: rgba(255, 223, 186, 0.6);
        border-radius: 3px;
        padding: 0 2px;
        cursor: help;
      }
      .hsk1-tooltip {
        position: fixed;
        z-index: 999999;
        background: #1e1b4b;
        color: #f5f3ff;
        padding: 6px 8px;
        border-radius: 4px;
        font-size: 12px;
        max-width: 220px;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
        pointer-events: none;
        opacity: 0;
        transform: translateY(-4px);
        transition: opacity 0.1s ease-out, transform 0.1s ease-out;
      }
      .hsk1-tooltip.visible {
        opacity: 1;
        transform: translateY(0);
      }
    `;
    document.documentElement.appendChild(style);
  }

  function createTooltip() {
    const tooltip = document.createElement("div");
    tooltip.id = "hsk1-tooltip";
    tooltip.className = "hsk1-tooltip";
    document.body.appendChild(tooltip);
    return tooltip;
  }

  let tooltip = null;

  function showTooltip(target, event) {
    if (!tooltip) tooltip = createTooltip();
    const english = target.dataset.english || "";
    const pinyin = target.dataset.pinyin || "";
    const chinese = target.textContent || "";

    tooltip.textContent = `${chinese} (${pinyin}) – ${english}`;

    const offset = 12;
    let x = event.clientX + offset;
    let y = event.clientY + offset;

    const rect = tooltip.getBoundingClientRect();
    if (x + rect.width > window.innerWidth - 8) {
      x = window.innerWidth - rect.width - 8;
    }
    if (y + rect.height > window.innerHeight - 8) {
      y = window.innerHeight - rect.height - 8;
    }

    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
    tooltip.classList.add("visible");
  }

  function hideTooltip() {
    if (!tooltip) return;
    tooltip.classList.remove("visible");
  }

  function handleMouseMove(event) {
    if (!tooltip || !tooltip.classList.contains("visible")) return;
    const offset = 12;
    let x = event.clientX + offset;
    let y = event.clientY + offset;

    const rect = tooltip.getBoundingClientRect();
    if (x + rect.width > window.innerWidth - 8) {
      x = window.innerWidth - rect.width - 8;
    }
    if (y + rect.height > window.innerHeight - 8) {
      y = window.innerHeight - rect.height - 8;
    }

    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
  }

  function bindHoverEvents() {
    document.addEventListener("mouseover", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.classList.contains("hsk1-word")) {
        showTooltip(target, event);
        document.addEventListener("mousemove", handleMouseMove);
      }
    });

    document.addEventListener("mouseout", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.classList.contains("hsk1-word")) {
        hideTooltip();
        document.removeEventListener("mousemove", handleMouseMove);
      }
    });
  }

  function processTextNode(node, WORD_REGEX, activeMap) {
    const originalText = node.nodeValue;
    if (!originalText || !WORD_REGEX.test(originalText)) return;

    // Reset regex state for reuse.
    WORD_REGEX.lastIndex = 0;

    const replaced = originalText.replace(WORD_REGEX, (match) => {
      const key = match.toLowerCase();
      const entry = activeMap[key];
      if (!entry) return match;
      const englishClean = match.trim();
      return `<span class="hsk1-word" data-english="${englishClean}" data-pinyin="${entry.pinyin}">${entry.chinese}</span>`;
    });

    if (replaced === originalText) return;

    const wrapper = document.createElement("span");
    wrapper.innerHTML = replaced;
    node.parentNode.replaceChild(wrapper, node);
  }

  function walk(node, WORD_REGEX, activeMap) {
    if (!node) return;
    const nodeType = node.nodeType;

    if (nodeType === Node.TEXT_NODE) {
      processTextNode(node, WORD_REGEX, activeMap);
      return;
    }

    if (nodeType === Node.ELEMENT_NODE) {
      const el = node;
      if (SKIP_TAGS.has(el.tagName)) return;
      // Avoid operating inside contentEditable areas to reduce disruption.
      if (el.isContentEditable) return;

      let child = el.firstChild;
      while (child) {
        const next = child.nextSibling;
        walk(child, WORD_REGEX, activeMap);
        child = next;
      }
    }
  }

  function initWithLevel(level) {
    const ensureLoaded =
      typeof window.loadHSKLevelsUpTo === "function"
        ? window.loadHSKLevelsUpTo(level)
        : Promise.resolve();

    ensureLoaded.then(() => {
      const words = getWordsUpToLevel(level);
      const activeMap = buildMap(words);
      const englishWords = Object.keys(activeMap);
      if (englishWords.length === 0) return;

      const pattern =
        "\\b(" +
        englishWords
          .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
          .join("|") +
        ")\\b";
      const WORD_REGEX = new RegExp(pattern, "gi");

      function run() {
        injectStyles();
        bindHoverEvents();
        walk(document.body, WORD_REGEX, activeMap);
      }

      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", run);
      } else {
        run();
      }
    });
  }

  const storage = typeof chrome !== "undefined" && chrome.storage && chrome.storage.sync
    ? chrome.storage.sync
    : null;

  if (storage) {
    storage.get(
      { extensionEnabled: true, maxHskLevel: DEFAULT_LEVEL },
      (result) => {
        if (result.extensionEnabled === false) return;
        const level = Number(result.maxHskLevel) || DEFAULT_LEVEL;
        initWithLevel(level);
      }
    );
  } else {
    initWithLevel(DEFAULT_LEVEL);
  }
})();
