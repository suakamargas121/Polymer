## Changelog

### Polymer Extension v1.2.10 (with Userstyle v3.4.7)
- **Project rebranded to Polymer** (`manifest.json`, `AdashimaaTube.user.css` `@name Polymer`, `@namespace polymer-yt`).
- **Extension load order & overrides (`v1.2.7`–`v1.2.10`)**:
  - `manifest.json` loads only `styles/critical.css` statically at `document_start`; `scripts/content.js` injects `styles/compiled-2021.css` first and `styles/ext-overrides.css` strictly last so overrides always win the cascade.
  - Global `YouTube Sans` / `YouTube Sans Dark` `@font-face` redirect to `Roboto`/`Arial` (`ytSansLeaks: 0`).
  - Sharp `0px` corners on expanded description music cards, Miniplayer, Playlist/Queue panels, and Shorts player + comments panel (`#anchored-panel` / `ytd-engagement-panel-section-list-renderer`), keeping circular avatars and `2px` `SUBSCRIBE` radius.
  - Fixed Watch & Comment `Dislike` active colors (`#3ea6ff` dark / `#065fd4` light) and classic `#909090` `#actions` icons (including JS-swapped `...` More icon).
  - Fixed double-ring ghost border on filter chips (outer wrapper cleared, `16px` pill on inner button only).
  - Restored Shorts UI: `#c00` `SUBSCRIBE` button, uniform `#f1f1f1` action bar, aligned `Like` icon, hidden AI sparkle button, visible mini-guide Shorts icon.
  - Restyled Channel page `JOIN` / `GABUNG` button to classic 2021 outlined blue (`#3ea6ff`, `2px` radius).
- **Lightweight / bloat removal (`v1.2.0`–`v1.2.5`)**:
  - Added `rules/bloat-block.json` (8 DNR rules blocking YouTube telemetry/logging/Lottie assets) and `scripts/early-inject.js` (`MAIN` world `ytcfg` flags disabling Ambient Mode, inline hover playback, Playables, Delhi frosted controls, and debug logging).
  - Added `lightweightMode` toggle in the popup.
  - Throttled `MutationObserver` icon scans to `200ms` and scoped `swapIcons()` to `/watch` and `/shorts/*`.
- **Pre-publish cleanup**:
  - Removed auto-generated `extension/adashimaatube-ext/_metadata/` and unreferenced hand-ported CSS files (`controls.css`, `layout.css`, `player.css`).
  - Updated `.gitignore` to track `extension/` while ignoring `extension/adashimaatube-ext/_metadata/`.

### v3.4.6
- **Fixed blank thumbnail slots leaving holes in the Home grid**: expanded the Home ad/blank slot rule to hide `ytd-rich-item-renderer` with `display: none !important` whenever it is empty (`:empty`, `> #content:empty`) or contains any descendant ad renderer (`ytd-ad-slot-renderer`, `ytd-in-feed-ad-layout-renderer`, `ytd-display-ad-renderer`, `ytd-promoted-sparkles-web-renderer`, `ytd-ad-inline-playback-meta-block`). Also recompiled `extension/adashimaatube-ext/styles/compiled-2021.css` from `v3.4.6`.

### v3.4.5
- **Fixed subscribed button + bell stacking vertically**: replaced `display: block` with `display: inline-flex` on `yt-button-shape.ytd-subscribe-button-renderer[hidden]/[invisible]`, aligned `#notification-preference-button` inline (`margin-left: 8px`), and added flex-row alignment for 2025–2026 camelCase `.ytSmartImationsContent` / `.ytAnimatedActionContent*` wrappers.
- **Restored 2021 `JOIN` / `GABUNG` button style**: outlined blue (`#3ea6ff` dark / `#065fd4` light) with transparent background and `buttonRadius` (`2px`) instead of a solid white rectangle.

### v3.4.4
- **Pixel-accuracy fixes vs 2021 YouTube desktop specs**:
  - Added `!important` to Home/grid video titles (`a.ytLockupMetadataViewModelTitle`, `.ytLockupMetadataViewModelTitle`) to match exact 2021 `14px` / `20px` line-height (was `16px` / `22px`).
  - Added `html[dark]`, `html[dark] body`, `ytd-app`, and `ytd-page-manager` to the hardcoded `#181818` dark-mode canvas rule (eliminating `#0f0f0f` bleed).

### v3.4.3
- **Fixed condensed `YouTube Sans` font on Channel header titles**: forced classic 2021 `"Roboto", "Arial", sans-serif` (`2.4rem`, `font-weight: 400`, `line-height: 3rem`, `letter-spacing: normal`) on `yt-page-header-view-model` headings (`.dynamicTextViewModelH1`, `.ytDynamicTextViewModelH1`, `yt-dynamic-text-view-model h1`, `.ytPageHeaderViewModelHeadline h1 > span`) as well as metadata rows, description preview, and header buttons.

### v3.4.2
- **Fixed Playables shelf selector on Home**: matched `a[href^="/playables"]` (without trailing slash) to hide the 2026 YouTube Playables shelf alongside `[is-game-card-shelf]` and exclude it from `display: contents`, eliminating the crushed `83px` mini-game column and Row 2 gap on Home.

### v3.4.1
- **Fixed Home grid Playables shelf unwrapping**: excluded Playables / mini-game / slim-media shelves (`a[href^="/playables/"]`, `ytd-mini-game-card-view-model`, `[is-playable]`, `[is-slim-media]`, `[is-game-card-shelf]`) from the `display: contents` rule on `ytd-rich-section-renderer` so they no longer collapse into narrow `83px` columns inside the main 4-column video grid.
- **Verified with dedicated foreground CDP tab (`cdp-better-test.js`)**: Home (`4` videos/row, `Mix` card, logos & thumbnails decoded in `2.9s`), Channel (`@YouTube/videos`, `160px` natural / `80×80` displayed circular avatar, `#c00` `SUBSCRIBE`, 4-per-row grid in `1.7s`), and Subscriptions (decoded thumbnails in `2.8s`).

### v3.4.0
- **Removed Delhi visual chrome site-wide**:
  - Extended `yt-light-shape` / `.contribYtLightShape*` rim-light gradient & wash stripping globally across Watch, Masthead (`+ BUAT`), Share/Save modals, Home, Channel, and Search pages (verified `0` active `::before` rim-light gradients on every page).
  - Stripped remaining rounded pill radii (`border-radius: 0`) from `#movie_player.ytp-delhi-modern` `.ytp-play-button`, `.ytp-time-wrapper-delhi`, `.ytp-chapter-title`, `.ytp-right-controls`, and `.ytp-button::before`/`::after` pseudo-elements.
  - Restyled dark-mode creator comment badges (`ytd-author-comment-badge-renderer[creator]`) to classic 2021 `#888` gray background with `#fff` text/icon.

### v3.3.0
- **Matched real 2020–mid-2021 YouTube watch action bar & comment behavior**:
  - Removed all 2026 glossy pill/box borders (`<yt-light-shape>`, `.contribYtLightShapeStaticRimLight*` `::before` linear-gradient rim, `.contribYtLightShapeStaticWashLight*`, `.ytSpecTouchFeedbackShape*`, and button `::before`/`::after` dividers) without hiding the wrapped `<button>` elements. Added subtle 2021 hover background (`rgba(255,255,255,0.08)` dark / `rgba(0,0,0,0.05)` light).
  - Fixed the clipped left cuff on the Watch `Like` thumbs-up by splitting the SVG mask into two explicit `<path>` elements (`M1 21h4V9H1v12z` + hand), using `mask-size: 20px 20px`, `flex: 0 0 24px`, and `overflow: visible` on `yt-smartimation` and button containers.
  - Added explicit `@css` rules for all 2026 Delhi `#actions` icons in uniform `#909090`: solid `Share` curved arrow, `Save` playlist-plus (replacing bookmark), solid `Download` tray arrow, `Ask` sparkle, horizontal 3-dots (`...`), and solid `Dislike`.
  - Defaulted `likeDislike` to `'Navy-Blue'` (`#3ea6ff` dark / `#065fd4` light — true 2021 YouTube active color for BOTH icon and count on Watch & Comments). Also fixed `'None'` mode so liked Watch/Comment icons and counts always show a clear active color (`#fff` dark / `#030303` light) instead of staying stuck at `#909090`.
  - Ensured Comment `Like` & `Dislike` inactive `#909090` rules use `:not([aria-pressed="true"])` so active `#3ea6ff` / `#065fd4` / `Classic` / `None` colors always win.

### v3.2.0
- **Fixed Watch `Like` & `Dislike` buttons**: replaced the 2026 Lottie `like-button-view-model` animation with a classic 2021 solid thumbs-up SVG mask that respects `likeDislike` (`Navy-Blue` / `Classic` / `None`) and pressed state; added an explicit rule for the 2026 Delhi `dislike-button-view-model` icon; colored unpressed Watch action counts `#909090` and excluded `[aria-pressed="true"]` from forced gray text.
- **Removed remaining Watch `#actions` pill/wash overlays**: cleared and hid `.contribYtLightShapeStaticWashLight`, `.contribYtLightShapeStaticWashLightTonal`, `.ytSpecTouchFeedbackShapeFill`, and `.ytSpecTouchFeedbackShapeStroke` inside `#actions` with `border: none`, `box-shadow: none`, and `border-radius: 0`.
- **Fixed Comment `Like` & `Dislike` icon clipping (CRITICAL)**: scaled replaced `24×24` classic thumbs-up/down paths by `transform: scale(0.75); transform-origin: 0 0;` inside `18×18` `viewBox` comment SVGs, added `stroke:` alongside `fill:` for `likeDislike` colors, updated comment liked vote count color with `!important` + `likeDislike`, and updated Reply `<button>` and Pin selectors for `ytd-comment-view-model`.
- **Fixed `oldIcons` Stylus selector bug that truncated the tail of the stylesheet (CRITICAL)**: changed `changeColor` / `changePath` / `changePathColor` to `s('"%s"', replaceStr(unquote(...)))` so quoted attribute values keep valid single-line CSS syntax instead of splitting across lines on commas; added the 2026 Delhi horizontal 3-dots path and removed 3 no-op icon mappings (News, Restricted Mode, Caption).
- **Light-mode & player hover polish**: scoped `oldWatchpage` `#above-the-fold` divider and secondary text colors to `html[dark]` / `html:not([dark])`, and added `.ytp-progress-bar` to `.ytp-delhi-modern .ytp-progress-bar-container:hover` so the bar expands from `3px` to `5px`.

### v3.1.2
- Defaulted `videoPerRow` to `4`, `shortsPerRow` to `7`, and `oldIcons` to `1`.
- Rebuilt true 2021–2022 `#above-the-fold.ytd-watch-metadata` grid row order, solid `#c00` `SUBSCRIBE` buttons (including Channel pages), aligned `80×80px` Channel header avatars, Mix card thumbnails (`.ytCollectionsStackCollectionStack1/.ytCollectionsStackCollectionStack2`), hardcoded 2021–2022 dark palette, and flat `.ytp-delhi-modern` player chrome (`40px` height, `border-radius: 0`, `#f00` bar & scrubber dot).

### v3.0.0
Updated AdashimaaTube, standalone feature userstyles (`v2.0.0`), and companion userscripts (`v1.1.0`) for current (December 2026) YouTube DOM and Delhi icons (also resolves the earlier `v2.4.6` / `v2.4.7` header version mismatch):

- **Main style (`AdashimaaTube.user.css` `v3.0.0`)**:
  - Added support for `yt-lockup-view-model`, `grid-shelf-view-model`, `ytm-shorts-lockup-view-model(-v2)`, `yt-searchbox`, `yt-page-header-view-model`, `ytd-tabbed-page-header`, `yt-tab-group-shape`, `chip-bar-view-model`, `reel-action-bar-view-model`, and camelCase `.ytSpecButtonShapeNext*` classes (preserving legacy selectors for mixed views such as hashtag pages and search video rows).
  - Rebuilt `oldWatchpage` on active `ytd-watch-metadata` (stopped unhiding legacy `#info-contents`/`#meta-contents`) and kept compatibility with the `.ytp-delhi-modern` video player.
  - Set `--ytd-rich-grid-item-min-width: 0px` so custom videos-per-row works on 1440px viewports; updated `descriptionExpanded` to unclip `#snippet` instead of hiding it; removed `[cinematics-enabled]` gate from `hideRightSideVideos`; wrapped `path[d^="..."]` selectors inside `@css` blocks to fix Stylus 0.64.0 compilation.
  - Added verified 2026 Delhi SVG icon paths (Home, Shorts, Subscriptions, Hamburger, Search, Share, Download, Save, Like, Dislike, Verified Checkmark) and removed bogus X-close path from `thanksBtn`.
  - Fixed header `@supports` outdated Firefox message and dead `source.unsplash.com` URL, trailing/missing commas, `align-item:` typo, deprecated `display: box;`, broken subscriptions string interpolation, and channel search `@-moz-document` regex (`/@handle`, `/channel/`, `/c/`, `/user/`).
- **Standalone feature styles (`userstyles/features/*` `v2.0.0`)**:
  - Synced 19 feature styles with 2026 ViewModel/searchbox/button/Delhi SVG selectors (`old icons.user.css` also fixed missing comma, Download target path, and guarded empty keys).
  - Fixed `@name Anti-Shorts`, `t=transparent;` interpolation leaks, missing `@var range buttonRadius` in `red-subscribe-button.user.css`, relative `href^="/"` guard in `revert-url.user.css`, and broken `@updateURL` in `userstyles/AdashimaaTube Legacy.user.css`.
- **Companion userscripts (`userscripts/*` `v1.1.0`)**:
  - `revert-ui-changes.user.js`: labeled existing `EXPERIMENT_FLAGS` as legacy/unverified and replaced the unbounded `MutationObserver` with startup apply + disconnect on success/load/15s timeout + `yt-page-data-updated` listener.
  - `fix-live-view-count.user.js`: fixed broken `@updateURL` (and added `@downloadURL`), added null guards and duplicate-text check, disconnected stale observers on `yt-navigate-finish`, and handled initial `/watch` loads.
- **Docs (`README.md`, `CHANGELOG.md`)**:
  - Fixed `Youtube-Old-Layout` repo links and `sytle=` typo, removed outdated Firefox `layout.css.has-selector.enabled` instructions, and documented signed-in-only verification gaps.

### v1.0.1 (revert-ui-changes.user.js)
- Fixed: Full screen icon are overlapping with other elements [#183][183]

![12-04-24_11-02](https://github.com/sapondanaisriwan/AdashimaaTube/assets/64634605/0409638a-e259-4cff-bf0f-834f6ee2785e)

[183]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/183


### v2.4.7
- Fixed: the left-side thumbnails on the watch page are too large. [#182][182]

Before
![before](https://i.imgur.com/X39Mewu.png)

After
![after](https://i.imgur.com/W6FpHty.png)

[182]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/182

### v2.4.6

- Fixed broken video player resolution.

### v2.4.4

- Fixed "Hide movie section" not working [#170][170].

[170]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/170

### v2.4.3
- Fixed overlapped elements [#169][169].
- Added an option to hide movies section on homepage [#168][168].

[169]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/169
[168]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/168

### v2.4.1
- Fixed bell Icon is misaligned when subscribed [#163][163].
- Disable "Hide game section" by default.

[163]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/163

### v2.4.0
- ขี้เกียจเขียน เอาเป็นว่าขอเขียนอวดแฟนหน่อยค่ะ ภูมิใจมากที่มีแฟนเป็นโง่ สภาพคนเมาตอนรถติดไฟแดง
https://github.com/sapondanaisriwan/AdashimaaTube/assets/64634605/113c0639-667f-4a98-ad73-08ee132993dd

### v2.3.7
- Revert the new ui changes on channel page.

[Bug]

- Fixed dislike button not in the proper place [#157][157]

[157]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/157

### v2.3.6

- Revert the twitter logo.
- Add "Hide community post" and "Hide chapter section" options.
- Fixed minor bugs.

### v2.3.5

- Add a "Hide Transcript button" option.
- The "Blue Check Mark" option was fixed.
- Remove the unnecessary "Dark Search Box," "Display Videos Count," and "Full Video Player" options.

### v2.3.4

- Revert filter bar on the search page [#108][108].
- Removed the "Sort by oldest" option.
- Fixed the tab bar's incorrect background on the channel page.

[108]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/108

### v2.3.3

[Bug]

- Fix the description has 2 "Subscribed" buttons [#132][132].

[132]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/126

### v2.3.2

[Feature]

- Remove necessary thing under description [#126][126].
- Add the option "No limit width" for channel page and search page.
- Add auto calculating video per row for channel page and search page.

![](https://i.imgur.com/uKYggIO.jpeg)

[126]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/126

### v2.3.1

[Feature]

- Add the option "No limit width" for those who have wide screens or don't want unused space. [#122][122] [#125][125]

[122]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/122
[125]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/125

[Bug]

- Fix hide shorts doesn't work on FireFox [#121][121].

[121]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/121

### v2.3.0

Happy Birth Day To Me 🎂💖

[Feature]

- Add option for customizing the shorts per row (I'm hoping I'm the first who done this feature 😂).
- Add "Old playlist overlay" option [#110][110].

[Bug]

- Fix hide shorts doesn't work on subscription page [#116][116].
- Fix thin line under toolbar [#113][113].

![image](https://github.com/sapondanaisriwan/sapondanaisriwan/assets/64634605/5b9908da-c87a-4fb3-a433-cd6be6528d1e)

[110]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/110
[113]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/113
[116]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/116

### v2.2.8

I'm broke and my PayPal account has been banned, so I'm unable to accept donations. [@Raiva](https://github.com/Raiva48) (x3) is to be greatly thanked for allowing me to use her premium account.

[Bug]

- Minor fix for old icons.

### v2.2.7

Since RYD doesn't care about us, the overlapping issue may still exist with this version.

- Fixed the old icons not working.
- The hashtags above the title is now displayed.

![image](https://github.com/sapondanaisriwan/AdashimaaTube/assets/64634605/3fa256d0-86ec-4d78-83d8-471358c1c6af)

### v2.2.6

I forgot 🥹

![gay scene](https://github.com/sapondanaisriwan/AdashimaaTube/assets/64634605/982acee6-652e-46e7-9e55-9bf3a00c79ac)

### v2.2.4 & v2.2.5

- Temporary fix for RYD (it may have the overlapping issue)

Before
![](https://i.imgur.com/JNWOqKc.png)
After
![](https://i.imgur.com/FNR0tIH.png)

### v2.2.3

[Feature]

- Added "Hide recommended videos under playlist" option.

[Bug]

- Fixed hide thanks and clip not working ([#73][73]).

[73]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/73

### v2.2.2

[Bug]

- Fixed roundness around search box.
- Fixed Subscribe, Join button and notification bell are misplaced, and left sidebar background color. ([#92][92]).

[92]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/92

Please stop update.

![](https://user-images.githubusercontent.com/64634605/236369579-1d37629f-4291-462a-85e8-1582b2d62504.png)

### v2.2.1

[Feature]

- Add Hide Donation.

[Bug]

- Fix live stream background color.
- [Fix live stream view count](https://github.com/sapondanaisriwan/AdashimaaTube/raw/master/Fix-view-count.user.js) (Optional).

### v2.2.0

Thank you so much to [@Raiva48](https://github.com/Raiva48) for letting me borrow her premium account 💖.

[Feature]

- Removed "Watch page full width" option (it's useless when scale size is at 100%).
- Custom videos per row is now supported on hashtag page.

[Bug]

- Fixed [#86][86] [#87][87] [#88][88]

[86]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/86
[87]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/87
[88]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/88

### v2.1.9

[Bug]

- Fixed [#80][80] [#82][82] [#83][83] [#84][84]

[80]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/80
[82]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/82
[83]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/83
[84]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/84

### v2.1.8

- In the subscription page is supported for customizing the number of videos per row (New UI changes).

Before
![before](https://i.imgur.com/b0rJlai.png)

After
![after](https://i.imgur.com/WNUx7fq.png)

### v2.1.7

- Fixed minor bugs.

### v2.1.6

[Bug]

- Fixed scroll bar is not appearing on Shorts ([#74][i74]).

[i74]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/74

### v2.1.5

[Feature]

- Add old search box option.

### v2.1.4

[Feature]

- Improve homepage layout fix.

Before
![Before](https://i.imgur.com/Ffd1ZFd.png)
After
![After](https://i.imgur.com/P8TXpZC.jpeg)

[Bug]

- Fixed ([#71][i71])

[i71]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/71

### v2.1.3

[Feature]

- Added Hide live chat option.
- Removed always show progress bar option.
- Renamed videos list to right side scrollbar.
- Improve Right side scrollbar?

### v2.1.2

[Feature]

- Switch to use regex.
- Change the error message.
- Added "Description expanded", "Watchpage full width" and "Always show progress bar" options

[Bug]

- Fixed ([#64][i64])

[i64]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/64

### v2.1.1

[Feature]

- Added Hide annotations.
- Added Hide right side videos.
- Removed custom font size.
- Removed custom the aspect ratio.
- Removed playlist grouping.
- Improved the homepage layout fix.

### v2.1.0

[Feature]

- Removed Hide watched videos feature (I think it's useless)

[Bugs]

- Fixed ([#58][i58])

[i58]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/58

### v2.0.9

[Feature]

- Full video player

![QA6CobNF0B](https://user-images.githubusercontent.com/64634605/225583419-31597b57-6b76-4f72-b5b0-738b6dd219a9.jpg)

- Custom aspect ratio (You can get the wider video)

https://user-images.githubusercontent.com/64634605/225583521-bf93757c-229e-44f2-8528-fd3233d987ac.mp4

### v2.0.8

I forgot to add in v2.0.7

[Feature]

- Added "Hide Watched Videos".

### v2.0.7

[Feature]

- Added "Old watchpage".

[Bugs]

- Fixed ([#48][i48]) ([#51][i51]) and ([#53][i53])

[i48]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/48
[i51]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/51
[i53]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/53

### v2.0.6

[Bugs]

- Fixed various bugs ([#44][i44]) ([#45][i45]) ([#46][i46]) ([#47][i47]) ([#49][i49]) ([#50][i50]).

[i44]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/44
[i45]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/45
[i46]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/46
[i47]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/47
[i49]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/49
[i50]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/50

### v2.0.5

[Feature]

- Add new feature "Homepage layout fix".

- "Video Appearance" is enabled by default.
- Use the YouTube-provided default margins.

### v2.0.4

[Bugs]

- Fixed a blank box appears on the homepage ([#41][i41]).
- Fixed layout breaks up whenever zoom out ([#42][i42]).

[i41]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/41
[i42]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/42

### v2.0.3

[Feature]

- Add new feature "Customize font size".

[Bugs]

- Fixed a blank box appears on the homepage ([#41][i41]).
- Fixed layout breaks up whenever zoom out ([#42][i42]).

[i41]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/41
[i42]: https://github.com/sapondanaisriwan/AdashimaaTube/issues/42

### v2.0.2

- Add new feature "Video Lists" (If you have better name please tell me)

https://user-images.githubusercontent.com/64634605/224102546-49501a5f-5dcf-435c-8ce6-78c456379bf3.mp4

- Fixed annoying bugs cause by custom radius feature.

### v2.0.1

- Just change message on the error page.
  ![](https://i.imgur.com/XKwSwxi.jpeg)

### v2.0.0

- Revert the channel page.

https://user-images.githubusercontent.com/64634605/223034955-5c2f9b8a-f976-4a7f-aee5-e73684dfe85f.mp4

- Fixed "Subscriptions In A Grid Layout" feature.

- Deals with browsers that don't support the CSS pseudo-class `:has`.
  ![firefox_oSq4Td4cme](https://user-images.githubusercontent.com/64634605/223033131-65d6bbf5-e115-4f23-b048-b9e72d8d0ef4.png)

### v1.9.9

- Restore "Hide Channel Handles" and "Subscriptions In A Grid Layout" features.
- Add Dislike text for french.

### v1.9.8

- You can now choose the language you want to display dislike text :) (You can request your language by opening an issue)

https://user-images.githubusercontent.com/64634605/222714853-61226f08-bbb9-40c5-8928-d0862d301416.mp4

- Youtube new UI update issues again (2)
- Restore some of the features I removed in v1.9.7 since someone might still find them helpful.

### v1.9.7

- Fixed Youtube new UI update issues :) (Not sure if it works in a different resolution)
  ![](https://i.imgur.com/bgUAL7F.png)
  ![](https://i.imgur.com/pPdzy9y.png)

- Add "Buttons Radius" features.
- Simplify the menu by removing "Rotate Videos", "Playlists Grouping", "Hide Channel Handles", "Sort by Oldest", "Thumbs colors", "Display Dislike Text" and "Dark Navigation Bar" features.
- Subscription in a grid layout is enabled by default.

### v1.9.6

- Add more spacing between watch page buttons (This took me a day to do this because pixel perfection is very hard for me)

### v1.9.5

- Fixed the overlapping elements issues
  ![before](https://user-images.githubusercontent.com/64634605/221420394-2df57914-8de3-4b9d-9351-edb0c91aa052.png)
  ![after](https://user-images.githubusercontent.com/64634605/221416635-8dba96f2-598f-4cf4-aebd-2130c6ebe7cb.png)

- Make AdashimaaTube compatible with [Local YouTube Downloader](https://greasyfork.org/en/scripts/369400) :)

### 1.9.4

- Add more the old icons.
- [Search results in a grid](https://www.youtube.com/watch?v=KSk-XABJ4sg) now allow you to customize the video for each row :)

### 1.9.3

- Fixed some bugs when the "Search Result In A Grid" option was turn on.
- Add the weirdest bug (duplicate video and channel)
  ![image](https://user-images.githubusercontent.com/64634605/221103287-6595586d-2abb-4f29-8c31-210555e35f10.png)

### v1.9.2

- Fixed some bugs.
  ![](https://user-images.githubusercontent.com/64634605/220792918-b7a36795-590e-4824-8766-487ad160812f.png)

### v1.9.1

- Added "Playlists grouping" option (Inspire by Youtube Redux).
  ![](https://i.imgur.com/Bgx6UHT.png)

- Added "Search result in a grid layout", "Channel grouping", "Hide Channel" and "Hide right sidebar(idk what name should I use)" options.
  ![](https://i.imgur.com/hmaa8jl.png)

- Removed the "Centered the search results" because Youtube fixed it.
- Remove border-radius while hovering the videos on the homepage.
- Made the "Channel search result in a grid layout" responsive.

### v1.9.0

- Fixed the "Display Dislike Text" feature.
- Remove the spacing for dislike count because RYN was fixed it :)

### v1.8.9

- Fixed the old icons
- Fix upside-down videos by adding a rotate feature.

### v1.8.8

- Revert back the old hashtag above the video title.

### v1.8.6

- Fixed remove parentheses.
- There are a maximum of 20 videos in the "Videos Per Row" feature.

### v1.8.5

- Removed channel handles on the search page.

- Fixed the a slight UI bug for premium users and thank you to [@Raiva48](https://github.com/Raiva48) for let me borrow her premium account.

![](https://i.imgur.com/0sDQbwC.png)
![](https://i.imgur.com/vxQ3ueu.png)

### v1.8.4

- Fix hide channel handles.
- Support YouTube Comment Translation Button thanks to [@linkwanngo](https://github.com/linkwanggo).

### v1.8.3

- Add option to display the video count.

![](https://i.imgur.com/dvbXi1W.png)

- Add option to hide the channel handle.
- Fixed some bugs(I forgot what i did)

### v1.8.2

- Remove parentheses and rounded element.

![](https://i.imgur.com/D5vfZ7w.png)

### v1.8.1

- Add option to display the "DISLIKE" text button for people who don't use Return Youtube Dislike.

![](https://i.imgur.com/WGn5REa.png)

### v1.8.0

- Fixed "Old playlists" and "Old blackground" (YOUTUBE PLEASE STOP UPDATING)

T-post 😎
![](https://i.imgur.com/OPqvkOE.jpeg)

### v1.7.9

- Bring back the "Colors Thumbs" option.
- Fixed Search results in a grid layout.

![](https://i.imgur.com/G3DNUvb.jpeg)

### v1.7.8

- Bring back the "Old Playlists" because some people combine Dark Reader, Dark Mode, Turn Off the Lights, and other styles or extensions to AdashimaaTube. Now you can choose whatever you want.
- Move down the video container a little bit.
- Make the profile channel bigger.
- Sort by button to uppercase.

![](https://i.imgur.com/A2OmyYD.png)

### v1.7.7

- Fixed display full title for videos.
- Change the color of "HD/2k/4k/8k".

![](https://i.imgur.com/G9Pmfeh.png)

### v1.7.6

- Fixed "Remove like animation" option.

![](https://i.imgur.com/RFDM3jN.png)

- Add "Old background" option.
  ![](https://i.imgur.com/MDX6W3C.jpeg)
  ![](https://i.imgur.com/ykdOnkU.jpeg)

- Move down the view count.
  ![](https://i.imgur.com/AUR1rDm.png)

- Make text appear in all-uppercase.

![](https://i.imgur.com/nU7ON7k.png)

### v1.7.5

- Add "Like and Dislike Colors" option.

### v1.7.4

- Remove "Restore old playlist" and "Custom Colors For Like/Dislike" (It made the menu setting being messy)

### v1.7.3

- Resolved a slow site issue caused by my mistake
- Remove "Custom colors for ratio bar"(It made the menu setting being messy and it's useless without Return Youtube Dislike)

### v1.7.2

- Add "Remove Like Animation" option.

![new bug](https://i.imgur.com/XINGCsZ.gif)

- Remove more border radius and shorts.
- Removes bell icon from the channel feed in subscription.
- Fixed the input text color for light theme users when you enable the "Restore Old Playlist" option.
  ![](https://i.imgur.com/lTokKrD.png)

- Fixed "Centered the search results".
  ![](https://i.imgur.com/RlInnzM.jpeg)

- Bring back "Blue Check Mark" and "Restore Old Playlist" because some people don't like the last 2 update.

### v1.7.1

- Remove more border radius.
- Remove "Hide Bell Icon"
- Revert back to the old subscribed button.
  ![](https://i.imgur.com/vy8ytLo.png)

- Add more the old icons and fixed the "Like" button.
  ![](https://i.imgur.com/uItY5oH.png)

### v1.7.0

- Add "Restore Old Icon"
- Remove "Blue Verified Badge" and "Restore Old Playlist" Options.
- Rename "Avatar Roundness" to "Profile Roundness".
- Fixed Profile is rounded while typing in the comment section.

### v1.6.9

- "Anti-Shorts" and "Centered the search results" are enabled by default.

### v1.6.8

- Add "Hide Bell Icon" options.
- Remove more border raidus.
- Bring back "custom colors for ratio bar" option.

![](https://i.imgur.com/kNbkSQ5.png)

- Change color of Subscribe button to red again 🤯.
  ![](https://i.imgur.com/EHrTOFC.png)

### v1.6.7

- Remove more border.
- Remove more shorts on Subscriptions.
- Fixed "Search results in a grid layout".
- Add "Subscriptions in a grid layout" options.

![](https://i.imgur.com/VfnoLdg.png)

### v1.6.6

- Add "Hide end cards" options.
- Rename "Restore old homepage" to "Hide Channel profile".
- Remove unloaded video preview from homepage.
- Move arrow icon to center on Shorts.

![](https://i.imgur.com/i2SN3KP.png)

### v1.6.5

- Fix duplicate video come from other channels.

![](https://user-images.githubusercontent.com/64634605/209620255-76bad9c4-138a-4f65-be52-7a89b019d331.gif)

- Remove more Shorts and borders.

### v1.6.4

- Remove "Custom Ratio bar"
- Add "Search Results In A Grid Layout" option
- Add "Number Of Videos Per Row" option

### v1.6.3

- Add "Sort by Oldest" option

### v1.6.2

- Renamed "Remove Shorts" to "Anti-Shorts"
- Add "Colorize Thumbs" option since Return Youtube Dislike broken

### v1.6.1

- "Watched Overlay" option is disabled by default.

### v1.6.0

- Add "Watched Overlay" Option
- Add "Blue Verified Badge"

### v1.5.9

- Fixed overlapping elements
  ![](https://user-images.githubusercontent.com/64634605/208242399-fb6c4ece-4648-4b2d-8b05-3f336f5ec7d1.png)
- Add some css working with RYD

### v1.5.8

- Remove more Shorts
- Change color of Subscribe/Unsubscribe button again (9999th)
  ![](https://i.imgur.com/TKGxpHo.png)
- Remove the blank video thumbnail is an advertisement video that was deleted by an AdBlock extension, such as uBlock Origin, AdBlock, Adblock Plus, and others
  ![](https://i.imgur.com/Y8uUJxM.jpeg)

### v1.5.7

- Resolved a slow site issue caused by the "remove shorts" option 🥲

### v1.5.6

- Add some CSS (I'm not sure what I did.)

### v1.5.5

- Add "Hide Save button" option
- Add "Avatar Roundness" option
- Add "Remove Game Section" option (Enabled by default)
- Add "Remove Music Section"option
- Add "Dark Navigation Bar" option (Enabled by default)
- Add "Dark Search Box" option
- Add "Dark Scroll Bar" option (Enabled by default)
- Renamed "Remove Text on Buttons" to "Hide Text Buttons"

### v1.5.4

- Fixed hiding buttons options for users of languages other than English (Not supported on Firefox and Brave browser)

### v1.5.3

- Fixed Join button(Youtube please stop updating. I'm tired)

![](https://i.imgur.com/EBjHWxE.png)

### v1.5.2

- Remove more border
- The Community tap's share button has been fixed

### v1.5.1

- Add "Dark Davbar/Search box"

### v1.5.0

- Add dark search box
- Remove "Dark navigator bars"

### v1.4.9

- Fixed the issue from v1.4.8
  ![](https://i.imgur.com/2bnl4mP.png)

### v1.4.8

- Remove some of the border
- Change color of Subscribe/Unsubscribe and Join buttons for users of languages other than English
  ![](https://i.imgur.com/ImyDFNE.png)
- Add more bugs 🤡
  ![](https://i.imgur.com/dPOlLIB.png)
  Please let me know if you figure out how to change the color of the Sub/Unsub buttons on the channel page without affected the other page

### v1.4.7

- Remove some shorts video on homepage
- Fixed live chat border

### v1.4.6

- Add "Remove Shorts" Option

### v1.4.5

- Rename "Remove Chips" to "Remove Taps"
- Add color to post button
- Fixed something that was broken(i forgot it)

### v1.4.4

- Fixed Subscribe button Inprivate browsing

### v1.4.3

- Fixed "Increase video per row" on channel page

### v1.4.2

- Fixed watchpage
  ![](https://i.imgur.com/hXXjG4l.png)

### v1.4.1

- Fixed color of subscribe button
- Fixed restore old homepage/playlist

### v1.4.0

- Add "Custom Homepage" option
- Add "Restore old homepage"
- Rename "Revert playlist" to "Restore old playlist"

### v1.3.9

- Add "Animations" option
- Remove "Increase font size" option because it cause many bugs

### v1.3.8

- Fixed unloaded videos per row when refresh the homepage.
- Add "Revert Playlist" option.
- Remove "Remove Background Playlist" option.
- "Display Full Title For Video" option is disabled by default.
- "Number Of Videos Per Row" option is set to 5 by default.

### v1.3.7

- Change "Youtube - Old Layout" to "AdashimaaTube".

### v1.3.6

- Add some CSS.

### v1.3.5

- Fixed Display full title for videos.
- Add option "Border radius" now you can cumtomize.

### v1.3.4

- Renamed "Custom Like color" to "Like Button Color".
- Renamed "Custom Dislike color" to "Dislike Button Color".
- Separate, custom colors for the like/dislike buttons.
- Separate, custom colors for the like/dislike ratio bar.

### v1.3.3

- Add "Number Of Videos Per Row" option.

### v1.3.2

- Add option to display the ratio bar(Beta).
- Renamed option "Align the search result to center" to "Centered the search result".

### v1.3.1

- Fixed Like/Dislike on Shotrs.

### v1.3.0

- Fixed Subscribe button
- Fixed reply button for users of the Light theme at comments section.
- Fixed "Custom Like/Dislike Color" on Shots.

### v1.2.9

- Fixed aligh the search center results.
- Remove border button at the end of the video.

### v1.2.8

- "Remove Chips" option is disabled by default.
- Customize the color of the like/dislike button work in the comments section.
- Remove border while hover video preview.
- Remove border around setting button(gear).
- Remove border around miniplayer.

### v1.2.7

- Add "Remove Chips" button.
- Add "Align the search results to center" button.

### v1.2.6

Fixed Subscribe button red on channels page, Add some CSS.

### v1.2.5

- Add "Remove Text On Buttons" button.
- Add "Hide Share Button" button.
- Add "Display Video Full Title" button beacause previos version it broke home page.
- Removed "Old Playlists" beacause it useless.
- Fixed comments section again(third time 😂).

### v1.2.4

Removed the previous update and removed spacing around like/dislike/reply buttons.

### v1.2.3

Center the search results. 🫤

### v1.2.2

Someone sent me an email to revert the comment like/dislike buttons.

### v1.2.1

- The Join button is back.
- The Reply button is back.
- Remove border around Top chat replay.
- When you refresh the page, remove border around the unloaded video thumbnails.
- You can customize the color of the like/dislike button.

### v1.2.0

- Add "Dark Navigation Bars" button.
- Add "Old Playlists beta" button.
- Removed borders everything I found.

### v1.1.9

Add some CSS.

### v1.1.8

- Removed "For light theme user" button.
- Removed border around live chat and unloaded thumbnail.
- Rename "Old playlist" to "Remove background playlist".

### v1.1.5

- The video title was fixed to display the complete title.
- Uppercase the text below the video.
- A list of numbers is shown in front of each video in the playlist.

### v1.1.3

- A button to solve lots of issues for users of the Light theme.
- A button that allows you to show or hide the download, clip, and thank you buttons.
- A button to restore the old youtube playlist.
- Remove border around search box.

### v1.1.2

Solved subscribe button on shorts/Added some css.

### v1.1.1

Added some css.

### v1.1.0

Removed spacing between icons/Sheesh 🥶🥶.

### v1.0.9

Bring Square Thumbnail back.

### v1.0.8

Solved search bar/added some css.

### v1.0.7

Removed Square Thumbnail(I prefer the rounded).

### v1.0.6

Added Square Thumbnail.
