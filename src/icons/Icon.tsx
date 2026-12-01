import React from 'react';
import { MATERIAL_ICON_PATHS, type IconName } from './paths';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
  filled?: boolean;
  decorative?: boolean;
}

export function Icon({
  name,
  size = 16,
  filled = false,
  decorative = true,
  className,
  ...rest
}: IconProps) {
  const entry = MATERIAL_ICON_PATHS[name];
  const paths = filled ? entry.filled : entry.outlined;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 -960 960 960"
      fill="currentColor"
      aria-hidden={decorative ? true : undefined}
      {...rest}
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
