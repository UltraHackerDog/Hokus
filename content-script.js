// Hokus content script.
// Replaces English words on the page with their HSK Chinese counterparts,
// reacts live to settings changes (no page reload needed), watches for
// dynamically added content, and shows an interactive tooltip on hover.

(() => {
  if (typeof window === "undefined" || !window.Hokus) return;

  const { Hokus } = window;
  const { HokusStore, DEFAULT_SETTINGS, deriveMatchTerms } = Hokus;

  const SKIP_TAGS = new Set([
    "SCRIPT", "STYLE", "NOSCRIPT", "IFRAME", "TEXTAREA", "INPUT",
    "SELECT", "OPTION", "BUTTON", "CODE", "PRE", "KBD", "SAMP",
    "SVG", "MATH", "CANVAS", "VIDEO", "AUDIO", "TITLE"
  ]);

  const LEVEL_COLORS = {
    1: "16,185,129",  // emerald
    2: "132,204,22",  // lime
    3: "234,179,8",   // yellow
    4: "249,115,22",  // orange
    5: "239,68,68",   // red
    6: "168,85,247"   // purple
  };

  const state = {
    settings: { ...DEFAULT_SETTINGS },
    matcher: null,        // { regex, map }
    knownSet: new Set(),
    occurrence: new Map(),// term -> count seen this page (for stable density)
    observer: null,
    active: false,
    statsDelta: { totalReplaced: 0, byLevel: {} },
    statsTimer: null,
    countedPage: false
  };

  const hostname = location.hostname;

  // ---------- helpers ----------

  function siteDisabled(settings) {
    return (settings.disabledSites || []).includes(hostname);
  }

  function fnv1a(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
  }

  function normalizeKey(s) {
    return s.toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ");
  }

  function densityAccepts(key) {
    const density = Number(state.settings.density) || 100;
    if (density >= 100) {
      state.occurrence.set(key, (state.occurrence.get(key) || 0) + 1);
      return true;
    }
    const n = (state.occurrence.get(key) || 0) + 1;
    state.occurrence.set(key, n);
    return fnv1a(key + ":" + n) % 100 < density;
  }

  // ---------- matcher ----------

  function buildMatcher(maxLevel) {
    const levels = Hokus.getHSKLevels();
    const map = Object.create(null); // term -> { entry, level }
    const safeMax = Math.min(Math.max(Number(maxLevel) || 1, 1), Hokus.MAX_LEVEL);

    for (let l = 1; l <= safeMax; l++) {
      for (const entry of levels[l] || []) {
        for (const term of deriveMatchTerms(entry.english)) {
          if (!map[term]) map[term] = { entry, level: l };
        }
      }
    }

    const terms = Object.keys(map);
    if (!terms.length) return null;

    // Longest first so phrases win over their prefixes ("look for" > "look").
    terms.sort((a, b) => b.length - a.length);
    const pattern =
      "\\b(?:" +
      terms
        .map((t) =>
          t
            .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
            .replace(/ /g, "\\s+")
            .replace(/'/g, "['’]")
        )
        .join("|") +
      ")\\b";

    return { regex: new RegExp(pattern, "gi"), map };
  }

  // ---------- styles ----------

  function injectStyles() {
    if (document.getElementById("hokus-styles")) return;
    const style = document.createElement("style");
    style.id = "hokus-styles";
    let levelRules = "";
    for (const [lvl, rgb] of Object.entries(LEVEL_COLORS)) {
      levelRules += `
      .hokus-word.hokus-l${lvl} { border-bottom-color: rgba(${rgb}, 0.9); }
      .hokus-word.hokus-style-highlight.hokus-l${lvl} { background: rgba(${rgb}, 0.14); }
      #hokus-tooltip .hokus-tip-level.hokus-l${lvl} { background: rgba(${rgb}, 0.25); border-color: rgba(${rgb}, 0.8); }
      `;
    }
    style.textContent = `
      .hokus-word {
        border-radius: 3px;
        padding: 0 1px;
        cursor: pointer;
        border-bottom: 2px solid transparent;
      }
      .hokus-word.hokus-style-underline { background: none !important; border-bottom-style: dotted; }
      .hokus-word.hokus-style-plain { background: none !important; border-bottom: none !important; }
      .hokus-word.hokus-revealed { border-bottom-style: dashed; font-style: italic; }
      .hokus-word ruby { ruby-position: over; }
      .hokus-word rt { font-size: 0.55em; opacity: 0.75; letter-spacing: 0.02em; }
      ${levelRules}
      #hokus-tooltip {
        position: fixed;
        z-index: 2147483647;
        background: #1e1b4b;
        color: #f5f3ff;
        padding: 10px 12px;
        border-radius: 10px;
        font-size: 13px;
        line-height: 1.4;
        max-width: 260px;
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.35);
        opacity: 0;
        pointer-events: none;
        transform: translateY(-4px);
        transition: opacity 0.12s ease-out, transform 0.12s ease-out;
        font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
        text-align: left;
      }
      #hokus-tooltip.hokus-visible { opacity: 1; transform: translateY(0); pointer-events: auto; }
      #hokus-tooltip .hokus-tip-hanzi { font-size: 22px; font-weight: 600; color: #e9d5ff; }
      #hokus-tooltip .hokus-tip-pinyin { color: #c4b5fd; margin-left: 8px; font-size: 14px; }
      #hokus-tooltip .hokus-tip-english { color: #e5e7eb; margin-top: 2px; }
      #hokus-tooltip .hokus-tip-row { display: flex; align-items: center; gap: 8px; margin-top: 8px; }
      #hokus-tooltip .hokus-tip-level {
        font-size: 10px; font-weight: 600; padding: 1px 7px;
        border-radius: 999px; border: 1px solid; color: #f5f3ff;
      }
      #hokus-tooltip button {
        all: unset; cursor: pointer; font-size: 11px; color: #ddd6fe;
        background: rgba(139, 92, 246, 0.25); border: 1px solid rgba(167, 139, 250, 0.5);
        border-radius: 6px; padding: 3px 8px; font-family: inherit;
      }
      #hokus-tooltip button:hover { background: rgba(139, 92, 246, 0.5); }
    `;
    document.documentElement.appendChild(style);
  }

  // ---------- tooltip ----------

  let tooltip = null;
  let tooltipWord = null; // the .hokus-word currently shown
  let hideTimer = null;

  function ensureTooltip() {
    if (tooltip && tooltip.isConnected) return tooltip;
    tooltip = document.createElement("div");
    tooltip.id = "hokus-tooltip";

    tooltip.addEventListener("mouseenter", () => clearTimeout(hideTimer));
    tooltip.addEventListener("mouseleave", scheduleHide);
    tooltip.addEventListener("click", (event) => {
      const btn = event.target.closest("button");
      if (!btn || !tooltipWord) return;
      event.preventDefault();
      event.stopPropagation();
      if (btn.dataset.action === "speak") {
        speak(tooltipWord.dataset.chinese || tooltipWord.textContent);
      } else if (btn.dataset.action === "known") {
        markKnown(tooltipWord.dataset.key);
        hideTooltip();
      } else if (btn.dataset.action === "reveal") {
        toggleReveal(tooltipWord);
        hideTooltip();
      }
    });

    (document.body || document.documentElement).appendChild(tooltip);
    return tooltip;
  }

  function speak(text) {
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "zh-CN";
      utter.rate = 0.85;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    } catch (e) { /* speech not available */ }
  }

  function markKnown(key) {
    if (!key) return;
    const known = new Set(state.settings.knownWords || []);
    known.add(key);
    // storage.onChanged will trigger the re-render that removes this word.
    HokusStore.setSettings({ knownWords: [...known] });
  }

  function toggleReveal(span) {
    const revealed = span.classList.toggle("hokus-revealed");
    renderWordContent(span, revealed);
  }

  function renderWordContent(span, revealed) {
    span.textContent = "";
    if (revealed) {
      span.appendChild(document.createTextNode(span.dataset.original || ""));
      return;
    }
    if (state.settings.showPinyin && span.dataset.pinyin) {
      const ruby = document.createElement("ruby");
      ruby.appendChild(document.createTextNode(span.dataset.chinese));
      const rt = document.createElement("rt");
      rt.textContent = span.dataset.pinyin;
      ruby.appendChild(rt);
      span.appendChild(ruby);
    } else {
      span.appendChild(document.createTextNode(span.dataset.chinese));
    }
  }

  function showTooltip(word) {
    if (!state.settings.showTooltip) return;
    clearTimeout(hideTimer);
    tooltipWord = word;
    const tip = ensureTooltip();
    tip.textContent = "";

    const header = document.createElement("div");
    const hanzi = document.createElement("span");
    hanzi.className = "hokus-tip-hanzi";
    hanzi.textContent = word.dataset.chinese || "";
    const pinyin = document.createElement("span");
    pinyin.className = "hokus-tip-pinyin";
    pinyin.textContent = word.dataset.pinyin || "";
    header.appendChild(hanzi);
    header.appendChild(pinyin);

    const english = document.createElement("div");
    english.className = "hokus-tip-english";
    english.textContent = word.dataset.english || "";

    const row = document.createElement("div");
    row.className = "hokus-tip-row";
    const level = document.createElement("span");
    level.className = `hokus-tip-level hokus-l${word.dataset.level}`;
    level.textContent = `HSK ${word.dataset.level}`;
    row.appendChild(level);

    const speakBtn = document.createElement("button");
    speakBtn.dataset.action = "speak";
    speakBtn.textContent = "🔊 Listen";
    row.appendChild(speakBtn);

    const revealBtn = document.createElement("button");
    revealBtn.dataset.action = "reveal";
    revealBtn.textContent = word.classList.contains("hokus-revealed") ? "中 Chinese" : "EN Show";
    row.appendChild(revealBtn);

    const knownBtn = document.createElement("button");
    knownBtn.dataset.action = "known";
    knownBtn.textContent = "✓ I know this";
    knownBtn.title = "Stop replacing this word (undo in the popup)";
    row.appendChild(knownBtn);

    tip.appendChild(header);
    tip.appendChild(english);
    tip.appendChild(row);

    const rect = word.getBoundingClientRect();
    tip.classList.add("hokus-visible");
    const tipRect = tip.getBoundingClientRect();
    let x = rect.left;
    let y = rect.bottom + 8;
    if (x + tipRect.width > window.innerWidth - 8) x = window.innerWidth - tipRect.width - 8;
    if (y + tipRect.height > window.innerHeight - 8) y = rect.top - tipRect.height - 8;
    tip.style.left = `${Math.max(8, x)}px`;
    tip.style.top = `${Math.max(8, y)}px`;
  }

  function hideTooltip() {
    if (tooltip) tooltip.classList.remove("hokus-visible");
    tooltipWord = null;
  }

  function scheduleHide() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hideTooltip, 250);
  }

  let hoverBound = false;
  function bindHoverEvents() {
    if (hoverBound) return;
    hoverBound = true;

    document.addEventListener("mouseover", (event) => {
      const target = event.target instanceof Element && event.target.closest(".hokus-word");
      if (target) showTooltip(target);
    });

    document.addEventListener("mouseout", (event) => {
      const target = event.target instanceof Element && event.target.closest(".hokus-word");
      if (target) scheduleHide();
    });

    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element && event.target.closest(".hokus-word");
      if (!target) return;
      // Inside links, leave the click to the link; the tooltip has a reveal button.
      if (target.closest("a[href]")) return;
      event.preventDefault();
      toggleReveal(target);
    });
  }

  // ---------- replacement ----------

  function makeWordSpan(originalText, entry, level, key) {
    const span = document.createElement("span");
    span.className = `hokus-word hokus-l${level} hokus-style-${state.settings.displayStyle || "highlight"}`;
    span.dataset.original = originalText;
    span.dataset.chinese = entry.chinese;
    span.dataset.pinyin = entry.pinyin;
    span.dataset.english = entry.english;
    span.dataset.level = String(level);
    span.dataset.key = key;
    if (!state.settings.showTooltip) {
      span.title = `${entry.chinese} (${entry.pinyin}) – ${entry.english}`;
    }
    renderWordContent(span, false);
    return span;
  }

  function processTextNode(node) {
    const matcher = state.matcher;
    const text = node.nodeValue;
    if (!matcher || !text) return;

    matcher.regex.lastIndex = 0;
    let match;
    let last = 0;
    let fragment = null;
    let replaced = 0;

    while ((match = matcher.regex.exec(text)) !== null) {
      const key = normalizeKey(match[0]);
      const found = matcher.map[key];
      if (!found || state.knownSet.has(key) || !densityAccepts(key)) continue;

      if (!fragment) fragment = document.createDocumentFragment();
      if (match.index > last) {
        fragment.appendChild(document.createTextNode(text.slice(last, match.index)));
      }
      fragment.appendChild(makeWordSpan(match[0], found.entry, found.level, key));
      last = match.index + match[0].length;
      replaced++;

      state.statsDelta.totalReplaced++;
      state.statsDelta.byLevel[found.level] = (state.statsDelta.byLevel[found.level] || 0) + 1;
    }

    if (!fragment || !replaced) return;
    if (last < text.length) {
      fragment.appendChild(document.createTextNode(text.slice(last)));
    }
    node.parentNode.replaceChild(fragment, node);
    scheduleStatsFlush();
  }

  function isSkippedElement(el) {
    for (let cur = el; cur; cur = cur.parentElement) {
      if (SKIP_TAGS.has(cur.tagName)) return true;
      if (cur.id === "hokus-tooltip") return true;
      if (cur.classList && cur.classList.contains("hokus-word")) return true;
      if (cur.isContentEditable) return true;
    }
    return false;
  }

  function walkAndReplace(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      if (root.parentElement && !isSkippedElement(root.parentElement)) {
        processTextNode(root);
      }
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE || isSkippedElement(root)) return;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return node.parentElement && !isSkippedElement(node.parentElement)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      }
    });

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(processTextNode);
  }

  // ---------- stats ----------

  function scheduleStatsFlush() {
    if (state.statsTimer) return;
    state.statsTimer = setTimeout(() => {
      state.statsTimer = null;
      const delta = state.statsDelta;
      if (!delta.totalReplaced) return;
      if (!state.countedPage) {
        state.countedPage = true;
        delta.pagesTouched = 1;
      }
      state.statsDelta = { totalReplaced: 0, byLevel: {} };
      HokusStore.addStats(delta);
    }, 2000);
  }

  // ---------- dynamic content ----------

  let pendingNodes = new Set();
  let mutationTimer = null;

  function startObserver() {
    if (state.observer) return;
    state.observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const added of m.addedNodes) {
          if (added.nodeType !== Node.ELEMENT_NODE && added.nodeType !== Node.TEXT_NODE) continue;
          pendingNodes.add(added);
        }
      }
      if (pendingNodes.size && !mutationTimer) {
        mutationTimer = setTimeout(processPendingNodes, 250);
      }
    });
    state.observer.observe(document.body, { childList: true, subtree: true });
  }

  function stopObserver() {
    if (state.observer) {
      state.observer.disconnect();
      state.observer = null;
    }
    pendingNodes.clear();
    clearTimeout(mutationTimer);
    mutationTimer = null;
  }

  function processPendingNodes() {
    mutationTimer = null;
    const nodes = [...pendingNodes];
    pendingNodes.clear();
    // Pause observation while we mutate the DOM ourselves.
    const wasObserving = !!state.observer;
    if (wasObserving) stopObserver();
    for (const node of nodes) {
      if (node.isConnected) walkAndReplace(node);
    }
    if (wasObserving && state.active) startObserver();
  }

  // ---------- lifecycle ----------

  function restoreAll() {
    stopObserver();
    hideTooltip();
    document.querySelectorAll(".hokus-word").forEach((span) => {
      span.replaceWith(document.createTextNode(span.dataset.original || span.textContent));
    });
    state.occurrence.clear();
    state.active = false;
  }

  function run() {
    if (!document.body) return;
    injectStyles();
    bindHoverEvents();
    state.active = true;
    walkAndReplace(document.body);
    startObserver();
  }

  function activate() {
    const level = state.settings.maxHskLevel;
    Hokus.loadHSKLevelsUpTo(Math.min(Math.max(Number(level) || 1, 1), Hokus.MAX_LEVEL)).then(() => {
      if (!state.settings.extensionEnabled || siteDisabled(state.settings)) return;
      state.knownSet = new Set((state.settings.knownWords || []).map(normalizeKey));
      state.matcher = buildMatcher(level);
      if (!state.matcher) return;
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", run, { once: true });
      } else {
        run();
      }
    });
  }

  function applySettingsPatch(patch) {
    Object.assign(state.settings, patch);

    const structural = [
      "extensionEnabled", "maxHskLevel", "density", "displayStyle",
      "showPinyin", "showTooltip", "knownWords", "disabledSites"
    ];
    if (!structural.some((k) => k in patch)) return;

    restoreAll();
    if (state.settings.extensionEnabled && !siteDisabled(state.settings)) {
      activate();
    }
  }

  HokusStore.getSettings((settings) => {
    state.settings = settings;
    HokusStore.onSettingsChanged(applySettingsPatch);
    if (settings.extensionEnabled && !siteDisabled(settings)) {
      activate();
    }
  });
})();
