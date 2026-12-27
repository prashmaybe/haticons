# Haticons Bundle Size & Performance Benchmark

**Version**: 1.0.5  
**Generated**: 2026-12-27  
**Architecture**: Modular Category Subsets, Core Font Sharing, & Zero-Waste Tree-Shaking  

---

## ⚡ Performance Summary

- **Single Tree-Shaken Icon**: **858 B** gzipped (Zero webfont download required).
- **Core CSS Framework**: **855 B** gzipped (`core.min.css`).
- **Category Glyphs Only**: **300 B - 1 KB** gzipped when paired with `core.min.css`.
- **Full 769-Icon Webfont**: **108.53 KB** raw WOFF2 covering all 14 categories.

---

## 📊 Detailed Size Breakdown

### 1. Core & Full Bundle Suite

| Asset / Bundle | Target Description | Raw Size | Gzip Size | Brotli Size |
| :--- | :--- | :---: | :---: | :---: |
| **Full Webfont (`haticons.woff2`)** | Complete 769-icon vector font | 108.53 KB | **108.52 KB** | 108.53 KB |
| **Full CSS Minified (`haticons.min.css`)** | All 769 icon classes + utilities | 97.71 KB | **15.60 KB** | 11.42 KB |
| **Core CSS (`core.min.css`)** | @font-face + base sizing & animations | 2.40 KB | **855 B** | 767 B |

### 2. Standalone Category Bundles (Includes Font-Face)

| Asset / Bundle | Target Description | Raw Size | Gzip Size | Brotli Size |
| :--- | :--- | :---: | :---: | :---: |
| **Category: brands (`brands.min.css`)** | Self-contained brands bundle | 42.15 KB | **7.20 KB** | 5.30 KB |
| **Category: commerce (`commerce.min.css`)** | Self-contained commerce bundle | 4.81 KB | **1.24 KB** | 1.08 KB |
| **Category: communication (`communication.min.css`)** | Self-contained communication bundle | 4.17 KB | **1.13 KB** | 1006 B |
| **Category: devices (`devices.min.css`)** | Self-contained devices bundle | 4.68 KB | **1.25 KB** | 1.06 KB |
| **Category: directional (`directional.min.css`)** | Self-contained directional bundle | 4.88 KB | **1.19 KB** | 1.02 KB |
| **Category: editor (`editor.min.css`)** | Self-contained editor bundle | 5.39 KB | **1.34 KB** | 1.14 KB |
| **Category: feedback (`feedback.min.css`)** | Self-contained feedback bundle | 6.38 KB | **1.43 KB** | 1.22 KB |
| **Category: files (`files.min.css`)** | Self-contained files bundle | 5.30 KB | **1.30 KB** | 1.10 KB |
| **Category: interface (`interface.min.css`)** | Self-contained interface bundle | 31.31 KB | **5.52 KB** | 4.06 KB |
| **Category: media (`media.min.css`)** | Self-contained media bundle | 5.07 KB | **1.28 KB** | 1.10 KB |
| **Category: navigation (`navigation.min.css`)** | Self-contained navigation bundle | 3.68 KB | **1.08 KB** | 955 B |
| **Category: security (`security.min.css`)** | Self-contained security bundle | 4.12 KB | **1.14 KB** | 1019 B |
| **Category: time (`time.min.css`)** | Self-contained time bundle | 3.46 KB | **1.02 KB** | 918 B |
| **Category: users (`users.min.css`)** | Self-contained users bundle | 3.71 KB | **1.06 KB** | 935 B |

### 3. Zero-Waste Category-Only Stylesheets (Paired with core.min.css)

| Asset / Bundle | Target Description | Raw Size | Gzip Size | Brotli Size |
| :--- | :--- | :---: | :---: | :---: |
| **Glyphs Only: brands (`brands-only.min.css`)** | Zero-waste glyphs for brands | 39.73 KB | **6.29 KB** | 4.53 KB |
| **Glyphs Only: commerce (`commerce-only.min.css`)** | Zero-waste glyphs for commerce | 2.40 KB | **442 B** | 370 B |
| **Glyphs Only: communication (`communication-only.min.css`)** | Zero-waste glyphs for communication | 1.75 KB | **339 B** | 287 B |
| **Glyphs Only: devices (`devices-only.min.css`)** | Zero-waste glyphs for devices | 2.27 KB | **453 B** | 352 B |
| **Glyphs Only: directional (`directional-only.min.css`)** | Zero-waste glyphs for directional | 2.47 KB | **391 B** | 309 B |
| **Glyphs Only: editor (`editor-only.min.css`)** | Zero-waste glyphs for editor | 2.98 KB | **541 B** | 436 B |
| **Glyphs Only: feedback (`feedback-only.min.css`)** | Zero-waste glyphs for feedback | 3.97 KB | **634 B** | 517 B |
| **Glyphs Only: files (`files-only.min.css`)** | Zero-waste glyphs for files | 2.89 KB | **490 B** | 391 B |
| **Glyphs Only: interface (`interface-only.min.css`)** | Zero-waste glyphs for interface | 28.90 KB | **4.62 KB** | 3.34 KB |
| **Glyphs Only: media (`media-only.min.css`)** | Zero-waste glyphs for media | 2.65 KB | **486 B** | 402 B |
| **Glyphs Only: navigation (`navigation-only.min.css`)** | Zero-waste glyphs for navigation | 1.27 KB | **292 B** | 228 B |
| **Glyphs Only: security (`security-only.min.css`)** | Zero-waste glyphs for security | 1.71 KB | **353 B** | 301 B |
| **Glyphs Only: time (`time-only.min.css`)** | Zero-waste glyphs for time | 1.04 KB | **232 B** | 202 B |
| **Glyphs Only: users (`users-only.min.css`)** | Zero-waste glyphs for users | 1.30 KB | **269 B** | 211 B |

### 4. Individual Tree-Shakeable Modules (No Webfont Required)

| Asset / Bundle | Target Description | Raw Size | Gzip Size | Brotli Size |
| :--- | :--- | :---: | :---: | :---: |
| **Standalone Vector SVG (`cart.svg`)** | Single vector icon asset | 2.72 KB | **858 B** | 773 B |
| **Tree-Shaken JS Module (`cart.js`)** | Individual icon JS metadata + path | 5.39 KB | **989 B** | 852 B |
| **Tree-Shaken React Component (`HiCart.js`)** | Individual React SVG component | 3.28 KB | **1.11 KB** | 971 B |
| **Tree-Shaken Vue Component (`HiCart.js`)** | Individual Vue 3 render component | 3.27 KB | **1.11 KB** | 993 B |

---

## 💡 Recommended Integration Strategies for Minimum Bundle Footprint

1. **For Modern SPA (React, Vue, Next.js, Vite)**:
   Import individual components:
   ```tsx
   import { HiCart, HiSearch } from 'haticons/react';
   // Total payload: ~1.5 KB gzipped, 0 KB font files!
   ```

2. **For Multi-Category Web Applications**:
   Load `core.min.css` once, then import only required category glyphs:
   ```html
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/haticons@1.0.5/dist/css/core.min.css">
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/haticons@1.0.5/dist/css/categories/commerce-only.min.css">
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/haticons@1.0.5/dist/css/categories/interface-only.min.css">
   ```

3. **For High-Traffic General Websites**:
   Use the compressed `haticons.min.css` and pre-connect your CDN:
   ```html
   <link rel="preload" href="https://cdn.jsdelivr.net/npm/haticons@1.0.5/dist/fonts/haticons.woff2" as="font" type="font/woff2" crossorigin>
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/haticons@1.0.5/dist/css/haticons.min.css">
   ```
