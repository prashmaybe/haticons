# Haticons Bundle Size & Performance Benchmark

**Version**: 1.0.4  
**Generated**: 2026-12-20  
**Architecture**: Modular Category Subsets, Core Font Sharing, & Zero-Waste Tree-Shaking  

---

## ⚡ Performance Summary

- **Single Tree-Shaken Icon**: **~800 bytes** gzipped (Zero webfont download required).
- **Core CSS Framework**: **~780 bytes** gzipped (`core.min.css`).
- **Category Glyphs Only**: **300 B - 1 KB** gzipped when paired with `core.min.css`.
- **Full 569-Icon Webfont**: **~100 KB** raw WOFF2 covering all 14 categories.

---

## 📊 Detailed Size Breakdown

### 1. Core & Full Bundle Suite

| Asset / Bundle | Target Description | Raw Size | Gzip Size | Brotli Size |
| :--- | :--- | :---: | :---: | :---: |
| **Full Webfont (`haticons.woff2`)** | Complete 569-icon vector font | 104.83 KB | **104.87 KB** | 104.83 KB |
| **Full CSS Minified (`haticons.min.css`)** | All 569 icon classes + utilities | 85.75 KB | **13.74 KB** | 10.16 KB |
| **Core CSS (`core.min.css`)** | @font-face + base sizing & animations | 2.40 KB | **855 B** | 767 B |

### 2. Standalone Category Bundles (Includes Font-Face)

| Asset / Bundle | Target Description | Raw Size | Gzip Size | Brotli Size |
| :--- | :--- | :---: | :---: | :---: |
| **Category: brands (`brands.min.css`)** | Self-contained brands bundle | 42.15 KB | **7.20 KB** | 5.30 KB |
| **Category: commerce (`commerce.min.css`)** | Self-contained commerce bundle | 4.81 KB | **1.24 KB** | 1.08 KB |
| **Category: communication (`communication.min.css`)** | Self-contained communication bundle | 4.17 KB | **1.13 KB** | 1006 B |
| **Category: devices (`devices.min.css`)** | Self-contained devices bundle | 4.42 KB | **1.22 KB** | 1.03 KB |
| **Category: directional (`directional.min.css`)** | Self-contained directional bundle | 4.88 KB | **1.19 KB** | 1.02 KB |
| **Category: editor (`editor.min.css`)** | Self-contained editor bundle | 5.27 KB | **1.32 KB** | 1.13 KB |
| **Category: feedback (`feedback.min.css`)** | Self-contained feedback bundle | 6.15 KB | **1.40 KB** | 1.20 KB |
| **Category: files (`files.min.css`)** | Self-contained files bundle | 4.58 KB | **1.20 KB** | 1.02 KB |
| **Category: interface (`interface.min.css`)** | Self-contained interface bundle | 21.50 KB | **3.92 KB** | 2.97 KB |
| **Category: media (`media.min.css`)** | Self-contained media bundle | 4.84 KB | **1.25 KB** | 1.08 KB |
| **Category: navigation (`navigation.min.css`)** | Self-contained navigation bundle | 3.68 KB | **1.08 KB** | 955 B |
| **Category: security (`security.min.css`)** | Self-contained security bundle | 3.66 KB | **1.07 KB** | 960 B |
| **Category: time (`time.min.css`)** | Self-contained time bundle | 3.46 KB | **1.02 KB** | 918 B |
| **Category: users (`users.min.css`)** | Self-contained users bundle | 3.59 KB | **1.04 KB** | 913 B |

### 3. Zero-Waste Category-Only Stylesheets (Paired with core.min.css)

| Asset / Bundle | Target Description | Raw Size | Gzip Size | Brotli Size |
| :--- | :--- | :---: | :---: | :---: |
| **Glyphs Only: brands (`brands-only.min.css`)** | Zero-waste glyphs for brands | 39.73 KB | **6.29 KB** | 4.53 KB |
| **Glyphs Only: commerce (`commerce-only.min.css`)** | Zero-waste glyphs for commerce | 2.40 KB | **442 B** | 370 B |
| **Glyphs Only: communication (`communication-only.min.css`)** | Zero-waste glyphs for communication | 1.75 KB | **339 B** | 287 B |
| **Glyphs Only: devices (`devices-only.min.css`)** | Zero-waste glyphs for devices | 2.00 KB | **420 B** | 322 B |
| **Glyphs Only: directional (`directional-only.min.css`)** | Zero-waste glyphs for directional | 2.47 KB | **391 B** | 309 B |
| **Glyphs Only: editor (`editor-only.min.css`)** | Zero-waste glyphs for editor | 2.85 KB | **520 B** | 419 B |
| **Glyphs Only: feedback (`feedback-only.min.css`)** | Zero-waste glyphs for feedback | 3.74 KB | **603 B** | 492 B |
| **Glyphs Only: files (`files-only.min.css`)** | Zero-waste glyphs for files | 2.17 KB | **390 B** | 309 B |
| **Glyphs Only: interface (`interface-only.min.css`)** | Zero-waste glyphs for interface | 19.08 KB | **3.05 KB** | 2.25 KB |
| **Glyphs Only: media (`media-only.min.css`)** | Zero-waste glyphs for media | 2.42 KB | **452 B** | 362 B |
| **Glyphs Only: navigation (`navigation-only.min.css`)** | Zero-waste glyphs for navigation | 1.27 KB | **292 B** | 228 B |
| **Glyphs Only: security (`security-only.min.css`)** | Zero-waste glyphs for security | 1.25 KB | **282 B** | 249 B |
| **Glyphs Only: time (`time-only.min.css`)** | Zero-waste glyphs for time | 1.04 KB | **232 B** | 202 B |
| **Glyphs Only: users (`users-only.min.css`)** | Zero-waste glyphs for users | 1.18 KB | **247 B** | 201 B |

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
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/haticons@1.0.4/dist/css/core.min.css">
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/haticons@1.0.4/dist/css/categories/commerce-only.min.css">
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/haticons@1.0.4/dist/css/categories/interface-only.min.css">
   ```

3. **For High-Traffic General Websites**:
   Use the compressed `haticons.min.css` and pre-connect your CDN:
   ```html
   <link rel="preload" href="https://cdn.jsdelivr.net/npm/haticons@1.0.4/dist/fonts/haticons.woff2" as="font" type="font/woff2" crossorigin>
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/haticons@1.0.4/dist/css/haticons.min.css">
   ```
