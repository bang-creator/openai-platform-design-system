import React from 'react';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { cn } from '../../primitives/cn';

export type BadgeTone =
  | 'default'
  | 'green'
  | 'red'
  | 'blue'
  | 'purple'
  | 'yellow'
  | 'orange'
  | 'cyan'
  | 'success'
  | 'danger'
  | 'warning'
  | 'info';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: 'md' | 'sm';
  pill?: boolean;
  circle?: boolean;
  dot?: boolean;
  icon?: IconName;
}

export function Badge({
  tone = 'default',
  size = 'md',
  pill = false,
  circle = false,
  dot = false,
  icon: iconName,
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cn(
        'ds-badge',
        size === 'sm' && 'ds-badge--sm',
        pill && 'ds-badge--pill',
        circle && 'ds-badge--circle',
        `ds-badge--${tone}`,
        className
      )}
      {...rest}
    >
      {dot ? (
        <span className="ds-badge__indicator" aria-hidden="true">
          <span className="ds-badge__dot" />
        </span>
      ) : null}
      {children}
      {iconName ? <Icon name={iconName} size={12} className="ds-badge__icon" /> : null}
    </span>
  );
}
