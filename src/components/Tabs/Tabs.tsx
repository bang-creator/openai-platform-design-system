import React, { useLayoutEffect, useRef, useState } from 'react';
import { Tabs as RadixTabs } from 'radix-ui';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { cn } from '../../primitives/cn';
import { Badge } from '../Badge/Badge';

export interface TabItem {
  value: string;
  label: React.ReactNode;
  icon?: IconName;
  iconFilled?: boolean;
  badge?: React.ReactNode;
  disabled?: boolean;
  content: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  block?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  block = false,
  ariaLabel,
  className,
}: TabsProps) {
  const firstEnabled = items.find((i) => !i.disabled)?.value ?? items[0]?.value ?? '';
  const [internal, setInternal] = useState(defaultValue ?? firstEnabled);
  const current = value !== undefined ? value : internal;

  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [ready, setReady] = useState(false);

  const measureIndicator = () => {
    const listEl = listRef.current;
    const activeIdx = items.findIndex((t) => t.value === current);
    const activeBtn = tabRefs.current[activeIdx];
    if (!listEl || !activeBtn) return;
    const width = activeBtn.getBoundingClientRect().width || activeBtn.offsetWidth;
    listEl.style.setProperty('--tab-left', `${activeBtn.offsetLeft}px`);
    listEl.style.setProperty('--tab-width', `${width}px`);
    if (!ready) setReady(true);
  };

  useLayoutEffect(() => {
    measureIndicator();
  });

  useLayoutEffect(() => {
    const listEl = listRef.current;
    if (!listEl) return;
    let alive = true;
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureIndicator) : null;
    if (ro) {
      ro.observe(listEl);
      tabRefs.current.forEach((btn) => btn && ro.observe(btn));
    }
    document.fonts?.ready.then(() => {
      if (alive) measureIndicator();
    });
    return () => {
      alive = false;
      ro?.disconnect();
    };
  });

  return (
    <RadixTabs.Root
      value={current}
      onValueChange={(next) => {
        if (value === undefined) setInternal(next);
        onValueChange?.(next);
      }}
      className={cn('ds-stack', className)}
    >
      <RadixTabs.List
        ref={listRef}
        aria-label={ariaLabel}
        data-ds-tabs=""
        data-ds-ready={ready ? 'true' : undefined}
        data-block={block ? 'true' : undefined}
        className={cn('ds-tabs', block && 'ds-tabs--block')}
      >
        <div className="ds-tabs__indicator" aria-hidden="true" />
        {items.map((item, idx) => (
          <RadixTabs.Trigger
            key={item.value}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            value={item.value}
            disabled={item.disabled}
            data-disabled={item.disabled ? '' : undefined}
            className="ds-tab"
          >
            <span className="ds-tab__content">
              {item.icon ? <Icon name={item.icon} size={16} filled={item.iconFilled} className="ds-icon" /> : null}
              <span>{item.label}</span>
              {item.badge !== undefined ? <Badge>{item.badge}</Badge> : null}
            </span>
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>

      {items.map((item) => (
        <RadixTabs.Content key={item.value} value={item.value} className="ds-tabpanel">
          {item.content}
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  );
}
