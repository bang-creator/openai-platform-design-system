import React, { useMemo, useState } from 'react';
import { Popover as RadixPopover } from 'radix-ui';
import { DayPicker, type DateRange } from 'react-day-picker';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';

export interface DatePreset {
  id: string;
  label: string;
  range: DateRange;
}

const DEFAULT_PRESETS: DatePreset[] = [
  {
    id: 'week-to-date',
    label: 'Week to date',
    range: { from: new Date(2026, 10, 8), to: new Date(2026, 10, 13) },
  },
  {
    id: 'month-to-date',
    label: 'Month to date',
    range: { from: new Date(2026, 10, 1), to: new Date(2026, 10, 13) },
  },
  {
    id: 'last-7-days',
    label: 'Last 7 days',
    range: { from: new Date(2026, 10, 7), to: new Date(2026, 10, 13) },
  },
  {
    id: 'last-14-days',
    label: 'Last 14 days',
    range: { from: new Date(2026, 9, 31), to: new Date(2026, 10, 13) },
  },
  {
    id: 'last-30-days',
    label: 'Last 30 days',
    range: { from: new Date(2026, 9, 15), to: new Date(2026, 10, 13) },
  },
];

function formatShortDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatRangeLabel(range?: DateRange): string {
  if (!range?.from) return 'Select dates';
  if (!range.to || range.from.getTime() === range.to.getTime()) return formatShortDate(range.from);
  const sameYear = range.from.getFullYear() === range.to.getFullYear();
  const fromStr = sameYear
    ? range.from.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : formatShortDate(range.from);
  return `${fromStr} – ${formatShortDate(range.to)}`;
}

const DAY_PICKER_CLASSNAMES = {
  root: 'ds-date-picker__calendar-root',
  months: 'ds-date-picker__months',
  month: 'ds-date-picker__month-view',
  month_caption: 'ds-date-picker__month-header',
  caption_label: 'ds-date-picker__month-title',
  nav: 'ds-date-picker__nav',
  button_previous: 'ds-date-picker__nav-btn ds-date-picker__nav-btn--prev',
  button_next: 'ds-date-picker__nav-btn ds-date-picker__nav-btn--next',
  weekdays: 'ds-date-picker__weekday-row',
  weekday: 'ds-date-picker__weekday',
  weeks: 'ds-date-picker__weeks',
  week: 'ds-date-picker__days-grid',
  day: 'ds-date-picker__cell',
  day_button: 'ds-date-picker__day',
  range_start: 'ds-date-picker__cell--range-start',
  range_middle: 'ds-date-picker__cell--range-mid',
  range_end: 'ds-date-picker__cell--range-end',
  selected: 'ds-date-picker__cell--selected',
  outside: 'ds-date-picker__cell--outside',
  disabled: 'ds-date-picker__cell--disabled',
  hidden: 'ds-date-picker__cell--hidden',
  today: 'ds-date-picker__cell--today',
};

const CalendarComponents = {
  Chevron: ({ orientation }: { orientation?: 'left' | 'right' | 'up' | 'down' }) => (
    <Icon name={orientation === 'left' ? 'chevronLeft' : 'chevronRight'} size={16} />
  ),
  DayButton: ({
    modifiers,
    children,
    ...buttonProps
  }: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    day?: unknown;
    modifiers?: Record<string, boolean>;
  }) => (
    <button {...buttonProps}>
      <span>{children}</span>
      {modifiers?.today ? <span className="ds-date-picker__today-dot" /> : null}
    </button>
  ),
};

export interface DatePickerProps {
  mode?: 'range' | 'single';
  variant?: 'default' | 'navigation' | 'single-month';
  selectedRange?: DateRange;
  defaultRange?: DateRange;
  onRangeChange?: (range: DateRange | undefined) => void;
  selectedDate?: Date;
  defaultDate?: Date;
  onDateChange?: (date: Date | undefined) => void;
  presets?: DatePreset[];
  defaultPresetId?: string;
  defaultMonth?: Date;
  today?: Date;
  disabledAfter?: Date;
  defaultOpen?: boolean;
  disabled?: boolean;
  className?: string;
}

export function DatePicker({
  mode = 'range',
  variant = 'default',
  selectedRange,
  defaultRange = { from: new Date(2026, 10, 7), to: new Date(2026, 10, 13) },
  onRangeChange,
  selectedDate,
  defaultDate = new Date(2026, 10, 13),
  onDateChange,
  presets = DEFAULT_PRESETS,
  defaultPresetId = 'last-7-days',
  defaultMonth,
  today = new Date(2026, 10, 13),
  disabledAfter = new Date(2026, 10, 13),
  defaultOpen = false,
  disabled = false,
  className,
}: DatePickerProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [internalRange, setInternalRange] = useState<DateRange | undefined>(defaultRange);
  const [internalDate, setInternalDate] = useState<Date | undefined>(defaultDate);
  const [activePresetId, setActivePresetId] = useState<string | null>(defaultPresetId);
  const [month, setMonth] = useState<Date>(
    defaultMonth ?? (mode === 'single' ? new Date(2026, 10, 1) : new Date(2026, 9, 1))
  );

  const rangeVal = selectedRange !== undefined ? selectedRange : internalRange;
  const dateVal = selectedDate !== undefined ? selectedDate : internalDate;

  const triggerText = useMemo(() => {
    if (mode === 'single') {
      return dateVal ? formatShortDate(dateVal) : 'Select date';
    }
    if (variant === 'default' && activePresetId) {
      const preset = presets.find((p) => p.id === activePresetId);
      if (preset) return preset.label;
    }
    return formatRangeLabel(rangeVal);
  }, [activePresetId, dateVal, mode, presets, rangeVal, variant]);

  const shiftRangeDays = (deltaDays: number) => {
    if (disabled || !rangeVal?.from) return;
    const from = new Date(rangeVal.from);
    const to = rangeVal.to ? new Date(rangeVal.to) : new Date(rangeVal.from);
    from.setDate(from.getDate() + deltaDays);
    to.setDate(to.getDate() + deltaDays);
    const next = { from, to };
    setActivePresetId(null);
    if (selectedRange === undefined) setInternalRange(next);
    onRangeChange?.(next);
  };

  const handlePresetClick = (preset: DatePreset) => {
    setActivePresetId(preset.id);
    if (selectedRange === undefined) setInternalRange(preset.range);
    onRangeChange?.(preset.range);
  };

  const disabledMatcher = disabledAfter ? { after: disabledAfter } : undefined;

  return (
    <div
      className={cn(
        'ds-date-picker',
        variant === 'navigation' && 'ds-date-picker--navigation',
        variant === 'single-month' && 'ds-date-picker--single-month',
        className
      )}
      data-ds-date-picker=""
      data-disabled={disabled ? 'true' : undefined}
    >
      <RadixPopover.Root open={disabled ? false : open} onOpenChange={(next) => !disabled && setOpen(next)}>
        {variant === 'navigation' ? (
          <div className="ds-date-picker__nav-group">
            <button
              type="button"
              className="ds-date-picker__nav-arrow ds-date-picker__nav-arrow--prev"
              aria-label="Previous date range"
              disabled={disabled}
              onClick={() => shiftRangeDays(-7)}
            >
              <Icon name="chevronLeft" size={16} />
            </button>
            <RadixPopover.Trigger asChild>
              <button
                type="button"
                className="ds-date-picker__nav-trigger"
                aria-haspopup="dialog"
                disabled={disabled}
              >
                <span className="ds-date-picker__icon" aria-hidden="true">
                  <Icon name="calendar" size={16} />
                </span>
                <span className="ds-date-picker__label">{triggerText}</span>
              </button>
            </RadixPopover.Trigger>
            <button
              type="button"
              className="ds-date-picker__nav-arrow ds-date-picker__nav-arrow--next"
              aria-label="Next date range"
              disabled={disabled}
              onClick={() => shiftRangeDays(7)}
            >
              <Icon name="chevronRight" size={16} />
            </button>
          </div>
        ) : (
          <RadixPopover.Trigger asChild>
            <button
              type="button"
              className="ds-date-picker__trigger"
              aria-haspopup="dialog"
              disabled={disabled}
            >
              <span className="ds-date-picker__icon" aria-hidden="true">
                <Icon name="calendar" size={16} />
              </span>
              <span className="ds-date-picker__label">{triggerText}</span>
            </button>
          </RadixPopover.Trigger>
        )}

        <RadixPopover.Portal>
          <RadixPopover.Content
            side="bottom"
            align="start"
            sideOffset={8}
            collisionPadding={8}
            className="ds-date-picker__dialog"
          >
            {mode === 'range' && presets.length > 0 ? (
              <div className="ds-date-picker__presets" role="listbox" aria-label="Preset date ranges">
                {presets.map((preset) => {
                  const selected = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className="ds-date-picker__preset"
                      aria-selected={selected}
                      onClick={() => handlePresetClick(preset)}
                    >
                      <span>{preset.label}</span>
                      {selected ? (
                        <Icon name="check" size={14} className="ds-date-picker__check" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ) : null}

            {mode === 'single' ? (
              <DayPicker
                mode="single"
                selected={dateVal}
                month={month}
                onMonthChange={setMonth}
                today={today}
                disabled={disabledMatcher}
                hideNavigation={false}
                showOutsideDays
                formatters={{
                  formatWeekdayName: (d) =>
                    ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'][d.getDay()],
                }}
                classNames={DAY_PICKER_CLASSNAMES}
                components={CalendarComponents}
                onSelect={(next) => {
                  if (selectedDate === undefined) setInternalDate(next);
                  onDateChange?.(next);
                }}
              />
            ) : (
              <DayPicker
                mode="range"
                numberOfMonths={2}
                selected={rangeVal}
                month={month}
                onMonthChange={setMonth}
                today={today}
                disabled={disabledMatcher}
                showOutsideDays
                formatters={{
                  formatWeekdayName: (d) =>
                    ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'][d.getDay()],
                }}
                classNames={DAY_PICKER_CLASSNAMES}
                components={CalendarComponents}
                onSelect={(next) => {
                  setActivePresetId(null);
                  if (selectedRange === undefined) setInternalRange(next);
                  onRangeChange?.(next);
                }}
              />
            )}
          </RadixPopover.Content>
        </RadixPopover.Portal>
      </RadixPopover.Root>
    </div>
  );
}
