(() => {
  "use strict";

  const DEFAULTS = Object.assign(
    {
      enabled: true,
      oldWatchpage: true,
      oldIcons: true,
      oldPlayer: true,
      likeDislike: "navy-blue",
      videoPerRow: 4,
      shortsPerRow: 7,
      hidePlayables: true,
      hideShorts: false,
      disableAmbientMode: true,
      lightweightMode: true
    },
    globalThis.AT_DEFAULTS || {}
  );

  const BOOL_KEYS = [
    "enabled",
    "oldWatchpage",
    "oldIcons",
    "oldPlayer",
    "hidePlayables",
    "hideShorts",
    "disableAmbientMode",
    "lightweightMode"
  ];

  const RANGE_CONSTRAINTS = {
    videoPerRow: { min: 1, max: 8, numId: "videoPerRowNum" },
    shortsPerRow: { min: 2, max: 12, numId: "shortsPerRowNum" }
  };

  const VALID_LIKE_DISLIKE = new Set(["navy-blue", "classic", "none"]);

  const popupRoot = document.getElementById("popupRoot");
  const statusText = document.getElementById("statusText");
  const likeDislikeEl = document.getElementById("likeDislike");
  const resetBtn = document.getElementById("resetBtn");

  let statusTimer = null;

  function clampInt(value, min, max, fallback) {
    const n = Number.parseInt(value, 10);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function normalize(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    const out = {};

    for (const key of BOOL_KEYS) {
      out[key] = typeof src[key] === "boolean" ? src[key] : DEFAULTS[key];
    }

    out.likeDislike = VALID_LIKE_DISLIKE.has(src.likeDislike)
      ? src.likeDislike
      : DEFAULTS.likeDislike;

    out.videoPerRow = clampInt(
      src.videoPerRow,
      RANGE_CONSTRAINTS.videoPerRow.min,
      RANGE_CONSTRAINTS.videoPerRow.max,
      DEFAULTS.videoPerRow
    );

    out.shortsPerRow = clampInt(
      src.shortsPerRow,
      RANGE_CONSTRAINTS.shortsPerRow.min,
      RANGE_CONSTRAINTS.shortsPerRow.max,
      DEFAULTS.shortsPerRow
    );

    return out;
  }

  function flashStatus(message) {
    if (!statusText) return;
    statusText.textContent = message;
    statusText.classList.add("is-visible");
    if (statusTimer) clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      statusText.classList.remove("is-visible");
    }, 1200);
  }

  function render(settings) {
    const s = normalize(settings);

    popupRoot.classList.toggle("is-disabled", !s.enabled);

    for (const key of BOOL_KEYS) {
      const el = document.getElementById(key);
      if (el) el.checked = s[key];
    }

    if (likeDislikeEl) {
      likeDislikeEl.value = s.likeDislike;
    }

    for (const [key, cfg] of Object.entries(RANGE_CONSTRAINTS)) {
      const rangeEl = document.getElementById(key);
      const numEl = document.getElementById(cfg.numId);
      if (rangeEl) rangeEl.value = String(s[key]);
      if (numEl) numEl.value = String(s[key]);
    }
  }

  function savePatch(patch, message = "Saved") {
    chrome.storage.sync.set(patch, () => {
      if (chrome.runtime.lastError) {
        flashStatus("Save failed");
        return;
      }
      flashStatus(message);
    });
  }

  function bindControls() {
    for (const key of BOOL_KEYS) {
      const el = document.getElementById(key);
      if (!el) continue;
      el.addEventListener("change", () => {
        const checked = Boolean(el.checked);
        if (key === "enabled") {
          popupRoot.classList.toggle("is-disabled", !checked);
        }
        savePatch({ [key]: checked });
      });
    }

    if (likeDislikeEl) {
      likeDislikeEl.addEventListener("change", () => {
        const val = VALID_LIKE_DISLIKE.has(likeDislikeEl.value)
          ? likeDislikeEl.value
          : DEFAULTS.likeDislike;
        savePatch({ likeDislike: val });
      });
    }

    for (const [key, cfg] of Object.entries(RANGE_CONSTRAINTS)) {
      const rangeEl = document.getElementById(key);
      const numEl = document.getElementById(cfg.numId);

      if (rangeEl) {
        rangeEl.addEventListener("input", () => {
          const val = clampInt(rangeEl.value, cfg.min, cfg.max, DEFAULTS[key]);
          if (numEl) numEl.value = String(val);
        });
        rangeEl.addEventListener("change", () => {
          const val = clampInt(rangeEl.value, cfg.min, cfg.max, DEFAULTS[key]);
          rangeEl.value = String(val);
          if (numEl) numEl.value = String(val);
          savePatch({ [key]: val });
        });
      }

      if (numEl) {
        numEl.addEventListener("change", () => {
          const val = clampInt(numEl.value, cfg.min, cfg.max, DEFAULTS[key]);
          numEl.value = String(val);
          if (rangeEl) rangeEl.value = String(val);
          savePatch({ [key]: val });
        });
      }
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const defaultsCopy = normalize(DEFAULTS);
        render(defaultsCopy);
        savePatch(defaultsCopy, "Defaults restored");
      });
    }
  }

  function init() {
    bindControls();
    chrome.storage.sync.get(DEFAULTS, (stored) => {
      if (chrome.runtime.lastError) {
        render(DEFAULTS);
        return;
      }
      render(stored);
    });

    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "sync") return;
      chrome.storage.sync.get(DEFAULTS, (stored) => {
        if (!chrome.runtime.lastError) {
          render(stored);
        }
      });
    });
  }

  init();
})();
