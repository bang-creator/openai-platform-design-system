import React, { useLayoutEffect, useRef, useState } from 'react';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';

export interface ProgressStepItem {
  id?: string;
  label: string;
  description?: string;
  disabled?: boolean;
  locked?: boolean;
  alwaysDone?: boolean;
}

export interface ProgressIndicatorProps {
  steps: ProgressStepItem[];
  orientation?: 'vertical' | 'horizontal';
  activeStep?: number;
  defaultActiveStep?: number;
  onStepChange?: (stepIndex: number, step: ProgressStepItem) => void;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function ProgressIndicator({
  steps,
  orientation = 'vertical',
  activeStep,
  defaultActiveStep = 1,
  onStepChange,
  disabled = false,
  ariaLabel = 'Progress',
  className,
}: ProgressIndicatorProps) {
  const [internalIdx, setInternalIdx] = useState(() =>
    Math.max(0, Math.min(steps.length - 1, defaultActiveStep))
  );
  const currentIdx = activeStep !== undefined ? activeStep : internalIdx;
  const listRef = useRef<HTMLOListElement>(null);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [instant, setInstant] = useState(true);

  const isHorizontal = orientation === 'horizontal';

  useLayoutEffect(() => {
    const root = listRef.current;
    if (!root) return;
    if (isHorizontal) {
      root.style.setProperty('--step-count', String(steps.length));
      root.style.setProperty('--step-tracks', String(Math.max(1, steps.length - 1)));
      root.style.gridTemplateColumns =
        steps.length > 1 ? `repeat(${steps.length - 1}, minmax(0, 1fr)) 28px` : '28px';
    }
    root.style.setProperty('--active-index', String(currentIdx));
  }, [currentIdx, isHorizontal, steps.length]);

  useLayoutEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setInstant(false));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, []);

  const isStepBlocked = (step?: ProgressStepItem) =>
    disabled || Boolean(step?.disabled || step?.locked);

  const selectStep = (targetIdx: number) => {
    if (targetIdx < 0 || targetIdx >= steps.length) return;
    const step = steps[targetIdx];
    if (isStepBlocked(step)) return;
    if (activeStep === undefined) setInternalIdx(targetIdx);
    onStepChange?.(targetIdx, step);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLLIElement>, idx: number) => {
    if (isStepBlocked(steps[idx])) return;
    let next = -1;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectStep(idx);
      return;
    }
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = idx + 1;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = idx - 1;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = steps.length - 1;
    }
    while (next >= 0 && next < steps.length && isStepBlocked(steps[next])) {
      next += event.key === 'ArrowLeft' || event.key === 'ArrowUp' || event.key === 'End' ? -1 : 1;
    }
    if (next >= 0 && next < steps.length) {
      event.preventDefault();
      stepRefs.current[next]?.focus();
      selectStep(next);
    }
  };

  return (
    <nav aria-label={ariaLabel}>
      <ol
        ref={listRef}
        data-ds-progress-indicator=""
        data-step-count={isHorizontal ? String(steps.length) : undefined}
        data-active-step={String(currentIdx + 1)}
        data-disabled={disabled ? 'true' : undefined}
        data-instant={instant ? 'true' : undefined}
        className={cn(
          'ds-progress-indicator',
          isHorizontal ? 'ds-progress-indicator--horizontal' : 'ds-progress-indicator--vertical',
          className
        )}
      >
        {isHorizontal ? (
          <div className="ds-progress-indicator__halo-track" aria-hidden="true">
            <span className="ds-progress-indicator__halo-ring" />
          </div>
        ) : null}
        {steps.map((step, idx) => {
          const completed = idx < currentIdx || Boolean(step.alwaysDone);
          const isCurrent = idx === currentIdx;
          const state = isCurrent ? 'current' : idx < currentIdx ? 'completed' : 'upcoming';
          const blocked = isStepBlocked(step);
          const showCheck = isCurrent ? Boolean(completed) : idx < currentIdx;

          const marker = (
            <span className="ds-progress-step__marker" aria-hidden="true">
              <span className="ds-progress-step__icon ds-progress-step__icon--base">{idx + 1}</span>
              <span className="ds-progress-step__icon ds-progress-step__icon--check">
                <Icon name="check" size={14} />
              </span>
            </span>
          );

          const hasLine = idx < steps.length - 1;

          return (
            <li
              key={step.id ?? `${step.label}-${idx}`}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              className="ds-progress-step"
              data-state={state}
              data-step={String(idx + 1)}
              data-done={completed ? 'true' : undefined}
              data-show-check={showCheck ? 'true' : 'false'}
              data-disabled={blocked ? 'true' : undefined}
              aria-current={isCurrent ? 'step' : undefined}
              aria-disabled={blocked ? 'true' : undefined}
              aria-label={`Step ${idx + 1}: ${step.label}`}
              tabIndex={blocked ? -1 : 0}
              onClick={() => selectStep(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              {isHorizontal ? (
                <>
                  {marker}
                  <div className="ds-progress-step__content">
                    <span className="ds-progress-step__title">{step.label}</span>
                    {step.description ? (
                      <span className="ds-progress-step__desc">{step.description}</span>
                    ) : null}
                  </div>
                  {hasLine ? <span className="ds-progress-step__line" aria-hidden="true" /> : null}
                </>
              ) : (
                <>
                  <div className="ds-progress-step__indicator">
                    {marker}
                    {hasLine ? <span className="ds-progress-step__line" aria-hidden="true" /> : null}
                  </div>
                  <div className="ds-progress-step__content">
                    <span className="ds-progress-step__title">{step.label}</span>
                    {step.description ? (
                      <span className="ds-progress-step__desc">{step.description}</span>
                    ) : null}
                  </div>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
