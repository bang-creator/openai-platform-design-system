import React, { useState } from 'react';
import { Slider as RadixSlider } from 'radix-ui';
import { cn } from '../../primitives/cn';

export interface SliderProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  label?: React.ReactNode;
  ariaLabel?: string;
  showReadout?: boolean;
  decimals?: number;
  unit?: string;
  compactForm?: boolean;
  className?: string;
}

export function Slider({
  value,
  defaultValue = 0,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  label,
  ariaLabel,
  showReadout = false,
  decimals = 0,
  unit = '',
  compactForm = false,
  className,
}: SliderProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value !== undefined ? value : internal;

  const formatted = `${decimals > 0 ? current.toFixed(decimals) : String(current)}${unit ? ` ${unit}` : ''}`;

  return (
    <div
      className={cn('ds-slider', compactForm && 'ds-form-slider', className)}
      data-disabled={disabled ? 'true' : undefined}
    >
      {label ? <span className="ds-slider__label">{label}</span> : null}
      <div className="ds-slider__track">
        <RadixSlider.Root
          className="ds-slider__root"
          value={[current]}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          aria-label={ariaLabel ?? (typeof label === 'string' ? label : 'Slider')}
          onValueChange={([next]) => {
            if (value === undefined) setInternal(next);
            onValueChange?.(next);
          }}
        >
          <RadixSlider.Track className="ds-slider__rail">
            <RadixSlider.Range className="ds-slider__range" />
          </RadixSlider.Track>
          <RadixSlider.Thumb
            className="ds-slider__thumb"
            aria-label={ariaLabel ?? (typeof label === 'string' ? label : 'Slider thumb')}
          />
        </RadixSlider.Root>
      </div>
      {showReadout ? (
        <span className={compactForm ? 'ds-form-slider__readout' : 'ds-slider__readout'}>
          {formatted}
        </span>
      ) : null}
    </div>
  );
}
