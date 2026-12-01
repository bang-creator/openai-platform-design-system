import React, { useMemo, useState } from 'react';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';
import { Checkbox, type CheckedState } from '../Checkbox/Checkbox';
import { Tooltip } from '../Tooltip/Tooltip';

export type SortDirection = 'none' | 'asc' | 'desc';

export interface DataTableColumn<T> {
  key: string;
  header: React.ReactNode;
  sortable?: boolean;
  sortAccessor?: (row: T) => string | number;
  tooltip?: string;
  render: (row: T) => React.ReactNode;
}

export interface DataTableEmptyState {
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
}

export interface DataTableProps<T extends { id: string }> {
  columns: Array<DataTableColumn<T>>;
  data: T[];
  selectable?: boolean;
  selectedIds?: string[];
  defaultSelectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  defaultSortKey?: string;
  defaultSortDirection?: SortDirection;
  emptyState?: DataTableEmptyState;
  className?: string;
}

export function DataTable<T extends { id: string }>({
  columns,
  data,
  selectable = false,
  selectedIds,
  defaultSelectedIds = [],
  onSelectionChange,
  defaultSortKey,
  defaultSortDirection = 'none',
  emptyState,
  className,
}: DataTableProps<T>) {
  const [internalSelected, setInternalSelected] = useState<string[]>(defaultSelectedIds);
  const [sortKey, setSortKey] = useState<string | undefined>(defaultSortKey);
  const [sortDir, setSortDir] = useState<SortDirection>(defaultSortDirection);

  const selected = selectedIds !== undefined ? selectedIds : internalSelected;

  const setSelected = (next: string[]) => {
    if (selectedIds === undefined) setInternalSelected(next);
    onSelectionChange?.(next);
  };

  const sortedData = useMemo(() => {
    if (!sortKey || sortDir === 'none') return data;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortAccessor) return data;
    const getVal = col.sortAccessor;
    return [...data].sort((a, b) => {
      const av = getVal(a);
      const bv = getVal(b);
      if (av === bv) return 0;
      const cmp = av < bv ? -1 : 1;
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [columns, data, sortDir, sortKey]);

  const toggleSort = (key: string) => {
    if (sortKey !== key) {
      setSortKey(key);
      setSortDir('desc');
      return;
    }
    setSortDir((prev) => (prev === 'desc' ? 'asc' : prev === 'asc' ? 'none' : 'desc'));
  };

  const allChecked: CheckedState =
    data.length > 0 && selected.length === data.length
      ? true
      : selected.length > 0
      ? 'indeterminate'
      : false;

  const toggleAll = (checked: CheckedState) => {
    if (checked === true) {
      setSelected(data.map((r) => r.id));
    } else {
      setSelected([]);
    }
  };

  const toggleRow = (id: string, checked: CheckedState) => {
    if (checked === true) {
      setSelected(selected.includes(id) ? selected : [...selected, id]);
    } else {
      setSelected(selected.filter((x) => x !== id));
    }
  };

  return (
    <div className={cn('ds-table-wrap', className)}>
      <table className="ds-table">
        <thead>
          <tr>
            {selectable ? (
              <th className="ds-table__col-check">
                <Checkbox ariaLabel="Select all rows" checked={allChecked} onCheckedChange={toggleAll} />
              </th>
            ) : null}
            {columns.map((col) => {
              const currentSort: SortDirection = sortKey === col.key ? sortDir : 'none';
              const ariaSort =
                currentSort === 'asc'
                  ? 'ascending'
                  : currentSort === 'desc'
                  ? 'descending'
                  : undefined;

              return (
                <th
                  key={col.key}
                  className={col.sortable ? 'ds-table__sortable' : undefined}
                  data-sort={col.sortable ? currentSort : undefined}
                  aria-sort={ariaSort}
                  onClick={col.sortable ? () => toggleSort(col.key) : undefined}
                >
                  {col.sortable || col.tooltip ? (
                    <span className="ds-table__th-content">
                      {col.header}
                      {col.sortable ? (
                        <Icon name="chevronDown" size={14} className="ds-table__sort-icon" />
                      ) : null}
                      {col.tooltip ? (
                        <Tooltip content={col.tooltip} placement="bottom-end">
                          <span className="ds-tooltip">
                            <Icon name="info" size={14} className="ds-table__info-icon" />
                          </span>
                        </Tooltip>
                      ) : null}
                    </span>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sortedData.length === 0 ? (
            <tr className="ds-table__empty-row">
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="ds-table__empty-cell">
                {emptyState ? (
                  <div className="ds-platform-empty">
                    <div className="ds-platform-empty__icon">
                      <Icon name="key" size={20} />
                    </div>
                    <strong>{emptyState.title}</strong>
                    {emptyState.description ? <p>{emptyState.description}</p> : null}
                    {emptyState.action}
                  </div>
                ) : null}
              </td>
            </tr>
          ) : (
            sortedData.map((row) => {
              const isSelected = selectable && selected.includes(row.id);
              return (
                <tr key={row.id} data-selected={isSelected ? 'true' : undefined}>
                  {selectable ? (
                    <td className="ds-table__col-check">
                      <Checkbox
                        ariaLabel={`Select row ${row.id}`}
                        checked={isSelected}
                        onCheckedChange={(checked) => toggleRow(row.id, checked)}
                      />
                    </td>
                  ) : null}
                  {columns.map((col) => (
                    <td key={col.key}>{col.render(row)}</td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
