# OpenAI Platform Design Contract

Single visual and architectural specification for the **OpenAI Platform Design System**. Token source of truth: [`tokens/tokens.json`](../tokens/tokens.json) → [`tokens/tokens.css`](../tokens/tokens.css) & [`tokens/tokens.dark.css`](../tokens/tokens.dark.css).

## 1. Visual Philosophy & Elevation

- **Neutral Grayscale + Semantic Accents**: Surface hierarchy relies on neutral grays; accents (`#0285ff` control accent, status tokens) carry semantic state only.
- **Zero-Border Tonal Elevation**: Resting, hovered, focused, and expanded inputs, triggers, uploaders, cards, notifications, and overlays avoid harsh hairline borders (`border: 0`, `box-shadow: none`, `outline: 0`) and step cleanly across tonal surfaces (`canvas` / `surface` → `surface-secondary` → `menu` / `surface-elevated`), paired with `--shadow-float` on floating layers.
- **Zero Color Literals**: Never hard-code hex/rgb/oklch literals in CSS, JS, JSX, or templates. Add or update semantic tokens in `tokens/tokens.json` and rebuild.

## 2. Typography & Scale (`400` Weight Rule)

- **Font Family**: OpenAI Sans (`--font-family-sans`) + monospace (`--font-family-mono`).
- **`400` Normal Weight Default**: Body copy, labels, calendar month/weekday/date numbers, table headers/cells, filter chips, and dropdown items use `var(--font-weight-normal)` (`400`).
- **Contrast Weights**: Reserve `var(--font-weight-medium)` (`500`) for primary/accent button labels and `var(--font-weight-semibold)` (`600`) strictly for designated page/modal headings (`--font-size-heading-md`).
- **Spacing & Radii**: `4px` base spacing grid (`--space-1`..`--space-10`); compact `32px` controls (`28px` small); `--radius-md` (`8px`) small/nested controls, `--radius-lg` (`10px`) inputs/buttons, `--radius-xl`/`2xl` cards/tables/popovers, `--radius-full` pills.

## 3. CSS Cascade Architecture (`@layer` & `--z-*` Scale)

All shipped CSS declares four explicit cascade layers so the DS embeds safely into host apps (e.g. Tailwind, Next.js, legacy CSS) without leaking global styles or `!important` specificity wars:

```css
@layer ds.tokens, ds.base, ds.components, ds.utilities;
```

- `ds.tokens`: `:root` and dark-mode CSS variables (`tokens.css`, `tokens.dark.css`).
- `ds.base`: `:where([data-theme], .ds-root)` low-specificity typography/box-sizing reset and layout containers (`.ds-app`, `.ds-main`, `.ds-page`, `.ds-card`, `.ds-stack`, `.ds-row`).
- `ds.components`: `.ds-*` component rules (`src/styles/{actions,forms,overlays,navigation,feedback}.css`).
- `ds.utilities`: `[hidden]`, universal disabled cursor (`cursor: not-allowed`), utility classes, and reduced-motion overrides (`src/styles/utilities.css`, `src/styles/reduced-motion.css`).

**Z-Index Scale (`--z-*`)**:

| Token | Value | Role |
| --- | --- | --- |
| `--z-base` | `1` | Local stacking within components |
| `--z-sticky` | `20` | Sidebar & sticky layout chrome |
| `--z-dropdown` | `50` | Select, Dropdown, Filter, Menu, Popover, DatePicker |
| `--z-tooltip` | `60` | Tooltips |
| `--z-popover` | `80` | Elevated sidebar collapse tooltips / secondary popouts |
| `--z-toast` | `90` | Floating notifications |
| `--z-modal` | `100` | Modal & Drawer backdrops |
| `--z-command` | `120` | Command Palette / Search Dialog |

## 4. Layout Shell

- Desktop shell: `260px` sidebar (`56px` collapsed) and `54px` topbar (`--layout-*` tokens).
- Mobile: compact collapsed rail below `768px`; flexible `min-width: 0` main column so tables and inputs never overflow horizontally.
- Settings rows align label + control horizontally on desktop and stack cleanly on narrow viewports.

## 5. Icons, Motion & Content Discipline

- **Icons (Material Symbols Only)**: Render all UI icons via `<Icon name="..." />` from `src/icons/Icon.tsx` (`viewBox="0 -960 960 960"`, `fill="currentColor"`). Never fabricate SVG paths, hardcode hex colors inside SVGs, or use Unicode placeholder glyphs.
- **GPU Motion**: Animate `transform` and `opacity` only using `cubic-bezier(0.16, 1, 0.3, 1)` (`150ms` micro-interactions / `scale(0.98)` press, `200ms` modals/expanders) and respect `prefers-reduced-motion: reduce` and `[data-reduced-motion="true"]`.
- **UI Copy**: Concise 1–3 word labels, zero decorative sparkle/greetings, zero fabricated metrics, and explicit empty/loading/disabled/error/focus states in both Light and Dark themes.
