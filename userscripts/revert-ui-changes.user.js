// ==UserScript==
// @name           Revert the new ui changes
// @namespace      https://github.com/sapondanaisriwan/AdashimaaTube
// @match          https://www.youtube.com/*
// @grant          none
// @version        1.1.0
// @author         sapondanaisriwan
// @description    Legacy EXPERIMENT_FLAGS override for reverting older YouTube UI changes.
// @license        MIT
// @icon           https://i.imgur.com/I9uDrsq.png
// @run-at         document-start
// @homepageURL    https://github.com/sapondanaisriwan/AdashimaaTube
// @downloadURL    https://github.com/sapondanaisriwan/AdashimaaTube/raw/master/userscripts/revert-ui-changes.user.js
// @updateURL      https://github.com/sapondanaisriwan/AdashimaaTube/raw/master/userscripts/revert-ui-changes.user.js
// @supportURL     https://github.com/sapondanaisriwan/AdashimaaTube/issues
// ==/UserScript==

/*
If you want to submit a bug or request a feature please report via github issue. Since I receive so many emails, I can't reply to them all.
Contact: sapondanaisriwan@gmail.com
Support me: https://ko-fi.com/sapondanaisriwan
Support me: https://ko-fi.com/sapondanaisriwan
Support me: https://ko-fi.com/sapondanaisriwan
Support me: https://ko-fi.com/sapondanaisriwan
Support me: https://ko-fi.com/sapondanaisriwan
*/

// Enable strict mode to catch common coding mistakes
"use strict";

// Legacy YouTube EXPERIMENT_FLAGS overrides.
// Note: These keys are unverified against current (2026) YouTube EXPERIMENT_FLAGS
// because signed-in experiment configs vary per account/rollout.
const flagsToAssign = {
  kevlar_watch_grid: false,
  kevlar_watch_grid_hide_chips: false,

  // fix the old description data is missing
  kevlar_watch_metadata_refresh_no_old_secondary_data: false,

  enable_channel_page_header_profile_section: false,
  kevlar_modern_sd_v2: false,

  kevlar_watch_comments_panel_button: false,
  smartimation_background: false,

  web_animated_actions: false,
  web_modern_collections_v2: false,
  // https://i.imgur.com/DEl82Nt.png
  web_modern_tabs: false,
  web_enable_youtab: false,

  // fix the full screen icon overlapse: https://i.imgur.com/ZGZZVeW.png
  kevlar_set_internal_player_size: false,
};

const updateFlags = () => {
  const expFlags = window?.yt?.config_?.EXPERIMENT_FLAGS;
  if (!expFlags) return false;

  Object.assign(expFlags, flagsToAssign);
  return true;
};

let mutationObserver = null;
let stopTimer = null;

const stopObserving = () => {
  if (mutationObserver) {
    mutationObserver.disconnect();
    mutationObserver = null;
  }
  if (stopTimer) {
    clearTimeout(stopTimer);
    stopTimer = null;
  }
};

// Apply immediately if yt.config_ is already initialized; otherwise watch briefly
// during startup and disconnect once applied (or after a timeout) to avoid CPU churn.
if (!updateFlags()) {
  mutationObserver = new MutationObserver(() => {
    if (updateFlags()) stopObserving();
  });
  mutationObserver.observe(document, { subtree: true, childList: true });
  window.addEventListener("load", () => {
    updateFlags();
    stopObserving();
  }, { once: true });
  stopTimer = setTimeout(stopObserving, 15000);
}

// Re-apply once per SPA page data refresh if EXPERIMENT_FLAGS is replaced.
document.addEventListener("yt-page-data-updated", updateFlags);
