import React from 'react';
import { Icon } from '../../icons/Icon';
import { StoryStage } from '../../stories/StoryLayout';
import { Button } from '../Button/Button';
import { DataTable, type DataTableColumn } from './DataTable';

export default {
  title: 'Default / Shared / Data Table',
  parameters: { layout: 'padded' },
};

interface ApiKeyRow {
  id: string;
  name: string;
  status: string;
  trackingId: string;
  secret?: string;
  created: string;
  createdSort: number;
  expires?: string;
  lastUsed?: string;
  createdBy?: string;
  permissions: string;
  spend: string;
}

const ROWS: ApiKeyRow[] = [
  {
    id: '1',
    name: 'test',
    status: 'Active',
    trackingId: 'key_A3bt1qqiFcHW6EzT',
    secret: 'sk-...H6kA',
    created: 'Nov 12, 2026',
    createdSort: 20261112,
    expires: 'Dec 12, 2026',
    lastUsed: 'Never',
    createdBy: 'Bang Thai',
    permissions: 'Restricted',
    spend: '$0.00',
  },
  {
    id: '2',
    name: 'Obsidiant Bot',
    status: 'Active',
    trackingId: 'key_wCZtOumFAOHbRRbM',
    secret: 'sk-...L9pQ',
    created: 'Nov 10, 2026',
    createdSort: 20261110,
    expires: 'Dec 10, 2026',
    lastUsed: 'Nov 11, 2026',
    createdBy: 'Bang Thai',
    permissions: 'All',
    spend: '$0.00',
  },
  {
    id: '3',
    name: 'Obsidian Bot',
    status: 'Revoked',
    trackingId: 'key_S8WkEu4l6JLDNPV1',
    secret: 'sk-...DvwA',
    created: 'Jan 1, 2025',
    createdSort: 20250101,
    expires: 'Never',
    lastUsed: 'Never',
    createdBy: 'Bang Thai',
    permissions: 'All',
    spend: '$0.00',
  },
  {
    id: '4',
    name: 'My Test Key',
    status: 'Revoked',
    trackingId: 'key_xvPnqidpuECs5v0v',
    secret: 'sk-...sscA',
    created: 'Jan 1, 2025',
    createdSort: 20250101,
    expires: 'Never',
    lastUsed: 'Never',
    createdBy: 'Bang Thai',
    permissions: 'All',
    spend: '$0.00',
  },
];

const SELECTABLE_ROWS: ApiKeyRow[] = [
  {
    id: 'p1',
    name: 'Production Primary',
    status: 'Active',
    trackingId: 'key_A3bt1qqiFcHW6EzT',
    created: 'Nov 12, 2026',
    createdSort: 20261112,
    permissions: 'Restricted',
    spend: '$14.20',
  },
  {
    id: 'p2',
    name: 'Staging Pipeline',
    status: 'Active',
    trackingId: 'key_wCZtOumFAOHbRRbM',
    created: 'Nov 10, 2026',
    createdSort: 20261110,
    permissions: 'All',
    spend: '$2.80',
  },
  {
    id: 'p3',
    name: 'Evaluation Shard',
    status: 'Revoked',
    trackingId: 'key_S8WkEu4l6JLDNPV1',
    created: 'Oct 28, 2026',
    createdSort: 20261028,
    permissions: 'Read-only',
    spend: '$0.00',
  },
];

const RowActions = () => (
  <div className="ds-table__actions">
    <Button variant="ghost" size="sm" iconOnly aria-label="Edit key">
      <Icon name="edit" size={14} />
    </Button>
    <Button variant="danger" size="sm" iconOnly aria-label="Delete key">
      <Icon name="delete" size={14} />
    </Button>
  </div>
);

const FULL_COLUMNS: Array<DataTableColumn<ApiKeyRow>> = [
  { key: 'name', header: 'Name', sortable: true, sortAccessor: (r) => r.name, render: (r) => r.name },
  { key: 'status', header: 'Status', render: (r) => r.status },
  {
    key: 'trackingId',
    header: 'Tracking ID',
    render: (r) => (
      <div className="ds-table__cell-inline">
        <code>{r.trackingId}</code>
        <Button variant="ghost" size="sm" iconOnly aria-label="Copy tracking ID">
          <Icon name="copy" size={13} />
        </Button>
      </div>
    ),
  },
  { key: 'secret', header: 'Secret Key', render: (r) => <code>{r.secret}</code> },
  { key: 'created', header: 'Created', sortable: true, sortAccessor: (r) => r.createdSort, render: (r) => r.created },
  { key: 'expires', header: 'Expires', render: (r) => r.expires },
  {
    key: 'lastUsed',
    header: 'Last used',
    tooltip: 'The last time this API key was used in a request.',
    render: (r) => r.lastUsed,
  },
  { key: 'createdBy', header: 'Created by', render: (r) => r.createdBy },
  { key: 'permissions', header: 'Permissions', render: (r) => r.permissions },
  {
    key: 'spend',
    header: 'Monthly spend',
    tooltip: 'Estimated cost incurred by this API key in the current billing cycle.',
    render: (r) => r.spend,
  },
  { key: 'actions', header: '', render: () => <RowActions /> },
];

const SELECTABLE_COLUMNS: Array<DataTableColumn<ApiKeyRow>> = [
  { key: 'name', header: 'Name', sortable: true, sortAccessor: (r) => r.name, render: (r) => r.name },
  { key: 'status', header: 'Status', render: (r) => r.status },
  {
    key: 'trackingId',
    header: 'Tracking ID',
    render: (r) => (
      <div className="ds-table__cell-inline">
        <code>{r.trackingId}</code>
        <Button variant="ghost" size="sm" iconOnly aria-label="Copy tracking ID">
          <Icon name="copy" size={13} />
        </Button>
      </div>
    ),
  },
  { key: 'created', header: 'Created', sortable: true, sortAccessor: (r) => r.createdSort, render: (r) => r.created },
  { key: 'permissions', header: 'Permissions', render: (r) => r.permissions },
  {
    key: 'spend',
    header: 'Monthly spend',
    tooltip: 'Estimated cost incurred by this API key in the current billing cycle.',
    render: (r) => r.spend,
  },
  { key: 'actions', header: '', render: () => <RowActions /> },
];

export const Default = () => (
  <StoryStage title="Data Table (OpenAI Platform: No Checkbox, Sortable Header, Info Tooltip, Reused Button Components)">
    <DataTable
      columns={FULL_COLUMNS}
      data={ROWS}
      defaultSortKey="created"
      defaultSortDirection="desc"
    />
  </StoryStage>
);

export const Selectable = () => (
  <StoryStage title="Interactive Row Selection (Click checkboxes to select rows or header to select all)">
    <DataTable
      columns={SELECTABLE_COLUMNS}
      data={SELECTABLE_ROWS}
      selectable
      defaultSelectedIds={['p1']}
      defaultSortKey="created"
      defaultSortDirection="desc"
    />
  </StoryStage>
);

export const EmptyState = () => (
  <StoryStage title="Empty Data Table (Header Visible, Empty State in Data Row)">
    <DataTable
      columns={FULL_COLUMNS}
      data={[]}
      emptyState={{
        title: 'No API keys',
        description: "You haven't created any API keys yet. Create a secret key to begin sending requests to OpenAI models.",
        action: (
          <Button variant="primary">
            <Icon name="add" size={18} />
            <span>Create new secret key</span>
          </Button>
        ),
      }}
    />
  </StoryStage>
);
