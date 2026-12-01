import React from 'react';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';

export interface FormPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  disabled?: boolean;
}

export function FormPanel({ disabled = false, className, children, ...rest }: FormPanelProps) {
  return (
    <div
      className={cn('ds-form-panel ds-scrollbar', className)}
      data-disabled={disabled ? 'true' : undefined}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface FormSectionProps {
  title: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function FormSection({ title, defaultOpen = true, children, className }: FormSectionProps) {
  return (
    <details className={cn('ds-form-section', className)} open={defaultOpen}>
      <summary className="ds-form-section__header">
        <span>{title}</span>
        <Icon name="chevronUp" size={14} className="ds-form-section__chevron" />
      </summary>
      <div className="ds-form-section__body">{children}</div>
    </details>
  );
}

export interface FormRowProps {
  label: React.ReactNode;
  helperText?: React.ReactNode;
  stack?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function FormRow({ label, helperText, stack = false, children, className }: FormRowProps) {
  if (stack || helperText) {
    return (
      <div className={cn('ds-form-row ds-form-row--stack', className)}>
        <div className="ds-form-row__top">
          <span className="ds-form-row__label">{label}</span>
          {children}
        </div>
        {helperText ? <span className="ds-form-row__helper">{helperText}</span> : null}
      </div>
    );
  }

  return (
    <div className={cn('ds-form-row', className)}>
      <span className="ds-form-row__label">{label}</span>
      {children}
    </div>
  );
}
