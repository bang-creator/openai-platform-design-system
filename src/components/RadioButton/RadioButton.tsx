import React from 'react';
import { RadioGroup as RadixRadioGroup } from 'radix-ui';
import { cn } from '../../primitives/cn';

export interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  name?: string;
  ariaLabel?: string;
  className?: string;
  children: React.ReactNode;
}

export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  disabled,
  name,
  ariaLabel,
  className,
  children,
}: RadioGroupProps) {
  return (
    <RadixRadioGroup.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      disabled={disabled}
      name={name}
      aria-label={ariaLabel}
      className={cn('ds-stack', className)}
    >
      {children}
    </RadixRadioGroup.Root>
  );
}

export interface RadioButtonProps {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export function RadioButton({ value, label, disabled = false, id, className }: RadioButtonProps) {
  return (
    <label className={cn('ds-radio', className)} data-disabled={disabled ? 'true' : undefined}>
      <RadixRadioGroup.Item id={id} value={value} disabled={disabled} className="ds-radio__control">
        <span className="ds-radio__dot" aria-hidden="true" />
      </RadixRadioGroup.Item>
      <span className="ds-radio__label">{label}</span>
    </label>
  );
}
