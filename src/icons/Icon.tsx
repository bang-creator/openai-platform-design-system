import React from 'react';
import { MATERIAL_ICON_PATHS, type IconName } from './paths';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
  filled?: boolean;
  decorative?: boolean;
}

interface IconEntry {
  readonly outlined: readonly string[];
  readonly filled: readonly string[];
  readonly viewBox?: string;
  readonly fillRule?: 'evenodd' | 'nonzero';
  readonly clipRule?: 'evenodd' | 'nonzero';
}

export function Icon({
  name,
  size = 16,
  filled = false,
  decorative = true,
  className,
  ...rest
}: IconProps) {
  const entry: IconEntry = MATERIAL_ICON_PATHS[name];
  const paths = filled ? entry.filled : entry.outlined;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={entry.viewBox ?? '0 -960 960 960'}
      fill="currentColor"
      aria-hidden={decorative ? true : undefined}
      {...rest}
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fillRule={entry.fillRule}
          clipRule={entry.clipRule}
        />
      ))}
    </svg>
  );
}
