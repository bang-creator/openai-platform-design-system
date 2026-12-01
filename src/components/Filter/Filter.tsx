import React, { useMemo, useState } from 'react';
import { Popover as RadixPopover } from 'radix-ui';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { cn } from '../../primitives/cn';
import { ListboxItem, ListboxSearch, type ListboxOptionItem } from '../../primitives/Listbox';

export type FilterOption = ListboxOptionItem;

export interface FilterProps {
  label: string;
  icon: IconName;
  options: FilterOption[];
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  onClear?: () => void;
  multiple?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  disabled?: boolean;
  defaultOpen?: boolean;
  className?: string;
}

export function Filter({
  label,
  icon: iconName,
  options,
  value,
  defaultValue,
  onValueChange,
  onClear,
  multiple = false,
  searchable = false,
  searchPlaceholder = 'Search options...',
  disabled = false,
  defaultOpen = false,
  className,
}: FilterProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [query, setQuery] = useState('');
  const [internalVal, setInternalVal] = useState<string | string[]>(() => {
    if (defaultValue !== undefined) return defaultValue;
    return multiple ? [] : 'all';
  });

  const currentVal = value !== undefined ? value : internalVal;

  const selectedList = useMemo(() => {
    if (Array.isArray(currentVal)) return currentVal;
    return currentVal ? [currentVal] : [];
  }, [currentVal]);

  const isActive = useMemo(() => {
    if (multiple) return selectedList.length > 0;
    return Boolean(selectedList[0] && selectedList[0] !== 'all');
  }, [multiple, selectedList]);

  const displayText = useMemo(() => {
    if (!isActive) return label;
    if (multiple) {
      if (selectedList.length === 1) {
        return options.find((o) => o.value === selectedList[0])?.label ?? label;
      }
      return `${label} (${selectedList.length})`;
    }
    return options.find((o) => o.value === selectedList[0])?.label ?? label;
  }, [isActive, label, multiple, options, selectedList]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  const handleSelect = (opt: FilterOption) => {
    if (opt.disabled) return;
    if (multiple) {
      const next = selectedList.includes(opt.value)
        ? selectedList.filter((v) => v !== opt.value)
        : [...selectedList, opt.value];
      if (value === undefined) setInternalVal(next);
      onValueChange?.(next);
    } else {
      if (value === undefined) setInternalVal(opt.value);
      onValueChange?.(opt.value);
      setOpen(false);
    }
  };

  const handleClear = (e: React.SyntheticEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (disabled) return;
    const cleared = multiple ? [] : 'all';
    if (value === undefined) setInternalVal(cleared);
    onValueChange?.(cleared);
    onClear?.();
  };

  return (
    <div
      className={cn('ds-filter', className)}
      data-ds-filter=""
      data-label={label}
      data-active={isActive ? 'true' : undefined}
      data-multi={multiple ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
    >
      <RadixPopover.Root
        open={disabled ? false : open}
        onOpenChange={(next) => {
          if (disabled) return;
          setOpen(next);
          if (!next) setQuery('');
        }}
      >
        <RadixPopover.Trigger asChild>
          <button
            type="button"
            disabled={disabled}
            data-active={isActive ? 'true' : undefined}
            aria-haspopup="listbox"
            className="ds-filter__trigger"
          >
            <span className="ds-filter__icon" aria-hidden="true">
              <Icon name={iconName} size={14} />
            </span>
            <span>{displayText}</span>
            {isActive ? (
              <span
                className="ds-filter__clear"
                role="button"
                tabIndex={0}
                aria-label="Clear current value"
                onClick={handleClear}
                onPointerDown={(e) => e.stopPropagation()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleClear(e);
                }}
              >
                <Icon name="close" size={12} />
              </span>
            ) : null}
          </button>
        </RadixPopover.Trigger>
        <RadixPopover.Portal>
          <RadixPopover.Content
            side="bottom"
            align="start"
            sideOffset={4}
            collisionPadding={8}
            className="ds-filter__menu"
            role="listbox"
            aria-multiselectable={multiple || undefined}
          >
            {searchable ? (
              <ListboxSearch value={query} onChange={setQuery} placeholder={searchPlaceholder} />
            ) : null}
            <div className="ds-filter__list ds-scrollbar">
              {filtered.length > 0 ? (
                filtered.map((opt) => (
                  <ListboxItem
                    key={opt.value}
                    label={opt.label}
                    selected={selectedList.includes(opt.value)}
                    disabled={opt.disabled}
                    itemClassName="ds-filter__item"
                    checkClassName="ds-filter__check"
                    emptyCheckClassName="ds-filter__check--empty"
                    onSelect={() => handleSelect(opt)}
                  />
                ))
              ) : (
                <div className="ds-filter__empty">No matching options</div>
              )}
            </div>
          </RadixPopover.Content>
        </RadixPopover.Portal>
      </RadixPopover.Root>
    </div>
  );
}

export function FilterReset({
  hidden = false,
  onClick,
  ariaLabel = 'Clear all filters',
  className,
}: {
  hidden?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
}) {
  if (hidden) return null;
  return (
    <button
      type="button"
      className={cn('ds-filter-reset', className)}
      data-ds-filter-reset=""
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <Icon name="close" size={12} />
    </button>
  );
}

export function FilterBar({
  filters,
  actions,
  className,
}: {
  filters: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('ds-filter-bar', className)}>
      <div className="ds-filter-bar__group">{filters}</div>
      {actions ? <div className="ds-filter-bar__actions">{actions}</div> : null}
    </div>
  );
}
