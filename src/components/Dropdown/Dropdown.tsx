import React, { useMemo, useState } from 'react';
import { Popover as RadixPopover } from 'radix-ui';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';
import { ListboxItem, ListboxSearch, type ListboxOptionItem } from '../../primitives/Listbox';

export type DropdownOption = ListboxOptionItem;

export interface DropdownProps {
  options: DropdownOption[];
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  multiple?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  placeholder?: string;
  size?: 'md' | 'sm';
  disabled?: boolean;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
  defaultOpen?: boolean;
  menuClassName?: string;
  triggerClassName?: string;
  triggerSuffix?: React.ReactNode;
  ariaLabel?: string;
  className?: string;
}

export function Dropdown({
  options,
  value,
  defaultValue,
  onValueChange,
  multiple = false,
  searchable = false,
  searchPlaceholder = 'Search...',
  placeholder = 'Select...',
  size = 'md',
  disabled = false,
  side = 'bottom',
  align = 'start',
  defaultOpen = false,
  menuClassName,
  triggerClassName,
  triggerSuffix,
  ariaLabel,
  className,
}: DropdownProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [query, setQuery] = useState('');
  const [internalVal, setInternalVal] = useState<string | string[]>(() => {
    if (defaultValue !== undefined) return defaultValue;
    return multiple ? [] : '';
  });

  const currentVal = value !== undefined ? value : internalVal;

  const selectedList = useMemo(() => {
    if (Array.isArray(currentVal)) return currentVal;
    return currentVal ? [currentVal] : [];
  }, [currentVal]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  const displayLabel = useMemo(() => {
    if (multiple) {
      if (selectedList.length === 0) return placeholder;
      return `${selectedList.length} selected`;
    }
    const found = options.find((o) => o.value === selectedList[0]);
    return found ? found.label : placeholder;
  }, [multiple, options, placeholder, selectedList]);

  const handleSelect = (opt: DropdownOption) => {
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

  return (
    <div
      className={cn('ds-dropdown', size === 'sm' && 'ds-dropdown--sm', className)}
      data-ds-dropdown=""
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
            aria-label={ariaLabel}
            aria-haspopup="listbox"
            className={cn('ds-select__trigger ds-dropdown__trigger', triggerClassName)}
          >
            <span className="ds-dropdown__value">{displayLabel}</span>
            {triggerSuffix ?? (
              <span className="ds-select__chevron" aria-hidden="true">
                <Icon name="unfoldMore" size={14} />
              </span>
            )}
          </button>
        </RadixPopover.Trigger>
        <RadixPopover.Portal>
          <RadixPopover.Content
            side={side}
            align={align}
            sideOffset={4}
            collisionPadding={8}
            className={cn('ds-select__menu ds-dropdown__menu', menuClassName)}
            role="listbox"
            aria-multiselectable={multiple || undefined}
          >
            {searchable ? (
              <ListboxSearch value={query} onChange={setQuery} placeholder={searchPlaceholder} />
            ) : null}
            <div className="ds-dropdown__list ds-scrollbar">
              {filtered.length > 0 ? (
                filtered.map((opt) => (
                  <ListboxItem
                    key={opt.value}
                    label={opt.label}
                    selected={selectedList.includes(opt.value)}
                    disabled={opt.disabled}
                    itemClassName="ds-select__option ds-dropdown__item"
                    checkClassName="ds-dropdown__check"
                    emptyCheckClassName="ds-dropdown__check--empty"
                    onSelect={() => handleSelect(opt)}
                  />
                ))
              ) : (
                <div className="ds-filter__empty">No matches</div>
              )}
            </div>
          </RadixPopover.Content>
        </RadixPopover.Portal>
      </RadixPopover.Root>
    </div>
  );
}
