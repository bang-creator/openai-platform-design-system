import fs from 'node:fs';
import path from 'node:path';

const errors = [];

function walkFiles(dir, filter) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { recursive: true })) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isFile() && filter(full)) out.push(full);
  }
  return out;
}

// 1. Collect all canonical .ds-* class definitions from src/styles/*.css
const styleDir = path.join('src', 'styles');
const styleFiles = fs.existsSync(styleDir)
  ? fs.readdirSync(styleDir).filter((f) => f.endsWith('.css')).sort()
  : [];
const baseCss = styleFiles
  .map((f) => fs.readFileSync(path.join(styleDir, f), 'utf8'))
  .join('\n');
const definedDsClasses = new Set(baseCss.match(/\.ds-[a-zA-Z0-9_-]+/g)?.map((s) => s.slice(1)) || []);

// 2. Forbid ad-hoc product prefixes anywhere in src/
const srcFiles = walkFiles('src', (f) => /\.(ts|tsx|css)$/.test(f));
for (const file of srcFiles) {
  const source = fs.readFileSync(file, 'utf8');
  if (/\bds-smt-[a-zA-Z0-9_-]*/.test(source)) {
    errors.push(`${file}: forbidden ad-hoc prefix "ds-smt-*" (use canonical .ds-* design system classes)`);
  }
  if (/\bds-analysing[a-zA-Z0-9_-]*/.test(source)) {
    errors.push(`${file}: forbidden ad-hoc class "ds-analysing*"`);
  }
}

// 3. Validate shared React components & stories (src/components/**)
const componentFiles = walkFiles('src/components', (f) => /\.(tsx)$/.test(f));

const FAKE_UNICODE_ICONS = /[⌂↶◇☰🔍⚙]/;
const HARDCODED_SVG_COLORS = /\b(?:fill|stroke)\s*=\s*["']\s*(?:white|black|#[0-9a-fA-F]{3,8})\s*["']/i;

for (const file of componentFiles) {
  const source = fs.readFileSync(file, 'utf8');
  const normalized = file.replace(/\\/g, '/');

  // 3a. No fake Unicode glyph icons or hardcoded SVG colors
  if (FAKE_UNICODE_ICONS.test(source)) {
    errors.push(`${file}: fake Unicode icon glyph detected; use Material Symbols via src/icons/Icon.tsx`);
  }
  if (HARDCODED_SVG_COLORS.test(source)) {
    errors.push(`${file}: hardcoded SVG fill/stroke color detected; use fill="currentColor" or stroke="currentColor"`);
  }

  // 3b. Sidebar ground-truth component anatomy & class check
  if (normalized.endsWith('src/components/Sidebar/Sidebar.tsx')) {
    const attrClassTokens = Array.from(source.matchAll(/\bclassName\s*=\s*"([^"]+)"/g)).flatMap((m) =>
      m[1].trim().split(/\s+/),
    );
    const cnClassTokens = Array.from(source.matchAll(/['"](ds-[a-zA-Z0-9_-]+)['"]/g)).map((m) => m[1]);
    for (const cls of new Set([...attrClassTokens, ...cnClassTokens])) {
      if (cls.startsWith('ds-') && !definedDsClasses.has(cls)) {
        errors.push(`${file}: unknown design-system class "${cls}" (not defined in src/styles/*.css)`);
      }
    }
    const requiredSidebarTokens = [
      'ds-shell',
      'ds-sidebar',
      'ds-sidebar__header',
      'ds-sidebar__brand',
      'ds-sidebar__collapse',
      'ds-sidebar__search',
      'ds-nav',
      'ds-nav__item',
      'ds-sidebar__footer',
      'ds-sidebar__account',
      'ds-avatar',
      'ds-main',
      'ds-cmd-palette',
    ];
    for (const token of requiredSidebarTokens) {
      if (!new RegExp(`\\b${token}\\b`).test(source)) {
        errors.push(`${file}: sidebar missing required ground-truth class "${token}"`);
      }
    }
    if (/\bds-sidebar__account-more\b/.test(source)) {
      errors.push(`${file}: hallucinated ".ds-sidebar__account-more" element (not present on platform.openai.com)`);
    }
  }

  if (normalized.endsWith('src/components/Sidebar/Sidebar.stories.tsx')) {
    const exports = Array.from(source.matchAll(/export\s+const\s+([A-Za-z0-9_]+)/g)).map((x) => x[1]);
    if (exports.length !== 1 || exports[0] !== 'Default') {
      errors.push(`${file}: sidebar story must export only "Default" (found: ${exports.join(', ') || 'none'})`);
    }
  }
}

// 4. Sidebar CSS Ground-Truth Contract in src/styles/navigation.css
const sidebarRuleCount = (baseCss.match(/^\.ds-sidebar\s*\{/gm) || []).length;
if (sidebarRuleCount !== 1) {
  errors.push(`src/styles/*.css: expected exactly 1 canonical .ds-sidebar rule (found ${sidebarRuleCount})`);
}
if (!/^\.ds-sidebar\s*\{[^}]*color\s*:\s*var\(--color-semantic-text-sidebar\)/m.test(baseCss)) {
  errors.push('src/styles/*.css: .ds-sidebar must use color:var(--color-semantic-text-sidebar)');
}
if (!/^\.ds-sidebar__collapse\s*\{[^}]*color\s*:\s*var\(--color-semantic-text-sidebar-secondary\)/m.test(baseCss)) {
  errors.push('src/styles/*.css: .ds-sidebar__collapse must use color:var(--color-semantic-text-sidebar-secondary)');
}
if (/\.ds-nav__item\s+svg\s*\{[^}]*(?:fill\s*:\s*none|stroke\s*:\s*currentColor)/i.test(baseCss)) {
  errors.push('src/styles/*.css: .ds-nav__item svg must not force fill:none or stroke:currentColor');
}
if (!/^\.ds-avatar\s*\{[^}]*width\s*:\s*24px\s*;\s*height\s*:\s*24px/m.test(baseCss)) {
  errors.push('src/styles/*.css: .ds-avatar must enforce 24x24px platform dimensions');
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('ui-contract:ok');
