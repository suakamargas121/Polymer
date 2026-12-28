// ==UserScript==
// @name           Fix live stream view count
// @namespace      https://github.com/sapondanaisriwan/AdashimaaTube
// @match          https://www.youtube.com/watch?v=*
// @grant          none
// @version        1.1.0
// @author         sapondanaisriwan
// @description    Auto update live stream view count (legacy ytd-video-view-count-renderer)
// @license        MIT
// @icon           https://i.imgur.com/I9uDrsq.png
// @homepageURL    https://github.com/sapondanaisriwan/AdashimaaTube
// @downloadURL    https://github.com/sapondanaisriwan/AdashimaaTube/raw/master/userscripts/fix-live-view-count.user.js
// @updateURL      https://github.com/sapondanaisriwan/AdashimaaTube/raw/master/userscripts/fix-live-view-count.user.js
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

const messages = {
  updatedViewCount: "Update: View Count",
};

const selectors = {
  infoContainer: "#info-container.ytd-watch-metadata",
  newViewCount: "#info-container.ytd-watch-metadata span",
  oldViewCount: "span.ytd-video-view-count-renderer",
  ytFinish: "yt-navigate-finish",
};

const cLogStyles = "color: green; font-size: 16px";
const config = { childList: true, subtree: true };

const select = (selector) => document.querySelector(selector);
const cLog = (msg) => console.log(`%c${msg}`, cLogStyles);

// Legacy helper: current (2026) YouTube watch pages hide/omit ytd-video-view-count-renderer
// inside ytd-watch-metadata, so updates are safely guarded when either element is missing.
let waitObserver = null;
let infoObserver = null;
let runId = 0;

const disconnectObservers = () => {
  if (waitObserver) {
    waitObserver.disconnect();
    waitObserver = null;
  }
  if (infoObserver) {
    infoObserver.disconnect();
    infoObserver = null;
  }
};

const waitForElement = (selector, currentRun) => {
  return new Promise((resolve) => {
    const element = select(selector);
    if (element) {
      resolve(element);
      return;
    }

    const target = document.body || document.documentElement;
    if (!target) {
      resolve(null);
      return;
    }

    waitObserver = new MutationObserver(() => {
      if (currentRun !== runId) {
        if (waitObserver) {
          waitObserver.disconnect();
          waitObserver = null;
        }
        resolve(null);
        return;
      }
      const found = select(selector);
      if (found) {
        waitObserver.disconnect();
        waitObserver = null;
        resolve(found);
      }
    });

    waitObserver.observe(target, config);
  });
};

const updateViewCount = () => {
  const newViewCount = select(selectors.newViewCount);
  const oldViewCount = select(selectors.oldViewCount);
  if (!newViewCount || !oldViewCount) return;
  if (oldViewCount.textContent === newViewCount.textContent) return;
  oldViewCount.textContent = newViewCount.textContent;
  cLog(messages.updatedViewCount);
};

const run = async () => {
  const currentRun = ++runId;
  disconnectObservers();
  if (location.pathname !== "/watch") return;

  const infoContainer = await waitForElement(selectors.infoContainer, currentRun);
  if (!infoContainer || currentRun !== runId) return;

  updateViewCount();
  infoObserver = new MutationObserver(updateViewCount);
  infoObserver.observe(infoContainer, config);
};

document.addEventListener(selectors.ytFinish, run);
if (location.pathname === "/watch") {
  run();
}