# Haticons — AI Agent Instructions

## Ground Truth & Anti-Hallucination
- **Never** invent icon names, CSS classes, or component names.
- Always verify every icon exists in `dist/data/ai-index.json` (machine-readable, no SVG paths) or `llms-full.txt` (human/LLM compact catalog).
- **Zero Context Bloat**: Do **NOT** read `dist/data/paths.json`, `dist/data/paths.js`, `dist/data/paths.mjs`, or full `dist/css/haticons.css` unless you specifically need raw SVG path geometry.

## Quick Reference
- Overview & API patterns: `llms.txt`
- Exact icon list + aliases: `llms-full.txt`
- Machine-readable index: `dist/data/ai-index.json` (`haticons/data/ai-index.json`)
- CSS class: `hi-{name}` | Dynamic component: `<Haticon name="{name}" />` | Named component: `Hi{PascalCase}`
- Programmatic check: `getIcon('name')` from `haticons` (resolves canonical aliases automatically).

## Build & Verify
- `npm run build` regenerates all assets including `llms.txt`, `llms-full.txt`, and `dist/data/ai-index.json`. Never edit those generated files by hand; edit `scripts/generate-ai.js` or `code/data/icons.json` / `scripts/categories.js`.
- `npm test` runs `scripts/verify-release.js` to validate the build.
- Docs & release format rules: follow `templates/DOCS_STYLE_GUIDE.md` and the templates in `templates/` (`CHANGELOG.template.md`, `README.template.md`, `changelog-entry.template.html`).
