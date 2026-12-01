import React, { useState } from 'react';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';

export interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  pill?: boolean;
  block?: boolean;
  clearable?: boolean;
  onClear?: () => void;
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(
  {
    pill = false,
    block = false,
    clearable = false,
    value,
    defaultValue = '',
    disabled = false,
    readOnly = false,
    placeholder = 'Search...',
    className,
    onChange,
    onClear,
    onKeyDown,
    ...rest
  },
  ref
) {
  const [internal, setInternal] = useState(String(defaultValue));
  const [focused, setFocused] = useState(false);

  const isControlled = value !== undefined;
  const current = isControlled ? String(value) : internal;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInternal(e.target.value);
    onChange?.(e);
  };

  const handleClear = () => {
    if (disabled || readOnly) return;
    if (!isControlled) setInternal('');
    onClear?.();
  };

  return (
    <div
      className={cn(
        'ds-search-input',
        pill && 'ds-search-input--pill',
        block && 'ds-search-input--block',
        className
      )}
      data-ds-search-input=""
      data-pill={pill ? '' : undefined}
      data-block={block ? '' : undefined}
      data-has-end-adornment={clearable ? '' : undefined}
      data-disabled={disabled ? 'true' : undefined}
      data-focused={focused ? 'true' : 'false'}
    >
      <span className="ds-search-input__icon" aria-hidden="true">
        <Icon name="search" size={14} />
      </span>
      <input
        ref={ref}
        type="text"
        className="ds-search-input__field"
        value={current}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        onFocus={(e) => {
          setFocused(true);
          rest.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          rest.onBlur?.(e);
        }}
        onKeyDown={(e) => {
          if (clearable && e.key === 'Escape' && current && !disabled && !readOnly) {
            e.stopPropagation();
            handleClear();
          }
          onKeyDown?.(e);
        }}
        onChange={handleChange}
        {...rest}
      />
      {clearable ? (
        <button
          type="button"
          className="ds-search-input__clear"
          aria-label="Clear search"
          disabled={disabled}
          hidden={!current || readOnly}
          onClick={handleClear}
        >
          <Icon name="close" size={12} />
        </button>
      ) : null}
    </div>
  );
});
