# OpenAI Platform Design System

Token-backed OpenAI Platform UI library built with **React + TypeScript** on accessible headless primitives (`radix-ui`, `react-day-picker`, `cmdk`) and layered CSS for Dark and Light mode interfaces (`33` `Default / Shared` components).

## Quick Start

```bash
npm install
npm run storybook
```

Open `http://127.0.0.1:6006` to inspect all `33` `Default / Shared` components across Dark and Light themes.

## Repository Layout

```text
tokens/             # Single token source (tokens.json) + generated CSS tokens (@layer ds.tokens)
src/
  styles/           # Modular @layer CSS (base, actions, forms, overlays, navigation, feedback, utilities, reduced-motion)
  icons/            # Material Symbols path registry (paths.ts) & <Icon /> component
  primitives/       # Shared internal helpers (cn, Listbox)
  components/       # 33 React + TypeScript components and *.stories.tsx files
  index.ts          # Public ESM entry point
dist/               # Built library output (index.js, index.d.ts, styles.css)
docs/
  DESIGN.md         # Visual contract, typography, elevation, @layer & --z-* spec
  COMPONENTS.md     # Setup, tokens, 33-component reference, headless architecture
  CHANGELOG.md      # Release history
scripts/            # Token build/check, literal & UI contract gates
```

## Usage & CSS Cascade

```tsx
import { Button, Dropdown } from 'openai-platform-design-system';
import 'openai-platform-design-system/styles.css';
```

You can also import `./tokens.css` + `./tokens.dark.css` individually. All CSS is organized under:

```css
@layer ds.tokens, ds.base, ds.components, ds.utilities;
```

Base resets use low-specificity `:where([data-theme], .ds-root)` selectors so host applications are not unexpectedly overridden. Set `data-theme="dark"` (primary) or `data-theme="light"` on `<html>` (or wrap a container with `.ds-root`).

## Scripts & Verification

```bash
npm run tokens:build   # Regenerate tokens/tokens.css & tokens/tokens.dark.css from tokens/tokens.json
npm run tokens:check   # Validate core token invariants and @layer tokens declaration
npm run ds:check       # Enforce 0 inline styles, 0 color literals, and shared UI contracts
npm run typecheck      # Run TypeScript compiler checks (tsc --noEmit)
npm run build          # Build dist/index.js, dist/styles.css, and .d.ts declarations
npm run ds:verify      # Full gate: tokens:check + ds:check + typecheck + build + build-storybook
```

## Contribution Flow

- Create a focused branch (`git switch -c feat/<short-name>`), never force-push `main`, and avoid committing build output (`dist/`, `storybook-static/`), temporary screenshots, or product-only experiments into shared `src/components/`.
- Run `npm run ds:verify` before opening a PR, and update [`docs/CHANGELOG.md`](docs/CHANGELOG.md) when changing shared tokens or component contracts.
- For full visual specs and component contracts, read [`docs/DESIGN.md`](docs/DESIGN.md) and [`docs/COMPONENTS.md`](docs/COMPONENTS.md).
