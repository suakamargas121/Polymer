<div align="center">

# Polymer

Restore the classic 2021 YouTube UI, fonts, icons, and flat player controls on modern YouTube — available as a lightweight **MV3 Brave/Chromium extension** and a **Stylus userstyle**.

[![MIT License][mit-badge]](./LICENSE)

[mit-badge]: https://img.shields.io/badge/License-MIT-green.svg

</div>

## Features

- **True 2021 YouTube layout**:
  - Classic Watch page `#above-the-fold` grid row order, flat `.ytp-delhi-modern` player (`40px` bar, `0px` radii, `#f00` scrubber), and uniform `#909090` action icons.
  - Sharp `0px` corners across Miniplayer, Playlist/Queue panels, expanded description music cards, and Shorts player + comments panel (preserving circular avatars and `2px` `SUBSCRIBE` radius).
  - Global `YouTube Sans` → `Roboto` / `Arial` font restoration.
  - Solid `#c00` `SUBSCRIBE` button, inline subscribed + bell row, and outlined blue `JOIN` / `GABUNG` button.
  - Active Watch & Comment `Like` / `Dislike` highlight (`#3ea6ff` dark / `#065fd4` light).
  - 4-per-row Home grid, hidden Playables shelf, Shorts shelf pushed down (`order: 99`), and ad/blank slot collapsing.
  - Cleaned-up Shorts UI (`#c00` `SUBSCRIBE`, uniform `#f1f1f1` action bar, hidden AI sparkle button).
- **Lightweight mode (extension)**:
  - Blocks YouTube telemetry/logging/Lottie endpoints via 8 `declarativeNetRequest` rules (`rules/bloat-block.json`).
  - Disables Ambient Mode, inline hover playback, Playables, Delhi frosted controls, and debug logging via `MAIN`-world `ytcfg` flags (`scripts/early-inject.js`).
  - Throttled `MutationObserver` scans (`200ms`), scoped to `/watch` and `/shorts/*`.
- **Highly customizable (Stylus userstyle)**:
  - Options for videos/shorts per row, border/profile radius, icon restoration, Anti-Shorts, watched overlay, and hiding individual watch action buttons.

## Installation

### Option 1: Brave / Chromium Extension (Recommended)

1. Download or clone this repository.
2. Open `brave://extensions` (or `chrome://extensions`).
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select `extension/adashimaatube-ext`.
5. Reload YouTube.

### Option 2: Stylus Userstyle

1. Install [Stylus](https://add0n.com/stylus.html) ([Chrome/Brave](https://chrome.google.com/webstore/detail/stylus/clngdbkpkpeebahjckkjfobafhncgmne) / [Firefox](https://addons.mozilla.org/en-US/firefox/addon/styl-us/)).
2. Open `AdashimaaTube.user.css` and drop it into Stylus (or paste its contents into a new Stylus style).
3. Configure your preferred options from the Stylus popup.

> **Note:** Modern browsers (including Firefox 121+) support CSS `:has()` by default — no `about:config` flag is required.

## Companion Files

- **Extension**: [`extension/adashimaatube-ext/`](./extension/adashimaatube-ext) (`Polymer v1.2.10`, MV3)
- **Main Userstyle**: [`AdashimaaTube.user.css`](./AdashimaaTube.user.css) (`Polymer v3.4.7`)
- **Standalone Feature Styles**: [`userstyles/features/`](./userstyles/features)
- **Legacy Companion Userscripts**: [`userscripts/`](./userscripts)
  - `revert-ui-changes.user.js` (`v1.1.0`) — legacy `EXPERIMENT_FLAGS` overrides
  - `fix-live-view-count.user.js` (`v1.1.0`) — legacy live view count fix

## License

Code released under the [MIT](./LICENSE) license.
