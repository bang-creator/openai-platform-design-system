import React from 'react';
import { cn } from '../../primitives/cn';

export interface StructuredListRow {
  key: React.ReactNode;
  value: React.ReactNode;
}

export interface StructuredListProps {
  rows: StructuredListRow[];
  className?: string;
}

export function StructuredList({ rows, className }: StructuredListProps) {
  return (
    <div className={cn('ds-structured-list', className)}>
      {rows.map((row, idx) => (
        <div key={idx} className="ds-structured-list__row">
          <span className="ds-structured-list__key">{row.key}</span>
          <span className="ds-structured-list__val">{row.value}</span>
        </div>
      ))}
    </div>
  );
}
