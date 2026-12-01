import React, { useEffect, useState } from 'react';
import { Dialog as RadixDialog } from 'radix-ui';
import { Command } from 'cmdk';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { cn } from '../../primitives/cn';
import { Menu } from '../Menu/Menu';
import { SearchTrigger } from '../SearchTrigger/SearchTrigger';

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: IconName;
  href?: string;
}

export interface SidebarLanguageOption {
  value: string;
  label: string;
}

export interface SidebarProps {
  brandLabel?: string;
  navItems: SidebarNavItem[];
  activeNavId?: string;
  defaultActiveNavId?: string;
  onNavChange?: (id: string) => void;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  languages?: SidebarLanguageOption[];
  language?: string;
  onLanguageChange?: (lang: string) => void;
  accountName?: string;
  accountSubtitle?: string;
  accountInitial?: string;
  mainContent?: React.ReactNode;
  className?: string;
}

const DEFAULT_LANGUAGES: SidebarLanguageOption[] = [
  { value: 'ko', label: '한국어' },
  { value: 'en', label: 'English' },
  { value: 'vi', label: 'Tiếng Việt' },
];

export function Sidebar({
  brandLabel = 'Default project',
  navItems,
  activeNavId,
  defaultActiveNavId,
  onNavChange,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  languages = DEFAULT_LANGUAGES,
  language: controlledLang,
  onLanguageChange,
  accountName = 'Thai Bang',
  accountSubtitle = 'Organization',
  accountInitial,
  mainContent,
  className,
}: SidebarProps) {
  const [internalNav, setInternalNav] = useState(defaultActiveNavId ?? navItems[0]?.id ?? '');
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const [internalLang, setInternalLang] = useState('en');
  const [searchOpen, setSearchOpen] = useState(false);

  const currentNav = activeNavId !== undefined ? activeNavId : internalNav;
  const isCollapsed = collapsed !== undefined ? collapsed : internalCollapsed;
  const currentLang = controlledLang !== undefined ? controlledLang : internalLang;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleCollapse = () => {
    const next = !isCollapsed;
    if (collapsed === undefined) setInternalCollapsed(next);
    onCollapsedChange?.(next);
  };

  const selectNav = (id: string) => {
    if (activeNavId === undefined) setInternalNav(id);
    onNavChange?.(id);
  };

  return (
    <div className={cn('ds-shell', isCollapsed && 'ds-app--sidebar-collapsed', className)}>
      <aside
        className="ds-sidebar"
        data-ds-sidebar=""
        data-collapsed={isCollapsed ? 'true' : undefined}
        aria-label="Sidebar navigation"
      >
        <div className="ds-sidebar__header">
          <button type="button" className="ds-sidebar__brand" aria-label={brandLabel}>
            <span className="ds-sidebar__brand-label">{brandLabel}</span>
            <span className="ds-sidebar__brand-chevron" aria-hidden="true">
              <Icon name="unfoldMore" size={12} />
            </span>
          </button>
          <button
            type="button"
            className="ds-sidebar__collapse"
            data-ds-sidebar-collapse=""
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!isCollapsed}
            onClick={toggleCollapse}
          >
            <span className="ds-sidebar__collapse-glyph" aria-hidden="true">
              <Icon name="leftPanelClose" size={18} />
            </span>
            <span className="ds-sidebar__logo-mark" aria-hidden="true">
              <Icon name="hexagon" size={20} filled />
            </span>
          </button>
        </div>

        <SearchTrigger
          className="ds-sidebar__search"
          data-ds-search-trigger=""
          aria-haspopup="dialog"
          aria-expanded={searchOpen}
          aria-keyshortcuts="Meta+K Control+K"
          onClick={() => setSearchOpen(true)}
        />

        <nav className="ds-nav" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = item.id === currentNav;
            return (
              <a
                key={item.id}
                href={item.href ?? `#${item.id}`}
                data-nav-id={item.id}
                aria-current={isActive ? 'page' : undefined}
                className={cn('ds-nav__item', isActive && 'is-active')}
                onClick={(e) => {
                  if (!item.href || item.href.startsWith('#')) e.preventDefault();
                  selectNav(item.id);
                }}
              >
                <span className="ds-nav__icon" aria-hidden="true">
                  <Icon name={item.icon} size={20} className="ds-nav__icon-line" />
                  <Icon name={item.icon} size={20} filled className="ds-nav__icon-fill" />
                </span>
                <span className="ds-nav__label">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="ds-sidebar__footer">
          <Menu
            sidebarMenu
            side={isCollapsed ? 'right' : 'top'}
            align="start"
            radioValue={currentLang}
            onRadioChange={(val) => {
              if (controlledLang === undefined) setInternalLang(val);
              onLanguageChange?.(val);
            }}
            trigger={
              <button type="button" className="ds-nav__item ds-menu__trigger">
                <Icon name="language" size={20} />
                <span className="ds-nav__label">Language</span>
              </button>
            }
            items={[
              { type: 'header', label: 'Choose language' },
              ...languages.map((lang) => ({
                type: 'radio' as const,
                value: lang.value,
                label: lang.label,
              })),
            ]}
          />

          <button
            type="button"
            className="ds-sidebar__account"
            aria-label={`${accountName} ${accountSubtitle}`}
          >
            <span className="ds-avatar" aria-hidden="true">
              {accountInitial ?? accountName.charAt(0).toUpperCase()}
            </span>
            <span className="ds-sidebar__account-info">
              <span className="ds-sidebar__account-title">{accountName}</span>
              <span className="ds-sidebar__account-support">{accountSubtitle}</span>
            </span>
          </button>
        </div>
      </aside>

      <RadixDialog.Root open={searchOpen} onOpenChange={setSearchOpen}>
        <RadixDialog.Portal>
          <RadixDialog.Overlay className="ds-dialog__backdrop" data-ds-search-dialog="">
            <RadixDialog.Content className="ds-cmd-palette" aria-describedby={undefined}>
              <RadixDialog.Title className="ds-button__sr-only">Search</RadixDialog.Title>
              <Command label="Search navigation">
                <div className="ds-cmd-palette-header">
                  <span className="ds-cmd-palette-icon" aria-hidden="true">
                    <Icon name="search" size={16} />
                  </span>
                  <Command.Input
                    className="ds-cmd-palette-input"
                    placeholder="Search for anything..."
                    aria-label="Search for anything"
                    autoFocus
                  />
                  <button
                    type="button"
                    className="ds-cmd-palette-kbd"
                    data-ds-search-close=""
                    onClick={() => setSearchOpen(false)}
                  >
                    esc
                  </button>
                </div>
                <Command.List className="ds-cmd-palette-list">
                  <Command.Empty className="ds-cmd-palette-empty">No matching pages</Command.Empty>
                  <Command.Group>
                    <div className="ds-cmd-palette-group-title">Navigation</div>
                    {navItems.map((item) => (
                      <Command.Item
                        key={item.id}
                        value={item.label}
                        className="ds-cmd-palette-item"
                        onSelect={() => {
                          selectNav(item.id);
                          setSearchOpen(false);
                        }}
                      >
                        <span className="ds-cmd-palette-item-icon" aria-hidden="true">
                          <Icon name={item.icon} size={16} />
                        </span>
                        <span className="ds-cmd-palette-label">{item.label}</span>
                      </Command.Item>
                    ))}
                  </Command.Group>
                </Command.List>
              </Command>
            </RadixDialog.Content>
          </RadixDialog.Overlay>
        </RadixDialog.Portal>
      </RadixDialog.Root>

      <main className="ds-main" aria-label="Workspace canvas">
        {mainContent}
      </main>
    </div>
  );
}
