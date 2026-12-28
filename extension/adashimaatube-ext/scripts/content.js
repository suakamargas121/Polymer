"use strict";

(() => {
  const CACHE_KEY = "at_settings_v1";
  const DEFAULTS = globalThis.AT_DEFAULTS || {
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
  };

  const VALID_LIKE_DISLIKE = new Set(["navy-blue", "classic", "none"]);

  const CLASSIC_PATHS = Object.freeze({
    share:
      "M14 9V3L22 12L14 21V15C8.44 15 4.78 17.03 2 21C3.11 15.33 6.22 10.13 14 9Z",
    save:
      "M14 10H2v2h12v-2zm0-4H2v2h12V6zm4 8v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM2 16h8v-2H2v2z",
    download: "M16 13h-3V3h-2v10H8l4 4 4-4zM4 19v2h16v-2H4z",
    more:
      "M3,12a2,2 0 1,0 4,0a2,2 0 1,0 -4,0 M10,12a2,2 0 1,0 4,0a2,2 0 1,0 -4,0 M17,12a2,2 0 1,0 4,0a2,2 0 1,0 -4,0",
    thumbsUp:
      "M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-1.91l-.01-.01L23 10z",
    thumbsDown:
      "M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v1.91l.01.01L1 14c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z",
  });

  const ICON_RULES = Object.freeze([
    {
      selector: '#actions path[d^="M10 3.158V7.51"]',
      d: CLASSIC_PATHS.share,
    },
    {
      selector: '#actions path[d^="M19 2H5a2 2 0 00-2 2v16.887"]',
      d: CLASSIC_PATHS.save,
    },
    {
      selector: '#actions path[d^="M12 2a1 1 0 00-1 1v11.586"]',
      d: CLASSIC_PATHS.download,
    },
    {
      selector: '#actions path[d^="M6 10a2 2 0 100 4"]',
      d: CLASSIC_PATHS.more,
    },
    {
      selector: "dislike-button-view-model button svg path",
      d: CLASSIC_PATHS.thumbsDown,
    },
    {
      selector:
        "ytd-comment-engagement-bar #like-button button svg path, ytd-comment-action-buttons-renderer #like-button button svg path",
      d: CLASSIC_PATHS.thumbsUp,
    },
    {
      selector:
        "ytd-comment-engagement-bar #dislike-button button svg path, ytd-comment-action-buttons-renderer #dislike-button button svg path",
      d: CLASSIC_PATHS.thumbsDown,
    },
  ]);

  const sanitizeSettings = (raw) => {
    const merged = { ...DEFAULTS, ...(raw && typeof raw === "object" ? raw : {}) };
    const likeDislike = VALID_LIKE_DISLIKE.has(merged.likeDislike)
      ? merged.likeDislike
      : DEFAULTS.likeDislike;
    const clampInt = (val, min, max, fallback) => {
      const n = Number.parseInt(val, 10);
      if (!Number.isFinite(n)) return fallback;
      return Math.min(max, Math.max(min, n));
    };

    return {
      enabled: Boolean(merged.enabled),
      oldWatchpage: Boolean(merged.oldWatchpage),
      oldIcons: Boolean(merged.oldIcons),
      oldPlayer: Boolean(merged.oldPlayer),
      likeDislike,
      videoPerRow: clampInt(merged.videoPerRow, 1, 8, DEFAULTS.videoPerRow),
      shortsPerRow: clampInt(merged.shortsPerRow, 2, 12, DEFAULTS.shortsPerRow),
      hidePlayables: Boolean(merged.hidePlayables),
      hideShorts: Boolean(merged.hideShorts),
      disableAmbientMode: Boolean(merged.disableAmbientMode),
      lightweightMode: Boolean(merged.lightweightMode),
    };
  };

  const readCache = () => {
    try {
      const raw = globalThis.localStorage?.getItem(CACHE_KEY);
      if (!raw) return sanitizeSettings(DEFAULTS);
      return sanitizeSettings(JSON.parse(raw));
    } catch {
      return sanitizeSettings(DEFAULTS);
    }
  };

  const writeCache = (cfg) => {
    try {
      globalThis.localStorage?.setItem(CACHE_KEY, JSON.stringify(cfg));
    } catch {
      // Ignore quota / privacy mode errors.
    }
  };

  let settings = readCache();

  const syncCompiledStylesheet = () => {
    const compiledId = "at-compiled-css";
    const overridesId = "at-overrides-css";
    const existingCompiled = document.getElementById(compiledId);
    const existingOverrides = document.getElementById(overridesId);
    if (!settings.enabled) {
      if (existingCompiled) existingCompiled.remove();
      if (existingOverrides) existingOverrides.remove();
      return;
    }
    if (!globalThis.chrome?.runtime?.getURL) return;
    const target = document.head || document.documentElement;
    if (!target) return;
    if (!existingCompiled) {
      const link = document.createElement("link");
      link.id = compiledId;
      link.rel = "stylesheet";
      link.href = chrome.runtime.getURL("styles/compiled-2021.css");
      target.appendChild(link);
    }
    if (!existingOverrides) {
      const ov = document.createElement("link");
      ov.id = overridesId;
      ov.rel = "stylesheet";
      ov.href = chrome.runtime.getURL("styles/ext-overrides.css");
      target.appendChild(ov);
    }
  };

  const applyRootAttributes = () => {
    const root = document.documentElement;
    if (!root) return;
    root.dataset.atEnabled = String(settings.enabled);
    root.dataset.atOldWatchpage = String(settings.oldWatchpage);
    root.dataset.atOldIcons = String(settings.oldIcons);
    root.dataset.atOldPlayer = String(settings.oldPlayer);
    root.dataset.atLikeDislike = settings.likeDislike;
    root.dataset.atHidePlayables = String(settings.hidePlayables);
    root.dataset.atHideShorts = String(settings.hideShorts);
    root.style.setProperty("--at-video-per-row", String(settings.videoPerRow));
    root.style.setProperty("--at-shorts-per-row", String(settings.shortsPerRow));
    syncCompiledStylesheet();
  };

  const stampPlayablesAndShorts = () => {
    const sections = document.querySelectorAll(
      "ytd-rich-section-renderer:not([data-at-playables])"
    );
    for (const section of sections) {
      if (
        section.querySelector('a[href^="/playables"], ytd-mini-game-card-view-model')
      ) {
        section.setAttribute("data-at-playables", "true");
      }
    }

    const richShortShelves = document.querySelectorAll(
      "ytd-rich-shelf-renderer[is-shorts]:not([data-at-shorts])"
    );
    for (const shelf of richShortShelves) {
      shelf.setAttribute("data-at-shorts", "true");
    }

    const gridShelves = document.querySelectorAll(
      "grid-shelf-view-model:not([data-at-shorts])"
    );
    for (const shelf of gridShelves) {
      if (shelf.querySelector('a[href^="/shorts/"]')) {
        shelf.setAttribute("data-at-shorts", "true");
      }
    }

    const richItems = document.querySelectorAll(
      "ytd-rich-item-renderer:not([data-at-shorts])"
    );
    for (const item of richItems) {
      if (item.querySelector('a[href^="/shorts/"]')) {
        item.setAttribute("data-at-shorts", "true");
      }
    }
  };

  const swapIcons = () => {
    if (!settings.enabled || !settings.oldIcons) {
      const modified = document.querySelectorAll("path[data-at-orig-d]");
      for (const path of modified) {
        const origD = path.getAttribute("data-at-orig-d");
        if (origD !== null) {
          path.setAttribute("d", origD);
        }
        path.removeAttribute("data-at-orig-d");
      }
      return;
    }

    for (const rule of ICON_RULES) {
      const paths = document.querySelectorAll(rule.selector);
      for (const path of paths) {
        const currentD = path.getAttribute("d");
        if (currentD === rule.d) continue;
        if (!path.hasAttribute("data-at-orig-d") && currentD !== null) {
          path.setAttribute("data-at-orig-d", currentD);
        }
        path.setAttribute("d", rule.d);
      }
    }
  };

  const runScan = () => {
    if (!document.documentElement) return;
    if (settings.enabled) {
      stampPlayablesAndShorts();
    }
    if (
      location.pathname === "/watch" ||
      location.pathname.startsWith("/shorts") ||
      !settings.enabled ||
      !settings.oldIcons
    ) {
      swapIcons();
    }
  };

  let scanTimer = null;
  const scheduleScan = () => {
    if (scanTimer !== null) return;
    scanTimer = globalThis.setTimeout(() => {
      scanTimer = null;
      runScan();
    }, 200);
  };

  // Apply synchronously at document_start to avoid FOUC.
  applyRootAttributes();

  // Sync with chrome.storage.sync and react to live changes.
  if (globalThis.chrome?.storage?.sync) {
    chrome.storage.sync.get(DEFAULTS, (items) => {
      if (chrome.runtime?.lastError) return;
      settings = sanitizeSettings(items);
      writeCache(settings);
      applyRootAttributes();
      scheduleScan();
    });

    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "sync") return;
      const next = { ...settings };
      for (const [key, change] of Object.entries(changes)) {
        if (key in DEFAULTS) {
          next[key] = change.newValue;
        }
      }
      settings = sanitizeSettings(next);
      writeCache(settings);
      applyRootAttributes();
      scheduleScan();
    });
  }

  // Observe dynamic YouTube SPA updates with rAF throttling.
  const observer = new MutationObserver(() => {
    scheduleScan();
  });

  const startObserver = () => {
    const target = document.body || document.documentElement;
    if (!target) return;
    observer.observe(target, { childList: true, subtree: true });
    scheduleScan();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startObserver, { once: true });
  } else {
    startObserver();
  }

  document.addEventListener("yt-navigate-finish", () => {
    applyRootAttributes();
    scheduleScan();
  });
})();
