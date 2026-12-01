import React, { useState } from 'react';
import { Dialog as RadixDialog } from 'radix-ui';
import { cn } from '../../primitives/cn';

export interface ModalProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactElement;
  title?: React.ReactNode;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function Modal({
  open,
  defaultOpen = false,
  onOpenChange,
  trigger,
  title,
  description,
  footer,
  children,
  className,
}: ModalProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open !== undefined ? open : internalOpen;
  const setOpen = (next: boolean) => {
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  return (
    <RadixDialog.Root open={isOpen} onOpenChange={setOpen}>
      {trigger ? <RadixDialog.Trigger asChild>{trigger}</RadixDialog.Trigger> : null}
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="ds-dialog__backdrop">
          <RadixDialog.Content className={cn('ds-dialog', className)}>
            {title || description ? (
              <div className="ds-dialog__header">
                {title ? <RadixDialog.Title className="ds-dialog__title">{title}</RadixDialog.Title> : null}
                {description ? (
                  <RadixDialog.Description className="ds-dialog__description">
                    {description}
                  </RadixDialog.Description>
                ) : null}
              </div>
            ) : null}
            {children ? <div className="ds-dialog__body">{children}</div> : null}
            {footer ? <div className="ds-dialog__footer">{footer}</div> : null}
          </RadixDialog.Content>
        </RadixDialog.Overlay>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}

export function DialogClose({ children }: { children: React.ReactElement }) {
  return <RadixDialog.Close asChild>{children}</RadixDialog.Close>;
}
