import React from 'react';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';

export interface SearchTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  shortcut?: string;
}

export const SearchTrigger = React.forwardRef<HTMLButtonElement, SearchTriggerProps>(function SearchTrigger(
  { label = 'Search', shortcut = '⌘K', className, type = 'button', ...rest },
  ref
) {
  return (
    <button ref={ref} type={type} className={cn('ds-search-trigger', className)} {...rest}>
      <span className="ds-search-trigger__icon" aria-hidden="true">
        <Icon name="search" size={20} />
      </span>
      <span className="ds-search-trigger__label">{label}</span>
      {shortcut ? (
        <kbd className="ds-search-trigger__kbd" aria-hidden="true">
          {shortcut}
        </kbd>
      ) : null}
    </button>
  );
});
