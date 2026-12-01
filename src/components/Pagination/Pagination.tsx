import React, { useMemo, useState } from 'react';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';
import { Dropdown } from '../Dropdown/Dropdown';

export interface PaginationProps {
  currentPage?: number;
  defaultPage?: number;
  totalPages?: number;
  rowsPerPage?: number;
  defaultRowsPerPage?: number;
  rowsOptions?: number[];
  onPageChange?: (page: number) => void;
  onRowsPerPageChange?: (rows: number) => void;
  flush?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

function getPageTokens(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  if (current <= 3) {
    return [1, 2, 3, 'ellipsis', total - 2, total - 1, total];
  }
  if (current >= total - 2) {
    return [1, 2, 3, 'ellipsis', total - 2, total - 1, total];
  }
  return [1, 'ellipsis', current - 1, current, current + 1, 'ellipsis', total];
}

export function Pagination({
  currentPage,
  defaultPage = 1,
  totalPages = 10,
  rowsPerPage,
  defaultRowsPerPage = 10,
  rowsOptions = [10, 20, 50, 100],
  onPageChange,
  onRowsPerPageChange,
  flush = false,
  disabled = false,
  ariaLabel = 'Pagination',
  className,
}: PaginationProps) {
  const [internalPage, setInternalPage] = useState(defaultPage);
  const [internalRows, setInternalRows] = useState(defaultRowsPerPage);

  const page = currentPage !== undefined ? currentPage : internalPage;
  const rows = rowsPerPage !== undefined ? rowsPerPage : internalRows;

  const tokens = useMemo(() => getPageTokens(page, totalPages), [page, totalPages]);

  const setPage = (next: number) => {
    if (disabled) return;
    const clamped = Math.max(1, Math.min(totalPages, next));
    if (currentPage === undefined) setInternalPage(clamped);
    onPageChange?.(clamped);
  };

  return (
    <nav
      className={cn('ds-pagination', flush && 'ds-pagination--flush', className)}
      data-ds-pagination=""
      data-disabled={disabled ? 'true' : undefined}
      aria-label={ariaLabel}
    >
      <div className="ds-pagination__left">
        <span className="ds-pagination__status">
          Page <span>{page}</span> of <span>{totalPages}</span>
        </span>
        <div className="ds-pagination__rows-per-page">
          <span className="ds-pagination__label">Rows per page</span>
          <Dropdown
            size="sm"
            side="top"
            align="start"
            className="ds-pagination__dropdown"
            menuClassName="ds-dropdown__menu--pagination"
            ariaLabel="Rows per page"
            disabled={disabled}
            value={String(rows)}
            options={rowsOptions.map((n) => ({ value: String(n), label: String(n) }))}
            onValueChange={(next) => {
              if (typeof next === 'string') {
                const num = Number(next);
                if (rowsPerPage === undefined) setInternalRows(num);
                onRowsPerPageChange?.(num);
              }
            }}
          />
        </div>
      </div>

      <div className="ds-pagination__right">
        <div className="ds-pagination__nav-group">
          <button
            type="button"
            className="ds-icon-button ds-icon-button--ghost ds-pagination__btn ds-pagination__btn--nav"
            aria-label="First page"
            disabled={disabled || page <= 1}
            onClick={() => setPage(1)}
          >
            <Icon name="firstPage" size={14} />
          </button>
          <button
            type="button"
            className="ds-icon-button ds-icon-button--ghost ds-pagination__btn ds-pagination__btn--nav"
            aria-label="Previous page"
            disabled={disabled || page <= 1}
            onClick={() => setPage(page - 1)}
          >
            <Icon name="chevronLeft" size={14} />
          </button>
        </div>

        <div className="ds-pagination__pages" role="group" aria-label="Page selection">
          {tokens.map((tok, idx) =>
            tok === 'ellipsis' ? (
              <span key={`e-${idx}`} className="ds-pagination__ellipsis" aria-hidden="true">
                ···
              </span>
            ) : (
              <button
                key={tok}
                type="button"
                disabled={disabled}
                aria-current={tok === page ? 'page' : undefined}
                className={cn('ds-pagination__page', tok === page && 'is-active')}
                onClick={() => setPage(tok)}
              >
                {tok}
              </button>
            )
          )}
        </div>

        <div className="ds-pagination__nav-group">
          <button
            type="button"
            className="ds-icon-button ds-icon-button--ghost ds-pagination__btn ds-pagination__btn--nav"
            aria-label="Next page"
            disabled={disabled || page >= totalPages}
            onClick={() => setPage(page + 1)}
          >
            <Icon name="chevronRight" size={14} />
          </button>
          <button
            type="button"
            className="ds-icon-button ds-icon-button--ghost ds-pagination__btn ds-pagination__btn--nav"
            aria-label="Last page"
            disabled={disabled || page >= totalPages}
            onClick={() => setPage(totalPages)}
          >
            <Icon name="lastPage" size={14} />
          </button>
        </div>
      </div>
    </nav>
  );
}

export interface InlinePaginationProps {
  page?: number;
  defaultPage?: number;
  pageSize?: number;
  totalItems: number;
  entityLabel?: string;
  onPageChange?: (page: number) => void;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function InlinePagination({
  page: controlledPage,
  defaultPage = 1,
  pageSize = 10,
  totalItems,
  entityLabel = 'items',
  onPageChange,
  disabled = false,
  ariaLabel = 'Pagination',
  className,
}: InlinePaginationProps) {
  const [internalPage, setInternalPage] = useState(defaultPage);
  const page = controlledPage !== undefined ? controlledPage : internalPage;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(totalItems, page * pageSize);

  const summary =
    totalItems <= 1 ? `${start}-${end} ${entityLabel}` : `${start}-${end} of ${totalItems} ${entityLabel}`;

  const go = (next: number) => {
    if (disabled) return;
    const clamped = Math.max(1, Math.min(totalPages, next));
    if (controlledPage === undefined) setInternalPage(clamped);
    onPageChange?.(clamped);
  };

  return (
    <nav
      className={cn('ds-pagination ds-pagination--inline', className)}
      data-ds-pagination-inline=""
      data-disabled={disabled ? 'true' : undefined}
      aria-label={ariaLabel}
    >
      <span className="ds-pagination__summary">{summary}</span>
      <div className="ds-pagination__nav-group">
        <button
          type="button"
          className="ds-pagination__btn"
          aria-label="Previous page"
          disabled={disabled || page <= 1}
          onClick={() => go(page - 1)}
        >
          <Icon name="chevronLeft" size={14} />
        </button>
        <button
          type="button"
          className="ds-pagination__btn"
          aria-label="Next page"
          disabled={disabled || page >= totalPages}
          onClick={() => go(page + 1)}
        >
          <Icon name="chevronRight" size={14} />
        </button>
      </div>
    </nav>
  );
}
