#!/usr/bin/env node
/**
 * haticons-mcp.js — Zero-dependency stdio MCP server for Haticons.
 * Backed by dist/data/ai-index.json (no SVG path geometry) to prevent
 * icon hallucination and avoid context bloat.
 *
 * Usage:
 *   npx haticons-mcp
 *   node bin/haticons-mcp.js
 */

'use strict';

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const AI_INDEX_PATH = path.resolve(__dirname, '..', 'dist', 'data', 'ai-index.json');
const index = JSON.parse(fs.readFileSync(AI_INDEX_PATH, 'utf-8'));

// Build flat lookup maps once at startup
const iconToCategory = {};
const allIcons = [];
for (const [category, names] of Object.entries(index.categories)) {
  for (const name of names) {
    iconToCategory[name] = category;
    allIcons.push(name);
  }
}
const aliases = index.aliases || {};

function toPascalCase(name) {
  return name
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function buildIconPayload(canonicalName, requestedName) {
  const pascal = toPascalCase(canonicalName);
  const component = `${index.componentPrefix}${pascal}`;
  const category = iconToCategory[canonicalName] || 'unknown';
  const payload = {
    found: true,
    name: canonicalName,
    category,
    cssClass: `${index.prefix}${canonicalName}`,
    component,
    usage: {
      html: `<i class="${index.prefix}${canonicalName}" aria-hidden="true"></i>`,
      react: `import { ${component} } from 'haticons/react';`,
      dynamicReact: `<Haticon name="${canonicalName}" />`,
      vue: `import { ${component} } from 'haticons/vue';`,
      svelte: `import { ${component} } from 'haticons/svelte';`,
      solid: `import { ${component} } from 'haticons/solid';`,
      angular: `import { ${component} } from 'haticons/angular';`,
      wc: `<haticons-icon name="${canonicalName}"></haticons-icon>`,
      reactNative: `import { ${component} } from 'haticons/react-native';`,
      svg: `https://cdn.jsdelivr.net/npm/haticons@${index.version}/dist/svg/${canonicalName}.svg`
    }
  };
  if (requestedName && requestedName !== canonicalName) {
    payload.resolvedFromAlias = requestedName;
  }
  return payload;
}

function searchIcons(query, category, limit = 20) {
  const q = String(query || '')
    .trim()
    .toLowerCase();
  const qNorm = q.replace(/[\s_-]+/g, '');
  const maxResults = Math.max(1, Math.min(100, Number(limit) || 20));
  const seen = new Set();
  const results = [];

  const pool = category ? index.categories[category] || [] : allIcons;
  const matches = (str) => {
    const s = str.toLowerCase();
    return s.includes(q) || (qNorm && s.replace(/[\s_-]+/g, '').includes(qNorm));
  };

  // Exact match first
  if (q && iconToCategory[q] && (!category || iconToCategory[q] === category)) {
    seen.add(q);
    results.push({
      name: q,
      category: iconToCategory[q],
      cssClass: `${index.prefix}${q}`,
      component: `${index.componentPrefix}${toPascalCase(q)}`
    });
  }
  if (q && aliases[q]) {
    const target = aliases[q];
    if (!seen.has(target) && (!category || iconToCategory[target] === category)) {
      seen.add(target);
      results.push({
        name: target,
        category: iconToCategory[target],
        cssClass: `${index.prefix}${target}`,
        component: `${index.componentPrefix}${toPascalCase(target)}`,
        alias: q
      });
    }
  }

  // Substring matches on canonical names
  for (const name of pool) {
    if (results.length >= maxResults) break;
    if (seen.has(name)) continue;
    if (!q || matches(name)) {
      seen.add(name);
      results.push({
        name,
        category: iconToCategory[name],
        cssClass: `${index.prefix}${name}`,
        component: `${index.componentPrefix}${toPascalCase(name)}`
      });
    }
  }

  // Substring matches on aliases
  if (q && results.length < maxResults) {
    for (const [alias, target] of Object.entries(aliases)) {
      if (results.length >= maxResults) break;
      if (seen.has(target)) continue;
      if (category && iconToCategory[target] !== category) continue;
      if (matches(alias)) {
        seen.add(target);
        results.push({
          name: target,
          category: iconToCategory[target],
          cssClass: `${index.prefix}${target}`,
          component: `${index.componentPrefix}${toPascalCase(target)}`,
          alias
        });
      }
    }
  }

  return {
    version: index.version,
    query: q,
    category: category || null,
    count: results.length,
    results
  };
}

function getIcon(rawName) {
  const name = String(rawName || '')
    .trim()
    .toLowerCase()
    .replace(/^hi-/, '');
  if (!name) {
    return { found: false, error: 'Icon name is required.' };
  }
  if (iconToCategory[name]) {
    return buildIconPayload(name);
  }
  if (aliases[name]) {
    return buildIconPayload(aliases[name], name);
  }
  const suggestions = searchIcons(name, null, 5).results.map((r) => r.name);
  return {
    found: false,
    name,
    error: `Icon "${name}" does not exist in Haticons v${index.version}.`,
    suggestions
  };
}

const TOOLS = [
  {
    name: 'search_icons',
    description:
      'Search Haticons canonical icon names and aliases without loading SVG paths. Always use this before writing icon classes or imports.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Keyword to search icon names and aliases (e.g. "cart", "arrow", "github").'
        },
        category: {
          type: 'string',
          description: 'Optional category filter (e.g. "commerce", "brands", "interface").'
        },
        limit: { type: 'number', description: 'Max results to return (default 20, max 100).' }
      },
      required: ['query']
    }
  },
  {
    name: 'get_icon',
    description:
      'Verify an exact icon name or alias and return its canonical name, CSS class, React/Vue component name, and usage snippets.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Icon name or alias (with or without hi- prefix).' }
      },
      required: ['name']
    }
  },
  {
    name: 'list_categories',
    description: 'List all Haticons categories and their icon counts.',
    inputSchema: { type: 'object', properties: {} }
  },
  {
    name: 'list_icons_in_category',
    description: 'List all canonical icon names in a specific Haticons category.',
    inputSchema: {
      type: 'object',
      properties: {
        category: { type: 'string', description: 'Category name (e.g. "commerce", "directional").' }
      },
      required: ['category']
    }
  },
  {
    name: 'get_utilities',
    description:
      'Get valid Haticons utility classes (sizes, transforms, animations, variants) and package exports.',
    inputSchema: { type: 'object', properties: {} }
  }
];

function callTool(name, args) {
  switch (name) {
    case 'search_icons':
      return searchIcons(args.query, args.category, args.limit);
    case 'get_icon':
      return getIcon(args.name);
    case 'list_categories': {
      const categories = Object.entries(index.categories).map(([cat, names]) => ({
        category: cat,
        count: names.length
      }));
      return {
        version: index.version,
        totalIcons: index.counts.icons,
        totalCategories: categories.length,
        categories
      };
    }
    case 'list_icons_in_category': {
      const cat = String(args.category || '')
        .trim()
        .toLowerCase();
      const names = index.categories[cat];
      if (!names) {
        return {
          found: false,
          error: `Unknown category "${cat}".`,
          available: Object.keys(index.categories)
        };
      }
      return { found: true, category: cat, count: names.length, icons: names };
    }
    case 'get_utilities':
      return {
        version: index.version,
        prefix: index.prefix,
        componentPrefix: index.componentPrefix,
        utilities: index.utilities,
        exports: index.exports
      };
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

function send(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

function handleRequest(req) {
  const { id, method, params } = req;

  if (method === 'initialize') {
    send({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'haticons-mcp', version: index.version }
      }
    });
    return;
  }

  if (method === 'notifications/initialized' || method === 'notifications/cancelled') {
    return;
  }

  if (method === 'ping') {
    send({ jsonrpc: '2.0', id, result: {} });
    return;
  }

  if (method === 'tools/list') {
    send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    return;
  }

  if (method === 'tools/call') {
    try {
      const data = callTool(params.name, params.arguments || {});
      send({
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: JSON.stringify(data, null, 2) }]
        }
      });
    } catch (err) {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          isError: true,
          content: [{ type: 'text', text: err.message }]
        }
      });
    }
    return;
  }

  if (id !== undefined) {
    send({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` }
    });
  }
}

const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    handleRequest(JSON.parse(trimmed));
  } catch (err) {
    send({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: `Parse error: ${err.message}` }
    });
  }
});
