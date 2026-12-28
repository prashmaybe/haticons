# Haticons

<p align="center">
  <img src="code/assets/images/favicon.png" alt="Haticons Logo" width="64" height="64" />
</p>

<p align="center">
  <strong>A set of beautifully crafted, lightweight, modular Webfont and SVG Icons.</strong><br>
  An open-source project by <strong><a href="https://pebblebenders.com/">PebbleBenders</a></strong>.<br>
  Inspired by <em>Ionicons</em>, <em>FontAwesome</em>, and <em>Glyphicons</em> &middot; <strong>Made with <a href="https://www.boodooframework.com/">boodoo Framework</a></strong>.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/haticons"><img src="https://img.shields.io/npm/v/haticons.svg?color=7c3aed" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/haticons"><img src="https://img.shields.io/npm/dm/haticons.svg" alt="npm downloads" /></a>
  <a href="https://www.boodooframework.com/"><img src="https://img.shields.io/badge/made%20with-boodoo-7c3aed.svg" alt="Made with boodoo" /></a>
  <a href="https://pebblebenders.com/"><img src="https://img.shields.io/badge/by-PebbleBenders-0f172a.svg" alt="by PebbleBenders" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0%20w%2F%20Font%20Exception-blue.svg" alt="License" /></a>
</p>

<p align="center">
  <a href="https://haticons.com/"><strong>Homepage</strong></a> &middot;
  <a href="https://haticons.com/reference.html"><strong>Full Icon Reference</strong></a> &middot;
  <a href="https://haticons.com/tutorial.html"><strong>Tutorial &amp; Usage Guide</strong></a> &middot;
  <a href="https://haticons.com/changelogs.html"><strong>Changelogs</strong></a> &middot;
  <a href="PROVENANCE.md"><strong>Asset Provenance</strong></a>
</p>

---

## 🚀 Features

- **569+ Crisp Vector Icons**: Specially tuned for clean rendering at 16px, 24px, 32px, 48px, and high-DPI displays.
- **📦 Modular & Zero Waste**: Don't want the full bundle? Import only the categories you need (e.g. `commerce.min.css`, `directional.min.css`) or use raw SCSS/LESS partials.
- **⚡ boodoo Framework Ready**: Designed to pair seamlessly with [boodoo CSS Framework](https://www.boodooframework.com/) utilities, buttons, badges, modals, and flexbox layout.
- **🛡️ Commercial & Proprietary Safe**: Distributed under GPL-3.0 with the **Font & Asset Embedding Exception**; embedding into SaaS or mobile apps carries zero copyleft contagion.
- **🎯 14 Categorized Collections**:
  - `brands` (313 icons) - Tech stacks, social platforms, AI tools, and developer brands (Cursor, Trae, Antigravity, Boodoo, Windsurf, Claude, Gemini, DeepSeek, Copilot, Mistral, Ollama, Perplexity, Groq, Replit, Hugging Face, v0, etc.)
  - `commerce` (18 icons) - Carts, payment cards, wallets, QR codes, and checkout symbols
  - `directional` (16 icons) - Chevrons, arrows, directions, and turns
  - `media` (15 icons) - Players, pause/stop, volumes, cameras, music, and multimedia
  - `editor` (19 icons) - Text alignment, lists, editing, code, copy, tags, and markers
  - `feedback` (21 icons) - Badges, checks, alerts, warnings, spinners, and notifications
  - `files` (14 icons) - Files, folders, archives, and attachments
  - `devices` (14 icons) - Screens, phones, networks, CPUs, terminals, databases, wifi, and hardware
  - `communication` (11 icons) - Chat, messages, mails, and paper planes
  - `users` (9 icons) - Profiles, teams, roles, and contacts
  - `navigation` (9 icons) - Maps, pins, locations, cars, and vehicles
  - `security` (10 icons) - Locks, unlocks, keys, shields, and privacy
  - `time` (7 icons) - Clocks, calendars, alarms, history, and dates
  - `interface` (93 icons) - Menus, ratings, stars, hearts, moon, sparkles, bolt, globe, controls, and UI symbols

---

## 📦 Installation

```bash
# via npm
npm install haticons

# via yarn
yarn add haticons

# via pnpm
pnpm add haticons
```

Or use directly via CDN (jsDelivr / unpkg):

```html
<!-- Full bundle (v1.0.4) -->
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/haticons@1.0.6/dist/css/haticons.min.css"
/>
```

---

## 💡 Modular & Partial Usage (Zero Waste)

Users never need to bundle the entire library! Haticons is designed from the ground up for extreme optimization:

### 1. Partial CSS Imports (Bundler or CDN)

You can import **only** the categories you need (e.g. commerce, directional) without the rest of the 569 icons:

```javascript
// In your JS / React / Vue / Vite entry:
import 'haticons/categories/commerce.min.css';
import 'haticons/categories/directional.min.css';
```

Or via HTML / CDN:

```html
<!-- Load only Commerce & Payment icons (~1.24 KB gzipped) -->
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/haticons@1.0.6/dist/css/categories/commerce.min.css"
/>
```

### 2. Shared Core + Category Glyphs (Maximum Multi-Category Performance)

If your app uses several categories, import `core.min.css` once (sets up font-face & utilities), then import only the `-only.min.css` files with zero duplicate `@font-face` overhead:

```javascript
import 'haticons/dist/css/core.min.css';
import 'haticons/categories/commerce-only.min.css';
import 'haticons/categories/communication-only.min.css';
```

### 3. Tree-Shakeable Individual Icon Imports (Zero Font Overhead)

If you only use 3 or 4 icons in a React, Vue, Svelte, or Next.js app, import **individual icon modules** directly. You don't even need to load a webfont!

```javascript
// Imports ONLY the 'cart' and 'heart' icons (~800 bytes each gzipped!)
import cart from 'haticons/icons/cart';
import heart from 'haticons/icons/heart';

console.log(cart.svg); // Raw optimized SVG string
console.log(cart.path); // SVG path 'd' attribute
console.log(cart.content); // Unicode codepoint

// In React / JSX:
function CartButton() {
  return (
    <button>
      <span dangerouslySetInnerHTML={{ __html: cart.svg }} />
      <span>Checkout</span>
    </button>
  );
}
```

### 4. Direct Standalone SVG Files

Every icon is also exported as an optimized standalone `.svg` file ready for SVG loaders, `<img>` tags, or build pipelines:

```html
<!-- In Vite / Webpack / Next.js -->
<img src="node_modules/haticons/dist/svg/cart.svg" alt="Cart" width="24" height="24" />
```

Or via CDN:

```html
<img src="https://cdn.jsdelivr.net/npm/haticons@1.0.6/dist/svg/cart.svg" alt="Cart" />
```

---

## 📊 Bundle Size & Performance Benchmarks

Measured on production-built assets using Gzip and Brotli (level 9). See [BUNDLE_SIZE.md](BUNDLE_SIZE.md) for full breakdown:

| Asset / Strategy            | Description                      | Raw Size  |   Gzip Size   | Brotli Size |
| :-------------------------- | :------------------------------- | :-------: | :-----------: | :---------: |
| **`core.min.css`**          | Shared `@font-face` & utilities  |  2.40 KB  |   **855 B**   |    767 B    |
| **`commerce-only.min.css`** | Zero-waste category glyphs       |  2.40 KB  |   **442 B**   |    370 B    |
| **`commerce.min.css`**      | Standalone commerce bundle       |  4.81 KB  |  **1.24 KB**  |   1.08 KB   |
| **Tree-Shaken `cart.svg`**  | Standalone vector SVG            |  2.72 KB  |   **858 B**   |    773 B    |
| **React `<HiCart />`**      | Individual tree-shaken component |  3.28 KB  |  **1.11 KB**  |    971 B    |
| **Vue `<HiCart />`**        | Individual Vue 3 component       |  3.27 KB  |  **1.11 KB**  |    993 B    |
| **`haticons.min.css`**      | Complete 569 icon styles         | 75.40 KB  | **12.16 KB**  |   8.97 KB   |
| **`haticons.woff2`**        | Complete 569 vector webfont      | 100.24 KB | **100.28 KB** |  100.24 KB  |

---

## ⚛️ React & Vue Component Packages

Haticons provides first-class typed component packages for React and Vue 3 with support for both **named tree-shaken imports** and a **dynamic generic `<Haticon />` component**:

### React (`haticons/react`)

```tsx
import { HiCart, HiHeart, HiSearch, Haticon } from 'haticons/react';

export function HeaderNav() {
  return (
    <nav className="flex items-center gap-2">
      {/* 1. Direct named component (Tree-shaken, zero extra payload) */}
      <HiCart size={20} color="#7c3aed" />
      {/* 2. Generic dynamic component (Supports any icon name or alias) */}
      <Haticon name="search" size={20} color="currentColor" />
      <Haticon name="x" size={20} /> {/* Automatically resolves aliases */}
    </nav>
  );
}
```

### Vue 3 (`haticons/vue`)

```vue
<script setup>
import { HiCart, HiHeart, Haticon } from 'haticons/vue';
</script>

<template>
  <div class="d-flex align-items-center gap-2">
    <!-- Named Component -->
    <HiCart :size="20" color="#7c3aed" />

    <!-- Dynamic Generic Component -->
    <Haticon name="search" :size="20" color="currentColor" />
  </div>
</template>
```

### React Native (`react-native-svg`)

Haticons provides standalone path data ready for React Native applications:

```tsx
import React from 'react';
import Svg, { G, Path } from 'react-native-svg';
import cart from 'haticons/icons/cart';

export function CartIcon({ size = 24, color = '#000' }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 1024 1024">
      <G transform="scale(1, -1) translate(0, -960)">
        <Path d={cart.path} fill={color} />
      </G>
    </Svg>
  );
}
```

---

## 🔌 Modern Bundler Auto-Import Resolver (`unplugin`)

Use the bundled `HaticonsResolver` with `unplugin-vue-components` or `unplugin-auto-import` to auto-import components in Vue or React templates without manual import statements:

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import Components from 'unplugin-vue-components/vite';
import { HaticonsResolver } from 'haticons/resolver';

export default defineConfig({
  plugins: [
    vue(),
    Components({
      resolvers: [HaticonsResolver({ framework: 'vue', prefix: 'Hi' })]
    })
  ]
});
```

---

## 📱 Cross-Platform Support Matrix

| Platform                       | Support Status | Recommended Asset                     | Integration Method                                     |
| :----------------------------- | :------------: | :------------------------------------ | :----------------------------------------------------- |
| **Web (HTML / CSS)**           |  First-Class   | `haticons.min.css` or modular CSS     | `<i class="hi-search"></i>`                            |
| **React / Next.js / Remix**    |  First-Class   | `haticons/react` or `dist/icons/*`    | `<HiSearch />` or `<Haticon name="search" />`          |
| **Vue 3 / Nuxt 3**             |  First-Class   | `haticons/vue` or `haticons/resolver` | `<HiSearch />` with auto-import                        |
| **React Native**               |  First-Class   | `haticons/icons/*`                    | Render via `react-native-svg` `<Path d={icon.path} />` |
| **iOS (SwiftUI / UIKit)**      |  First-Class   | `dist/fonts/haticons.ttf` or SVG      | Custom font in `Info.plist` or vector Asset Catalog    |
| **Android (Compose / XML)**    |  First-Class   | `dist/fonts/haticons.ttf` or SVG      | TrueType font in `assets/fonts/` or Vector Drawables   |
| **Flutter**                    |  First-Class   | `dist/fonts/haticons.ttf` or SVGs     | Custom TTF fontFamily or `flutter_svg`                 |
| **Desktop (Electron / Tauri)** |  First-Class   | CSS webfonts or React/Vue packages    | Standard webfont classes or native SVG components      |

---

## ⚡ Custom Subsetting & Codebase Scanner CLI

Create hyper-optimized, zero-waste font and CSS subsets containing **only the icons your project actually uses**:

```bash
# 1. Generate a custom subset from a list of icons
npx haticons subset --icons=cart,heart,search,bell --out=./src/assets/haticons-subset

# 2. Automatically scan your project source files (jsx, tsx, vue, html, svelte) and build a subset
npx haticons scan --src=./src --out=./src/assets/haticons-subset

# 3. List all available 569 icons and categories
npx haticons list
```

---

## 🎬 Sizing, Rotation, Micro-Animations & Duotone Engine

Haticons provides built-in sizing modifiers, rotational & flip transforms, CSS micro-animations, and duotone variants out of the box:

### Sizing Modifiers

Control icon dimensions proportionally using size multiplier utility classes:

```html
<i class="hi-cart hi-xs"></i>
<!-- 0.75em -->
<i class="hi-cart hi-sm"></i>
<!-- 0.875em -->
<i class="hi-cart hi-md"></i>
<!-- 1.15em -->
<i class="hi-cart hi-lg"></i>
<!-- 1.33em -->
<i class="hi-cart hi-xl"></i>
<!-- 1.5em -->
<i class="hi-cart hi-2x"></i>
<!-- 2em -->
<i class="hi-cart hi-3x"></i>
<!-- 3em -->
<i class="hi-cart hi-4x"></i>
<!-- 4em -->
<i class="hi-cart hi-5x"></i>
<!-- 5em -->
<i class="hi-cart hi-fw"></i>
<!-- Fixed-width alignment (1.25em) -->
```

### Rotation & Directional Flips

Rotate or flip any icon without writing custom CSS rules:

```html
<!-- Rotations -->
<i class="hi-arrow-right hi-rotate-90"></i>
<i class="hi-arrow-right hi-rotate-180"></i>
<i class="hi-arrow-right hi-rotate-270"></i>

<!-- Flips -->
<i class="hi-shield hi-flip-horizontal"></i>
<i class="hi-shield hi-flip-vertical"></i>
```

### Micro-Interactions & Duotone

```html
<!-- Spinning / Loading -->
<i class="hi-refresh hi-spin"></i>

<!-- Soft pulse -->
<i class="hi-heart hi-pulse"></i>

<!-- Attention bounce -->
<i class="hi-bell hi-bounce"></i>

<!-- Alert shake -->
<i class="hi-warning hi-shake"></i>

<!-- Hover rotate -->
<i class="hi-settings hi-hover-rotate"></i>

<!-- Modern Duotone Variant -->
<i class="hi-cart hi-duotone"></i>
```

You can customize the secondary opacity of duotone icons using CSS variables:

```css
:root {
  --hi-duotone-opacity: 0.35;
}
```

---

### 5. Modular SCSS / Sass & LESS

Customize font paths and compile only the categories you need:

#### SCSS / Sass:

```scss
// Override variables if needed
$hi-font-path: '~haticons/dist/fonts';
$hi-prefix: 'hi-';

// Import core font-face & utilities
@import 'haticons/scss/variables';
@import 'haticons/scss/core';

// Import only the categories you need
@import 'haticons/scss/categories/commerce';
@import 'haticons/scss/categories/directional';
```

#### LESS:

```less
// Override variables if needed
@hi-font-path: '~haticons/dist/fonts';
@hi-prefix: ~'hi-';

// Import core font-face & utilities
@import 'haticons/less/variables.less';
@import 'haticons/less/core.less';

// Import only the categories you need
@import 'haticons/less/categories/commerce.less';
@import 'haticons/less/categories/directional.less';
```

---

## 🎨 Using with boodoo Framework

Haticons pairs naturally with **[boodoo Framework](https://www.boodooframework.com/)**:

```html
<!-- Include boodoo CSS & Haticons -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/boodoo@latest/dist/css/boodoo.min.css" />
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/haticons@1.0.6/dist/css/haticons.min.css"
/>

<!-- Button with Haticon -->
<button class="btn btn-primary d-inline-flex align-items-center gap-1">
  <i class="hi-download"></i>
  <span>Download</span>
</button>

<!-- Navigation link with Haticon -->
<a href="#settings" class="nav-link d-flex align-items-center gap-1">
  <i class="hi-settings text-primary"></i>
  <span>Account Settings</span>
</a>

<!-- Input search group -->
<div class="input-group">
  <span class="input-group-text"><i class="hi-search"></i></span>
  <input type="text" class="form-control" placeholder="Search icons..." />
</div>
```

---

## ♿ Accessibility & Screen Readers

Icons should be made accessible depending on whether they are **decorative** or **meaningful**:

### 1. Decorative Icons (With Visible Text)

When an icon is accompanied by visible text, hide it from assistive technologies using `aria-hidden="true"`:

```html
<button class="btn btn-primary">
  <i class="hi-cart" aria-hidden="true"></i>
  <span>Add to Cart</span>
</button>
```

### 2. Meaningful / Icon-Only Buttons

When a button or link has no visible text, supply an accessible label via `aria-label` or a `.visually-hidden` text span:

```html
<!-- Accessible icon-only button -->
<button class="btn btn-outline-secondary" aria-label="Search icon catalog">
  <i class="hi-search" aria-hidden="true"></i>
</button>
```

---

## 🔄 Canonical Names & Backward-Compatible Aliases

To standardize icon naming without breaking existing code, Haticons provides **103 canonical aliases** resolving identically in CSS, LESS, Sass, React, Vue, and JS/TS:

- **Frameworks & Languages**: `vue` (`vue-js`), `js` (`javascript`), `ts` (`typescript`), `py` (`python`), `rb` (`ruby`), `vscode` / `vs-code` (`visualstudiocode`), `azure` (`azurepipelines`), `vlc` (`vlcmediaplayer`), `ie` / `internet-explorer` (`internetexplorer`), `playstation` (`play-station`), `youtube` (`youtube-play`), `gdrive` / `google-drive` (`drive`).
- **High-Frequency UI Actions & Objects**: `email` (`envelope`), `send` (`paper-plane`), `notification` (`bell`), `trash-can` / `delete` / `remove` (`trash`), `card` / `creditcard` (`credit-card`), `find` (`search`), `times` / `x-mark` (`close`), `check-mark` / `checkmark` (`check`), `star-outline` (`star-o`), `warning-circle` (`warning-o`), `info-circle` (`info`), `help-circle` (`question-circle`).
- **AI & Social Aliases**: `chatgpt` (`openai`), `x` / `twitter-x` (`x-twitter`), `claude` (`anthropic`), `agy` / `google-antigravity` (`antigravity`), `windsurf` (`codeium`), `k8s` (`kubernetes`), `gcp` (`google-cloud`), `dark-mode` (`moon`), `ai` / `magic` (`sparkles`).
- **Legacy Suffixes**: Suffixes with `1` (`pencil1`, `search1`, `bell1`, `calendar1`, `check1`) map cleanly to canonical `*-alt` equivalents.
- The original classes and glyph Unicode codepoints remain 100% intact and functional for existing deployments.

---

## 🔍 JavaScript & TypeScript API

For dynamic apps, search bars, or metadata inspect:

```javascript
import { icons, categories, aliases, getIcon, getByCategory } from 'haticons';

// Find icon by name, class, or alias
const icon = getIcon('hi-cart');
console.log(icon);
// { class: 'hi-cart', name: 'cart', content: '\\e918', category: 'commerce' }

// Resolves canonical aliases seamlessly
const snapchat = getIcon('snapchat'); // Resolves to 'spanchat'
const x = getIcon('x'); // Resolves to 'x-twitter'

// Get all icons in a category
const commerceIcons = getByCategory('commerce');
console.log(commerceIcons.length); // 18
```

---

## 🛠️ Build & Development

```bash
# Install dependencies
npm install

# Run full compilation & category generation
npm run build

# Run automated quality gate test suite
npm test

# Generate bundle size report
npm run build:size
```

---

## 📖 Documentation, Examples & Reference

Visit the official documentation website for live examples, cheat sheets, and integration guides:

- 🌐 **[Official Website](https://haticons.com/)** - Overview, npm installation, and live interactive previews.
- 📚 **[Full Icon Reference Catalog](https://haticons.com/reference.html)** - Comprehensive categorization index with quick-copy tags, live search, and Unicode codepoints.
- 💡 **[Step-by-Step Tutorial](https://haticons.com/tutorial.html)** - Accessibility guidance, native platform integration, React, Vue, Sass customization, and tree-shaking individual SVG modules.
- 📝 **[Changelogs](https://haticons.com/changelogs.html)** - Version history, migration guides, and release notes.

---

## 🤖 AI / MCP Server (`haticons-mcp`)

Haticons includes a zero-dependency stdio MCP server (`bin/haticons-mcp.js`) backed by the compact `dist/data/ai-index.json` (no SVG path geometry), preventing icon hallucination and context bloat:

```json
{
  "mcpServers": {
    "haticons": {
      "command": "npx",
      "args": ["haticons-mcp"]
    }
  }
}
```

Tools exposed:

- `search_icons` — search canonical names and aliases (optional `category`, `limit`)
- `get_icon` — verify an exact icon/alias and get HTML, React, Vue, and SVG snippets
- `list_categories` — list all 14 categories and counts
- `list_icons_in_category` — list canonical icon names in a category
- `get_utilities` — return valid utility classes and package exports

---

## 📋 Changelog

Detailed release notes and migration guides can be found in [CHANGELOG.md](CHANGELOG.md) or online at [haticons.com/changelogs.html](https://haticons.com/changelogs.html).

---

## 📄 License & Asset Provenance

- **Software & Build Tooling**: Distributed under the **GNU General Public License v3.0 (GPL-3.0)**. See [LICENSE](LICENSE) for details.
- **Font & Asset Embedding Exception**: Embedding Haticons webfonts, SVGs, or framework components into commercial, proprietary, or closed-source web, mobile, or desktop applications does **not** trigger GPL copyleft on host application source code.
- **Third-Party Trademarks**: All company, product, and service logos in the `brands` category are trademarks of their respective owners. Their inclusion in Haticons is solely for nominative fair use / developer UI identification and does not imply endorsement or affiliation.
- **Asset Provenance Manifest**: See [PROVENANCE.md](PROVENANCE.md) for full category-by-category provenance, origin, and licensing documentation.
- Crafted with pride by **[PebbleBenders](https://pebblebenders.com/)** &middot; Built with **[boodoo Framework](https://www.boodooframework.com/)**.
