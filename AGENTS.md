# AGENTS.md

Strict guardrails for AI agents working in the **OpenAI Platform Design System**. Read [`docs/DESIGN.md`](docs/DESIGN.md), [`docs/COMPONENTS.md`](docs/COMPONENTS.md), and [`.agents/rules/openai-ui-audit.md`](.agents/rules/openai-ui-audit.md) before modifying shared DS code.

## Source Map

- **Tokens**: `tokens/tokens.json` -> generated `tokens/tokens.css` & `tokens/tokens.dark.css` (`@layer ds.tokens`).
- **Styles**: `src/styles/{base,actions,forms,overlays,navigation,feedback,utilities,reduced-motion}.css` imported via `src/styles/index.css` -> bundled `dist/styles.css` (`@layer ds.tokens, ds.base, ds.components, ds.utilities`). Storybook-only `.ds-story*` styles belong in `.storybook/preview.css`.
- **Icons & Primitives**: `src/icons/{paths.ts,Icon.tsx}`, `src/primitives/{cn.ts,Listbox.tsx}`.
- **Components & Catalog**: `src/components/<Name>/<Name>.tsx` & `src/components/<Name>/<Name>.stories.tsx` (`33` `Default / Shared` components), re-exported from `src/index.ts` -> built to `dist/`.

## Non-Negotiable Rules

1. **Zero Literals & Inline Styles**: Zero hex/rgb/oklch literals in CSS, TS, TSX, or story files (`scripts/check-literals.mjs`). Zero `style="..."` or JSX `style={...}` attributes (set dynamic CSS variables via element refs). Keep `z-index` on `--z-*` scale tokens for shell/overlay layers.
2. **Cascade Hygiene**: Put component CSS inside `src/styles/{actions,forms,overlays,navigation,feedback}.css` (`@layer ds.components`), utilities in `utilities.css`, reduced-motion overrides in `reduced-motion.css`. Do not use `!important` outside `[hidden]` and `reduced-motion.css`.
3. **Typography (`400` Weight Rule)**: Use `var(--font-weight-normal)` (`400`) on body copy, labels, calendar headers/weekdays/dates, table headers/cells, filter chips, and dropdown items; `500` on primary/accent buttons; `600` only on designated headings.
4. **Zero-Border Tonal Elevation & Motion**: Keep inputs, triggers, and upload dropzones borderless (`border: 0`, `box-shadow: none`, `outline: 0`) across rest/hover/focus/expand/selected/dialog states. Animate `transform` and `opacity` only (`cubic-bezier(0.16, 1, 0.3, 1)`).
5. **Material Symbols Only**: Always render icons via `<Icon name="..." />` (`src/icons/Icon.tsx`, `viewBox="0 -960 960 960"`, `fill="currentColor"`). Never invent SVG paths or use Unicode glyph placeholders.
6. **UI Contract**: Shared components and stories must pass `scripts/check-ui-contract.mjs` (canonical `.ds-*` classes only, no product prefixes).

## Strict Surgical Edit & Clean Code Policy

1. **Strict Scope Lock**: Modify ONLY the files, components, selectors, and lines explicitly requested by the user. Never touch unrelated modules, stories, configs, comments, or formatting.
2. **Preserve Optimized Architecture**: Treat the existing codebase structure, public APIs, token pipeline, and CSS cascade architecture as already optimized. Do NOT refactor, reorganize, or alter working code outside the requested target.
3. **Minimal Surgical Diff**: Apply the narrowest possible fix at the exact responsible layer. If resolving an issue requires modifying an unmentioned file or shared contract, stop and ask for explicit confirmation first.
4. **Zero Code Clutter**: Produce clean, minimal diffs with zero dead code, unused imports/variables/selectors, redundant overrides, defensive shims, debug logs, or leftover scratch files.
5. **Convention & Contract Fidelity**: Reuse existing helpers, design tokens, `@layer` boundaries, and naming conventions without introducing duplicate or parallel patterns.
6. **Clean Diff Verification**: Review the final diff before finishing to guarantee 100% of changes map directly to the user's request and leave no unintended side effects.

## Verification

- After editing `tokens/tokens.json`: `npm run tokens:build && npm run tokens:check`
- After any token, CSS, component, or story change: `npm run ds:verify`
