# Haticons — Claude Instructions

See `AGENTS.md` for full rules. Key constraints:
- **Anti-hallucination**: Verify every icon name/alias against `dist/data/ai-index.json` or `llms-full.txt` before emitting code.
- **Zero context bloat**: Never read `dist/data/paths.*` or full `dist/css/haticons.css` to look up icon names; use `llms-full.txt` or `dist/data/ai-index.json`.
- **Single source of truth**: Run `npm run build` to regenerate `llms.txt`, `llms-full.txt`, and `dist/data/ai-index.json`. Run `npm test` to verify.
