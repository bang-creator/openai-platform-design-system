import React, { useState } from 'react';
import { Popover as RadixPopover } from 'radix-ui';
import { cn } from '../../primitives/cn';
import { Button } from '../Button/Button';

export type PopoverPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'right';

const PLACEMENT_MAP: Record<
  PopoverPlacement,
  { side: 'top' | 'bottom' | 'left' | 'right'; align: 'start' | 'center' | 'end' }
> = {
  top: { side: 'top', align: 'center' },
  'top-start': { side: 'top', align: 'start' },
  'top-end': { side: 'top', align: 'end' },
  bottom: { side: 'bottom', align: 'center' },
  'bottom-start': { side: 'bottom', align: 'start' },
  'bottom-end': { side: 'bottom', align: 'end' },
  left: { side: 'left', align: 'center' },
  right: { side: 'right', align: 'center' },
};

export interface PopoverProps {
  trigger: React.ReactElement;
  title?: React.ReactNode;
  description?: React.ReactNode;
  placement?: PopoverPlacement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  showDefaultFooter?: boolean;
  cancelLabel?: string;
  applyLabel?: string;
  onCancel?: () => void;
  onApply?: () => void;
  footer?: React.ReactNode;
  contentClassName?: string;
  children?: React.ReactNode;
}

export function Popover({
  trigger,
  title,
  description,
  placement = 'bottom-start',
  open,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  showDefaultFooter = true,
  cancelLabel = 'Cancel',
  applyLabel = 'Apply',
  onCancel,
  onApply,
  footer,
  contentClassName,
  children,
}: PopoverProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open !== undefined ? open : internalOpen;
  const setOpen = (next: boolean) => {
    if (disabled) return;
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const { side, align } = PLACEMENT_MAP[placement];

  return (
    <div className="ds-popover" data-ds-popover="" data-disabled={disabled ? 'true' : undefined}>
      <RadixPopover.Root open={disabled ? false : isOpen} onOpenChange={setOpen}>
        <RadixPopover.Trigger asChild disabled={disabled}>
          {trigger}
        </RadixPopover.Trigger>
        <RadixPopover.Portal>
          <RadixPopover.Content
            side={side}
            align={align}
            sideOffset={8}
            collisionPadding={8}
            className={cn('ds-popover__content', contentClassName)}
          >
            {title || description ? (
              <div className="ds-popover__header">
                {title ? <h4 className="ds-popover__title">{title}</h4> : null}
                {description ? <p className="ds-popover__body">{description}</p> : null}
              </div>
            ) : null}
            {children}
            {footer !== undefined ? (
              footer
            ) : showDefaultFooter ? (
              <div className="ds-popover__footer">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    onCancel?.();
                    setOpen(false);
                  }}
                >
                  {cancelLabel}
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    onApply?.();
                    setOpen(false);
                  }}
                >
                  {applyLabel}
                </Button>
              </div>
            ) : null}
          </RadixPopover.Content>
        </RadixPopover.Portal>
      </RadixPopover.Root>
    </div>
  );
}
