# Changelog

All notable changes to the **Haticons** project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.7] - 2026-12-29

### Added

- **Tree-Shaking Hint (`sideEffects: false`)**: Added `"sideEffects": false` to `package.json` for more aggressive bundler tree-shaking (Vite, Rollup, Webpack).
- **Multi-Framework Snippets & Normalized Search in `haticons-mcp`**: Expanded `get_icon` `usage` output to include `dynamicReact`, `svelte`, `solid`, `angular`, `wc`, and `reactNative` import snippets, and added space/hyphen/underscore-normalized matching to `search_icons` (e.g., `"qr code"` matches `qr-code` / `qrcode`).
- **CLI Icon Validator (`haticons validate`)**: Added `npx haticons validate --src=./src [--json]` in `bin/haticons.js` to scan projects for `hi-*` classes and `<Haticon name="..." />` usages against `dist/data/ai-index.json`, with typo suggestions and CI-friendly JSON output, and updated `haticons list` to display the version from `package.json`.
- **CLI MCP Setup Helper (`haticons init-mcp`)**: Added `npx haticons init-mcp` to print ready-to-use `haticons-mcp` configuration JSON for Claude Desktop, Cursor, VS Code, and Windsurf.
- **Release Verification Smoke Tests (Suite 9)**: Added CLI (`init-mcp`, `validate --json`) and MCP entrypoint smoke tests to `scripts/verify-release.js` (`57/57` checks).

### Fixed

- **Case-Insensitive Barrel Exports (`HiQrcode` / `HiQrCode`)**: Updated `scripts/generate-packages.js` to map component filenames case-insensitively when generating React and Vue barrel files (`index.js`, `index.mjs`, `index.d.ts`), preventing `MISSING_EXPORT` errors on Windows/macOS filesystems.

## [1.0.6] - 2026-12-28

### Added

- **Zero-Dependency MCP Server (`haticons-mcp`)**: Added `bin/haticons-mcp.js` (registered in `package.json` `bin`) backed exclusively by `dist/data/ai-index.json` (no SVG path geometry) to prevent icon hallucination and context bloat. Exposes `search_icons`, `get_icon`, `list_categories`, `list_icons_in_category`, and `get_utilities`.
- **TypeScript Declaration for Paths Data**: Emitted `dist/data/paths.d.ts` during the build for full TypeScript support when consuming path geometry data.

### Fixed

- **50 Realigned, Rescaled & Normalized Vector Icons**: Re-centered on the font em-square (`512, 448`) and normalized scale for undersized and overflowing glyphs in `code/assets/fonts/haticons.svg`, then recompiled all webfonts (`ttf`, `eot`, `woff`, `woff2`) and generated SVGs:
  - **Re-centered & scaled up**: `moon`, `svelte`, `n8n`, `grip-horizontal`, `more-horizontal`, `history`, `close`, `quote`, `skip-back`, `skip-forward`, `volume-mute`, `highlighter`, `drizzle`.
  - **Re-centered**: `eraser`, `wifi`, `bookmark`, `bookmark-o`, `paperclip`, `truck`, `trending-down`, `cohere`.
  - **Scaled down / re-centered to prevent clipping**: `fire`, `phone`, `cat-paw`, `tumblr`, `paint-bucket`, `attachment1`, `tinder-icon`, `bean-bag`, `chart`, `turn-left`, `turn-right`, `volume-up`, `doctor`, `google-plus`, `google`, `spades`, `suru`, `plugin`, `mailchimp`, `mailru`, `bitcoin`, `tux`, `firefox`, `tooth`, `digitalocean`, `eventbrite`, `inkscape`, `internetexplorer`, `laravelhorizon`.

## [1.0.5] - 2026-12-27

### Added

- **106 New Icons (`\f249`–`\f2b2`)**: Added 106 missing icons across Core UI & Controls, Developer & DevOps, Security & Auth, Commerce & Finance, Files & Media, and Modern Tech & AI Brands, bringing the total to **769 unique icons** and **104 aliases**.
- **AI Compliance Assets**: Added `scripts/generate-ai.js` (integrated into `npm run build`) to automatically generate `dist/data/ai-index.json`, `llms.txt`, and `llms-full.txt`, plus universal IDE instructions (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules/haticons.mdc`, `.github/copilot-instructions.md`, `.windsurfrules`).

## [1.0.4] - 2026-12-20

### Added

- **10 Dashboard, Analytics & Layout Icons (`\f23d`–`\f246`)**: Added `dashboard`, `dashboard-grid`, `analytics`, `gauge`, `sidebar-left`, `layout-panels`, `activity`, `trending-up`, `trending-down`, and `widgets` under the `interface` category (`651` → `661` unique icons).
- **Opera & Brave Browser Icons (`\f247`–`\f248`)**: Added `opera` (`hi-opera`, `\f247`) and `brave` (`hi-brave`, `\f248`) vector icons under the `brands` category, bringing the total to **663 unique icons** and **104 aliases**.
- **Webfont & Bundle Size Updates**: Recompiled and committed updated webfont assets (`haticons.woff2`, `haticons.woff`, `haticons.ttf`, `haticons.eot`, `haticons.svg`) and refreshed `BUNDLE_SIZE.md` metrics.

### Changed

- **Safari Categorization**: Moved the existing `safari` (`hi-safari`, `\f23c`) icon from `interface` to the `brands` category alongside `chrome`, `firefox`, and `edge` (`brands`: `316` icons, `interface`: `159` icons).
- **Documentation, Website & Release Manifests**: Updated version references from `1.0.3` to `1.0.4` across `package.json`, `README.md`, `PROVENANCE.md`, `code/changelogs.html`, `code/tutorial.html`, `scripts/bundle-size.js`, `scripts/generate-legal.js`, and `scripts/verify-release.js` (`53/53` checks passing), and regenerated all site pages, CSS/SCSS/LESS bundles, and multi-platform packages (React, Vue, Svelte, SolidJS, Angular, Web Components, React Native, Flutter/Dart, Iconify JSON).

## [1.0.3] - 2026-12-12

### Added

- **`login` Icon (`hi-login`, alias `signin`)**: Added the `login` vector icon (`\f1eb`) under the `interface` category, matching the `logout` icon style, bringing the total to 570 icons and 104 aliases.
- **81 New UI, Media, Editor, Commerce, Device, Navigation, Time & Brand Icons**: Added 81 missing icons (`\f1ec`–`\f23c`) across 8 categories (e.g., `sliders`, `more-vertical`, `more-horizontal`, `save`, `cut`, `eye-off`, `bell-off`, `paperclip`, `fast-forward`, `rewind`, `headphones`, `send`, `comment`, `bold`, `italic`, `underline`, `strikethrough`, `qr-code`, `barcode`, `truck`, `package`, `laptop`, `desktop`, `tablet`, `smartphone`, `stopwatch`, `timer`, `youtube`, `linux`, `safari`, `x`), bringing the total to **651 unique icons** and **104 aliases**.
- **Website Accessibility**: Added `aria-label` attributes to all form fields (`<input>`, `<select>`, `<textarea>`) across all website pages and generator templates.

## [1.0.2] - 2026-11-05

### Added

- **Rotation, Flip & Utility Transform Classes**: Added rotation helpers (`.hi-rotate-90`, `.hi-rotate-180`, `.hi-rotate-270`), directional flipping utilities (`.hi-flip-horizontal`, `.hi-flip-vertical`), and micro sizing modifier (`.hi-xs`) across LESS, SCSS, and compiled CSS bundles.
- **High-Frequency Icon & Brand Canonical Aliases (103 Total Aliases)**:
  - **Frameworks & Languages**: `vue` (`vue-js`), `js` (`javascript`), `ts` (`typescript`), `py` (`python`), `rb` (`ruby`), `vscode` / `vs-code` (`visualstudiocode`), `azure` (`azurepipelines`), `vlc` (`vlcmediaplayer`), `ie` / `internet-explorer` (`internetexplorer`), `playstation` (`play-station`), `youtube` (`youtube-play`), and `gdrive` / `google-drive` (`drive`).
  - **UI Actions & Common Objects**: `email` (`envelope`), `send` (`paper-plane`), `notification` (`bell`), `trash-can` / `delete` / `remove` (`trash`), `card` / `creditcard` (`credit-card`), `find` (`search`), `times` / `x-mark` (`close`), `check-mark` / `checkmark` (`check`), `star-outline` (`star-o`), `warning-circle` (`warning-o`), `info-circle` (`info`), and `help-circle` (`question-circle`).
- **75 New Icons Across 8 Categories (Total 569 Icons)**: Expanded library from 494 to 569 vector icons (+75 icons across categories):
  - **20 AI & Developer Brand Icons**:
    - **Cursor** (`hi-cursor`, alias `cusror`): Cursor AI code editor icon.
    - **Trae** (`hi-trae`): Trae adaptive AI IDE by ByteDance icon.
    - **Antigravity** (`hi-antigravity`, aliases `antogravity`, `google-antigravity`, `googleantigravity`, `agy`): Google Antigravity agentic coding platform icon.
    - **Boodoo** (`hi-boodoo`, aliases `boodooframework`, `boodoo-framework`): Boodoo Design Framework official emblem (https://boodooframework.com/).
    - **Windsurf** (`hi-windsurf`, aliases `codeium`, `codeium-windsurf`): Codeium Windsurf AI IDE icon.
    - **Claude** (`hi-claude`, aliases `claude-ai`, `claudecode`): Anthropic Claude AI starburst emblem.
    - **Copilot** (`hi-copilot`, aliases `github-copilot`, `githubcopilot`): GitHub Copilot developer icon.
    - **DeepSeek** (`hi-deepseek`, alias `deepseek-ai`): DeepSeek AI icon.
    - **Ollama** (`hi-ollama`): Ollama local AI platform icon.
    - **Perplexity** (`hi-perplexity`, alias `perplexity-ai`): Perplexity AI search icon.
    - **Mistral** (`hi-mistral`, alias `mistral-ai`): Mistral AI pixel cat emblem.
    - **Groq** (`hi-groq`): Groq LPU high-speed AI inference icon.
    - **Replit** (`hi-replit`): Replit development environment icon.
    - **Hugging Face** (`hi-huggingface`, aliases `hugging-face`, `hf`): Hugging Face open-source AI icon.
    - **v0** (`hi-v0`, alias `v0-dev`): Vercel v0 generative UI platform icon.
    - **LangChain** (`hi-langchain`): LangChain AI orchestration framework icon.
    - **Astro** (`hi-astro`): Astro web framework icon.
    - **Prisma** (`hi-prisma`): Prisma modern ORM icon.
    - **Resend** (`hi-resend`): Resend modern email API icon.
    - **shadcn/ui** (`hi-shadcn`, aliases `shadcn-ui`, `shadcnui`): shadcn/ui UI component library icon.
    - **Gemini Enhancements** (`hi-gemini`, aliases `google-gemini`, `googlegemini`): Added canonical aliases for Google Gemini.
  - **Modern Brands, AI & Tech Stacks (36 icons)**: Added `react`, `x-twitter` (`x`, `twitter-x`), `threads`, `discord`, `telegram`, `bluesky`, `openai` (`chatgpt`), `anthropic` (`claude`), `gemini`, `figma`, `canva`, `notion`, `linear`, `supabase`, `firebase`, `vercel`, `nextjs` (`next-js`), `tailwind` (`tailwindcss`), `svelte`, `bun`, `docker`, `kubernetes` (`k8s`), `stripe`, `zoom`, `signal`, `pinterest`, `patreon`, `postman`, `google-cloud` (`gcp`), `pnpm`, `vite`, `graphql`, `postgresql` (`postgres`), `mongodb` (`mongo`), `redis`, and `golang` (`go`).
  - **Essential Media Controls**: Added `pause` and `stop` to complete the multimedia player set alongside `play`.
  - **Modern UI & Theme Controls**: Added `moon` (`dark-mode` alias) for night/dark theme switchers, `sparkles` (`ai`, `magic` aliases) for AI enhancements, `bolt` (`lightning`), and `globe` (`web`).
  - **Developer, System & Hardware**: Added `code`, `terminal`, `database`, `cpu`, and `wifi`.
  - **Security & Commerce**: Added `shield`, `shield-check`, and `qrcode` (`qr-code`).
  - **Workflow & Productivity**: Added `copy` (clipboard companion to `paste`), `external-link`, `filter`, `history`, and `spinner` (`loading`).
- **Asset Provenance & Intellectual Property Manifest (`PROVENANCE.md`)**:
  - Published comprehensive 3-tier IP manifest documenting all 14 categories, authorships, and commercial redistribution rights.
  - Added **Font & Asset Embedding Exception** to `LICENSE`, guaranteeing that embedding Haticons webfonts, SVGs, or components in commercial and proprietary software does not subject the host application to GPL copyleft.
  - Formulated clear Nominative Fair Use and Trademark Guidelines for all 313 brand logos.
- **Dynamic `<Haticon />` Component for React & Vue 3**:
  - Introduced generic `<Haticon name="search" size={24} />` component for both `haticons/react` and `haticons/vue` with full TypeScript definitions and alias resolution.
  - Enhanced `HaticonsResolver` (`haticons/resolver`) with `{ framework: 'vue' | 'react' }` support for automated bundler component imports.
- **Cross-Platform Support Matrix**:
  - Documented first-class integration paths and code examples for Web, React, Vue, React Native (`react-native-svg`), iOS (SwiftUI/UIKit), Android (Compose/XML), Flutter, and Desktop.
- **Automated Production Quality Gate & Testing**:
  - Added `scripts/verify-release.js` test suite verifying all 569 icons, aliases, CSS font path resolution, CJS/ESM modules, framework components, and npm tarball contents.
  - Added automated bundle size benchmarking (`scripts/bundle-size.js` and `BUNDLE_SIZE.md`).

### Fixed

- **Category CSS Font Path Resolution**: Corrected relative font URL path (`../../fonts/`) in all standalone category stylesheets (`dist/css/categories/*.css`), ensuring webfonts resolve correctly from category entry points.
- **Category & Core Font Exception Alignment**: Clean build pipeline ensuring all 14 modular stylesheets share core font rules seamlessly without duplication.
- **Updated Bundle Sizes & Benchmarks**: Synchronized latest Brotli and Gzip size metrics reflecting core transforms and canonical alias footprint across full webfont (100.24 KB raw) and minified CSS (75.40 KB raw, 12.16 KB gzip, 8.97 KB brotli).
- **Release Synchronization**: Synchronized package version (1.0.2), README, CDN snippets, changelogs, and website documentation into lockstep.

---

## [1.0.1] - 2026-10-28

### Added

- **Full LESS Support**: Added complete modular LESS preprocessor sources under `less/`, including `variables.less`, `core.less`, 14 category files (`less/categories/*.less`), and bundle entry `haticons.less`.
- **Package Exports for LESS**: Configured package entry `"less": "less/haticons.less"` and `./less/*` exports mapping in `package.json`.
- **Official CLI Tool**: Introduced `haticons` command-line utility (`bin/haticons.js` / `npx haticons`) for searching icons, category exploration, metadata inspection, and SVG extraction.
- **React & Vue 3 Component Packages**: Generated first-class framework component packages (`haticons/react` and `haticons/vue`) with full TypeScript declarations (`index.d.ts`), ESM, and CommonJS support.
- **Auto-Import Bundler Resolver**: Added `haticons/resolver` for automatic on-demand component loading with `unplugin-vue-components`, Vite, and Webpack.
- **Style Variant Addon Classes**: Added style variant suffixes and helper classes (`.hi-*-fill` / `.hi-fill`, `.hi-*-outline` / `.hi-outline`, `.hi-*-sharp` / `.hi-sharp`) for solid, outline, and sharp icon variants.
- **Built-in Sizing & Animation Modifiers**: Added size multiplier classes (`.hi-xs`, `.hi-sm`, `.hi-md`, `.hi-lg`, `.hi-xl`, `.hi-2x`, `.hi-3x`, `.hi-4x`, `.hi-5x`), animation utilities (`.hi-spin`, `.hi-pulse`), rotation & flip transforms (`.hi-rotate-*`, `.hi-flip-*`), and fixed-width alignment (`.hi-fw`).
- **Comprehensive Documentation & Reference Suite**:
  - Added dedicated **Icon Reference Catalog** (`reference.html`) featuring real-time search, SVG preview modals, and category index navigation.
  - Added **In-Depth Tutorial & Integration Guide** (`tutorial.html`) covering React, Vue, Sass, LESS, Vanilla CSS, CDN, and SVG sprites.
  - Added dedicated **Changelogs Timeline** (`changelogs.html`).
  - Added official legal pages: **Terms of Use** (`terms.html`), **Privacy Policy** (`privacy.html`), and **License** (`license.html`).
- **Server Caching & Security**: Added Apache `.htaccess` server configuration featuring Gzip/Brotli compression, Webfont CORS headers (`Access-Control-Allow-Origin: *`), and browser cache headers.

### Fixed

- **Clean Build Output**: Silenced Dart Sass `@import` deprecation warnings during standalone and category bundle compilation pipelines (`scripts/compiler.js`).
- **CDN Version References**: Updated documentation and interactive snippets to reference version 1.0.1.

---

## [1.0.0] - 2026-10-27

### Added

- **Official npm Package Publishing**: Published as [`haticons`](https://www.npmjs.com/package/haticons) with full TypeScript type definitions (`index.d.ts`), CJS (`index.js`), and ESM (`index.mjs`) module entry points.
- **Tree-Shakable Icon Components & Vector SVGs**: Individual JavaScript and ESM icon modules generated in `dist/icons/` and standalone SVG assets in `dist/svg/`.
- **14 Granular Icon Categories**: Grouped all 494 icons into focused collections:
  - `brands` (257 icons)
  - `interface` (87 icons)
  - `feedback` (20 icons)
  - `commerce` (17 icons)
  - `editor` (17 icons)
  - `directional` (16 icons)
  - `files` (14 icons)
  - `media` (13 icons)
  - `communication` (11 icons)
  - `devices` (10 icons)
  - `users` (9 icons)
  - `navigation` (9 icons)
  - `security` (8 icons)
  - `time` (6 icons)
- **Modular CSS & SCSS Architecture**:
  - Independent category stylesheets (e.g. `dist/css/categories/commerce.min.css`) bundling core font-face and icons.
  - Zero-waste glyph-only styles (`commerce-only.min.css`) designed to accompany `core.min.css`.
  - Full SCSS source files and mixins in `scss/` and `scss/categories/`.
- **Programmatic Query API**: Helper methods `getIcon(className)` and `getByCategory(categoryName)` to query icon definitions and unicode glyph points dynamically.
- **Modern Documentation & Web Application**:
  - High-performance multi-page documentation website deployed with dedicated pages:
    - **[Homepage](https://haticons.com/)** (`index.html`): Hero quickstart, CDN & npm installation pill, and 2-minute starter tutorial.
    - **[Interactive Cheat Sheet](https://haticons.com/cheatsheet.html)** (`cheatsheet.html`): Dedicated searchable cheatsheet featuring live keyword filtering across 494 icons, category tabs, and interactive detail modals.
    - **[Icon Reference Catalog](https://haticons.com/reference.html)** (`reference.html`): Categorized list of all 14 icon groups with click-to-copy HTML classes, CSS Unicode codepoints, and sticky sidebar navigation.
    - **[Tutorial & Integration Guide](https://haticons.com/tutorial.html)** (`tutorial.html`): Real-world examples with boodoo UI, Vanilla CSS, Sass customization, React, Vue, and standalone SVG imports.
    - **[Changelogs](https://haticons.com/changelogs.html)** (`changelogs.html`): Detailed timeline and release notes.
  - Integrated [boodoo CSS Framework](https://www.boodooframework.com/) design system tokens, responsive navigation, search modals, and toasts.
  - Interactive theme switcher supporting System, Light, and Dark modes.
  - Automated link validation and sitemap indexation (`sitemap.xml`, `llms.txt`).
- **Governance & Open Source Identity**: Established repository licensing under GNU General Public License v3.0, maintained by **[PebbleBenders](https://pebblebenders.com/)**.

---

## [0.9.0] - Historical Legacy

### Added

- Initial webfont generator for Haticons icon suite.
- Monolithic `haticons.css` stylesheet and basic webfont bundles (`.eot`, `.woff`, `.ttf`, `.svg`).
- Single-page PHP cheatsheet previewer.
