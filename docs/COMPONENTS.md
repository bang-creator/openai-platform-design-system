# Component Reference & Exports

Authoritative component, token, and integration guide for humans and AI agents.

## 1. Quick Setup (React + TypeScript)

```tsx
// App root or main.tsx (set data-theme="dark" or "light" on <html> or wrap with .ds-root)
import { Button, Badge, Sidebar, Icon } from 'openai-platform-design-system';
import 'openai-platform-design-system/styles.css';
```

**Package Exports (`package.json`)**:
- `.`: [`dist/index.js`](../dist/index.js) + [`dist/index.d.ts`](../dist/index.d.ts) (33 React components, `<Icon />`, `MATERIAL_ICON_PATHS`, types)
- `./styles.css`: [`dist/styles.css`](../dist/styles.css)
- `./tokens.css`, `./tokens.dark.css`, `./tokens.json`: [`tokens/`](../tokens/tokens.css)

## 2. Core Tokens & Layout Helpers

- **Backgrounds**: `--color-semantic-background-{canvas,surface,surface-elevated,surface-secondary,sidebar,sidebar-active,menu,menu-hover,menu-danger-hover,segmented,segmented-thumb}`
- **Text**: `--color-semantic-text-{primary,secondary,tertiary,inverse,danger,success,warning,info,sidebar,sidebar-secondary}`
- **Controls & Borders**: `--color-semantic-accent-control`, `--color-semantic-ring-focus`, `--color-semantic-border-{subtle,default,strong}`
- **Notifications**: `--color-semantic-notification-info-{background,text,icon}`, plus `--color-semantic-badge-{default,green,red,blue,purple,yellow,orange,cyan,success,danger,warning,info}-{background,text,border,dot,halo}`
- **Layers & Elevations**: `--z-{base,sticky,dropdown,tooltip,popover,toast,modal,command}`, `--shadow-{hairline,sm,md,lg,thumb,menu,float}`
- **Layout helpers**: `.ds-stack`, `.ds-row`, `.ds-grid`, `.ds-card`, `.ds-shell`, `.ds-sidebar`, `.ds-main`
- **Utilities (`@layer ds.utilities`)**: `.ds-text-accent`, `.ds-text-secondary`, `.ds-flex`, `.ds-inline-flex`, `.ds-items-center`, `.ds-gap-2`, `.ds-ml-auto`, `.ds-mr-2`, `.ds-self-end`, `.ds-toolbar--visible`

## 3. Shared Component Catalog (`33` components)

All components live in `src/components/<Name>/<Name>.tsx` (cataloged in `*.stories.tsx`), styled by `src/styles/{actions,forms,overlays,navigation,feedback}.css`, and exported from [`src/index.ts`](../src/index.ts):

| Component | Root & Modifiers | Key Children / Slots | JS Hook (`data-ds-*`) |
| --- | --- | --- | --- |
| **Badge** | `.ds-badge` `--{default,green,red,blue,purple,yellow,orange,cyan,success,danger,warning,info}` `--pill` `--circle` `--sm` | `.ds-badge__indicator` + `.ds-badge__dot`, `.ds-badge__icon` | — |
| **Breadcrumb** | `.ds-breadcrumb` `--heading` | `__link`, `__separator`, `__current`, `__dropdown`, `__trigger`, `__badge` | `data-ds-dropdown`, `data-ds-dropdown-value` |
| **Button** | `.ds-button` `--{primary,accent,secondary,outline,ghost,danger,danger-solid,danger-soft,ultra}` `--sm` `--pill` `--icon` `--block` `--loading` `--action` | `__spinner`, `__sparkles`, `__action-{content,morph,label,icon-slot,phase,arrow,spinner,check}`, `.ds-icon-button` | `data-ds-action-button` |
| **Checkbox** | `label.ds-checkbox` | `input[type="checkbox"]`, `__control`, `__check`, `__dash` | `disabled`, `indeterminate` |
| **Code Snippet** | `.ds-code-snippet` `--{singleline,inline,multiline}` | `__header`, `__lang`, `__body`, `__lines`, `__pre`, `__code`, `__copy-btn`, `.ds-code-token--{keyword,function,string,number}` | Wired copy button |
| **Contained List** | `.ds-contained-list` | `__top`, `__title`, `__metrics`, `__table-wrap`, `__table`, `__model`, `__tier-select` | Optional `data-ds-select` |
| **Content Switcher** | `.ds-segmented` `--sm` `--pill` `--block` `--ghost` | `.ds-segmented__thumb`, `button` children | `data-ds-segmented` (`ds-change`) |
| **Data Table** | `.ds-table-wrap` > `table.ds-table` | `__col-check`, `__th-content`, `__sortable`, `__sort-icon`, `__actions`, `__empty-row`, `.ds-platform-empty` | Checkbox & sort handlers |
| **Date Picker** | `.ds-date-picker` `--navigation` `--single-month` | `__trigger`, `__dialog`, `__presets`, `__preset`, `__dual-calendar` / `__single-calendar`, `__month-header`, `__day` (`--start`/`--end`/`--empty`), `__cell--range-{start,mid,end}` | `data-ds-date-picker`, `data-ds-open` |
| **Dropdown** | `.ds-dropdown` `--sm` | `__trigger`, `__value`, `__menu`, `.ds-search-input`, `__list`, `__item`, `__check` (`--empty`) | `data-ds-dropdown`, `data-ds-dropdown-value`, `data-ds-open` |
| **File Uploader** | `.ds-dropzone` / `.ds-file-item` | `__input`, `__icon`, `__text`, `__file-icon` | `data-ds-dropzone` |
| **Filter** | `.ds-filter`, `.ds-filter-pill`, `.ds-filter-bar` | `__trigger`, `__icon`, `__clear`, `__menu`, `__list`, `__item`, `__check`, `__empty`, `.ds-filter-reset` | `data-ds-filter`, `data-ds-filter-value`, `data-ds-filter-reset`, `data-ds-open`, `data-active` |
| **Form** | `.ds-form-panel` | `.ds-form-section`, `.ds-form-row` (`--stack`, `__top`, `__label`, `__helper`), `.ds-form-slider` | Composes Switch, Slider, Dropdown, Segmented |
| **Link** | `a.ds-link` `--external` `--subtle` | `__text`, `__icon` | `aria-disabled="true"` / `.is-disabled` |
| **Menu** | `.ds-menu` `--block` `--top` | `__trigger` (`--icon`), `__content`, `__header`, `__item` (`__item-left`, `__item-right`, `__icon`, `__check`, `__chevron`), `__separator` | `data-ds-menu`, `data-ds-open` |
| **Modal** | `[role="dialog"]` (`hidden`) | `.ds-dialog__backdrop`, `.ds-dialog`, `__header`, `__title`, `__description`, `__body`, `__footer`, `__counter` | `data-ds-dialog-open`, `data-ds-dialog-close` |
| **Notification** | `.ds-callout` / `.ds-toast` `--{default,success,warning,danger,error,orange,info}` `--inline` `--floating` | `__icon`, `__content`, `__title`, `__close` | `data-ds-toast-trigger` |
| **Number Input** | `.ds-number-stepper` | `__btn`, `__input` (`.ds-input`), `.ds-input-group__unit` | `data-ds-number-stepper` |
| **Pagination** | `.ds-pagination` `--inline` `--flush` | `__left`, `__right`, `__pages`, `__page`, `__btn` (`--nav`), `__ellipsis`, `__rows-per-page`, `__summary`, `__status` | `data-ds-pagination`, `data-ds-pagination-inline`, `data-ds-page-*`, `data-ds-rows-*` |
| **Popover** | `.ds-popover` `--{top,top-start,top-end,bottom,bottom-start,bottom-end,left,right}` | `__trigger`, `__content` (`hidden`), `__header`, `__title`, `__body`, `__footer` | `data-ds-popover`, `data-ds-popover-close`, `data-ds-open` |
| **Progress Bar** | `.ds-progress-bar` `--sm` `--indeterminate` `--{accent,success,warning,danger}` | `.ds-progress-bar__fill` (`scaleX(var(--ds-progress))`) | `[role="progressbar"]` (`aria-valuenow`) |
| **Progress Indicator** | `.ds-progress-indicator` `--horizontal` `--vertical` | `.ds-progress-indicator__halo-track`, `.ds-progress-step` (`__indicator`, `__marker`, `__line`, `__content`, `__title`, `__desc`) | `data-ds-progress-indicator`, `data-active-index` |
| **Radio Button** | `label.ds-radio` | `input[type="radio"]`, `__control`, `__dot`, `__label` | Native radio state |
| **Scroll Bar** | `.ds-scroll-area` `--vertical` `--horizontal` | `.ds-scrollbar`, `.ds-scroll-list` / `.ds-scroll-row` / `.ds-scroll-card` | Pure CSS scrollbar tokens |
| **Search Input** | `.ds-search-input` `--pill` `--block` | `__icon`, `__field`, `__clear` | `data-ds-search-input` |
| **Search Trigger** | `button.ds-search-trigger` | `__icon`, `__label`, `__kbd` | `data-ds-search-trigger` |
| **Sidebar** | `.ds-shell` > `aside.ds-sidebar` + `main.ds-main` | `.ds-sidebar__{header,brand,collapse,collapse-glyph,logo-mark,search,footer,account,account-popover}`, `.ds-nav` > `.ds-nav__item`, `.ds-cmd-palette*` | `data-ds-sidebar`, `data-ds-sidebar-collapse`, `data-ds-search-{dialog,trigger,input,close}` |
| **Slider** | `input.ds-slider[type="range"]` | `.ds-slider__track`, `.ds-slider__label`, `.ds-slider__readout` | `data-ds-slider`, `data-ds-readout` |
| **Structured List** | `.ds-structured-list` | `__row`, `__key`, `__val` | — |
| **Tabs** | `[data-ds-tabs]` | `.ds-tabs` (`--block`), `.ds-tab`, `.ds-tab__content`, `.ds-tabs__indicator`, `.ds-tabpanel` | `data-ds-tabs` |
| **Text Input** | `.ds-input` `--sm` `--pill` `--block` `--multiline` / `.ds-textarea` | `.ds-input-wrap`, `.ds-input-group` (`__prefix`, `__unit`), `.ds-clear-btn`, `.ds-password-toggle`, `.ds-field-helper`, `.ds-field-error` | `data-ds-clearable`, `data-ds-password-wrap`, `data-invalid` |
| **Toggle** | `label.ds-switch` | `__control`, `__thumb`, `__content`, `__title`, `__desc` | `data-ds-switch` |
| **Tool Tips** | `.ds-tooltip` `--{top,bottom,left,right,...}` | `.ds-tooltip__content` | Pure CSS hover/focus |

## 4. Headless Architecture & Portal Stack

- **Headless Primitives**: Built on `radix-ui` (`Dialog`, `Popover`, `Select`, `DropdownMenu`, `Tooltip`, `Tabs`, `Checkbox`, `RadioGroup`, `Switch`, `Slider`), `react-day-picker` v10 (`DatePicker`), and `cmdk` (`Sidebar` command search dialog).
- **Portal & State Parity**: Overlay CSS (`src/styles/overlays.css`, `src/styles/forms.css`) targets both `[data-radix-popper-content-wrapper]` layers (`--z-dropdown`, `--z-tooltip`, `--z-popover`) and Radix/cmdk attributes (`[data-side]`, `[data-state="open|closed|checked|indeterminate|on|active"]`, `[data-highlighted]`, `[data-selected="true"]`), keeping floating menus unclipped inside `overflow: hidden` ancestors.
