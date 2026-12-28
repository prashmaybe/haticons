#!/usr/bin/env node
/**
 * generate-ai.js - Generates compact, drift-free AI compliance assets for Haticons.
 * Outputs:
 *   - dist/data/ai-index.json  (ultra-compact machine-readable index, no SVG paths)
 *   - llms.txt                 (concise overview, API patterns, links)
 *   - llms-full.txt            (compact full icon catalog by category + aliases)
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf-8'));
const DIST_DATA = path.join(ROOT_DIR, 'dist', 'data');

const icons = JSON.parse(fs.readFileSync(path.join(DIST_DATA, 'icons.json'), 'utf-8'));
const categories = JSON.parse(fs.readFileSync(path.join(DIST_DATA, 'categories.json'), 'utf-8'));
const aliases = JSON.parse(fs.readFileSync(path.join(DIST_DATA, 'aliases.json'), 'utf-8'));

// Group icon names by category (sorted for deterministic output)
const byCategory = {};
Object.keys(categories).forEach((cat) => {
  byCategory[cat] = [];
});
icons.forEach((icon) => {
  if (!byCategory[icon.category]) byCategory[icon.category] = [];
  byCategory[icon.category].push(icon.name);
});
Object.keys(byCategory).forEach((cat) => byCategory[cat].sort());

const sortedAliases = {};
Object.keys(aliases)
  .sort()
  .forEach((k) => {
    sortedAliases[k] = aliases[k];
  });

const version = PKG.version;
const iconCount = icons.length;
const categoryCount = Object.keys(byCategory).length;
const aliasCount = Object.keys(sortedAliases).length;

// 1. Ultra-compact machine-readable index (no SVG paths, no Unicode boilerplate)
const aiIndex = {
  name: PKG.name,
  version,
  prefix: 'hi-',
  componentPrefix: 'Hi',
  counts: {
    icons: iconCount,
    categories: categoryCount,
    aliases: aliasCount
  },
  exports: {
    api: 'haticons',
    react: 'haticons/react',
    reactIcon: 'haticons/react/{PascalCaseName}',
    vue: 'haticons/vue',
    vueIcon: 'haticons/vue/{PascalCaseName}',
    svelte: 'haticons/svelte',
    solid: 'haticons/solid',
    angular: 'haticons/angular',
    wc: 'haticons/wc',
    reactNative: 'haticons/react-native',
    flutter: 'haticons/flutter',
    iconify: 'haticons/iconify',
    resolver: 'haticons/resolver',
    cssFull: 'haticons/css',
    cssCore: 'haticons/css/core.min.css',
    cssCategory: 'haticons/categories/{category}.min.css',
    cssCategoryOnly: 'haticons/categories/{category}-only.min.css',
    iconModule: 'haticons/icons/{name}',
    svg: 'haticons/svg/{name}.svg',
    aiIndex: 'haticons/data/ai-index.json'
  },
  utilities: {
    sizes: [
      'hi-xs',
      'hi-sm',
      'hi-md',
      'hi-lg',
      'hi-xl',
      'hi-2x',
      'hi-3x',
      'hi-4x',
      'hi-5x',
      'hi-fw'
    ],
    transforms: [
      'hi-rotate-90',
      'hi-rotate-180',
      'hi-rotate-270',
      'hi-flip-horizontal',
      'hi-flip-vertical'
    ],
    animations: ['hi-spin', 'hi-pulse', 'hi-bounce', 'hi-shake', 'hi-hover-rotate'],
    variants: ['hi-duotone']
  },
  categories: byCategory,
  aliases: sortedAliases
};

fs.writeFileSync(path.join(DIST_DATA, 'ai-index.json'), JSON.stringify(aiIndex));

// 2. Concise llms.txt (kept minimal for zero context bloat)
const categorySummary = Object.entries(byCategory)
  .map(
    ([cat, list]) =>
      `- \`${cat}\` (${list.length}): ${categories[cat] ? categories[cat].description : ''}`
  )
  .join('\n');

const llmsTxt = `# Haticons

> ${iconCount} modular, lightweight Webfont and SVG icons for Web, React, Vue, Svelte, Solid, Angular, Web Components, React Native, Flutter, iOS, Android, and Desktop apps.
> Open-source by [PebbleBenders](https://pebblebenders.com/). Current version: \`${version}\`.

- Website: https://haticons.com
- Documentation / Tutorial: https://haticons.com/tutorial.html
- Full Icon Reference: https://haticons.com/reference.html
- Changelog: https://haticons.com/changelogs.html
- npm Package: https://www.npmjs.com/package/haticons
- Repository: https://github.com/prashmaybe/haticons
- Full Icon Catalog (names & aliases only): \`llms-full.txt\`
- Machine-readable AI Index: \`dist/data/ai-index.json\` (\`haticons/data/ai-index.json\`)
- MCP Server (zero-dependency stdio): \`npx haticons-mcp\` (\`bin/haticons-mcp.js\`)

## Anti-Hallucination Rule
Never invent an icon name, class, or component. Verify every icon name via the \`haticons-mcp\` server (\`search_icons\` / \`get_icon\`), \`dist/data/ai-index.json\`, or \`llms-full.txt\` before emitting code. Do NOT read \`dist/data/paths.json\` (large SVG path data).

## Installation & CDN
- npm: \`npm install haticons\`
- Full CSS CDN: \`https://cdn.jsdelivr.net/npm/haticons@${version}/dist/css/haticons.min.css\`
- Core CSS CDN: \`https://cdn.jsdelivr.net/npm/haticons@${version}/dist/css/core.min.css\`
- Category CSS CDN: \`https://cdn.jsdelivr.net/npm/haticons@${version}/dist/css/categories/{category}.min.css\`
- Standalone SVG CDN: \`https://cdn.jsdelivr.net/npm/haticons@${version}/dist/svg/{name}.svg\`

## Usage Patterns
- HTML / CSS: \`<i class="hi-cart" aria-hidden="true"></i>\`
- Partial CSS: \`import 'haticons/categories/commerce.min.css';\`
- Shared Core + Glyphs: \`import 'haticons/css/core.min.css'; import 'haticons/categories/commerce-only.min.css';\`
- Tree-shaken icon data: \`import cart from 'haticons/icons/cart';\` (fields: \`name\`, \`class\`, \`category\`, \`content\`, \`path\`, \`svg\`)
- React: \`import { HiCart, Haticon } from 'haticons/react';\`
- Vue 3: \`import { HiCart, Haticon } from 'haticons/vue';\`
- Unplugin Resolver: \`import { HaticonsResolver } from 'haticons/resolver';\`
- JS/TS API: \`import { icons, categories, aliases, getIcon, getByCategory } from 'haticons';\`
- CLI Subsetting: \`npx haticons scan --src=./src --out=./src/assets/haticons-subset\`

## Utilities
- Sizes: \`hi-xs\`, \`hi-sm\`, \`hi-md\`, \`hi-lg\`, \`hi-xl\`, \`hi-2x\`, \`hi-3x\`, \`hi-4x\`, \`hi-5x\`, \`hi-fw\`
- Transforms: \`hi-rotate-90\`, \`hi-rotate-180\`, \`hi-rotate-270\`, \`hi-flip-horizontal\`, \`hi-flip-vertical\`
- Animations: \`hi-spin\`, \`hi-pulse\`, \`hi-bounce\`, \`hi-shake\`, \`hi-hover-rotate\`
- Variants: \`hi-duotone\` (CSS var \`--hi-duotone-opacity\`)

## Categories (${categoryCount} total, ${iconCount} icons, ${aliasCount} aliases)
${categorySummary}
`;

fs.writeFileSync(path.join(ROOT_DIR, 'llms.txt'), llmsTxt);

// 3. Compact llms-full.txt (exact catalog of every valid icon name + alias)
const catalogSections = Object.entries(byCategory)
  .map(([cat, list]) => `### ${cat} (${list.length})\n${list.join(', ')}`)
  .join('\n\n');

const aliasLines = Object.entries(sortedAliases)
  .map(([alias, target]) => `${alias} -> ${target}`)
  .join('\n');

const llmsFullTxt = `# Haticons Full Icon Catalog (v${version})

> Exact, canonical list of all ${iconCount} icons across ${categoryCount} categories and ${aliasCount} backward-compatible aliases.
> Use this file or \`dist/data/ai-index.json\` to verify icon existence before writing code.
> CSS class format: \`hi-{name}\` | Component format: \`Hi{PascalCase}\` (or \`<Haticon name="{name}" />\`).

## Categories & Icons

${catalogSections}

## Aliases (${aliasCount})
${aliasLines}
`;

fs.writeFileSync(path.join(ROOT_DIR, 'llms-full.txt'), llmsFullTxt);

const aiIndexSize = fs.statSync(path.join(DIST_DATA, 'ai-index.json')).size;
console.log(
  `Generated AI compliance assets: dist/data/ai-index.json (${(aiIndexSize / 1024).toFixed(1)} KB), llms.txt, llms-full.txt`
);
