import React, { useState } from 'react';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';

export interface NumberStepperProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  label?: string;
  ariaLabel?: string;
  onValueChange?: (value: number) => void;
  className?: string;
}

export function NumberStepper({
  value,
  defaultValue = 0,
  min = -Infinity,
  max = Infinity,
  step = 1,
  disabled = false,
  label,
  ariaLabel = 'Numeric value',
  onValueChange,
  className,
}: NumberStepperProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value !== undefined ? value : internal;

  const clamp = (n: number) => Math.max(min, Math.min(max, n));

  const commit = (next: number) => {
    if (disabled || Number.isNaN(next)) return;
    const clamped = clamp(next);
    if (value === undefined) setInternal(clamped);
    onValueChange?.(clamped);
  };

  const control = (
    <div
      className={cn('ds-number-stepper', className)}
      data-ds-number-stepper=""
      data-disabled={disabled ? 'true' : undefined}
    >
      <button
        type="button"
        className="ds-number-stepper__btn"
        data-step="down"
        aria-label="Decrease value"
        disabled={disabled}
        onClick={() => commit(current - step)}
      >
        <Icon name="remove" size={12} />
      </button>
      <input
        type="number"
        className="ds-input ds-number-stepper__input"
        value={current}
        min={Number.isFinite(min) ? min : undefined}
        max={Number.isFinite(max) ? max : undefined}
        step={step}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          if (!Number.isNaN(parsed)) commit(parsed);
        }}
      />
      <button
        type="button"
        className="ds-number-stepper__btn"
        data-step="up"
        aria-label="Increase value"
        disabled={disabled}
        onClick={() => commit(current + step)}
      >
        <Icon name="add" size={12} />
      </button>
    </div>
  );

  if (!label) return control;

  return (
    <label>
      <span className="ds-label">{label}</span>
      {control}
    </label>
  );
}
