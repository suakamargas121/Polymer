"use strict";

(() => {
  try {
    const CACHE_KEY = "at_settings_v1";

    // Respect cached user preferences; default to enabled when no cache exists yet.
    let disableAmbient = true;
    let lightweight = true;
    try {
      const raw = globalThis.localStorage?.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          if (parsed.enabled === false) {
            disableAmbient = false;
            lightweight = false;
          } else {
            if (parsed.disableAmbientMode === false) disableAmbient = false;
            if (parsed.lightweightMode === false) lightweight = false;
          }
        }
      }
    } catch {
      // Ignore storage access errors (e.g., restricted context).
    }

    if (!disableAmbient && !lightweight) return;

    const AMBIENT_FLAGS = Object.freeze({
      web_player_enable_cinematics: false,
      web_enable_cinematics_desktop: false,
      kevlar_cinematics_enabled: false,
      enable_cinematics: false,
      web_watch_cinematics_enabled: false,
      cinematics_enabled: false,
      web_player_cinematics_v2: false,
      html5_enable_ambient_mode: false,
    });

    const BLOAT_FLAGS = Object.freeze({
      // Disable animated Like/Subscribe Lottie & inline hover video prefetching
      enable_inline_muted_playback_on_web: false,
      web_inline_playback_enabled: false,
      enable_playables_on_web: false,
      web_enable_playables_shelf: false,
      // Keep player controls lightweight (no frosted glass transitions)
      web_player_enable_delhi_modern_controls: false,
      // Reduce logging/telemetry overhead
      web_enable_ab_rsp_cl: false,
      html5_log_trigger_events_with_debug_data: false,
    });

    const patchFlags = (flags) => {
      if (!flags || typeof flags !== "object") return;
      try {
        if (disableAmbient) {
          for (const [key, value] of Object.entries(AMBIENT_FLAGS)) {
            flags[key] = value;
          }
        }
        if (lightweight) {
          for (const [key, value] of Object.entries(BLOAT_FLAGS)) {
            flags[key] = value;
          }
        }
      } catch {
        // Fail open if flags object is frozen or non-writable.
      }
    };

    const wrappedSetMap = new WeakSet();

    const wrapYtcfg = (cfg) => {
      if (!cfg || typeof cfg !== "object") return cfg;
      try {
        if (cfg.data_?.EXPERIMENT_FLAGS) {
          patchFlags(cfg.data_.EXPERIMENT_FLAGS);
        }

        const originalSet = cfg.set;
        if (typeof originalSet === "function" && !wrappedSetMap.has(originalSet)) {
          const wrappedSet = function (...args) {
            try {
              const first = args[0];
              if (first && typeof first === "object" && first.EXPERIMENT_FLAGS) {
                patchFlags(first.EXPERIMENT_FLAGS);
              }
            } catch {
              // Fail open: never block ytcfg.set.
            }
            return originalSet.apply(this, args);
          };
          wrappedSetMap.add(wrappedSet);
          try {
            cfg.set = wrappedSet;
          } catch {
            // Ignore if ytcfg.set is non-configurable.
          }
        }
      } catch {
        // Fail open.
      }
      return cfg;
    };

    // Guard existing ytcfg or intercept its initial assignment.
    if (globalThis.ytcfg && typeof globalThis.ytcfg === "object") {
      wrapYtcfg(globalThis.ytcfg);
    } else {
      let currentCfg = globalThis.ytcfg;
      try {
        Object.defineProperty(globalThis, "ytcfg", {
          configurable: true,
          enumerable: true,
          get() {
            return currentCfg;
          },
          set(val) {
            currentCfg = wrapYtcfg(val);
            try {
              if (currentCfg && typeof currentCfg === "object") {
                Object.defineProperty(globalThis, "ytcfg", {
                  configurable: true,
                  enumerable: true,
                  writable: true,
                  value: currentCfg,
                });
              }
            } catch {
              // Keep getter/setter active if redefining fails.
            }
          },
        });
      } catch {
        // Ignore if ytcfg cannot be redefined.
      }
    }

    // Also patch window.yt.config_.EXPERIMENT_FLAGS if already initialized.
    try {
      if (globalThis.yt?.config_?.EXPERIMENT_FLAGS) {
        patchFlags(globalThis.yt.config_.EXPERIMENT_FLAGS);
      }
    } catch {
      // Fail open.
    }
  } catch {
    // Top-level fail-open guard: never break YouTube playback.
  }
})();
