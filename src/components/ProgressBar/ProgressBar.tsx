import React, { useLayoutEffect, useRef } from 'react';
import { cn } from '../../primitives/cn';

export type ProgressBarTone = 'default' | 'accent' | 'success' | 'warning' | 'danger';

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  size?: 'md' | 'sm';
  tone?: ProgressBarTone;
  indeterminate?: boolean;
}

export function ProgressBar({
  value = 0,
  max = 100,
  size = 'md',
  tone = 'default',
  indeterminate = false,
  className,
  ...rest
}: ProgressBarProps) {
  const fillRef = useRef<HTMLDivElement>(null);
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;

  useLayoutEffect(() => {
    if (!indeterminate && fillRef.current) {
      fillRef.current.style.setProperty('--ds-progress', String(ratio));
    }
  }, [indeterminate, ratio]);

  return (
    <div
      role="progressbar"
      aria-valuenow={indeterminate ? undefined : value}
      aria-valuemin={indeterminate ? undefined : 0}
      aria-valuemax={indeterminate ? undefined : max}
      className={cn(
        'ds-progress-bar',
        size === 'sm' && 'ds-progress-bar--sm',
        tone !== 'default' && `ds-progress-bar--${tone}`,
        indeterminate && 'ds-progress-bar--indeterminate',
        className
      )}
      {...rest}
    >
      <div ref={fillRef} className="ds-progress-bar__fill" />
    </div>
  );
}
