# Changelog

## 0.3.0 — React + TypeScript Migration & Vanilla Retirement

- **React + TypeScript Library (`src/`, `dist/`)**: Rebuilt all `33` `Default / Shared` components (`86` stories) in TypeScript on accessible headless primitives (`radix-ui`, `react-day-picker`, `cmdk`), bundled via Vite (`dist/index.js`, `dist/styles.css`) with full `.d.ts` declarations.
- **Portal & State Parity**: Extended `@layer` stylesheets in `src/styles/` for Radix Portals (`[data-radix-popper-content-wrapper]` on `--z-*` scale), `[data-state]` / `[data-highlighted]` / `cmdk` attributes, and `react-day-picker` v10 table classes with zero Dark/Light computed-style or Material Symbols drift.
- **Vanilla Retirement**: Removed legacy `vanilla/`, `.storybook-vanilla/`, `storybook-static-vanilla/`, and `scripts/build_vanilla.mjs`; switched `package.json` `exports`, `scripts`, `ds:check`, and documentation to `src/` and `dist/`.

## 0.2.0 — Phase 1 Foundation Cleanup & Production CSS Hardening

- **Cascading & Isolation**: Wrapped tokens and stylesheets in `@layer ds.tokens, ds.base, ds.components, ds.utilities`, scoped element resets via `:where([data-theme], .ds-root)`, separated Storybook-only `.ds-story*` and placement grid rules into `.storybook/preview.css`, and eliminated non-utility `!important` overrides across form, overlay, navigation, and feedback styles.
- **Z-Index Scale & Tokens**: Consolidated token source at `tokens/tokens.json` and added `--z-{base,sticky,dropdown,tooltip,popover,toast,modal,command}` tokens.
- **Icons**: Replaced the remaining DatePicker preset inline `<svg>` in `vanilla/js/overlays.js` with `icon('check')` from `vanilla/icons.js`.
- **Docs & Repo Hygiene**: Trimmed `.agents/` to core `openai-ui-audit` rule + skill only, consolidated `docs/design-system/*` into `docs/DESIGN.md` and `docs/COMPONENTS.md`, updated `AGENTS.md` and `README.md`, and trimmed `package.json` `"files"`.

## 0.1.0 — Standalone OpenAI Platform Design System (Vanilla Baseline)

- Modularized `vanilla/styles/` (`00..05`) and `vanilla/js/` (`forms`, `overlays`, `navigation`, `feedback`) with a 45-icon Material Symbols helper (`vanilla/icons.js`).
- Removed legacy product-specific prototype files and finalized all `33` `Default / Shared` Storybook components in Dark & Light modes with zero-border tonal elevation, `400` font-weight parity, upward Pagination menu without layout shift, saturated Info notifications, and interactive Progress Indicator & Search Command Dialog.
