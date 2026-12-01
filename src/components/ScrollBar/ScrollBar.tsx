import React from 'react';
import { cn } from '../../primitives/cn';

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'vertical' | 'horizontal';
}

export function ScrollArea({
  orientation = 'vertical',
  className,
  children,
  ...rest
}: ScrollAreaProps) {
  return (
    <div
      className={cn(
        'ds-scroll-area',
        orientation === 'horizontal' ? 'ds-scroll-area--horizontal' : 'ds-scroll-area--vertical',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
