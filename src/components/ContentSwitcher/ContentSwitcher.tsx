import React, { useLayoutEffect, useRef, useState } from 'react';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { cn } from '../../primitives/cn';

export interface SwitcherOption {
  value: string;
  label: string;
  icon?: IconName;
  disabled?: boolean;
}

export interface ContentSwitcherProps {
  options: SwitcherOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  size?: 'md' | 'sm';
  pill?: boolean;
  block?: boolean;
  variant?: 'default' | 'ghost';
  ariaLabel?: string;
  className?: string;
}

export function ContentSwitcher({
  options,
  value,
  defaultValue,
  onValueChange,
  size = 'md',
  pill = false,
  block = false,
  variant = 'default',
  ariaLabel,
  className,
}: ContentSwitcherProps) {
  const firstEnabled = options.find((o) => !o.disabled)?.value ?? options[0]?.value ?? '';
  const [internal, setInternal] = useState(defaultValue ?? firstEnabled);
  const current = value !== undefined ? value : internal;

  const rootRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [ready, setReady] = useState(false);

  const measureThumb = () => {
    const root = rootRef.current;
    const activeIdx = options.findIndex((o) => o.value === current);
    const activeBtn = btnRefs.current[activeIdx];
    if (!root || !activeBtn) return;
    const width = activeBtn.getBoundingClientRect().width || activeBtn.offsetWidth;
    root.style.setProperty('--thumb-left', `${activeBtn.offsetLeft}px`);
    root.style.setProperty('--thumb-width', `${width}px`);
    if (!ready) setReady(true);
  };

  useLayoutEffect(() => {
    measureThumb();
  });

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let alive = true;
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureThumb) : null;
    if (ro) {
      ro.observe(root);
      btnRefs.current.forEach((btn) => btn && ro.observe(btn));
    }
    document.fonts?.ready.then(() => {
      if (alive) measureThumb();
    });
    return () => {
      alive = false;
      ro?.disconnect();
    };
  });

  const selectValue = (next: string, disabled?: boolean) => {
    if (disabled) return;
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const enabledIndices = options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i !== -1);
    const pos = enabledIndices.indexOf(idx);
    if (pos === -1) return;

    let targetPos = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      targetPos = (pos + 1) % enabledIndices.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      targetPos = (pos - 1 + enabledIndices.length) % enabledIndices.length;
    } else if (event.key === 'Home') {
      targetPos = 0;
    } else if (event.key === 'End') {
      targetPos = enabledIndices.length - 1;
    }
    if (targetPos !== -1) {
      event.preventDefault();
      const targetIdx = enabledIndices[targetPos];
      btnRefs.current[targetIdx]?.focus();
      selectValue(options[targetIdx].value);
    }
  };

  return (
    <div
      ref={rootRef}
      role="radiogroup"
      aria-label={ariaLabel}
      data-ds-segmented=""
      data-ds-ready={ready ? 'true' : undefined}
      data-size={size === 'sm' ? 'sm' : undefined}
      data-pill={pill ? '' : undefined}
      data-block={block ? '' : undefined}
      data-variant={variant === 'ghost' ? 'ghost' : undefined}
      className={cn(
        'ds-segmented',
        size === 'sm' && 'ds-segmented--sm',
        pill && 'ds-segmented--pill',
        block && 'ds-segmented--block',
        variant === 'ghost' && 'ds-segmented--ghost',
        className
      )}
    >
      <div className="ds-segmented__thumb" aria-hidden="true" />
      {options.map((opt, idx) => {
        const isActive = opt.value === current;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-pressed={isActive}
            data-state={isActive ? 'on' : 'off'}
            data-value={opt.value}
            disabled={opt.disabled}
            data-disabled={opt.disabled ? '' : undefined}
            tabIndex={isActive ? 0 : -1}
            onClick={() => selectValue(opt.value, opt.disabled)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
          >
            {opt.icon ? <Icon name={opt.icon} size={14} className="ds-icon" /> : null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
