import React from 'react';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { cn } from '../../primitives/cn';
import { Dropdown, type DropdownOption } from '../Dropdown/Dropdown';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
  disabled?: boolean;
  options?: DropdownOption[];
  value?: string;
  onValueChange?: (value: string) => void;
}

export interface BreadcrumbBadge {
  label: string;
  icon?: IconName;
  disabled?: boolean;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  heading?: boolean;
  badge?: BreadcrumbBadge;
  ariaLabel?: string;
  className?: string;
}

export function Breadcrumb({
  items,
  heading = false,
  badge,
  ariaLabel = 'Breadcrumb',
  className,
}: BreadcrumbProps) {
  return (
    <nav className={cn('ds-breadcrumb', heading && 'ds-breadcrumb--heading', className)} aria-label={ariaLabel}>
      {items.map((item, idx) => (
        <React.Fragment key={`${item.label}-${idx}`}>
          {idx > 0 ? (
            <span className="ds-breadcrumb__separator" aria-hidden="true">
              <Icon name="chevronRight" size={12} />
            </span>
          ) : null}

          {item.options ? (
            <Dropdown
              className="ds-breadcrumb__dropdown"
              triggerClassName="ds-breadcrumb__trigger"
              options={item.options}
              value={item.value}
              defaultValue={item.value === undefined ? item.label : undefined}
              disabled={item.disabled}
              onValueChange={(next) => {
                if (typeof next === 'string') item.onValueChange?.(next);
              }}
              triggerSuffix={
                <span className="ds-select__chevron" aria-hidden="true">
                  <Icon name="unfoldMore" size={12} />
                </span>
              }
            />
          ) : item.current ? (
            <strong
              className="ds-breadcrumb__current"
              aria-current="page"
              aria-disabled={item.disabled ? 'true' : undefined}
            >
              {item.label}
            </strong>
          ) : (
            <a
              href={item.href ?? '#'}
              className="ds-breadcrumb__link"
              aria-disabled={item.disabled ? 'true' : undefined}
              onClick={item.disabled ? (e) => e.preventDefault() : undefined}
            >
              {item.label}
            </a>
          )}
        </React.Fragment>
      ))}

      {badge ? (
        <span
          className="ds-badge ds-badge--sm ds-breadcrumb__badge"
          data-disabled={badge.disabled ? 'true' : undefined}
        >
          {badge.icon ? <Icon name={badge.icon} size={11} /> : null}
          <span>{badge.label}</span>
        </span>
      ) : null}
    </nav>
  );
}
