# Haticons Copilot Instructions

- Verify every icon name/alias against `dist/data/ai-index.json` or `llms-full.txt`. Never invent icon names.
- Never load `dist/data/paths.json` or full `dist/css/haticons.css` just to check icon names.
- Follow `llms.txt` for CSS classes (`hi-{name}`), utilities, modular category imports, React/Vue components (`Hi{PascalCase}` / `<Haticon name="{name}" />`), and accessibility (`aria-hidden="true"` for decorative icons).
- Run `npm run build` to regenerate generated AI assets (`llms.txt`, `llms-full.txt`, `dist/data/ai-index.json`), and `npm test` to verify.
