import React from 'react';
import { Icon } from '../icons/Icon';
import { cn } from './cn';

export interface ListboxSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}

export function ListboxSearch({
  value,
  onChange,
  placeholder = 'Search...',
  autoFocus = true,
}: ListboxSearchProps) {
  return (
    <div className="ds-search-input">
      <span className="ds-search-input__icon">
        <Icon name="search" size={14} />
      </span>
      <input
        type="search"
        className="ds-search-input__field"
        value={value}
        placeholder={placeholder}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.stopPropagation()}
      />
      {value && (
        <button
          type="button"
          className="ds-search-input__clear"
          aria-label="Clear search"
          onClick={() => onChange('')}
        >
          <Icon name="close" size={12} />
        </button>
      )}
    </div>
  );
}

export interface ListboxOptionItem {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ListboxItemProps {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onSelect: () => void;
  itemClassName?: string;
  checkClassName?: string;
  emptyCheckClassName?: string;
}

export function ListboxItem({
  label,
  selected = false,
  disabled = false,
  onSelect,
  itemClassName = 'ds-dropdown__item',
  checkClassName = 'ds-dropdown__check',
  emptyCheckClassName = 'ds-dropdown__check--empty',
}: ListboxItemProps) {
  return (
    <button
      type="button"
      role="option"
      className={itemClassName}
      aria-selected={selected}
      disabled={disabled}
      onClick={onSelect}
    >
      <span className={cn(checkClassName, !selected && emptyCheckClassName)}>
        {selected ? <Icon name="check" size={14} /> : null}
      </span>
      <span>{label}</span>
    </button>
  );
}
