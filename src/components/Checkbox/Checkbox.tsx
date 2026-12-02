import React, { useState } from 'react';
import { Checkbox as RadixCheckbox } from 'radix-ui';
import { cn } from '../../primitives/cn';

export type CheckedState = boolean | 'indeterminate';

export interface CheckboxProps {
  checked?: CheckedState;
  defaultChecked?: CheckedState;
  onCheckedChange?: (checked: CheckedState) => void;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  id?: string;
  ariaLabel?: string;
  label?: React.ReactNode;
  className?: string;
}

export function Checkbox({
  checked,
  defaultChecked,
  onCheckedChange,
  disabled = false,
  required,
  name,
  value,
  id,
  ariaLabel,
  label,
  className,
}: CheckboxProps) {
  const [internalChecked, setInternalChecked] = useState<CheckedState>(defaultChecked ?? false);
  const currentChecked = checked !== undefined ? checked : internalChecked;

  return (
    <label
      className={cn('ds-checkbox', className)}
      data-disabled={disabled ? 'true' : undefined}
      data-indeterminate={currentChecked === 'indeterminate' ? 'true' : undefined}
    >
      <RadixCheckbox.Root
        id={id}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={(next) => {
          if (checked === undefined) setInternalChecked(next);
          onCheckedChange?.(next);
        }}
        disabled={disabled}
        required={required}
        name={name}
        value={value}
        aria-label={ariaLabel}
        className="ds-checkbox__control"
      >
        <svg className="ds-checkbox__check" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3.75 8.25L6.5 11L12.25 5.25" />
        </svg>
        <svg className="ds-checkbox__dash" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3.75 8h8.5" />
        </svg>
      </RadixCheckbox.Root>
      {label !== undefined ? <span>{label}</span> : null}
    </label>
  );
}
