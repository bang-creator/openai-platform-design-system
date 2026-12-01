import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { cn } from '../../primitives/cn';

export type CalloutTone = 'default' | 'info' | 'warning' | 'orange' | 'danger' | 'success';
export type ToastTone = 'default' | 'success' | 'warning' | 'error' | 'danger' | 'info' | 'information';

const TONE_ICON_MAP: Record<string, IconName> = {
  default: 'info',
  info: 'info',
  information: 'info',
  warning: 'warning',
  orange: 'warning',
  danger: 'dangerous',
  error: 'dangerous',
  success: 'checkCircle',
};

export interface CalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: CalloutTone;
}

export function Callout({ tone = 'default', className, children, role, ...rest }: CalloutProps) {
  const iconName = TONE_ICON_MAP[tone] ?? 'info';
  const resolvedRole = role ?? (tone === 'danger' || tone === 'warning' || tone === 'orange' ? 'alert' : 'status');

  return (
    <div className={cn('ds-callout', `ds-callout--${tone}`, className)} role={resolvedRole} {...rest}>
      <span className="ds-callout__icon">
        <Icon name={iconName} size={16} filled />
      </span>
      <div className="ds-callout__content">{children}</div>
    </div>
  );
}

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: ToastTone;
  inline?: boolean;
  onDismiss?: () => void;
}

export function Toast({
  tone = 'default',
  inline = false,
  onDismiss,
  className,
  children,
  role,
  ...rest
}: ToastProps) {
  const iconName = TONE_ICON_MAP[tone] ?? 'info';
  const resolvedRole = role ?? (tone === 'warning' || tone === 'error' || tone === 'danger' ? 'alert' : 'status');

  return (
    <div
      className={cn(
        'ds-toast',
        inline ? 'ds-toast--inline' : 'ds-toast--floating',
        `ds-toast--${tone}`,
        className
      )}
      role={resolvedRole}
      {...rest}
    >
      <span className="ds-toast__icon">
        <Icon name={iconName} size={16} filled />
      </span>
      <div className="ds-toast__content">{children}</div>
      {onDismiss ? (
        <button type="button" className="ds-toast__close" aria-label="Dismiss toast" onClick={onDismiss}>
          <Icon name="close" size={12} />
        </button>
      ) : null}
    </div>
  );
}

export interface ToastEntry {
  id: number;
  tone: ToastTone;
  message: React.ReactNode;
}

export function useToastQueue(autoDismissMs = 4500) {
  const [toasts, setToasts] = useState<ToastEntry[]>([]);
  const nextIdRef = useRef(1);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback(
    (tone: ToastTone, message: React.ReactNode) => {
      const id = nextIdRef.current++;
      setToasts((prev) => [...prev.slice(-2), { id, tone, message }]);
      if (autoDismissMs > 0) {
        window.setTimeout(() => dismiss(id), autoDismissMs);
      }
      return id;
    },
    [autoDismissMs, dismiss]
  );

  return { toasts, show, dismiss };
}

export function ToastViewport({
  toasts,
  onDismiss,
}: {
  toasts: ToastEntry[];
  onDismiss: (id: number) => void;
}) {
  useEffect(() => {
    // Viewport mounts queued floating toasts without stealing focus
  }, [toasts.length]);

  if (toasts.length === 0) return null;
  const latest = toasts[toasts.length - 1];
  return (
    <Toast tone={latest.tone} onDismiss={() => onDismiss(latest.id)}>
      {latest.message}
    </Toast>
  );
}
