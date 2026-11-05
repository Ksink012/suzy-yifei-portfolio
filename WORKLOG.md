# PortfolioWeb 工作记录

## 2026-11-03

- 来源：YifeiL1122/PortfolioWeb，main 初始 Vite + React 模板。
- 用户方向：设计 + 技术综合作品集。
- 内容依据：GitHub 中 clientproject、DuckReader、Duckcup 的 README；不将计划功能写成已验证成果。
- 用户补充 Ksink012/Portfolio，要求结合两个仓库；以旧站的 Suzy Yifei Liu 名称及设计作品图片，与新账号的技术项目整合。
- 旧站项目说明多为 Lorem ipsum；仅依据标题、原作图片与真实 README 整理简介，不杜撰背景、指标、客户或本人职责。
- 分歧统一记录于 F:\WORKspace\agent_disagreements.md；本次暂无新分歧。

## Combined portfolio direction
- Combine YifeiL1122/PortfolioWeb with Ksink012/Portfolio.
- Display name: Suzy Yifei Liu, confirmed by the old portfolio.
- 13 visual projects from the design archive, plus LUCA BUBU, DuckReader and Duckcup from the newer GitHub account.
- Original images are preserved in their source repository; web copies are resized and encoded as WebP, with asset-provenance.json recording paths.
- The old project pages contain placeholder prose. New descriptions are limited to titles and observable media; no invented outcomes or client claims.
- Current GitHub account email is used for the contact link; old Instagram handle is preserved.

## Verification
- Vite production build passed.
- Browser: 13 design projects and 3 technical projects verified.
- Gallery next image and Escape close passed.
- English and Chinese switching passed.
- Responsive layouts checked at 390 and 1440 px, with no horizontal overflow.
- No broken loaded images or browser console errors observed.
- Site is owner-private by default; publication does not open public access.

## 2026-11-03 Interactive pixel entrance
- Added a real WebGL voxel sculpture using the existing OGL dependency.
- Low-resolution framebuffer, nearest-neighbor pixels, and quantized face lighting create the 8-bit style.
- Pointer and keyboard rotation; expand/reassemble and pause/play controls.
- Native upward scrolling brings the existing portfolio over the entrance; vertical touch scrolling remains enabled.
- Removed the star from the name mark.
- Browser verified at 1440 and 390 px: rendering, controls, scroll transition, no horizontal overflow, and no WebGL errors.
- Reduced-motion preference disables autonomous movement; rendering pauses when the entrance is off screen or the document is hidden.

## 2026-11-03 Monochrome particle entrance
- User requested pure black and white with particle effects.
- Removed hue from the entrance palette, lighting, controls and fallback.
- Added orbital pixel particles, pointer repulsion, click bursts, and expansion response.
- Particle motion shares the pause control and reduced-motion preference.
- Desktop Chrome verified: black backdrop, grayscale object and visible particle field, expand/reassemble controls, no browser console errors. Screenshot had zero pixels with visible chroma (channel spread above 12).

## 2026-11-03 Project-first homepage
- User confirmed T-Mobile was a student-team collaboration with T-Mobile; their role was UI/UX and user-flow mapping.
- Prioritized T-Mobile as the first featured case, followed by the three existing interactive projects and a secondary visual archive.
- Added original-prototype screenshots captured from TADTBD/ad-generator-simple.html with demonstration copy.
- Referenced TADTBD and TADRANKING as team-project implementations; no sole-authorship or unverified outcome claims.
- Added CONTENT_NEEDED.md listing original design artifacts, timeline, team details, and results/demo materials still needed.
- Verified the project-first ordering, T-Mobile case facts, two source links, project modal and Escape return, all 13 archived works through filtering, Chinese localization, and 390 px viewport without horizontal overflow. Browser console had no errors.

## 2026-11-03 Full T-Mobile project record
- Read supplied Feishu tracking document and original FigJam; reviewed final integrated prototype homepage and interface assets.
- Updated role with documented Bidding UX & Merchant Dashboard ownership and Fall 2025 - Winter 2026 timeline.
- Added four-stage timeline, six-step service flow, six original images with bilingual captions, final prototype and demo links.
- Excluded test credentials, planned sample sizes and unverified commercial metrics. Dashboard values explicitly identified as prototype data.
- Recorded source provenance in T_MOBILE_CASE_SOURCES.md and refreshed CONTENT_NEEDED.md.
- Browser verified Chinese and English, six-image gallery/captions, four source links, Escape close, 390 px single-column responsive flow without page overflow, and no console errors.

## 2026-11-05 Final poster and system-first presentation
- Recovered actual Winter Week 10 Poster final: From Router to Revenue (651 x 758).
- Replaced featured UI screenshot with full uncropped project poster; gallery opens on poster, dashboard is last.
- Added system composition summary before gallery; restored homepage role to UI/UX and user-flow mapping.
- Preserved monochrome homepage treatment and original poster colors in detail view.
- Verified browser: poster is first, dashboard last, six system modules, no console errors; 390 px poster keeps original aspect ratio without horizontal overflow; Chinese switch and Escape close pass.

## 2026-11-05 Restore poster colors
- Removed inherited grayscale from the featured final project poster. Original magenta artwork remains intact; entrance and surrounding UI retain their existing palette.

## 2026-11-05 Layered T-Mobile scrolling story
- Replaced framed poster feature with full-width scroll-driven composition using Motion motion values.
- Native SVG clipping separates the original gateway, city artwork and offer into individual layers without recreating source artwork. Title, orbit, device and offer have distinct scroll trajectories.
- First phase introduces the project; the gateway moves aside before the connected-service flow appears. Full original poster remains in case details.
- Preserved magenta, black-and-white entrance and other portfolio sections. Reduced-motion preference presents a static expanded layout. No wheel capture or scroll hijacking.
- Browser tested desktop and 390 px through start, middle and service phases; adjusted timing to avoid text over gateway and removed city crop borders.
- Final browser checks: no console errors or page overflow; case CTA opens original full-color poster, Escape returns, English content switches correctly.

## 2026-11-05 Research-led portfolio refinement
- Researched first-party Dennis Snellenberg, Rauno Freiberg and Lusion sites before implementation. Evidence, visual-loading limitations, audit and implementation decisions are recorded in DESIGN_RESEARCH.md.
- Replaced generic hero copy with personal-name typography and a concise description of actual work. Retained existing wordmark and navigation labels.
- Enlarged original Alphabet, Keyboard and Silken Fetters assets into distinct editorial compositions; preserved all 13 works in expanded archive.
- Replaced three equal technical cards with a compact experiment index, preserving descriptions, detail views and source URLs.
- Shortened T-Mobile scroll duration while retaining gateway/city/offer layers and original magenta. Full poster remains in case details.
- Simplified about/contact content and shared typography, spacing, neutrals and metadata. Removed hidden-on-entry section behavior. Kept static content readable without an animation reveal.
- Browser checks passed at desktop and 390 px: archive expands to 13, visual filter hides code index, all three technical source URLs match, T-Mobile opens original poster with four source links, gallery advances, Escape closes, language changes and email URL are correct, no page overflow or console errors observed.
- Preflight: native CSS + existing React/Motion/OGL stack, no new design-system mix, stock imagery, fabricated screens or metrics. Existing user-requested dark entrance and T-Mobile accent/story are preserved exceptions to generic palette guidance.

## 2026-11-05 Four connected portfolio interactions
- User approved all four concepts: pixel-to-project navigation, an advertising journey, medium-specific visual interactions, and final/process perspectives.
- The OGL sculpture morphs into gateway, open-page and letterform voxel targets as scrolling progresses. Three large keyboard-accessible anchor targets link to systems, visual work and code. Manual navigation toggle and original rotation/explode/pause controls remain.
- CampaignJourney animates one demonstration ad through merchant, review, gateway and customer stages; supports automatic playback, pause, step selection, replay and saving a demo offer. It submits no advertising and makes no commercial claims.
- Alphabet supports animated page turns and swipe; Silken Fetters unfolds original spreads; Keyboard provides a 2.5x detail lens with pointer, arrow-key and slider control. Original image files are unchanged.
- T-Mobile detail supports final/process tabs with keyboard navigation. Process view uses the original team FigJam crop, documented timeline and confirmed responsibilities. No fictional research, before/after evidence or solo ownership claims were added.
- Browser checks: manual and scroll-triggered voxel morph, visual anchor navigation, all book page counts and next-page changes, spread open/close, lens movement without changing photos, four process stages, three documented design questions, final poster retained, tab arrow navigation, full automatic ad progression, pause/replay/manual selection, demo saving and no console errors.
- At actual 390px in the in-app preview: two-column journey, single-column process, book controls, photo lens and no horizontal overflow were verified. Chrome extension viewport changes did not affect the intended tab, so portable mobile QA used the in-app preview. Temporary viewport overrides were reset.
