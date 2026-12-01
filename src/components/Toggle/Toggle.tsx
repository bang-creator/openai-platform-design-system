import React from 'react';
import { Switch as RadixSwitch } from 'radix-ui';
import { cn } from '../../primitives/cn';

export interface ToggleProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  id?: string;
  ariaLabel?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}

export function Toggle({
  checked,
  defaultChecked,
  onCheckedChange,
  disabled = false,
  required,
  name,
  value,
  id,
  ariaLabel,
  title,
  description,
  className,
}: ToggleProps) {
  const control = (
    <RadixSwitch.Root
      id={id}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      required={required}
      name={name}
      value={value}
      aria-label={ariaLabel}
      className={cn('ds-switch__control', !title && !description && className)}
    >
      <RadixSwitch.Thumb className="ds-switch__thumb" />
    </RadixSwitch.Root>
  );

  if (!title && !description) {
    return control;
  }

  return (
    <label className={cn('ds-switch', className)} data-disabled={disabled ? 'true' : undefined}>
      {control}
      <div className="ds-switch__content">
        {title ? <span className="ds-switch__title">{title}</span> : null}
        {description ? <span className="ds-switch__desc">{description}</span> : null}
      </div>
    </label>
  );
}
