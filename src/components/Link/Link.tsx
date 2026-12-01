import React from 'react';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  external?: boolean;
  subtle?: boolean;
  disabled?: boolean;
}

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  {
    external = false,
    subtle = false,
    disabled = false,
    href = '#',
    className,
    onClick,
    children,
    ...rest
  },
  ref
) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <a
      ref={ref}
      href={href}
      target={external && !disabled ? rest.target ?? '_blank' : rest.target}
      rel={external && !disabled ? rest.rel ?? 'noopener noreferrer' : rest.rel}
      aria-disabled={disabled ? 'true' : undefined}
      tabIndex={disabled ? -1 : rest.tabIndex}
      className={cn(
        'ds-link',
        subtle && 'ds-link--subtle',
        external && 'ds-link--external',
        className
      )}
      onClick={handleClick}
      {...rest}
    >
      {external ? (
        <>
          <span className="ds-link__text">{children}</span>
          <span className="ds-link__icon" aria-hidden="true">
            <Icon name="openInNew" size={12} />
          </span>
        </>
      ) : (
        children
      )}
    </a>
  );
});
