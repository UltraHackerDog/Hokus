// Popup script: render configurable HSK word lists and control
// which HSK level(s) are applied on pages.

document.addEventListener("DOMContentLoaded", () => {
  if (!window.HSK1_WORDS) return;

  const listEl = document.getElementById("word-list");
  const detailsChinese = document.getElementById("details-chinese");
  const detailsPinyin = document.getElementById("details-pinyin");
  const detailsEnglish = document.getElementById("details-english");
  const pageLevelSelect = document.getElementById("page-level");
  const levelCheckboxContainer = document.getElementById("list-levels");
  const levelCheckboxes = levelCheckboxContainer
    ? Array.from(
        levelCheckboxContainer.querySelectorAll('input[type="checkbox"]')
      )
    : [];

  const DEFAULT_LEVEL = 1;
  const DEFAULT_LIST_LEVELS = [1];
  const DEFAULT_ENABLED = true;
  const MAX_LEVEL = 6;

  const extensionEnabledEl = document.getElementById("extension-enabled");

  function showDetails(entry) {
    detailsChinese.textContent = entry.chinese;
    detailsPinyin.textContent = entry.pinyin;
    detailsEnglish.textContent = entry.english;
  }

  function resetDetails() {
    detailsChinese.textContent = "Hover a word to see details";
    detailsPinyin.textContent = "";
    detailsEnglish.textContent = "";
  }

  function renderList(entries) {
    listEl.innerHTML = "";
    const filtered = entries
      .filter((entry) => entry && typeof entry.english === "string" && entry.english.trim().length > 0)
    const total = filtered.length;

    filtered.forEach((entry, idx) => {
      const li = document.createElement("li");
      li.className = "word-item";

      const indexEl = document.createElement("span");
      indexEl.className = "word-index";
      indexEl.textContent = String(idx + 1).padStart(String(total).length, "0");

      const textEl = document.createElement("span");
      textEl.className = "word-text";
      textEl.textContent = entry.english;

      li.appendChild(indexEl);
      li.appendChild(textEl);
      li.title = `${entry.chinese} (${entry.pinyin})`;

      li.addEventListener("mouseenter", () => showDetails(entry));
      li.addEventListener("mouseleave", () => resetDetails());

      listEl.appendChild(li);
    });
    resetDetails();
  }

  function initWithData() {
    const hskByLevel = {
      1: window.HSK1_WORDS || [],
      2: window.HSK2_WORDS || [],
      3: window.HSK3_WORDS || [],
      4: window.HSK4_WORDS || [],
      5: window.HSK5_WORDS || [],
      6: window.HSK6_WORDS || []
    };

    function getSelectedLevels() {
      const selected = levelCheckboxes
        .filter((cb) => cb.checked)
        .map((cb) => Number(cb.value))
        .filter(
          (level) =>
            Number.isFinite(level) && level >= 1 && level <= MAX_LEVEL
        );
      return selected.length ? selected : DEFAULT_LIST_LEVELS.slice();
    }

    function getWordsForLevels(levels) {
      const safeLevels = Array.from(
        new Set(
          (levels || [])
            .map((l) => Number(l))
            .filter(
              (l) => Number.isFinite(l) && l >= 1 && l <= MAX_LEVEL
            )
        )
      ).sort((a, b) => a - b);

      if (!safeLevels.length) return hskByLevel[1] || [];

      const result = [];

      safeLevels.forEach((level) => {
        const entries = hskByLevel[level] || [];
        (entries || []).forEach((e) => {
          if (!e || typeof e.english !== "string") return;
          result.push(e);
        });
      });

      return result;
    }

    function applyListFilter(levels) {
      const activeLevels = levels && levels.length
        ? levels
        : getSelectedLevels();
      const entries = getWordsForLevels(activeLevels);
      renderList(entries);
    }

    const storage =
      typeof chrome !== "undefined" && chrome.storage && chrome.storage.sync
        ? chrome.storage.sync
        : null;

    if (storage) {
      storage.get(
        {
          extensionEnabled: DEFAULT_ENABLED,
          maxHskLevel: DEFAULT_LEVEL,
          listLevels: DEFAULT_LIST_LEVELS
        },
        (result) => {
          const enabled = result.extensionEnabled !== false;
          if (extensionEnabledEl) extensionEnabledEl.checked = enabled;
          const labelEl = document.getElementById("toggle-label");
          if (labelEl) labelEl.textContent = enabled ? "On" : "Off";

          const level = Number(result.maxHskLevel) || DEFAULT_LEVEL;
          const storedLevels = Array.isArray(result.listLevels)
            ? result.listLevels
            : DEFAULT_LIST_LEVELS;

          pageLevelSelect.value = String(
            Math.min(Math.max(level, 1), MAX_LEVEL)
          );

          if (levelCheckboxes.length) {
            levelCheckboxes.forEach((cb) => {
              const value = Number(cb.value);
              cb.checked = storedLevels.includes(value);
            });
          }

          applyListFilter(storedLevels);
        }
      );
    } else {
      if (extensionEnabledEl) extensionEnabledEl.checked = DEFAULT_ENABLED;
      const labelEl = document.getElementById("toggle-label");
      if (labelEl) labelEl.textContent = DEFAULT_ENABLED ? "On" : "Off";
      pageLevelSelect.value = String(DEFAULT_LEVEL);
      if (levelCheckboxes.length) {
        levelCheckboxes.forEach((cb) => {
          cb.checked = DEFAULT_LIST_LEVELS.includes(Number(cb.value));
        });
      }
      applyListFilter(DEFAULT_LIST_LEVELS);
    }

    if (extensionEnabledEl && storage) {
      extensionEnabledEl.addEventListener("change", () => {
        const enabled = extensionEnabledEl.checked;
        storage.set({ extensionEnabled: enabled });
        const labelEl = document.getElementById("toggle-label");
        if (labelEl) labelEl.textContent = enabled ? "On" : "Off";
      });
    }

    pageLevelSelect.addEventListener("change", () => {
      const level = Number(pageLevelSelect.value) || DEFAULT_LEVEL;
      if (storage) {
        storage.set({ maxHskLevel: level });
      }
    });

    if (levelCheckboxes.length) {
      levelCheckboxes.forEach((cb) => {
        cb.addEventListener("change", () => {
          const levels = getSelectedLevels();
          applyListFilter(levels);
          if (storage) {
            storage.set({ listLevels: levels });
          }
        });
      });
    }
  }

  const ensureLoaded =
    typeof window.loadHSKLevelsUpTo === "function"
      ? window.loadHSKLevelsUpTo(MAX_LEVEL)
      : Promise.resolve();

  ensureLoaded.then(initWithData);
});


