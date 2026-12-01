import React, { useState } from 'react';
import { Icon } from '../../icons/Icon';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { Button } from '../Button/Button';
import { SearchInput } from '../SearchInput/SearchInput';
import { Filter, FilterBar as FilterBarComponent, FilterReset, type FilterOption } from './Filter';

export default {
  title: 'Default / Shared / Filter',
  parameters: { layout: 'padded' },
};

const GEO_OPTIONS: FilterOption[] = [
  { value: 'all', label: 'All regions' },
  { value: 'global', label: 'Global' },
  { value: 'us', label: 'United States' },
  { value: 'eu', label: 'Europe' },
];

const STATUS_OPTIONS: FilterOption[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'active', label: 'Active' },
  { value: 'archived', label: 'Archived' },
];

const RETENTION_OPTIONS: FilterOption[] = [
  { value: 'zero', label: 'Zero data retention' },
  { value: '30d', label: '30-day logging' },
  { value: '90d', label: '90-day archive' },
];

const POLICY_OPTIONS: FilterOption[] = [
  { value: 'all', label: 'All policies' },
  { value: 'standard', label: 'Standard' },
  { value: 'zdr', label: 'Zero data retention' },
  { value: 'custom', label: 'Custom policy' },
];

export const Default = () => (
  <StoryStage title="Filter States (Unselected, Active with Clear, Multi-Select, and Disabled)">
    <StorySections>
      <StorySection>
        <div className="ds-row">
          <Filter label="Geography" icon="language" options={GEO_OPTIONS} defaultValue="all" />
          <Filter label="Status" icon="adjust" options={STATUS_OPTIONS} defaultValue="active" />
          <Filter label="Retention" icon="inventory" options={RETENTION_OPTIONS} multiple />
          <Filter label="Disabled" icon="language" options={GEO_OPTIONS} disabled />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const WithSearch = () => (
  <StoryStage title="Searchable Filter Popover">
    <StorySections>
      <StorySection>
        <Filter
          label="Data retention"
          icon="inventory"
          options={POLICY_OPTIONS}
          defaultValue="all"
          searchable
        />
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const FilterBar = () => {
  const [search, setSearch] = useState('');
  const [geo, setGeo] = useState<string | string[]>('all');
  const [policy, setPolicy] = useState<string | string[]>('all');
  const [status, setStatus] = useState<string | string[]>('active');

  const hasAnyActive =
    Boolean(search.trim()) || geo !== 'all' || policy !== 'all' || status !== 'all';

  return (
    <StoryStage title="OpenAI Platform Projects Toolbar Row (Search + Filters + Clear All + Actions)">
      <FilterBarComponent
        filters={
          <>
            <SearchInput
              pill
              clearable
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onClear={() => setSearch('')}
              placeholder="Search projects by name..."
              aria-label="Search projects"
            />
            <Filter label="Geography" icon="language" options={GEO_OPTIONS} value={geo} onValueChange={setGeo} />
            <Filter label="Data retention" icon="inventory" options={POLICY_OPTIONS} value={policy} onValueChange={setPolicy} />
            <Filter label="Status" icon="adjust" options={STATUS_OPTIONS} value={status} onValueChange={setStatus} />
            <FilterReset
              hidden={!hasAnyActive}
              onClick={() => {
                setSearch('');
                setGeo('all');
                setPolicy('all');
                setStatus('all');
              }}
            />
          </>
        }
        actions={
          <>
            <Button variant="secondary">
              <Icon name="refresh" size={14} />
              <span>Reload</span>
            </Button>
            <Button variant="primary">
              <Icon name="add" size={15} />
              <span>Create</span>
            </Button>
          </>
        }
      />
    </StoryStage>
  );
};
