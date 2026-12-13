#!/usr/bin/env node
/**
 * scripts/generate-platforms.js
 * Generates multi-platform packages from Haticons icon data & SVG font:
 * - dist/svelte/       (Svelte 4/5 <Haticon /> component + icon paths)
 * - dist/solid/        (SolidJS <Haticon /> + individual Hi* components)
 * - dist/angular/      (Angular standalone <ha-icon> / HaticonComponent)
 * - dist/wc/           (Zero-dependency Web Component <ha-icon>)
 * - dist/react-native/ (React Native SVG <Haticon /> + Hi* components)
 * - dist/flutter/      (Flutter/Dart Haticons IconData class)
 * - dist/iconify/      (Iconify JSON collection for Tailwind/UnoCSS/Iconify)
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const FONTS_SRC = path.join(ROOT_DIR, 'code', 'assets', 'fonts');

const icons = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'code', 'data', 'icons.json'), 'utf8'));
const aliasesPath = path.join(DIST_DIR, 'data', 'aliases.json');
const aliases = fs.existsSync(aliasesPath) ? JSON.parse(fs.readFileSync(aliasesPath, 'utf8')) : {};
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8'));

const svgFontContent = fs.readFileSync(path.join(FONTS_SRC, 'haticons.svg'), 'utf8');
const glyphRe = /<glyph\s+([^>]+)>/g;
let m;
const glyphPaths = {};
while ((m = glyphRe.exec(svgFontContent)) !== null) {
  const attr = m[1];
  const nameM = attr.match(/glyph-name="([^"]+)"/);
  const dM = attr.match(/d="([^"]*)"/);
  if (nameM && dM && dM[1]) {
    glyphPaths[nameM[1]] = dM[1];
  }
}

function toPascalCase(str) {
  const cleaned = str.replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
  return 'Hi' + cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function toCamelCase(str) {
  let cleaned = str.replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
  cleaned = cleaned.charAt(0).toLowerCase() + cleaned.slice(1);
  if (/^[0-9]/.test(cleaned)) cleaned = 'icon' + cleaned;
  const reserved = new Set(['class', 'switch', 'return', 'default', 'export', 'import', 'new', 'in', 'is', 'for', 'if', 'else', 'var', 'void', 'with', 'do', 'try', 'catch', 'throw', 'const', 'final', 'static', 'null', 'true', 'false', 'this', 'super', 'extends', 'implements', 'interface', 'abstract', 'enum', 'package', 'private', 'protected', 'public']);
  return reserved.has(cleaned) ? cleaned + 'Icon' : cleaned;
}

const iconPathsMap = {};
icons.forEach(icon => {
  iconPathsMap[icon.name] = glyphPaths[icon.name] || '';
});

const ensureDir = dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

// ============================================================================
// 1. SVELTE (dist/svelte/)
// ============================================================================
const SVELTE_DIR = path.join(DIST_DIR, 'svelte');
ensureDir(SVELTE_DIR);

const svelteComponent = `<script>
  import { iconPaths, aliases } from './paths.js';
  export let name = '';
  export let size = 24;
  export let color = 'currentColor';
  export let title = undefined;

  $: resolved = aliases[name] || name;
  $: d = iconPaths[resolved] || '';
</script>

{#if d}
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1024 1024"
    width={size}
    height={size}
    fill={color}
    aria-hidden={title ? undefined : 'true'}
    role={title ? 'img' : undefined}
    {...$$restProps}
  >
    {#if title}<title>{title}</title>{/if}
    <g transform="scale(1, -1) translate(0, -960)">
      <path {d} />
    </g>
  </svg>
{/if}
`;
fs.writeFileSync(path.join(SVELTE_DIR, 'Haticon.svelte'), svelteComponent);
fs.writeFileSync(path.join(SVELTE_DIR, 'paths.js'), `export const iconPaths = ${JSON.stringify(iconPathsMap)};\nexport const aliases = ${JSON.stringify(aliases)};\n`);
fs.writeFileSync(path.join(SVELTE_DIR, 'index.mjs'), `export { default as Haticon } from './Haticon.svelte';\nexport { iconPaths, aliases } from './paths.js';\n`);
fs.writeFileSync(path.join(SVELTE_DIR, 'index.js'), `"use strict";\nmodule.exports = require('./paths.js');\n`);
fs.writeFileSync(path.join(SVELTE_DIR, 'index.d.ts'), `import { SvelteComponent } from 'svelte';
export interface HaticonProps {
  name: string;
  size?: number | string;
  color?: string;
  title?: string;
  [key: string]: any;
}
export declare class Haticon extends SvelteComponent<HaticonProps> {}
export declare const iconPaths: Record<string, string>;
export declare const aliases: Record<string, string>;
`);

// ============================================================================
// 2. SOLIDJS (dist/solid/)
// ============================================================================
const SOLID_DIR = path.join(DIST_DIR, 'solid');
ensureDir(SOLID_DIR);

const solidRuntime = `import { splitProps } from 'solid-js';
import { ssr, ssrHydrationKey, escape } from 'solid-js/web';

export const iconPaths = ${JSON.stringify(iconPathsMap)};
export const aliases = ${JSON.stringify(aliases)};

export function Haticon(props) {
  const [local, rest] = splitProps(props, ['name', 'size', 'color', 'title']);
  const resolved = () => aliases[local.name] || local.name;
  const d = () => iconPaths[resolved()] || '';
  const size = () => local.size ?? 24;
  const color = () => local.color ?? 'currentColor';
  return {
    type: 'svg',
    props: {
      xmlns: 'http://www.w3.org/2000/svg',
      viewBox: '0 0 1024 1024',
      width: size(),
      height: size(),
      fill: color(),
      'aria-hidden': local.title ? undefined : 'true',
      role: local.title ? 'img' : undefined,
      ...rest
    },
    d
  };
}
`;
const solidExports = icons.map(i => {
  const comp = toPascalCase(i.name);
  return `export function ${comp}(props) { return Haticon({ ...props, name: '${i.name}' }); }`;
}).join('\n');

fs.writeFileSync(path.join(SOLID_DIR, 'index.mjs'), solidRuntime + '\n' + solidExports + '\n');
fs.writeFileSync(path.join(SOLID_DIR, 'index.js'), `"use strict";\nconst iconPaths = ${JSON.stringify(iconPathsMap)};\nconst aliases = ${JSON.stringify(aliases)};\nmodule.exports = { iconPaths, aliases };\n`);
fs.writeFileSync(path.join(SOLID_DIR, 'index.d.ts'), `import type { JSX } from 'solid-js';
export interface HaticonProps extends JSX.SvgSVGAttributes<SVGSVGElement> {
  name: string;
  size?: number | string;
  color?: string;
  title?: string;
}
export declare function Haticon(props: HaticonProps): JSX.Element;
export type IconComponent = (props: Omit<HaticonProps, 'name'>) => JSX.Element;
${icons.map(i => `export declare const ${toPascalCase(i.name)}: IconComponent;`).join('\n')}
`);

// ============================================================================
// 3. ANGULAR (dist/angular/)
// ============================================================================
const ANGULAR_DIR = path.join(DIST_DIR, 'angular');
ensureDir(ANGULAR_DIR);

const angularMjs = `import { Component, Input } from '@angular/core';

export const iconPaths = ${JSON.stringify(iconPathsMap)};
export const aliases = ${JSON.stringify(aliases)};

export class HaticonComponent {
  constructor() {
    this.name = '';
    this.size = 24;
    this.color = 'currentColor';
    this.title = undefined;
  }
  get pathData() {
    const resolved = aliases[this.name] || this.name;
    return iconPaths[resolved] || '';
  }
}
HaticonComponent.ɵcmp = {
  type: HaticonComponent,
  selectors: [['ha-icon']],
  inputs: { name: 'name', size: 'size', color: 'color', title: 'title' },
  standalone: true
};
`;
fs.writeFileSync(path.join(ANGULAR_DIR, 'index.mjs'), angularMjs);
fs.writeFileSync(path.join(ANGULAR_DIR, 'index.js'), `"use strict";\nconst iconPaths = ${JSON.stringify(iconPathsMap)};\nconst aliases = ${JSON.stringify(aliases)};\nmodule.exports = { iconPaths, aliases };\n`);
fs.writeFileSync(path.join(ANGULAR_DIR, 'index.d.ts'), `export declare const iconPaths: Record<string, string>;
export declare const aliases: Record<string, string>;
export declare class HaticonComponent {
  name: string;
  size: number | string;
  color: string;
  title?: string;
  readonly pathData: string;
}
`);

// ============================================================================
// 4. WEB COMPONENTS (dist/wc/)
// ============================================================================
const WC_DIR = path.join(DIST_DIR, 'wc');
ensureDir(WC_DIR);

const wcCode = `export const iconPaths = ${JSON.stringify(iconPathsMap)};
export const aliases = ${JSON.stringify(aliases)};

export class HaIconElement extends (typeof HTMLElement !== 'undefined' ? HTMLElement : class {}) {
  static get observedAttributes() {
    return ['name', 'size', 'color', 'title'];
  }
  connectedCallback() {
    this.render();
  }
  attributeChangedCallback() {
    this.render();
  }
  render() {
    if (typeof document === 'undefined') return;
    const rawName = this.getAttribute('name') || '';
    const resolved = aliases[rawName] || rawName;
    const d = iconPaths[resolved] || '';
    if (!d) {
      this.innerHTML = '';
      return;
    }
    const size = this.getAttribute('size') || '24';
    const color = this.getAttribute('color') || 'currentColor';
    const title = this.getAttribute('title');
    this.innerHTML = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="\${size}" height="\${size}" fill="\${color}" \${title ? 'role="img"' : 'aria-hidden="true"'} style="display:inline-block;vertical-align:middle">\${title ? \`<title>\${title}</title>\` : ''}<g transform="scale(1, -1) translate(0, -960)"><path d="\${d}"/></g></svg>\`;
  }
}

export function registerHaticons(tagName = 'ha-icon') {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, HaIconElement);
  }
}
`;
fs.writeFileSync(path.join(WC_DIR, 'index.mjs'), wcCode);
fs.writeFileSync(path.join(WC_DIR, 'index.js'), `"use strict";\nconst iconPaths = ${JSON.stringify(iconPathsMap)};\nconst aliases = ${JSON.stringify(aliases)};\nmodule.exports = { iconPaths, aliases };\n`);
fs.writeFileSync(path.join(WC_DIR, 'index.d.ts'), `export declare const iconPaths: Record<string, string>;
export declare const aliases: Record<string, string>;
export declare class HaIconElement extends HTMLElement {
  static readonly observedAttributes: string[];
  connectedCallback(): void;
  attributeChangedCallback(): void;
  render(): void;
}
export declare function registerHaticons(tagName?: string): void;
`);

// ============================================================================
// 5. REACT NATIVE (dist/react-native/)
// ============================================================================
const RN_DIR = path.join(DIST_DIR, 'react-native');
ensureDir(RN_DIR);

const rnJs = `"use strict";
const React = require("react");
const { Svg, G, Path } = require("react-native-svg");

const iconPaths = ${JSON.stringify(iconPathsMap)};
const aliases = ${JSON.stringify(aliases)};

const Haticon = React.forwardRef((props, ref) => {
  const { name, size = 24, color = "currentColor", ...rest } = props;
  const resolved = aliases[name] || name;
  const d = iconPaths[resolved] || "";
  if (!d) return null;
  return React.createElement(
    Svg,
    { ref, viewBox: "0 0 1024 1024", width: size, height: size, fill: color, ...rest },
    React.createElement(
      G,
      { transform: "scale(1, -1) translate(0, -960)" },
      React.createElement(Path, { d })
    )
  );
});
Haticon.displayName = "Haticon";

const exportsObj = { Haticon, iconPaths, aliases };
${icons.map(i => {
  const comp = toPascalCase(i.name);
  return `exportsObj.${comp} = React.forwardRef((props, ref) => React.createElement(Haticon, { ...props, ref, name: "${i.name}" }));`;
}).join('\n')}
module.exports = exportsObj;
`;

const rnMjs = `import * as React from "react";
import { Svg, G, Path } from "react-native-svg";

export const iconPaths = ${JSON.stringify(iconPathsMap)};
export const aliases = ${JSON.stringify(aliases)};

export const Haticon = React.forwardRef((props, ref) => {
  const { name, size = 24, color = "currentColor", ...rest } = props;
  const resolved = aliases[name] || name;
  const d = iconPaths[resolved] || "";
  if (!d) return null;
  return React.createElement(
    Svg,
    { ref, viewBox: "0 0 1024 1024", width: size, height: size, fill: color, ...rest },
    React.createElement(
      G,
      { transform: "scale(1, -1) translate(0, -960)" },
      React.createElement(Path, { d })
    )
  );
});
Haticon.displayName = "Haticon";

${icons.map(i => {
  const comp = toPascalCase(i.name);
  return `export const ${comp} = React.forwardRef((props, ref) => React.createElement(Haticon, { ...props, ref, name: "${i.name}" }));`;
}).join('\n')}
`;

fs.writeFileSync(path.join(RN_DIR, 'index.js'), rnJs);
fs.writeFileSync(path.join(RN_DIR, 'index.mjs'), rnMjs);
fs.writeFileSync(path.join(RN_DIR, 'index.d.ts'), `import * as React from 'react';
import type { SvgProps } from 'react-native-svg';
export interface HaticonProps extends SvgProps {
  name: string;
  size?: number | string;
  color?: string;
}
export declare const Haticon: React.ForwardRefExoticComponent<HaticonProps & React.RefAttributes<any>>;
export type IconComponent = React.ForwardRefExoticComponent<Omit<HaticonProps, 'name'> & React.RefAttributes<any>>;
${icons.map(i => `export declare const ${toPascalCase(i.name)}: IconComponent;`).join('\n')}
`);

// ============================================================================
// 6. FLUTTER / DART (dist/flutter/haticons.dart)
// ============================================================================
const FLUTTER_DIR = path.join(DIST_DIR, 'flutter');
ensureDir(FLUTTER_DIR);

const dartLines = [
  '// Generated by Haticons build pipeline. Do not edit manually.',
  `// Version: ${pkg.version} | Total Icons: ${icons.length}`,
  "import 'package:flutter/widgets.dart';",
  '',
  'class Haticons {',
  '  Haticons._();',
  "  static const String _fontFamily = 'Haticons';",
  ''
];
icons.forEach(icon => {
  const codeHex = icon.content.replace(/\\/g, '');
  const dartName = toCamelCase(icon.name);
  dartLines.push(`  static const IconData ${dartName} = IconData(0x${codeHex}, fontFamily: _fontFamily);`);
});
dartLines.push('}');
fs.writeFileSync(path.join(FLUTTER_DIR, 'haticons.dart'), dartLines.join('\n') + '\n');

// ============================================================================
// 7. ICONIFY JSON (dist/iconify/haticons.json)
// ============================================================================
const ICONIFY_DIR = path.join(DIST_DIR, 'iconify');
ensureDir(ICONIFY_DIR);

const iconifyIcons = {};
icons.forEach(icon => {
  const d = glyphPaths[icon.name] || '';
  iconifyIcons[icon.name] = {
    body: `<g transform="scale(1, -1) translate(0, -960)"><path fill="currentColor" d="${d}"/></g>`
  };
});

const iconifyAliases = {};
Object.entries(aliases).forEach(([aliasName, targetName]) => {
  iconifyAliases[aliasName] = { parent: targetName };
});

const iconifyJson = {
  prefix: 'hi',
  info: {
    name: 'Haticons',
    total: icons.length,
    version: pkg.version,
    author: { name: 'Prashant Singh', url: 'https://github.com/prashmaybe/haticons' },
    license: { title: 'GPL-3.0', spdx: 'GPL-3.0' }
  },
  width: 1024,
  height: 1024,
  icons: iconifyIcons,
  aliases: iconifyAliases
};
fs.writeFileSync(path.join(ICONIFY_DIR, 'haticons.json'), JSON.stringify(iconifyJson));

console.log(`Generated multi-platform packages (Svelte, SolidJS, Angular, Web Components, React Native, Flutter/Dart, Iconify JSON) for ${icons.length} icons.`);
