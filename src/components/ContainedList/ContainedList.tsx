import React, { useState } from 'react';
import { Select as RadixSelect } from 'radix-ui';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';

export interface ContainedListRow {
  model: React.ReactNode;
  isDescription?: boolean;
  tokenLimits: string;
  requestLimits: string[];
  batchQueueLimits?: string;
}

export interface ContainedListProps {
  title: React.ReactNode;
  tierOptions?: string[];
  tier?: string;
  defaultTier?: string;
  onTierChange?: (tier: string) => void;
  rows: ContainedListRow[];
  className?: string;
}

export function ContainedList({
  title,
  tierOptions = [],
  tier,
  defaultTier,
  onTierChange,
  rows,
  className,
}: ContainedListProps) {
  const [internalTier, setInternalTier] = useState(defaultTier ?? tierOptions[0] ?? '');
  const currentTier = tier !== undefined ? tier : internalTier;

  return (
    <div className={cn('ds-contained-list', className)}>
      <div className="ds-contained-list__top">
        <h2 className="ds-contained-list__title">{title}</h2>
        {tierOptions.length > 0 ? (
          <div className="ds-select ds-contained-list__tier-select">
            <RadixSelect.Root
              value={currentTier}
              onValueChange={(next) => {
                if (tier === undefined) setInternalTier(next);
                onTierChange?.(next);
              }}
            >
              <RadixSelect.Trigger className="ds-select__trigger ds-dropdown__trigger" aria-label="Usage tier">
                <RadixSelect.Value />
                <span className="ds-select__chevron" aria-hidden="true">
                  <Icon name="unfoldMore" size={16} className="ds-icon" />
                </span>
              </RadixSelect.Trigger>
              <RadixSelect.Portal>
                <RadixSelect.Content position="popper" sideOffset={4} className="ds-select__menu">
                  <RadixSelect.Viewport>
                    {tierOptions.map((opt) => (
                      <RadixSelect.Item key={opt} value={opt} className="ds-select__option">
                        <RadixSelect.ItemText>{opt}</RadixSelect.ItemText>
                      </RadixSelect.Item>
                    ))}
                  </RadixSelect.Viewport>
                </RadixSelect.Content>
              </RadixSelect.Portal>
            </RadixSelect.Root>
          </div>
        ) : null}
      </div>

      <div className="ds-contained-list__table-wrap">
        <table className="ds-contained-list__table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Token limits</th>
              <th>Request and other limits</th>
              <th>Batch queue limits</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx}>
                <td>
                  {row.isDescription ? (
                    <div className="ds-contained-list__model-desc">{row.model}</div>
                  ) : (
                    <span className="ds-contained-list__model">{row.model}</span>
                  )}
                </td>
                <td>{row.tokenLimits}</td>
                <td>
                  {row.requestLimits.length > 1 ? (
                    <div className="ds-contained-list__metrics">
                      {row.requestLimits.map((m, i) => (
                        <span key={i}>{m}</span>
                      ))}
                    </div>
                  ) : (
                    <span>{row.requestLimits[0]}</span>
                  )}
                </td>
                <td>
                  {row.batchQueueLimits ? (
                    row.batchQueueLimits
                  ) : (
                    <span className="ds-contained-list__empty-dash">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
