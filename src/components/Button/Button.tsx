import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';

export type ButtonVariant =
  | 'primary'
  | 'accent'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'danger-solid'
  | 'danger-soft'
  | 'ultra';

export type ButtonSize = 'md' | 'sm';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  pill?: boolean;
  iconOnly?: boolean;
  block?: boolean;
  loading?: boolean;
  sparkles?: boolean;
}

const ButtonSpinner = () => (
  <svg
    className="ds-button__spinner"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" opacity="0.25" />
    <path d="M12 2a10 10 0 0 1 10 10" />
  </svg>
);

const SparkleOverlay = () => (
  <span className="ds-button__sparkles" aria-hidden="true">
    <span className="ds-button__sparkle ds-button__sparkle--1" />
    <span className="ds-button__sparkle ds-button__sparkle--2" />
    <span className="ds-button__sparkle ds-button__sparkle--3" />
    <span className="ds-button__sparkle ds-button__sparkle--4" />
    <span className="ds-button__sparkle ds-button__sparkle--5" />
  </span>
);

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    pill = false,
    iconOnly = false,
    block = false,
    loading = false,
    sparkles = false,
    className,
    disabled,
    type = 'button',
    children,
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-busy={loading ? 'true' : undefined}
      className={cn(
        'ds-button',
        `ds-button--${variant}`,
        size === 'sm' && 'ds-button--sm',
        pill && 'ds-button--pill',
        iconOnly && 'ds-button--icon',
        block && 'ds-button--block',
        loading && 'ds-button--loading',
        className
      )}
      {...rest}
    >
      {loading ? <ButtonSpinner /> : null}
      {children}
      {sparkles || variant === 'ultra' ? <SparkleOverlay /> : null}
    </button>
  );
});

export interface ActionButtonProps extends Omit<ButtonProps, 'loading'> {
  idleLabel?: string;
  pendingLabel?: string;
  successLabel?: string;
  pendingMs?: number;
  resetAfterMs?: number;
  onAction?: () => Promise<void> | void;
}

export function ActionButton({
  idleLabel = 'Save changes',
  pendingLabel = 'Saving',
  successLabel = 'Saved',
  pendingMs = 1100,
  resetAfterMs = 2400,
  onAction,
  onClick,
  variant = 'primary',
  size = 'md',
  pill = false,
  block = false,
  sparkles = false,
  disabled,
  className,
  ...rest
}: ActionButtonProps) {
  const [phase, setPhase] = useState<'idle' | 'pending' | 'success'>('idle');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const currentText = phase === 'pending' ? pendingLabel : phase === 'success' ? successLabel : idleLabel;

  const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || disabled || phase === 'pending') return;

    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setPhase('pending');

    try {
      if (onAction) {
        await onAction();
      } else {
        await new Promise<void>((resolve) => {
          const id = window.setTimeout(resolve, pendingMs);
          timersRef.current.push(id);
        });
      }
      setPhase('success');
      if (resetAfterMs > 0) {
        const rid = window.setTimeout(() => setPhase('idle'), resetAfterMs);
        timersRef.current.push(rid);
      }
    } catch {
      setPhase('idle');
    }
  };

  return (
    <button
      type="button"
      disabled={disabled}
      data-ds-action-button=""
      data-state={phase}
      aria-busy={phase === 'pending' ? 'true' : 'false'}
      className={cn(
        'ds-button',
        `ds-button--${variant}`,
        size === 'sm' && 'ds-button--sm',
        pill && 'ds-button--pill',
        block && 'ds-button--block',
        'ds-button--action',
        className
      )}
      onClick={handleClick}
      {...rest}
    >
      <span className="ds-button__sr-only">{idleLabel}</span>
      <span className="ds-button__sr-only" role="status">
        {phase !== 'idle' ? currentText : ''}
      </span>
      <span className="ds-button__action-content" aria-hidden="true">
        <span className="ds-button__action-morph">
          <span className="ds-button__action-sizer">{currentText}</span>
          <span className="ds-button__action-label">{currentText}</span>
        </span>
        <span className="ds-button__action-icon-slot">
          {phase === 'pending' ? (
            <span className="ds-button__action-phase" data-phase="pending">
              <span className="ds-button__action-spinner" aria-hidden="true" />
            </span>
          ) : phase === 'success' ? (
            <span className="ds-button__action-phase" data-phase="success">
              <Icon name="check" size={16} />
            </span>
          ) : (
            <span className="ds-button__action-phase" data-phase="idle">
              <Icon name="arrowForward" size={16} className="ds-button__action-arrow" />
            </span>
          )}
        </span>
      </span>
      {sparkles || variant === 'ultra' ? <SparkleOverlay /> : null}
    </button>
  );
}
